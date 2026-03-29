import os

icons = {
    "PixelCalendar": [
        "                ",
        "  ####   ####   ",
        "  #..#   #..#   ",
        "  #..#   #..#   ",
        "################",
        "#..............#",
        "#..##########..#",
        "#..#        #..#",
        "#..#  ####  #..#",
        "#..#  ####  #..#",
        "#..#  ####  #..#",
        "#..#        #..#",
        "#..##########..#",
        "#..............#",
        "################",
        "                "
    ],
    "PixelQuestion": [
        "                ",
        "     ######     ",
        "   ##......##   ",
        "  #..........#  ",
        " #...######...# ",
        " #..##....##..# ",
        " #..#......#..# ",
        " #..#....##...# ",
        " #...####.....# ",
        "  #....##....#  ",
        "   ##......##   ",
        "     ######     ",
        "       ##       ",
        "       ##       ",
        "                ",
        "                "
    ],
    "PixelMoon": [
        "                ",
        "       ###      ",
        "     ##...##    ",
        "    #.......#   ",
        "   #....##...#  ",
        "  #....#  ####  ",
        "  #...#         ",
        "  #...#         ",
        "  #...#         ",
        "  #....#  ####  ",
        "   #....##...#  ",
        "    #.......#   ",
        "     ##...##    ",
        "       ###      ",
        "                ",
        "                "
    ],
    "PixelTest": [
        "                ",
        "     ######     ",
        "    ##....##    ",
        "#####......#####",
        "#..............#",
        "#.############.#",
        "#.#          #.#",
        "#.# ######## #.#",
        "#.#          #.#",
        "#.#  ####### #.#",
        "#.#          #.#",
        "#.# ######## #.#",
        "#.#          #.#",
        "#.############.#",
        "#..............#",
        "################"
    ]
}

def ascii_to_svg(lines):
    path_d = []
    fill_d = []
    
    for y, row in enumerate(lines):
        for x, char in enumerate(row):
            if char == '#':
                path_d.append(f"M{x} {y}h1v1h-1z")
            elif char == '.':
                fill_d.append(f"M{x} {y}h1v1h-1z")
    
    return " ".join(path_d), " ".join(fill_d)

component_code = [
    "import React from 'react';",
    "export interface PixelIconProps {",
    "  size?: number | string;",
    "  color?: string;",
    "  secondaryColor?: string;",
    "  className?: string;",
    "}",
]

for name, lines in icons.items():
    d_main, d_sec = ascii_to_svg(lines)
    
    comp = f"""
export const {name} = ({{ size = 24, color = 'currentColor', secondaryColor = 'rgba(255,255,255,0.2)', className = '' }}: PixelIconProps) => (
  <svg width={{size}} height={{size}} viewBox="0 0 16 16" className={{className}} style={{fillRule: 'evenodd', clipRule: 'evenodd'}}>
    {f'<path d="{d_sec}" fill={{secondaryColor}} />' if d_sec else ''}
    <path d="{d_main}" fill={{color}} />
  </svg>
);
"""
    component_code.append(comp)

out_path = '/Users/mango/Desktop/magic_potato/magic_potato/src/components/PixelIcons.tsx'
with open(out_path, 'w') as f:
    f.write("\n".join(component_code))

print(f"Generated {out_path}")
