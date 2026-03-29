import os
from PIL import Image

CHARACTERS_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'characters')

for mbti in ['intj', 'entp', 'infj', 'isfj', 'esfp']:
    path = os.path.join(CHARACTERS_DIR, f'{mbti}.png')
    if os.path.exists(path):
        img = Image.open(path).convert('RGBA')
        pixels = img.load()
        width, height = img.size
        print(f"{mbti.upper()} Corners:")
        print("TL:", pixels[0, 0])
        print("TR:", pixels[width-1, 0])
        print("BL:", pixels[0, height-1])
        print("BR:", pixels[width-1, height-1])
        print()
