"""Build the Put AI to Work flyers: a letter PDF for printing, a 4:5 post and a 9:16 story.

Run from the repo root:
  uv run --with segno --with zxing-cpp --with pillow python apps/events/flyers/build.py

Needs Playwright's Chromium headless shell, pdftoppm (print preview) and the brand repo at ../brand.
Copy comes from src/data/event.ts; change it there first, then here.
"""

import base64
import subprocess
import tempfile
import time
from pathlib import Path

import segno
import zxingcpp
from PIL import Image

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
BRAND = (REPO.parent / "brand").resolve()
OUT = HERE / "exports"
TMP = HERE / ".build"
# Playwright's headless shell, not Edge: each Edge launch can log a failed Windows sign-in.
EDGE = str(max(Path.home().glob("AppData/Local/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell.exe")))

NAVY, CREAM, GOLD, WHITE = "#1f3461", "#fdf9ef", "#c8963e", "#ffffff"
SHORT_URL = "go.ourjamaah.org/ai"

# Copy: kept short so it reads from across a room. Facts match src/data/event.ts.
HOOK = "Stuck at just chatting with ChatGPT?"
TITLE = ["Put AI", "to Work"]
SUB = "A hands-on workshop. Bring your laptop, leave with your own AI assistant set up."
LEAVE = "You leave with your own AI agent installed, your own website live online, and a plan to automate one real task."
DETAILS = [
    ("When", "Saturday, January 30 · 10 AM to 1:30 PM"),
    ("Lunch", "Free halal lunch at 1:30 PM, after the workshop"),
    ("Where", "Bayaan Academy, Temple Terrace"),
    ("Cost", "$15 · only 20 seats · free seat if you ask"),
    ("Bring", "Windows or Mac laptop · paid AI plan, about $20"),
]
WELCOME = "Brothers and sisters welcome, with separate seating. Dhuhr at 12:40."
RUNGS = [
    ["Chat"],
    ["Make things", "in chat"],
    ["An agent on", "your computer"],
    ["Put it online", "yourself"],
    ["Let it run", "without you"],
]
GOAL = 3  # index of the rung everyone reaches by the end of the day


def font_face():
    faces = []
    for family, file in (("Nunito", "Nunito.ttf"), ("Figtree", "Figtree.ttf")):
        data = base64.b64encode((BRAND / "fonts" / file).read_bytes()).decode()
        faces.append(
            f"@font-face{{font-family:{family};src:url(data:font/ttf;base64,{data}) format('truetype');font-weight:100 1000}}"
        )
    return "".join(faces)


def logo(variant):
    svg = (BRAND / "dist" / f"logo-horizontal-{variant}.svg").read_text(encoding="utf-8")
    return svg.replace("<svg ", '<svg class="logo" ', 1)


def qr_svg(dark, light):
    # Level M survives a scuffed or photocopied print; the short link keeps the code small.
    qr = segno.make(f"https://{SHORT_URL}", error="m", micro=False)
    svg = qr.svg_inline(scale=10, border=4, dark=dark, light=light, omitsize=True)
    return svg.replace("<svg ", '<svg class="qr" ', 1)


def ladder(stroke, fill, text, goal_fill, goal_text, note):
    """Five rising steps, the goal rung filled gold. 1000 × 400 units."""
    w, gap, base, step = 184, 20, 150, 50
    parts = []
    for i, lines in enumerate(RUNGS):
        h = base + step * i
        x, y = i * (w + gap), 400 - h
        goal = i == GOAL
        parts.append(
            f'<rect x="{x + 1.5}" y="{y + 1.5}" width="{w - 3}" height="{h - 3}" rx="14" '
            f'fill="{goal_fill if goal else fill}" stroke="{goal_fill if goal else stroke}" stroke-width="3"/>'
        )
        tcol = goal_text if goal else text
        parts.append(
            f'<text x="{x + 16}" y="{y + 34}" font-family="Nunito" font-weight="800" font-size="20" fill="{tcol}" opacity=".75">{i + 1}</text>'
        )
        for j, line in enumerate(lines):
            parts.append(
                f'<text x="{x + 16}" y="{y + 64 + j * 26}" font-family="Figtree" font-weight="700" font-size="22" fill="{tcol}">{line}</text>'
            )
    gx = GOAL * (w + gap) + w / 2
    gy = 400 - (base + step * GOAL)
    parts.append(
        f'<text x="{gx}" y="{gy - 26}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="24" fill="{note}">You, by 1:30</text>'
        f'<path d="M{gx - 9} {gy - 16} h18 l-9 11 z" fill="{goal_fill}"/>'
    )
    return f'<svg class="ladder" viewBox="0 -10 1000 410" xmlns="http://www.w3.org/2000/svg">{"".join(parts)}</svg>'


