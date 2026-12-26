"""Draw the cover from the eight public First Light shot maps. Python 3.10+."""
import argparse
import hashlib
import json
from math import cos, sin, pi, sqrt
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIGEST = "c316ad5797c6db22cdf7e97554b9721ff063848a56ea3bc4972f5bb39fbcf751"
INK = "#0a0e18"
PALETTE = ["#8385ff", "#a098ff", "#b7beff", "#99cfff", "#aae5ff", "#f0e9d7", "#ffbf7b", "#ff7d50"]
DEFS = """
<defs>
  <linearGradient id="track" x1="0" y1=".1" x2=".9" y2=".85">
    <stop stop-color="#6867ff"/><stop offset=".32" stop-color="#bab1ff"/>
    <stop offset=".58" stop-color="#ddfeff"/><stop offset=".82" stop-color="#96c6ff"/>
    <stop offset="1" stop-color="#ff865b"/>
  </linearGradient>
  <radialGradient id="shade">
    <stop stop-color="#6555e8" stop-opacity=".2"/><stop offset=".7" stop-color="#697eff" stop-opacity=".09"/>
    <stop offset="1" stop-color="#7892ec" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="flame"><stop stop-color="#ffa574" stop-opacity=".38"/><stop offset="1" stop-color="#fa8a63" stop-opacity="0"/></radialGradient>
</defs>"""
KEY = 'font-family="ui-monospace, SFMono-Regular, Consolas, monospace"'
PAPER = '#f1f1eb'


def point(u, s):
    # Fraction of running time runs once around a half-twisted band.
    t = u * 2 * pi - .51
    a = t / 2 + .36
    radius = 183 + 84 * s * cos(a)
    x, y, z = radius * cos(t), radius * sin(t), s * 104 * sin(a)
    y, z = y * .63 + z * .7766, -y * .7766 + .63 * z
    k = 970 / (970-z)
    return 336+k*(x*.880+y*.475), 247+k*(y*.880-x*.475), z


def path(points):
    return "M" + " ".join(f"{x:.1f},{y:.1f}" for x,y,z in points)


