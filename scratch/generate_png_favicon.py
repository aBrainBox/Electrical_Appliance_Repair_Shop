import sys
import subprocess
import os

try:
    from PIL import Image, ImageDraw
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow"])
    from PIL import Image, ImageDraw

# Create the output directory if it doesn't exist
os.makedirs("assets/images/icons", exist_ok=True)

# Create a 32x32 image with RGBA
img = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Draw rounded rectangle with gradient
# Gradient from (0, 102, 255) to (255, 94, 20)
for y in range(32):
    for x in range(32):
        # Check if inside rounded rect of size 32x32 with corner radius 8
        is_inside = True
        r = 8
        if x < r and y < r and (x - r)**2 + (y - r)**2 > r**2:
            is_inside = False
        elif x > 32 - r and y < r and (x - (32 - r))**2 + (y - r)**2 > r**2:
            is_inside = False
        elif x < r and y > 32 - r and (x - r)**2 + (y - (32 - r))**2 > r**2:
            is_inside = False
        elif x > 32 - r and y > 32 - r and (x - (32 - r))**2 + (y - (32 - r))**2 > r**2:
            is_inside = False
        
        if is_inside:
            # Gradient factor (diagonal gradient)
            t = (x + y) / 64.0
            r_val = int(0 * (1 - t) + 255 * t)
            g_val = int(102 * (1 - t) + 94 * t)
            b_val = int(255 * (1 - t) + 20 * t)
            img.putpixel((x, y), (r_val, g_val, b_val, 255))

# Draw lightning bolt polygon in 32x32 directly
points = [(18, 5), (10, 16), (15, 16), (14, 27), (22, 14), (17, 14)]
draw.polygon(points, fill=(255, 255, 255, 255))

# Outline it for thickness and smoother appearance
draw.line(points + [points[0]], fill=(255, 255, 255, 255), width=2)

img.save("assets/images/icons/favicon.png")
img.save("assets/images/favicon.png")
print("PNG Favicons successfully generated at assets/images/icons/favicon.png and assets/images/favicon.png")