def details_html():
    rows = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in DETAILS)
    return f"<dl>{rows}</dl>"


BASE_CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{position:relative;background:var(--bg);color:var(--fg);font-family:Figtree;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.abs{position:absolute;left:var(--mx);right:var(--mx)}
h1{font-family:Nunito;font-weight:800;letter-spacing:-.02em}
.hook,.sub,.leave,dl,.welcome,.cta{font-feature-settings:"tnum"}
dl{display:grid;grid-template-columns:auto 1fr}
dt{font-weight:700}
.logo,.qr,.ladder{display:block}
"""


def page(css, body):
    return f"<!doctype html><html><head><meta charset='utf-8'><style>{font_face()}{BASE_CSS}{css}</style></head><body>{body}</body></html>"


def letter():
    """US Letter, 612 × 792 pt. 9 pt baseline unit; margins 54 pt sides and head, 72 pt foot."""
    css = """
@page{size:8.5in 11in;margin:0}
:root{--w:8.5in;--h:11in;--mx:54pt;--bg:#fff;--fg:#1f3461}
.logo{position:absolute;left:54pt;top:54pt;height:27pt;width:auto}
.hook{top:117pt;font-size:20pt;line-height:27pt;font-weight:600}
h1{top:144pt;font-size:86pt;line-height:81pt}
.sub{top:315pt;font-size:18pt;line-height:27pt;max-width:440pt}
.ladder{position:absolute;left:54pt;top:378pt;width:504pt}
.leave{top:585pt;font-size:13pt;line-height:18pt;max-width:330pt}
dl{position:absolute;left:54pt;top:639pt;width:372pt;column-gap:12pt;font-size:13pt;line-height:18pt}
.welcome{position:absolute;left:54pt;top:738pt;width:384pt;font-size:11pt;line-height:18pt}
.qr{position:absolute;right:54pt;top:621pt;width:108pt;height:108pt}
.cta{position:absolute;right:54pt;top:603pt;width:108pt;font-size:11pt;line-height:18pt;font-weight:700;text-align:center}
.url{position:absolute;right:30pt;top:738pt;width:156pt;font-size:11pt;line-height:18pt;font-weight:700;text-align:center}
"""
    body = (
        logo("color")
        + f'<p class="abs hook">{HOOK}</p>'
        + f'<h1 class="abs">{"<br>".join(TITLE)}</h1>'
        + f'<p class="abs sub">{SUB}</p>'
        + ladder(NAVY, WHITE, NAVY, GOLD, NAVY, NAVY)
        + f'<p class="abs leave">{LEAVE}</p>'
        + details_html()
        + f'<p class="welcome">{WELCOME}</p>'
        + '<p class="cta">Scan to reserve</p>'
        + qr_svg(NAVY, WHITE)
        + f'<p class="url">{SHORT_URL}</p>'
    )
    return page(css, body)


def social(height):
    """1440 wide; 4:5 post (1800) or 9:16 story (2560). One 1440 x 1640 layout on an 8 px unit;
    the story scales it to fit inside Instagram's safe zone (14% top, 35% bottom)."""
    mx = 96
    if height == 2560:
        top, scale = 360, 0.78  # 1640 x 0.78 = 1279 px, ends at 1639 < 1664
    else:
        top, scale = 96, 1
    css = f"""
:root{{--w:1440px;--h:{height}px;--mx:{mx}px;--bg:{NAVY};--fg:{CREAM}}}
.content{{position:absolute;left:0;top:{top}px;width:1440px;height:1640px;transform:scale({scale});transform-origin:top center}}
.logo{{position:absolute;left:{mx}px;top:0;height:64px;width:auto}}
.hook{{top:136px;font-size:48px;line-height:64px;font-weight:600;color:#e4dccb}}
h1{{top:208px;font-size:200px;line-height:184px}}
.sub{{top:600px;font-size:44px;line-height:60px;max-width:1150px;color:#e4dccb}}
.ladder{{position:absolute;left:{mx}px;top:768px;width:{1440 - 2 * mx}px}}
dl{{position:absolute;left:{mx}px;top:1320px;width:940px;column-gap:24px;font-size:34px;line-height:48px}}
dd,.welcome{{color:#e4dccb}}
.welcome{{position:absolute;left:{mx}px;top:1572px;width:960px;font-size:30px;line-height:48px}}
.qrbox{{position:absolute;right:{mx - 36}px;top:1320px;width:320px;text-align:center;font-size:30px;line-height:40px;font-weight:700}}
.qrbox .qr{{width:248px;height:auto;border-radius:16px;margin:8px auto}}
"""
    body = (
        '<div class="content">'
        + logo("reverse")
        + f'<p class="abs hook">{HOOK}</p>'
        + f'<h1 class="abs">{"<br>".join(TITLE)}</h1>'
        + f'<p class="abs sub">{SUB}</p>'
        + ladder(CREAM, NAVY, CREAM, GOLD, NAVY, GOLD)
        + details_html()
        + f'<p class="welcome">{WELCOME}</p>'
        + f'<div class="qrbox">Scan to reserve{qr_svg(NAVY, CREAM)}{SHORT_URL}</div>'
        + "</div>"
    )
    return page(css, body)


def edge(args):
    # A fresh profile each call: a reused one serves the previous render from cache.
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        subprocess.run(
            [EDGE, "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={profile}", *args],
            check=True,
            capture_output=True,
        )


def wait_for(path, timeout=30):
    """Edge can return before it has finished writing its output; wait until the file stops growing."""
    last, deadline = -1, time.time() + timeout
    while time.time() < deadline:
        size = path.stat().st_size if path.exists() else -1
        if size > 0 and size == last:
            return
        last = size
        time.sleep(0.5)
    raise TimeoutError(f"Edge did not write {path}")


def decode(png):
    found = zxingcpp.read_barcodes(Image.open(png))
    texts = [b.text for b in found]
    assert texts == [f"https://{SHORT_URL}"], f"{png.name}: QR decoded as {texts}"


def main():
    OUT.mkdir(exist_ok=True)
    for old in OUT.glob("put-ai-to-work-*"):  # concepts.py owns the workshop-* files
        old.unlink()
    TMP.mkdir(exist_ok=True)

    html = TMP / "letter.html"
    html.write_text(letter(), encoding="utf-8")
    pdf = OUT / "put-ai-to-work-flyer-letter.pdf"
    edge(["--no-pdf-header-footer", f"--print-to-pdf={pdf}", html.as_uri()])
    wait_for(pdf)
    stem = OUT / "put-ai-to-work-flyer-letter-preview"
    subprocess.run(["pdftoppm", "-png", "-r", "150", "-singlefile", str(pdf), str(stem)], check=True)
    decode(Path(f"{stem}.png"))
    pages = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    assert "Pages:           1" in pages and "612 x 792" in pages, pages

    for name, height in (("post-4x5", 1800), ("story-9x16", 2560)):
        html = TMP / f"{name}.html"
        html.write_text(social(height), encoding="utf-8")
        png = OUT / f"put-ai-to-work-{name}.png"
        edge([f"--screenshot={png}", f"--window-size=1440,{height}", "--force-device-scale-factor=1", html.as_uri()])
        wait_for(png)
        assert Image.open(png).size == (1440, height)
        decode(png)
    print("built and QR-checked:", *sorted(p.name for p in OUT.iterdir()), sep="\n  ")


if __name__ == "__main__":
    main()
