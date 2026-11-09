import cv2
import numpy as np
import glob
import os

crop_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\face_crops"
cascade_frontal = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
cascade_profile = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_profileface.xml')
cascade_eye = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

# Check which frames have frontal face vs profile face
video_path = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\character.mp4"
cap = cv2.VideoCapture(video_path)

results = []
idx = 0
while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    gray = cv2.cvtColor(frame[100:650, 700:1250], cv2.COLOR_BGR2GRAY)
    
    frontals = cascade_frontal.detectMultiScale(gray, 1.1, 4)
    profiles = cascade_profile.detectMultiScale(gray, 1.1, 4)
    eyes = cascade_eye.detectMultiScale(gray, 1.1, 4)
    
    # Also find brightness / skin color centroid
    # skin color in HSV
    hsv = cv2.cvtColor(frame[100:650, 700:1250], cv2.COLOR_BGR2HSV)
    # Background is red (#F00A05, H ~ 0 or 175-180, S high, V high)
    # Skin has different hue/sat
    # Let's check non-background pixels in this region
    diff = np.linalg.norm(frame[100:650, 700:1250].astype(int) - [5, 10, 240], axis=2)
    head_mask = diff > 40
    ys, xs = np.where(head_mask)
    if len(xs) > 0:
        cx = np.mean(xs)
        cy = np.mean(ys)
    else:
        cx, cy = 0, 0

    results.append({
        "frame": idx,
        "frontal_count": len(frontals),
        "profile_count": len(profiles),
        "eye_count": len(eyes),
        "head_com": (round(cx, 1), round(cy, 1))
    })
    idx += 1

cap.release()

# Print summary
print("Frame detections summary (every 10 frames):")
for r in results[::10]:
    print(r)
print(results[-1])
