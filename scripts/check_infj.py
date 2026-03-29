import os
import glob
from PIL import Image

BRAIN_DIR = "/Users/mango/.gemini/antigravity/brain/5238657d-6ce0-47c4-a819-4404934f7410"

matches = glob.glob(os.path.join(BRAIN_DIR, "infj_avatar_*.png"))
src_path = sorted(matches)[-1]
img = Image.open(src_path).convert("RGBA")
pixels = img.load()
width, height = img.size

print("Pristine INFJ")
print(f"TL: {pixels[0,0]}")
print(f"TR: {pixels[width-1, 0]}")
print(f"BL: {pixels[0, height-1]}")
print(f"BR: {pixels[width-1, height-1]}")
print(f"Middle Top: {pixels[width//2, 0]}")
print(f"Middle Bottom: {pixels[width//2, height-1]}")
print(f"Middle Left: {pixels[0, height//2]}")
print(f"Middle Right: {pixels[width-1, height//2]}")
