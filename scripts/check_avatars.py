import os
from PIL import Image

CHARACTERS_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'characters')

mbti_types = [
    'intj', 'intp', 'entj', 'entp',
    'infj', 'infp', 'enfj', 'enfp',
    'istj', 'isfj', 'estj', 'esfj',
    'istp', 'isfp', 'estp', 'esfp',
]

print("Analyzing Character Avatars...")
print(f"{'Type':<6} | {'Size':<10} | {'Transparent corners?':<20} | {'BBox Size (W x H)':<15}")
print("-" * 60)

for mbti in mbti_types:
    path = os.path.join(CHARACTERS_DIR, f'{mbti}.png')
    if not os.path.exists(path):
        print(f"{mbti:<6} | MISSING")
        continue
        
    img = Image.open(path).convert('RGBA')
    width, height = img.size
    
    # Check 4 corners for transparency
    pixels = img.load()
    corners = [
        pixels[0, 0],
        pixels[width-1, 0],
        pixels[0, height-1],
        pixels[width-1, height-1]
    ]
    
    is_transparent = all(p[3] == 0 for p in corners)
    
    # Find bounding box
    bbox = img.getbbox() # Returns (left, upper, right, lower) of non-zero alpha
    bbox_str = "None"
    if bbox:
        bw = bbox[2] - bbox[0]
        bh = bbox[3] - bbox[1]
        bbox_str = f"{bw} x {bh}"
        
    print(f"{mbti.upper():<6} | {width}x{height} | {str(is_transparent):<20} | {bbox_str:<15}")
