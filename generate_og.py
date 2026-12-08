from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
img = Image.new('RGB', (W, H), (11, 27, 61))
d = ImageDraw.Draw(img)

# subtle grid lines
for x in range(0, W, 60):
    d.line([(x, 0), (x, H)], fill=(23, 42, 82), width=1)
for y in range(0, H, 60):
    d.line([(0, y), (W, y)], fill=(23, 42, 82), width=1)

# accent bars
d.rectangle([0, 0, 10, H], fill=(249, 115, 22))
d.rectangle([40, 470, 660, 480], fill=(249, 115, 22))

def font(size):
    candidates = [
        'C:/Windows/Fonts/arialbd.ttf',
        'C:/Windows/Fonts/arial.ttf',
        'C:/Windows/Fonts/segoeuib.ttf',
    ]
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

# headline
try:
    f_head = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 84)
except Exception:
    f_head = font(84)
d.text((40, 120), 'MTB LIFTS', fill=(255, 255, 255), font=f_head)

f_sub = font(40)
d.text((40, 260), 'PRIVATE LIMITED', fill=(125, 211, 252), font=f_sub)

f_tag = font(34)
d.text((40, 520), 'Safe  ·  Reliable  ·  Future-ready elevator solutions', fill=(203, 213, 225), font=f_tag)

img.save('public/images/og-image.png', optimize=True)
print('og-image.png generated')
