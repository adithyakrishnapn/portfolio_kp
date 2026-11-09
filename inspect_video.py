import cv2
import numpy as np
import os
import json

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
output_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\inspect_frames"
os.makedirs(output_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
if not cap.isOpened():
    print(f"Error opening video file: {video_path}")
    exit(1)

total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
duration = total_frames / fps if fps > 0 else 0

print(f"Video Info:")
print(f"  Resolution: {width}x{height}")
print(f"  FPS: {fps}")
print(f"  Total Frames: {total_frames}")
print(f"  Duration: {duration:.2f}s")

# Let's sample corner colors across frames to find the exact background color
bg_colors = []

# Extract every 5th frame or 10th frame, or let's extract all key frames to inspect
step = max(1, total_frames // 60)
frame_idx = 0
extracted = 0

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    
    # Sample 4 corners
    # (top-left, top-right, bottom-left, bottom-right)
    # BGR format in OpenCV
    c_tl = frame[10, 10]
    c_tr = frame[10, width - 11]
    c_bl = frame[height - 11, 10]
    c_br = frame[height - 11, width - 11]
    bg_colors.extend([c_tl, c_tr, c_bl, c_br])

    if frame_idx % step == 0 or frame_idx == total_frames - 1:
        # Save a small preview of this frame with frame number stamped
        preview = frame.copy()
        cv2.putText(preview, f"Frame {frame_idx}", (30, 60), cv2.FONT_HERSHEY_SIMPLEX, 1.5, (0, 0, 255), 3)
        out_path = os.path.join(output_dir, f"frame_{frame_idx:04d}.jpg")
        cv2.imwrite(out_path, preview, [cv2.IMWRITE_JPEG_QUALITY, 80])
        extracted += 1

    frame_idx += 1

cap.release()

bg_colors = np.array(bg_colors)
mean_bgr = np.median(bg_colors, axis=0) # [B, G, R]
mean_rgb = [int(mean_bgr[2]), int(mean_bgr[1]), int(mean_bgr[0])]
hex_color = f"#{mean_rgb[0]:02x}{mean_rgb[1]:02x}{mean_rgb[2]:02x}"

print(f"Extracted {extracted} inspection frames to {output_dir}")
print(f"Background BGR median: {mean_bgr}")
print(f"Background RGB: {mean_rgb}")
print(f"Background Hex: {hex_color.upper()}")

with open(r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\video_info.json", "w") as f:
    json.dump({
        "width": width,
        "height": height,
        "fps": fps,
        "total_frames": total_frames,
        "duration": duration,
        "bg_hex": hex_color.upper(),
        "bg_rgb": mean_rgb
    }, f, indent=2)
