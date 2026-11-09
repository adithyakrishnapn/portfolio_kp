import cv2
import numpy as np
import os

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
crop_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\face_crops"
os.makedirs(crop_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

# We know character head is roughly around y: [100, 600], x: [700, 1200]
# Let's save crops every 5 frames
frame_idx = 0
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    if frame_idx % 5 == 0 or frame_idx >= 220:
        crop = frame[100:600, 700:1200]
        cv2.putText(crop, f"F:{frame_idx}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 1.0, (255, 255, 255), 2)
        cv2.imwrite(os.path.join(crop_dir, f"face_{frame_idx:03d}.jpg"), crop)
    frame_idx += 1
cap.release()
print(f"Saved face crops for {frame_idx} frames")
