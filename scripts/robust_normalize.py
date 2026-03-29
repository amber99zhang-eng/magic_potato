import os
import glob
from collections import deque
from PIL import Image

BRAIN_DIR = "/Users/mango/.gemini/antigravity/brain/5238657d-6ce0-47c4-a819-4404934f7410"
OUTPUT_DIR = "/Users/mango/Desktop/magic_potato/magic_potato/public/characters"
CANVAS_SIZE = 1024
TARGET_BBOX_SIZE = 800

mbti_types = [
    'intj', 'intp', 'entj', 'entp',
    'infj', 'infp', 'enfj', 'enfp',
    'istj', 'isfj', 'estj', 'esfj',
    'istp', 'isfp', 'estp', 'esfp',
]

def remove_background_gradient(img):
    img = img.convert("RGBA")
    width, height = img.size
    pixels = img.load()
    
    mask = [[False]*width for _ in range(height)]
    queue = deque()
    
    for x in range(width):
        for y in [0, height-1]:
            bg_r, bg_g, bg_b, _ = pixels[x, y]
            if bg_r > 120 and bg_g > 120 and bg_b > 120:
                mask[y][x] = True
                queue.append((x, y))
            
    for y in range(height):
        for x in [0, width-1]:
            if not mask[y][x]:
                bg_r, bg_g, bg_b, _ = pixels[x, y]
                if bg_r > 120 and bg_g > 120 and bg_b > 120:
                    mask[y][x] = True
                    queue.append((x, y))
                
    while queue:
        cx, cy = queue.popleft()
        r1, g1, b1, _ = pixels[cx, cy]
        
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height and not mask[ny][nx]:
                r2, g2, b2, _ = pixels[nx, ny]
                diff = max(abs(r1-r2), abs(g1-g2), abs(b1-b2))
                # Safe guard: smooth gradient (diff < 30) AND remains lightly colored (>100)
                if diff < 30 and r2 > 100 and g2 > 100 and b2 > 100:
                    mask[ny][nx] = True
                    queue.append((nx, ny))
                    
    for y in range(height):
        for x in range(width):
            if mask[y][x]:
                pixels[x, y] = (0, 0, 0, 0)
                
    return img

def process(mbti):
    pattern = os.path.join(BRAIN_DIR, f"{mbti}_avatar_*.png")
    matches = glob.glob(pattern)
    if not matches: 
        print(f"Skipping {mbti.upper()}: not found in brain.")
        return False
        
    src_path = sorted(matches)[-1]
    out_path = os.path.join(OUTPUT_DIR, f"{mbti}.png")
    
    img = Image.open(src_path)
    img_no_bg = remove_background_gradient(img)
    
    bbox = img_no_bg.getbbox()
    if not bbox: 
        print(f"Failed {mbti.upper()}: Empty bbox.")
        return False
    
    cropped = img_no_bg.crop(bbox)
    cw, ch = cropped.size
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
    print(f"[{mbti.upper()}] Processed! cropped_size={cw}x{ch}")
    return True

success = 0
for mbti in mbti_types:
    if process(mbti): success += 1
    
print(f"Done! {success}/16 normalized.")
