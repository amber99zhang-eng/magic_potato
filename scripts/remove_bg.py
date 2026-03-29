"""
Remove white background from character avatar PNGs and make them transparent.
Uses a flood-fill approach from corners to remove the white background,
then applies edge smoothing to avoid harsh cutoffs.
"""

import os
from PIL import Image

CHARACTERS_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'characters')

# Threshold: pixels with R,G,B all above this value are considered "white-ish"
WHITE_THRESHOLD = 230
# Edge feathering radius for smooth transitions
FEATHER_RADIUS = 2


def is_white_ish(r, g, b, threshold=WHITE_THRESHOLD):
    """Check if a pixel is close to white."""
    return r >= threshold and g >= threshold and b >= threshold


def remove_white_background(image_path, output_path):
    """Remove white background using flood fill from image edges."""
    img = Image.open(image_path).convert('RGBA')
    pixels = img.load()
    width, height = img.size

    # Create a mask: True = should become transparent
    mask = [[False] * width for _ in range(height)]

    # BFS flood fill from all edge pixels that are white-ish
    from collections import deque
    queue = deque()

    # Seed from all 4 edges
    for x in range(width):
        for y in [0, height - 1]:
            r, g, b, a = pixels[x, y]
            if is_white_ish(r, g, b):
                mask[y][x] = True
                queue.append((x, y))

    for y in range(height):
        for x in [0, width - 1]:
            r, g, b, a = pixels[x, y]
            if is_white_ish(r, g, b):
                mask[y][x] = True
                queue.append((x, y))

    # Flood fill
    while queue:
        cx, cy = queue.popleft()
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height and not mask[ny][nx]:
                r, g, b, a = pixels[nx, ny]
                if is_white_ish(r, g, b):
                    mask[ny][nx] = True
                    queue.append((nx, ny))

    # Also handle light gray / near-white pixels near the edges of the character
    # by checking slightly lower threshold for pixels adjacent to already-transparent ones
    EDGE_THRESHOLD = 210
    queue2 = deque()
    for y in range(height):
        for x in range(width):
            if mask[y][x]:
                for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < width and 0 <= ny < height and not mask[ny][nx]:
                        r, g, b, a = pixels[nx, ny]
                        if r >= EDGE_THRESHOLD and g >= EDGE_THRESHOLD and b >= EDGE_THRESHOLD:
                            mask[ny][nx] = True
                            queue2.append((nx, ny))

    while queue2:
        cx, cy = queue2.popleft()
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height and not mask[ny][nx]:
                r, g, b, a = pixels[nx, ny]
                if r >= EDGE_THRESHOLD and g >= EDGE_THRESHOLD and b >= EDGE_THRESHOLD:
                    mask[ny][nx] = True
                    queue2.append((nx, ny))

    # Apply transparency with edge feathering
    for y in range(height):
        for x in range(width):
            if mask[y][x]:
                pixels[x, y] = (pixels[x, y][0], pixels[x, y][1], pixels[x, y][2], 0)
            else:
                # Check if this pixel is near a transparent pixel for feathering
                min_dist = FEATHER_RADIUS + 1
                for dy in range(-FEATHER_RADIUS, FEATHER_RADIUS + 1):
                    for dx in range(-FEATHER_RADIUS, FEATHER_RADIUS + 1):
                        ny, nx = y + dy, x + dx
                        if 0 <= nx < width and 0 <= ny < height and mask[ny][nx]:
                            dist = abs(dx) + abs(dy)
                            min_dist = min(min_dist, dist)
                if min_dist <= FEATHER_RADIUS:
                    # Partially transparent at the edge
                    alpha = int(255 * (min_dist / (FEATHER_RADIUS + 1)))
                    r, g, b, a = pixels[x, y]
                    pixels[x, y] = (r, g, b, alpha)

    img.save(output_path, 'PNG')
    print(f"  ✅ Processed: {os.path.basename(output_path)}")


def main():
    characters_dir = os.path.abspath(CHARACTERS_DIR)
    print(f"Processing images in: {characters_dir}")
    print(f"White threshold: {WHITE_THRESHOLD}, Edge threshold: 210")
    print()

    mbti_types = [
        'intj', 'intp', 'entj', 'entp',
        'infj', 'infp', 'enfj', 'enfp',
        'istj', 'isfj', 'estj', 'esfj',
        'istp', 'isfp', 'estp', 'esfp',
    ]

    processed = 0
    for mbti in mbti_types:
        input_path = os.path.join(characters_dir, f'{mbti}.png')
        if os.path.exists(input_path):
            remove_white_background(input_path, input_path)  # overwrite in place
            processed += 1
        else:
            print(f"  ⚠️  Not found: {mbti}.png")

    print(f"\nDone! Processed {processed} images.")


if __name__ == '__main__':
    main()
