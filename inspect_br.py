import cv2
import numpy as np

img = cv2.imread(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\frame_00.webp')
h, w, _ = img.shape
crop_br = img[750:1080, 1600:1920]
cv2.imwrite(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\br_corner.jpg', crop_br)
print("Saved br_corner.jpg")
