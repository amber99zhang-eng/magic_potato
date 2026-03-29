import os
import glob
from PIL import Image
from rembg import remove, new_session

BRAIN_DIR = "/Users/mango/.gemini/antigravity/brain/5238657d-6ce0-47c4-a819-4404934f7410"
OUTPUT_DIR = "/Users/mango/Desktop/magic_potato/magic_potato/public/characters"
CANVAS_SIZE = 1024
TARGET_BBOX_SIZE = 800  # ensures consistent size for all characters

mbti_types = [
    'intj', 'intp', 'entj', 'entp',
    'infj', 'infp', 'enfj', 'enfp',
    'istj', 'isfj', 'estj', 'esfj',
    'istp', 'isfp', 'estp', 'esfp',
]

def process_avatar(mbti, session):
    pattern = os.path.join(BRAIN_DIR, f"{mbti}_avatar_*.png")
    matches = glob.glob(pattern)
    
    if not matches:
        print(f"[{mbti.upper()}] ERROR: Latest generated image not found.")
        return False
        
    src_path = sorted(matches)[-1]
    out_path = os.path.join(OUTPUT_DIR, f"{mbti}.png")
    
    print(f"[{mbti.upper()}] Processing {os.path.basename(src_path)}...")
    try:
        img = Image.open(src_path)
        img_no_bg = remove(img, session=session)
        
        bbox = img_no_bg.getbbox()
        if not bbox:
            print(f"[{mbti.upper()}] Warning: Empty mask. Sticking to source size.")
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
        return True
    
    except Exception as e:
        print(f"[{mbti.upper()}] Failed: {str(e)}")
        return False

def main():
    print("Loading rembg model... (may take a moment to download on first run)")
    session = new_session('u2net')
    
    success = 0
    for mbti in mbti_types:
        if process_avatar(mbti, session):
            success += 1
            
    print(f"\\nPerfectly normalized {success}/{len(mbti_types)} avatars!")

if __name__ == '__main__':
    main()
