"""4/4 — assembla favicon.ico da tessere che sono disegni diversi.

Pillow, salvando più misure in un ICO, ricampiona **una sola** immagine.
Qui i 16 px sono un disegno a parte — bianco su blu — quindi il contenitore
va scritto a mano. Il formato lo consente: ogni tessera è un PNG indipendente.
"""
import io
import struct
from PIL import Image

colore = Image.open("fav/colore-384.png").convert("RGBA")
tiles = {16: Image.open("fav/favicon-16.png").convert("RGBA")}
for s in (32, 48):
    tiles[s] = colore.resize((s, s), Image.LANCZOS)

entries, blobs, offset = [], [], 6 + 16 * len(tiles)
for s in sorted(tiles):
    buf = io.BytesIO()
    tiles[s].save(buf, "PNG")
    data = buf.getvalue()
    entries.append(struct.pack("<BBBBHHII", s % 256, s % 256, 0, 0, 1, 32, len(data), offset))
    blobs.append(data)
    offset += len(data)

with open("fav/favicon.ico", "wb") as fh:
    fh.write(struct.pack("<HHH", 0, 1, len(tiles)) + b"".join(entries) + b"".join(blobs))

ico = Image.open("fav/favicon.ico")
print("fav/favicon.ico scritto, misure:", sorted(ico.ico.sizes()))
