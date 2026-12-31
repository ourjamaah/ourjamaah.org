"""The story picture (9:16) that a guest posts after paying: a ticket that says "I'm going".

The confirmation email attaches it and /thanks/ shows it (src/pages/im-going-put-ai-to-work.png.ts), so deploy after a change.
The same picture goes to every guest: no names, no order numbers. There is a link in place of a QR code,
because people see a story on the phone they would scan with.

Run from the repo root (same needs as build.py):
  uv run --with segno --with zxing-cpp --with pillow python apps/events/flyers/attending.py
"""

from build import CREAM, GOLD, NAVY, OUT, SHORT_URL, TMP, edge, font_face, logo, wait_for
from concepts import BLUE, RUST, TEAL, icon
from PIL import Image

# Copy. Facts match src/data/event.ts.
GAINS = [
    ("robot", BLUE, "My own AI agent"),
    ("browser", TEAL, "My own website, online"),
    ("list-checks", RUST, "A plan for my own task"),
]

# Text stays between 14% from the top (358 px) and 20% from the bottom (2048 px).
CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1440px;height:2560px;overflow:hidden}
body{position:relative;font-family:Figtree;font-feature-settings:"tnum"}
h1,h2,.big{font-family:Nunito;font-weight:800;letter-spacing:-.025em}
.logo{display:block;height:64px;width:auto;align-self:flex-start}
.icon{display:block;fill:currentColor}
ul{list-style:none}
.link{position:absolute;left:96px;right:96px;text-align:center;font-size:44px;line-height:56px;font-weight:600}
.link b{display:block;font-family:Nunito;font-weight:800;font-size:76px;line-height:88px}
"""


def ticket():
    # The two notches are cut out of the ticket itself, so the ground shows through.
    tear = 1096
    css = f"""
body{{background:{GOLD};color:{NAVY}}}
.ticket{{position:absolute;left:96px;top:376px;width:1248px;height:1464px;border-radius:48px;overflow:hidden;background:linear-gradient({NAVY} {tear}px,{CREAM} {tear}px);
-webkit-mask:radial-gradient(circle 44px at 0 {tear}px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 44px at 100% {tear}px,#0000 98%,#000) right/51% 100% no-repeat}}
.top{{height:{tear}px;padding:72px 80px;color:{CREAM};display:flex;flex-direction:column}}
h1{{font-size:240px;line-height:232px;margin:40px 0 40px -10px}}
h2{{font-size:88px;line-height:96px}}
.what{{font-size:44px;line-height:56px;color:#e4dccb;margin-top:8px}}
ul{{margin-top:auto;display:grid;gap:24px}}
li{{display:flex;align-items:center;gap:32px;font-size:56px;line-height:64px;font-weight:700}}
.disc{{width:104px;height:104px;padding:22px;border-radius:50%;background:var(--c);color:#fff;flex:none}}
.stub{{height:{1464 - tear}px;padding:0 80px;display:grid;grid-template-columns:auto 1fr;gap:64px;align-items:center;border-top:6px dashed {NAVY}}}
.day{{text-align:center;font-size:44px;line-height:52px;font-weight:700}}
.day .big{{display:block;font-size:208px;line-height:176px}}
.place{{font-size:48px;line-height:64px}}
.link{{top:1880px}}
"""
    gains = "".join(f'<li style="--c:{c}"><span class="disc">{icon(i)}</span>{t}</li>' for i, c, t in GAINS)
    return css, f"""<div class="ticket"><div class="top">{logo("reverse")}<h1>I’m going.</h1>
<h2>Put AI to Work</h2><p class="what">A hands-on workshop. I’m leaving with:</p><ul>{gains}</ul></div>
<div class="stub"><p class="day">January<span class="big">30</span></p>
<p class="place"><b>Saturday, 10 AM to 1:30 PM</b><br>Bayaan Academy<br>Temple Terrace</p></div></div>
<p class="link">Come with me<b>{SHORT_URL}</b></p>"""


def build():
    css, body = ticket()
    name = "attending-ticket-story"
    html, png = TMP / f"{name}.html", OUT / f"{name}.png"
    html.write_text(
        f"<!doctype html><html lang='en'><head><meta charset='utf-8'><style>{font_face()}{CSS}{css}</style></head><body>{body}</body></html>",
        encoding="utf-8",
    )
    png.unlink(missing_ok=True)
    edge([f"--screenshot={png}", "--window-size=1440,2560", "--force-device-scale-factor=1", html.as_uri()])
    wait_for(png)
    assert Image.open(png).size == (1440, 2560)
    return png.name


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    TMP.mkdir(exist_ok=True)
    print("built:", build())
