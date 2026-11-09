import cv2
import numpy as np
import os

video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
output_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public"

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

# Let's save a contact sheet of every 4th frame (frame 0, 4, 8, ... up to 238) -> 60 frames
# 6 rows x 10 cols
thumb_w = 160
thumb_h = 90
cols = 10
rows = int(np.ceil(total_frames / cols / 4))

grid = np.zeros((rows * thumb_h, cols * thumb_w, 3), dtype=np.uint8)

frame_idx = 0
contact_idx = 0

all_frames = []
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    all_frames.append(frame)
    frame_idx += 1
cap.release()

print(f"Total read frames: {len(all_frames)}")

# Create contact sheet with step of 4
step = 4
for i in range(0, len(all_frames), step):
    f = all_frames[i]
    r = contact_idx // cols
    c = contact_idx % cols
    if r < rows:
        thumb = cv2.resize(f, (thumb_w, thumb_h))
        cv2.putText(thumb, f"{i}", (5, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
        grid[r*thumb_h:(r+1)*thumb_h, c*thumb_w:(c+1)*thumb_w] = thumb
    contact_idx += 1

cv2.imwrite(os.path.join(output_dir, "contact_sheet.jpg"), grid)
print("Saved contact_sheet.jpg")
