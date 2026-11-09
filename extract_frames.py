import cv2
import numpy as np
import os
import json

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
frames_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames"
os.makedirs(frames_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
if not cap.isOpened():
    raise RuntimeError(f"Could not open video {video_path}")

all_frames = []
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    all_frames.append(frame)
cap.release()

total = len(all_frames)
print(f"Loaded {total} frames from {video_path}")

# Anchor keyframes identified for 8 compass directions:
# 0° (UP): 20
# 45° (UP-RIGHT): 56
# 90° (RIGHT): 76
# 135° (DOWN-RIGHT): 102
# 180° (DOWN): 118
# 225° (DOWN-LEFT): 140
# 270° (LEFT): 165
# 315° (UP-LEFT): 185
# 360° (UP): 198
anchors = [
    (0.0, 20),
    (45.0, 56),
    (90.0, 76),
    (135.0, 102),
    (180.0, 118),
    (225.0, 140),
    (270.0, 165),
    (315.0, 185),
    (360.0, 198)
]

num_target_frames = 64
extracted_info = []

for i in range(num_target_frames):
    angle = i * (360.0 / num_target_frames) # 0, 5.625, 11.25, ...
    
    # Interpolate frame number from anchors
    f_num = 20
    for k in range(len(anchors) - 1):
        a_curr, f_curr = anchors[k]
        a_next, f_next = anchors[k+1]
        if a_curr <= angle <= a_next:
            t = (angle - a_curr) / (a_next - a_curr)
            f_num = int(round(f_curr + t * (f_next - f_curr)))
            break
            
    f_num = min(max(0, f_num), total - 1)
    frame_img = all_frames[f_num]
    
    # Save as WebP
    out_name = f"frame_{i:02d}.webp"
    out_path = os.path.join(frames_dir, out_name)
    # WebP quality 92 (high quality, crisp, fast to load)
    cv2.imwrite(out_path, frame_img, [cv2.IMWRITE_WEBP_QUALITY, 92])
    
    extracted_info.append({
        "index": i,
        "filename": out_name,
        "angle_deg": round(angle, 3),
        "angle_rad": round(angle * np.pi / 180.0, 4),
        "source_frame": f_num
    })

# Save CENTER neutral frame (Frame 234 looking directly at the camera)
center_frame_num = 234
center_img = all_frames[center_frame_num]

center_path1 = os.path.join(frames_dir, "center.webp")
center_path2 = os.path.join(r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public", "center.webp")
cv2.imwrite(center_path1, center_img, [cv2.IMWRITE_WEBP_QUALITY, 94])
cv2.imwrite(center_path2, center_img, [cv2.IMWRITE_WEBP_QUALITY, 94])

# Measure file sizes
sizes = [os.path.getsize(os.path.join(frames_dir, f"frame_{i:02d}.webp")) for i in range(num_target_frames)]
avg_size_kb = sum(sizes) / len(sizes) / 1024
total_mb = sum(sizes) / 1024 / 1024

print(f"Extracted {num_target_frames} WebP frames successfully!")
print(f"Average frame size: {avg_size_kb:.1f} KB | Total 64 frames: {total_mb:.2f} MB")
print(f"Center frame saved (source frame {center_frame_num}, size: {os.path.getsize(center_path1)/1024:.1f} KB)")

meta = {
    "background_hex": "#F00A05",
    "background_rgb": [240, 10, 5],
    "center_frame": center_frame_num,
    "anchors": {
        "UP": 20,
        "UP_RIGHT": 56,
        "RIGHT": 76,
        "DOWN_RIGHT": 102,
        "DOWN": 118,
        "DOWN_LEFT": 140,
        "LEFT": 165,
        "UP_LEFT": 185,
        "CENTER": 234
    },
    "frames": extracted_info
}

with open(os.path.join(frames_dir, "frames_meta.json"), "w") as f:
    json.dump(meta, f, indent=2)

print("Saved frames_meta.json")
