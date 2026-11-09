import cv2
import numpy as np
import glob
import os

frames = glob.glob(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\*.webp')
bg = np.array([5, 10, 240])

hair_touched = False
for fpath in frames:
    img = cv2.imread(fpath)
    # Check region x: [1650, 1700], y: [850, 945]
    margin = img[850:945, 1650:1700]
    diff = np.linalg.norm(margin.astype(float) - bg, axis=2)
    if np.any(diff > 30):
        hair_touched = True
        print(f"Frame {os.path.basename(fpath)} has pixels in margin!")

if not hair_touched:
    print("Clean separation confirmed across ALL frames! The logo is completely isolated in solid red background!")
