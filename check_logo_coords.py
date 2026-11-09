import cv2
import numpy as np
import glob
import os

frames = glob.glob(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\frame_*.webp')
frames.append(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\center.webp')

bg = np.array([5, 10, 240])

# In the crop y: [780:920], x: [1700:1820]
# Let's inspect where the logo is
for fpath in frames[:5]:
    img = cv2.imread(fpath)
    # Check region around x: [1680, 1800], y: [800, 930]
    sub = img[800:930, 1680:1800]
    diff = np.linalg.norm(sub.astype(float) - bg, axis=2)
    ys, xs = np.where(diff > 25)
    if len(xs) > 0:
        print(f"{os.path.basename(fpath)}: Logo at x=[{xs.min() + 1680}, {xs.max() + 1680}], y=[{ys.min() + 800}, {ys.max() + 800}]")

