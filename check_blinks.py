import cv2
import numpy as np

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
cap = cv2.VideoCapture(video_path)

frames = []
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

# Let's inspect eye brightness / openness across frames 20 to 196
# Face eye region is roughly y: 240:320, x: 800:1100
# Let's check frame-to-frame difference
diffs = []
for i in range(20, 196):
    d = np.mean(np.abs(frames[i][200:400, 800:1100].astype(float) - frames[i+1][200:400, 800:1100].astype(float)))
    diffs.append((i, d))

# Sort by largest difference (possible blink or sudden jump)
diffs.sort(key=lambda x: x[1], reverse=True)
print("Top 10 largest frame-to-frame diffs between frame 20 and 196:")
for item in diffs[:10]:
    print(f"Frame {item[0]} -> {item[0]+1}: diff = {item[1]:.2f}")
