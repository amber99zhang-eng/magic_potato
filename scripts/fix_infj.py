import os
import glob
from collections import deque
from PIL import Image

BRAIN_DIR = "/Users/mango/.gemini/antigravity/brain/5238657d-6ce0-47c4-a819-4404934f7410"
OUTPUT_DIR = "/Users/mango/Desktop/magic_potato/magic_potato/public/characters"
CANVAS_SIZE = 1024
TARGET_BBOX_SIZE = 800

def fix_infj():
    mbti = "infj"
    pattern = os.path.join(BRAIN_DIR, f"{mbti}_avatar_*.png")
    matches = glob.glob(pattern)
    src_path = sorted(matches)[-1]
    out_path = os.path.join(OUTPUT_DIR, f"{mbti}.png")
    
    img = Image.open(src_path).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    
    mask = [[False]*width for _ in range(height)]
    queue = deque()
    
    # Very aggressive threshold for INFJ
    def is_bg(r, g, b):
        # The background on INFJ seems to have some darker grays. 
        # We allow anything that is fairly light or grayish:
        return r > 110 and g > 110 and b > 110 and abs(r-g) < 40 and abs(g-b) < 40
        
    for x in range(width):
        for y in [0, height-1]:
            r, g, b, _ = pixels[x, y]
            if is_bg(r, g, b):
                mask[y][x] = True
                queue.append((x, y))
                
    for y in range(height):
        for x in [0, width-1]:
            if not mask[y][x]:
                r, g, b, _ = pixels[x, y]
                if is_bg(r, g, b):
                    mask[y][x] = True
                    queue.append((x, y))
                    
    while queue:
        cx, cy = queue.popleft()
        
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height and not mask[ny][nx]:
                r, g, b, _ = pixels[nx, ny]
                # Same aggressive threshold
                if is_bg(r, g, b):
                    mask[ny][nx] = True
                    queue.append((nx, ny))
                    
    # Blank the bg
    for y in range(height):
        for x in range(width):
            if mask[y][x]:
                pixels[x, y] = (0, 0, 0, 0)
                
    # Normalize size to match others
    bbox = img.getbbox()
    if bbox:
        cropped = img.crop(bbox)
        cw, ch = cropped.size
        print(f"INFJ BBox size: {cw}x{ch}")
        max_dim = max(cw, ch)
        scale = TARGET_BBOX_SIZE / max_dim
        
        new_w = int(cw * scale)
        new_h = int(ch * scale)
        resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        canvas = Image.new('RGBA', (CANVAS_SIZE, CANVAS_SIZE), (0, 0, 0, 0))
        offset_x = (CANVAS_SIZE - new_w) // 2
        offset_y = (CANVAS_SIZE - new_h) // 2
        canvas.paste(resized, (offset_x, offset_y), resized)
        canvas.save(out_path, 'PNG')
        print("INFJ fixed and saved!")
    else:
        print("Failed to get BBox.")

fix_infj()
