import cv2
import numpy as np
import os

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
cap = cv2.VideoCapture(video_path)

total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
frames = []
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

print(f"Loaded {len(frames)} frames")

# The character is against a solid background: #F00A05 (BGR: [5, 10, 240])
# Let's find character bounding box by thresholding out the background!
bg_bgr = np.array([5, 10, 240])

# Test on frame 0
diff0 = np.linalg.norm(frames[0].astype(float) - bg_bgr, axis=2)
char_mask0 = diff0 > 30

# Character bounding box
ys, xs = np.where(char_mask0)
print(f"Frame 0 character bbox: x=[{xs.min()}, {xs.max()}], y=[{ys.min()}, {ys.max()}]")

# Let's track face/head centroid or center of mass of the upper half across all frames
h, w, _ = frames[0].shape
head_y_max = int(ys.min() + (ys.max() - ys.min()) * 0.45) # upper 45% of character is head/neck

trajectory = []
for idx, f in enumerate(frames):
    diff = np.linalg.norm(f.astype(float) - bg_bgr, axis=2)
    mask = (diff > 30)
    # head region mask
    mask_head = np.zeros_like(mask)
    mask_head[ys.min():head_y_max, :] = mask[ys.min():head_y_max, :]
    
    hy, hx = np.where(mask_head)
    if len(hx) > 0:
        com_x = np.mean(hx)
        com_y = np.mean(hy)
    else:
        com_x, com_y = w/2, h/2
    
    # Also let's measure difference from the last frames (neutral pose looking directly at camera at the end)
    # The prompt says: "with a neutral pose looking directly at the camera at the end"
    trajectory.append((idx, com_x, com_y))

# Let's inspect the last 30 frames to see where the neutral pose is
last_frame = frames[-1]
diff_from_last = []
for idx, f in enumerate(frames):
    d = np.mean(np.abs(f.astype(float) - last_frame.astype(float)))
    diff_from_last.append((idx, d))

print("\nFrame differences from last frame:")
for i in range(0, len(frames), 15):
    print(f"Frame {i:3d}: diff = {diff_from_last[i][1]:.2f}")
print(f"Frame {len(frames)-1:3d}: diff = {diff_from_last[-1][1]:.2f}")

# Let's print out what the motion looks like across frames
print("\nUpper body / head centroid motion:")
for i in range(0, len(frames), 10):
    idx, cx, cy = trajectory[i]
    print(f"Frame {idx:3d}: Head COM = ({cx:.1f}, {cy:.1f})")

