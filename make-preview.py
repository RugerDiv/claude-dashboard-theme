from PIL import Image, ImageDraw, ImageFont

W, H = 1400, 760
FONT = r"C:\Windows\Fonts\segoeuib.ttf"
MONO = r"C:\Windows\Fonts\consola.ttf"

themes = [
    ("BLACK HOLE", "#050304", "#ff9f35"),
    ("NEBULA", "#08051d", "#9d78ff"),
    ("SYNTHWAVE", "#0c0220", "#ff55a9"),
    ("AURORA", "#031219", "#45edbf"),
    ("MATRIX", "#000a03", "#00ef82"),
    ("LUNAR", "#090d20", "#cad6ff"),
]

img = Image.new("RGB", (W, H), "#09090d")
draw = ImageDraw.Draw(img)
draw.text((64, 52), "CLAUDE DASHBOARD THEME", font=ImageFont.truetype(MONO, 21), fill="#8d8a99")
draw.text((64, 91), "Pick a look. Keep the workflow.", font=ImageFont.truetype(FONT, 48), fill="#f5f3f7")

card_w, card_h = 400, 255
gap_x, gap_y = 28, 28
start_x, start_y = 64, 190

for i, (name, bg, accent) in enumerate(themes):
    row, col = divmod(i, 3)
    x = start_x + col * (card_w + gap_x)
    y = start_y + row * (card_h + gap_y)
    draw.rounded_rectangle((x, y, x + card_w, y + card_h), radius=22, fill="#16161d", outline="#32313d", width=2)
    draw.rounded_rectangle((x + 14, y + 14, x + card_w - 14, y + 156), radius=14, fill=bg)
    draw.ellipse((x + 278, y + 50, x + 360, y + 132), fill=accent)
    draw.rounded_rectangle((x + 42, y + 46, x + 200, y + 54), radius=4, fill=accent)
    draw.rounded_rectangle((x + 42, y + 74, x + 250, y + 82), radius=4, fill="#ffffff" if bg != "#f4efe4" else "#231d16")
    draw.rounded_rectangle((x + 42, y + 98, x + 184, y + 106), radius=4, fill="#777381")
    draw.text((x + 18, y + 179), name, font=ImageFont.truetype(FONT, 24), fill="#f5f3f7")
    draw.text((x + 18, y + 214), "DARK" if bg != "#f4efe4" else "LIGHT", font=ImageFont.truetype(MONO, 15), fill="#918e9d")

img.save("assets/theme-preview.png", optimize=True)
