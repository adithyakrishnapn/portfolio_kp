import cv2
import numpy as np
import os

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
cap = cv2.VideoCapture(video_path)

frames = []
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

# Let's save specific frames around the 8 directions and center
# UP: ~20
# UP-RIGHT: ~56
# RIGHT: ~80
# DOWN-RIGHT: ~104
# DOWN: ~120
# DOWN-LEFT: ~140
# LEFT: ~164
# UP-LEFT: ~184
# UP completion: ~196
# CENTER: ~234

candidates = {
    "UP_range": list(range(12, 28, 2)),
    "UP_RIGHT_range": list(range(48, 64, 2)),
    "RIGHT_range": list(range(74, 88, 2)),
    "DOWN_RIGHT_range": list(range(98, 110, 2)),
    "DOWN_range": list(range(116, 128, 2)),
    "DOWN_LEFT_range": list(range(136, 148, 2)),
    "LEFT_range": list(range(160, 172, 2)),
    "UP_LEFT_range": list(range(180, 194, 2)),
    "CENTER_range": list(range(226, 239, 2))
}

out_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\direction_test"
os.makedirs(out_dir, exist_ok=True)

for group, f_list in candidates.items():
    # Make a horizontal strip of these frames
    strips = []
    for f_idx in f_list:
        f = frames[f_idx][120:580, 720:1200]
        f_copy = f.copy()
        cv2.putText(f_copy, f"{f_idx}", (15, 45), cv2.FONT_HERSHEY_SIMPLEX, 1.2, (255, 255, 255), 2)
        strips.append(cv2.resize(f_copy, (180, 172)))
    combined = np.hstack(strips)
    cv2.imwrite(os.path.join(out_dir, f"{group}.jpg"), combined)

print("Saved direction test strips")
