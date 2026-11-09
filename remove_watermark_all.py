import cv2
import numpy as np
import glob
import os

public_dir = r"C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public"
frames_dir = os.path.join(public_dir, "frames")

# Find all webp frames
frame_files = glob.glob(os.path.join(frames_dir, "frame_*.webp"))
frame_files.append(os.path.join(frames_dir, "center.webp"))
frame_files.append(os.path.join(public_dir, "center.webp"))

bg_ref = np.array([5, 10, 240]) # #F00A05 in BGR

processed_count = 0

for fpath in frame_files:
    if not os.path.exists(fpath):
        continue
    img = cv2.imread(fpath)
    if img is None:
        continue
    
    # Sub-region where Gemini 4-pointed star logo resides: y: [858, 936], x: [1698, 1782]
    sub = img[855:940, 1695:1785]
    # Local background median
    bg_local = np.median(img[855:940, 1785:1815], axis=(0, 1))
    
    diff = np.linalg.norm(sub.astype(float) - bg_local, axis=2)
    logo_mask = diff > 15
    
    if np.any(logo_mask):
        kernel = np.ones((5, 5), np.uint8)
        logo_mask_dilated = cv2.dilate(logo_mask.astype(np.uint8), kernel)
        
        mask = np.zeros(img.shape[:2], dtype=np.uint8)
        mask[855:940, 1695:1785] = logo_mask_dilated * 255
        
        clean = cv2.inpaint(img, mask, inpaintRadius=5, flags=cv2.INPAINT_TELEA)
        cv2.imwrite(fpath, clean, [cv2.IMWRITE_WEBP_QUALITY, 94])
        processed_count += 1

print(f"Cleaned {processed_count} WebP frames!")

# Clean preview.png as well
preview_path = os.path.join(public_dir, "preview.png")
if os.path.exists(preview_path):
    img = cv2.imread(preview_path)
    if img is not None:
        sub = img[855:940, 1695:1785]
        bg_local = np.median(img[855:940, 1785:1815], axis=(0, 1))
        diff = np.linalg.norm(sub.astype(float) - bg_local, axis=2)
        logo_mask = diff > 15
        if np.any(logo_mask):
            kernel = np.ones((5, 5), np.uint8)
            logo_mask_dilated = cv2.dilate(logo_mask.astype(np.uint8), kernel)
            mask = np.zeros(img.shape[:2], dtype=np.uint8)
            mask[855:940, 1695:1785] = logo_mask_dilated * 255
            clean = cv2.inpaint(img, mask, inpaintRadius=5, flags=cv2.INPAINT_TELEA)
            cv2.imwrite(preview_path, clean)
            print("Cleaned preview.png!")

print("All Gemini logos removed cleanly!")
