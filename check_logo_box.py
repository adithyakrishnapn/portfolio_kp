import cv2
import numpy as np
import glob
import os

frames = glob.glob(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\*.webp')
bg = np.array([5, 10, 240])

# The logo itself is at x: [1704, 1775], y: [864, 929]
# Let's check margin immediately left of logo: x: [1695, 1702]
margin_left = []
for fpath in frames:
    img = cv2.imread(fpath)
    sub = img[860:935, 1690:1702]
    diff = np.linalg.norm(sub.astype(float) - bg, axis=2)
    max_d = diff.max()
    margin_left.append((os.path.basename(fpath), max_d))

print("Max diff in x:[1690:1702]:", max(m[1] for m in margin_left))
margin_right = []
for fpath in frames:
    img = cv2.imread(fpath)
    sub = img[860:935, 1777:1820]
    diff = np.linalg.norm(sub.astype(float) - bg, axis=2)
    max_d = diff.max()
    margin_right.append((os.path.basename(fpath), max_d))
print("Max diff in x:[1777:1820]:", max(m[1] for m in margin_right))
