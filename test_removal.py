import cv2
import numpy as np

img = cv2.imread(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\frames\frame_00.webp')

# Let's create mask of the logo in region y: [860, 935], x: [1700, 1780]
mask = np.zeros(img.shape[:2], dtype=np.uint8)
sub = img[858:936, 1698:1780]
bg_local = np.median(img[858:936, 1780:1810], axis=(0, 1))

# Any pixel in sub that differs from bg_local by > 15
diff = np.linalg.norm(sub.astype(float) - bg_local, axis=2)
logo_mask = diff > 15
# Dilate mask by 3 pixels to ensure clean edges
kernel = np.ones((5, 5), np.uint8)
logo_mask_dilated = cv2.dilate(logo_mask.astype(np.uint8), kernel)

# Option A: Inpaint
mask[858:936, 1698:1780] = logo_mask_dilated * 255
inpainted = cv2.inpaint(img, mask, inpaintRadius=5, flags=cv2.INPAINT_TELEA)

# Option B: Fill with matching gradient / solid color
filled = img.copy()
# Replace masked pixels directly with local background
filled_sub = filled[858:936, 1698:1780]
filled_sub[logo_mask_dilated > 0] = bg_local
filled[858:936, 1698:1780] = filled_sub

cv2.imwrite(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\test_inpaint.jpg', inpainted[750:1080, 1600:1920])
cv2.imwrite(r'C:\Users\Admin\.gemini\antigravity\scratch\krishnaprabha-portfolio\public\test_fill.jpg', filled[750:1080, 1600:1920])
print("Saved test_inpaint.jpg and test_fill.jpg")