def plate(books):
    out = [
        '<ellipse cx="326" cy="241" rx="333" ry="302" fill="url(#shade)"/>',
        '<g fill="none" stroke="#7a92bb" stroke-opacity=".29" stroke-width=".85">',
        '<path d="M7 246H666M336 9V492" stroke-dasharray="3 6"/>',
        '<circle cx="336" cy="246" r="218"/>',
        '<circle cx="336" cy="246" r="194" stroke-dasharray="2 5"/>',
        '<path d="M330 246h12M336 240v12" stroke="#e4e4ff"/>',
        '</g>',
    ]
    for i in range(144):
        a = i * pi/72
        r = 218
        l = 10 if i % 9 == 0 else 4 if i%3 == 0 else 2
        out.append(f'<path d="M{336+r*cos(a):.1f},{246+r*sin(a):.1f}l{l*cos(a):.1f} {l*sin(a):.1f}" stroke="#7f95ba" opacity=".58"/>')
    # Render a wire surface in distant-to-near order. Lines are guides.
    pieces = []
    for j in range(47):
        s = j/23-1
        for segment in range(4):
            q = [point((i/40+segment)/4, s) for i in range(41)]
            z = sum(p[2] for p in q)/len(q)
            width = 1.3 if j in (0,46) else .73
            pieces.append((z, f'<path d="{path(q)}" opacity="{max(.11,.36+z/720):.2f}" stroke-width="{width}"/>'))
    for j in range(76):
        q=[point(j/76, s) for s in (-1,1)]
        pieces.append((q[0][2],f'<path d="{path(q)}" opacity=".12" stroke-width=".75"/>'))
    out.append('<g stroke="url(#track)" fill="none">')
    out.extend(svg for _, svg in sorted(pieces))
    out.append("</g>")
    # Each edition has its own track. Points record actual starts at f/end.
    dots = []
    for i,(name,book) in enumerate(books.items()):
        s = i/3.5-1
        color = PALETTE[i]
        starts = book["starts"]
        for j,f in enumerate(starts):
            x,y,z = point(f / book["end"], s)
            duration = (starts[j+1] if j+1<len(starts) else book["end"])-f
            size = min(3.3, .92 + .83*sqrt(duration/book["fps"]))
            fg = '#fff1cc' if i==7 and j==0 else color
            dots.append((z,f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{size:.1f}" fill="{fg}" opacity="{min(1,.79+z/770):.2f}"/>'))
    out.append('<g id="shot-starts">')
    out.extend(svg for _, svg in sorted(dots))
    out.append('</g>')
    x,y,_ = point(191/ books['Likeness']['end'],(list(books).index('Likeness')/3.5)-1)
    out.extend([
        f'<circle cx="{x:.1f}" cy="{y:.1f}" r="55" fill="url(#flame)"/>',
        f'<g transform="translate({x:.1f} {y:.1f})" fill="none" stroke="#ffb681">',
        '<circle r="10" fill="#291a1b"/><circle r="4.5" fill="#ff9955"/>',
        '<path d="M9 -6l70 -74h58" stroke-width="1.2"/>',
        f'<text {KEY} stroke="none" x="80" y="-89" font-size="16" fill="#ffbf8b">F 191</text></g>',
    ])
    return '<g transform="translate(17 20) scale(.95)">\n' + "\n".join(out) + "\n</g>"


def document(width, height, title, desc, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">\n'
            f'<title id="title">{title}</title>\n<desc id="desc">{desc}</desc>{DEFS}\n{body}\n</svg>\n')


def draw(cuts):
    raw = cuts.read_bytes().replace(b"\r\n", b"\n")
    if hashlib.sha256(raw).hexdigest() != DIGEST:
        raise ValueError("Expected First Light cuts.json at ef2106c. Check the edition before redrawing.")
    books = json.loads(raw)
    desc = "Each point marks the beginning of a shot in one of eight films. Frame 191 of Likeness is highlighted."
    data = plate(books)
    diagram = document(684, 500, "First Light",desc,data)
    body = f'''<rect width="1240" height="500" fill="{INK}"/>
<path d="M52 82h516M52 438h516" stroke="#394359"/>
<g fill="none" stroke="#ffad78" stroke-width="2.5">
<path d="M54 57L66 34 78 57 90 34 M63 57L75 34 87 57 99 34"/></g>
<g {KEY} font-size="16" letter-spacing="2" fill="#bcc4d7">
<text x="119" y="51">INDEPENDENT STUDIO</text>
<text x="54" y="472">FIRST LIGHT</text>
<text x="568" y="472" text-anchor="end">08 FILMS  /  422 SHOTS</text></g>
<g fill="{PAPER}">
<text font-family="Helvetica Neue,Arial,sans-serif" font-weight="600" x="46" y="211" letter-spacing="-8" font-size="145">Nexum</text>
<text font-family="Georgia,Times New Roman,serif" font-style="italic" x="44" y="332" letter-spacing="-6" font-size="156">Corpus</text>
<text font-family="Helvetica Neue,Arial,sans-serif" fill="#d3d9e9" x="54" y="407" font-size="26" letter-spacing="-.4">Code, cinema and machine judgment</text>
</g>
<g transform="translate(542,0)">{data}</g>'''
    cover = document(1240, 500, "Nexum Corpus", desc, body)
    return {"public/plate.svg": diagram, "nexum-hero.svg": cover}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("cuts", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    for filename, svg in draw(args.cuts).items():
        target = ROOT / filename
        if args.check:
            if target.read_text(encoding="utf-8") != svg:
                parser.error(f"Cover differs at {filename}")
        else:
            target.write_bytes(svg.encode("utf-8"))
        print(filename, len(svg), "characters")
