"""More flyers for Put AI to Work, each as a letter PDF, a 4:5 post and a 9:16 story, a Facebook event
cover, and one picture for WhatsApp groups.

  website   what you leave with: your own site, built by an agent
  business  for people with a shop or too much to do
  beginner  answers the questions that stop people from signing up
  date      save the date: the day and what you get
  made      real things that were made by talking to AI
  mind      AI does the typing; your taste and values are the valuable part
  leave     what the $15 buys: four things people take home
  map       the morning as the map from the workshop board, with you in the middle
  whatsapp  for business owners in a group chat: big type, and a link in place of the QR code,
            because the reader is already on the phone
  seats     one picture for each count from 5 to 20 seats taken, in exports/seats/. The T3 workflow
            workshop-seats posts them. Only built when you name it.

Run from the repo root (same needs as build.py):
  uv run --with segno --with zxing-cpp --with pillow python apps/events/flyers/concepts.py [names]
"""

import base64
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from build import (
    CREAM,
    DETAILS,
    NAVY,
    OUT,
    SHORT_URL,
    TMP,
    WELCOME,
    decode,
    edge,
    font_face,
    logo,
    qr_svg,
    wait_for,
)
from PIL import Image

# Rung colours, from src/styles/event.css.
BLUE, TEAL, RUST, GREEN, VIOLET = "#2b66a8", "#11736d", "#ad4824", "#3a7630", "#6f47a6"
ROSE, GOLD = "#a02a60", "#c8963e"
MUTED = "#e4dccb"
FACTS = DETAILS
MADE_WITH = "This flyer was made with AI. Come learn how."

TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

WEBSITE = """
<div class="site">
  <p class="ask"><b>You type</b>Make a website for my bakery and put it online.</p>
  <div class="browser">
    <div class="bar"><i></i><i></i><i></i><span>my-bakery.pages.dev</span></div>
    <div class="shop">
      <div><b>Fresh bread,<br>every morning.</b><span class="btn">Order for pickup</span></div>
      <svg viewBox="0 0 420 220" aria-hidden="true">
        <rect x="30" y="70" width="360" height="150" fill="#fff"/>
        <path d="M14 26h392l14 56H0z" fill="#ad4824"/>
        <path d="M70 26h56l-6 56H60zM182 26h56v56h-56zM294 26h56l10 56h-60z" fill="#e8bda9"/>
        <rect x="54" y="104" width="196" height="84" rx="6" fill="#dbe6f2"/>
        <path d="M74 188c0-46 66-46 66 0zM150 188c0-46 66-46 66 0z" fill="#c8963e"/>
        <rect x="282" y="104" width="78" height="116" rx="6" fill="#1f3461"/><circle cx="346" cy="164" r="5" fill="#c8963e"/>
      </svg>
    </div>
  </div>
</div>"""


def rows(items):
    return (
        '<ul class="tasks">'
        + "".join(f'<li style="--c:{c}"><span class="tick">{TICK}</span>{t}</li>' for t, c in items)
        + "</ul>"
    )


def chat(pairs):
    return (
        '<div class="chat">' + "".join(f'<p class="q">{q}</p><p class="a">{a}</p>' for q, a in pairs) + "</div>"
    )


HERE = Path(__file__).resolve().parent


def icon(name):
    """A Phosphor icon (MIT, see icons/LICENSE) in the colour of the text around it."""
    return (HERE / "icons" / f"{name}.svg").read_text(encoding="utf-8").replace("<svg ", '<svg class="icon" ', 1)


def pictures(items):
    out = ""
    for name, caption in items:
        data = base64.b64encode((HERE.parent / "src/assets/examples" / f"{name}.png").read_bytes()).decode()
        out += f'<figure><img src="data:image/png;base64,{data}" alt=""><figcaption>{caption}</figcaption></figure>'
    return f'<div class="made-grid">{out}</div>'


def halves(sides):
    out = ""
    for color, pic, who, lines in sides:
        points = "".join(f"<li>{line}</li>" for line in lines)
        out += f'<div style="--c:{color}"><span class="disc">{icon(pic)}</span><h2>{who}</h2><ul>{points}</ul></div>'
    return f'<div class="halves">{out}</div>'


DATE = f"""
<div class="date">
  <div class="leaf"><b>January</b><i>30</i><span>Saturday</span></div>
  <ul>
    <li>{icon("robot")}Your own AI agent, set up</li>
    <li>{icon("browser")}Your own website, online</li>
    <li>{icon("list-checks")}A plan for your own task</li>
  </ul>
</div>"""

def gets(items):
    """What people take home: a big icon, the thing, and what it means in one line."""
    return (
        '<ul class="gets">'
        + "".join(
            f'<li style="--c:{c}"><span class="disc">{icon(pic)}</span><div><b>{what}</b>{why}</div></li>'
            for pic, c, what, why in items
        )
        + "</ul>"
    )


def board_map():
    """The workshop board's map, cut to three lines a branch so a phone can show it."""
    branches = [
        (0, VIOLET, "Think", ["Chat, agent or bot?", "Which AI is best?", "Pick one boring job"]),
        (0, BLUE, "Your agent", ["Set up on your laptop", "Give it your rules", "Sort a messy folder"]),
        (1, TEAL, "Your website", ["Plan it by talking", "Build it, change it", "Put it online"]),
        (1, RUST, "What’s next", ["Save a job as a skill", "Use it in real life", "Take your job home"]),
    ]
    cx, cy, lines, words = 624, 385, "", ""
    for n, (right, c, head, items) in enumerate(branches):
        x, y = (802 if right else 446), (10 if n % 2 == 0 else 400)
        side, anchor = (1, "start") if right else (-1, "end")
        lines += f'<path d="M{cx} {cy}Q{(cx + x) / 2} {y + 60} {x} {y + 40}V{y + 290}" fill="none" stroke="{c}" stroke-width="8"/>'
        words += f'<text x="{x + side * 34}" y="{y + 56}" text-anchor="{anchor}" class="h" fill="{c}">{head}</text>'
        for k, item in enumerate(items):
            iy = y + 130 + k * 80
            words += f'<circle cx="{x}" cy="{iy}" r="17" fill="#fff" stroke="{c}" stroke-width="8"/>'
            words += f'<text x="{x + side * 34}" y="{iy + 14}" text-anchor="{anchor}">{item}</text>'
    you = f'<circle cx="{cx}" cy="{cy}" r="128" fill="{ROSE}"/><text x="{cx}" y="{cy + 12}" text-anchor="middle" class="you">You</text><text x="{cx}" y="{cy + 58}" text-anchor="middle" class="own">Your idea</text>'
    return f'<svg class="map" viewBox="0 0 1248 740" aria-hidden="true">{lines}{you}{words}</svg>'


def seat_count(taken):
    """How full the room is: one square a seat, ticked when it is taken."""
    left = 20 - taken
    squares = "".join(f'<i class="{"taken" if n < taken else ""}">{TICK if n < taken else ""}</i>' for n in range(20))
    if left == 0:
        title, sub = ["The workshop", "is full."], "All 20 seats are taken. You can still join the waitlist."
    elif taken >= 17:
        title = [f"Only {left} seat{'s' * (left > 1)}", "left."]
        sub = f"<b>Put AI to Work</b>: {taken} of 20 seats are taken."
    else:
        title = [f"{taken} of 20 seats", "are taken."]
        sub = f"<b>Put AI to Work</b> is a hands-on workshop. {left} seats are left."
    bg = VIOLET if left == 0 else RUST if taken >= 17 else BLUE if taken >= 10 else TEAL
    return {"bg": bg, "size": 144, "title": title, "sub": sub, "visual": f'<div class="seats">{squares}</div>'}


# Copy. Facts match src/data/event.ts.
CONCEPTS = {
    "leave": {
        "bg": GREEN,
        "size": 144,
        "title": ["What you get", "for $15."],
        "sub": "<b>Put AI to Work</b> is hands-on. You do it on your own laptop.",
        "visual": gets(
            [
                ("robot", BLUE, "Your own AI agent", "Set up on your laptop, ready for real work"),
                ("browser", TEAL, "Your own website", "Online that day, with a link you can send"),
                ("chats-circle", VIOLET, "You know how to direct it", "Say what you want, check it, ask for changes"),
                ("phone-call", RUST, "Help after you go home", "One free call, up to 30 minutes, by February 13"),
            ]
        ),
    },
    "map": {
        "bg": CREAM,
        "ink": NAVY,
        "size": 117,
        "title": ["Your idea in the middle.", "AI does the work."],
        "sub": "<b>Put AI to Work</b>: one hands-on morning, on one map.",
        "visual": board_map(),
    },
    "whatsapp": {
        "bg": NAVY,
        "size": 144,
        "title": ["Put AI to work", "in your business."],
        "sub": "A hands-on workshop. Bring your laptop and leave with:",
        "visual": gets(
            [
                ("robot", BLUE, "Your own AI agent", "It does the work, not only the talking"),
                ("browser", TEAL, "Your own website", "Built by talking to AI, online that day"),
                ("briefcase", RUST, "One job off your list", "A plan for one boring task in your business"),
            ]
        ),
    },
    "date": {
        "bg": BLUE,
        "size": 136,
        "title": ["One Saturday.", "Three things done."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop, 10 AM to 1:30 PM.",
        "visual": DATE,
    },
    "made": {
        "bg": VIOLET,
        "size": 160,
        "title": ["Made by", "talking to AI."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop. Come make your first one: your own website.",
        "visual": pictures(
            [
                ("flyers", "Flyers"),
                ("studio", "A prayer time picture"),
                ("cleanslate", "A podcast tool"),
                ("this-page", "A sign-up website"),
            ]
        ),
    },
    "mind": {
        "bg": CREAM,
        "ink": NAVY,
        "size": 160,
        "title": ["AI is the hands.", "You’re the mind."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop. You decide what to make. Your own AI agent makes it.",
        "visual": halves(
            [
                (ROSE, "brain", "You bring", ["Your ideas", "Your taste", "Your values"]),
                (BLUE, "hand-pointing", "AI does", ["The typing", "The clicking", "The building"]),
            ]
        ),
    },
    "website": {
        "bg": NAVY,
        "size": 117,
        "title": ["Walk in with a laptop.", "Leave with a website."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop. Your own AI agent builds the site, and you learn how to direct it.",
        "visual": WEBSITE,
    },
    "business": {
        "bg": RUST,
        "size": 136,
        "title": ["Give AI the", "work you keep", "putting off."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop. Set up your own AI agent and leave with a plan for your own task.",
        "visual": rows(
            [
                ("Draft replies to customer emails", BLUE),
                ("Write this week’s post", GREEN),
                ("Put the weekly report together", TEAL),
                ("Build a website for the business", NAVY),
            ]
        ),
    },
    "beginner": {
        "bg": TEAL,
        "size": 160,
        "title": ["Never used AI?", "Come anyway."],
        "sub": "<b>Put AI to Work</b> is a hands-on workshop. Leave with your own AI assistant set up and your own website online.",
        "visual": chat(
            [
                ("I’m not a computer person.", "We start from the basics, and helpers walk the room."),
                ("Do I need a paid AI plan?", "Yes, for one month. It’s about $20."),
                ("What if I can’t afford the $15?", "Ask us for a free seat. No questions asked."),
            ]
        ),
    },
}

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{background:var(--bg);color:var(--fg);font-family:Figtree;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.art{position:absolute;left:0;top:var(--top);width:1440px;height:var(--art);padding:96px;display:flex;flex-direction:column;transform:scale(var(--scale));transform-origin:var(--origin)}
.logo{height:64px;width:auto;align-self:flex-start;display:block}
h1{font-family:Nunito;font-weight:800;letter-spacing:-.025em;line-height:1;margin-top:56px;font-size:var(--size)}
.sub{font-size:40px;line-height:54px;margin-top:32px;color:var(--soft)}
.sub b{color:var(--fg)}
.visual{flex:1;display:flex;align-items:center;min-height:0}
.visual>*{width:100%}
.foot{display:flex;justify-content:space-between;align-items:flex-end}
dl{display:grid;grid-template-columns:auto 1fr;column-gap:24px;font-size:34px;line-height:48px;font-feature-settings:"tnum"}
dt{font-weight:700}dd,.small{color:var(--soft)}
.small{font-size:30px;line-height:44px;margin-top:8px}
.made{font-weight:700;color:var(--fg)}
.qrbox{width:264px;text-align:center;font-size:28px;line-height:40px;font-weight:700;white-space:nowrap}
.qr{display:block;width:264px;height:264px;border-radius:16px;margin:4px 0}
.tasks{list-style:none;display:grid;gap:20px}
.tasks li{display:flex;align-items:center;gap:32px;background:#fff;color:#1f3461;border-radius:24px;padding:22px 32px;font-size:44px;line-height:56px;font-weight:700;border:3px solid var(--line)}
.tick{width:60px;height:60px;border-radius:16px;background:var(--c);flex:none;padding:10px}
.tick svg{display:block}
.chat{display:grid;gap:14px;font-size:38px;line-height:48px}
.chat p{padding:18px 34px;border-radius:36px;max-width:1080px}
.q{justify-self:start;border:3px solid var(--fg);border-bottom-left-radius:8px!important}
.a{justify-self:end;background:var(--bubble);color:var(--bubbletext);font-weight:700;border-bottom-right-radius:8px!important}
.site{display:grid;gap:24px}
.ask{justify-self:end;background:#c8963e;color:#1f3461;font-size:38px;line-height:48px;font-weight:700;padding:18px 34px;border-radius:36px 36px 8px 36px}
.ask b{display:block;font-size:26px;line-height:32px;font-weight:600}
.browser{background:#fdf9ef;color:#1f3461;border-radius:24px;overflow:hidden;border:3px solid var(--line)}
.bar{display:flex;align-items:center;gap:12px;background:#e4dccb;padding:16px 28px}
.bar i{width:20px;height:20px;border-radius:50%;background:#1f3461;opacity:.35}
.bar span{margin-left:20px;font-size:32px;line-height:40px;font-weight:700}
.shop{display:flex;justify-content:space-between;align-items:center;padding:48px 48px}
.shop b{display:block;font-family:Nunito;font-weight:800;font-size:66px;line-height:70px}
.shop .btn{display:inline-block;margin-top:24px;background:#1f3461;color:#fdf9ef;font-size:30px;line-height:36px;font-weight:700;padding:14px 28px;border-radius:14px}
.shop svg{width:530px}
.icon{display:block;fill:currentColor}
.gets{list-style:none;display:grid;gap:18px}
.gets li{display:flex;align-items:center;gap:32px;background:#fff;color:#1f3461;border-radius:28px;padding:20px 28px;font-size:38px;line-height:48px;border:3px solid var(--line)}
.gets b{display:block;font-family:Nunito;font-weight:800;font-size:54px;line-height:60px;color:var(--c)}
.gets .disc{flex:none;width:116px;height:116px;border-radius:50%;background:var(--c);color:#fff;padding:24px}
.map{display:block;font-family:Figtree;font-size:39px;font-weight:600;fill:#1f3461}
.map .h{font-family:Nunito;font-weight:800;font-size:58px}
.map .you{font-family:Nunito;font-weight:800;font-size:84px;fill:#fff}
.map .own{font-size:36px;fill:#fff}
.chatfoot{display:grid;gap:28px}
.chatfoot p{font-size:46px;line-height:60px}
.link{justify-self:start;background:#c8963e;color:#1f3461;font-size:54px;line-height:64px;font-weight:700;padding:22px 44px;border-radius:24px}
.seats{display:grid;grid-template-columns:repeat(5,1fr);gap:28px}
.seats i{display:flex;align-items:center;justify-content:center;height:128px;border-radius:28px;border:5px solid var(--fg)}
.seats .taken{background:#fdf9ef}.seats svg{width:84px}.seats path{stroke:var(--bg)}
.date{display:grid;grid-template-columns:480px 1fr;gap:64px;align-items:center}
.leaf{background:#fdf9ef;color:#1f3461;border-radius:32px;overflow:hidden;text-align:center;font-family:Nunito;font-weight:800;border:3px solid var(--line)}
.leaf b{display:block;background:#1f3461;color:#fdf9ef;font-size:52px;line-height:88px}
.leaf i{display:block;font-style:normal;font-size:300px;line-height:288px;letter-spacing:-.04em}
.leaf span{display:block;font-size:52px;line-height:56px;padding-bottom:32px}
.date ul{list-style:none;display:grid;gap:48px}
.date li{display:flex;align-items:center;gap:32px;font-size:48px;line-height:56px;font-weight:700}
.date .icon{width:104px;height:104px;flex:none}
.made-grid{margin-top:20px;display:grid;grid-template-columns:1fr 1fr;gap:24px 32px}
.made-grid img{display:block;width:100%;height:240px;object-fit:cover;object-position:top;border-radius:20px;border:3px solid var(--line)}
.made-grid figcaption{font-size:36px;line-height:48px;font-weight:700;margin-top:8px}
.halves{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.halves>div{display:grid;grid-template-columns:auto 1fr;column-gap:40px;align-items:center}
.halves .disc{grid-row:1/3;width:264px;height:264px;border-radius:50%;background:var(--c);color:#fff;padding:56px}
.halves h2{font-family:Nunito;font-weight:800;font-size:64px;line-height:72px;color:var(--c);align-self:end}
.halves ul{list-style:none;font-size:48px;line-height:68px;align-self:start}
"""


def page(c, fmt):
    paper = fmt == "letter"  # white ground on paper: full-colour floods waste ink and clip at the margin
    w, h, art, top, scale, origin = {
        "letter": ("8.5in", "11in", 1863, "0px", 816 / 1440, "top left"),
        "post": ("1440px", "1800px", 1800, "0px", 1, "top left"),
        # Organic stories and WhatsApp status: text stays clear of the top 14% and bottom 20%.
        # A paid Instagram story ad needs 35% clear at the bottom; use build.py's story for that.
        "story": ("1440px", "2560px", 1800, "300px", 1, "top left"),
    }[fmt]
    light = "ink" in c  # a cream flyer with dark text
    ink = c.get("ink", c["bg"] if paper else CREAM)
    root = {
        "--w": w,
        "--h": h,
        "--art": f"{art}px",
        "--top": top,
        "--scale": scale,
        "--origin": origin,
        "--size": f"{c['size']}px",
        "--bg": "#fff" if paper else c["bg"],
        "--fg": ink,
        "--soft": NAVY if paper or light else MUTED,
        "--line": ink if paper else "transparent",
        "--bubble": c["bg"] if paper else CREAM,
        "--bubbletext": "#fff" if paper else c["bg"],
    }
    css = f":root{{{';'.join(f'{k}:{v}' for k, v in root.items())}}}{CSS}"
    if paper:
        # zoom, not transform: a transformed box keeps its full size and spills onto a second page
        css += "@page{size:8.5in 11in;margin:0}.art{transform:none;zoom:var(--scale)}"
    qr = qr_svg(NAVY, "#fff" if paper or light else CREAM)
    foot = f"""<div class="foot"><div><dl>{"".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in FACTS)}</dl><p class="small">{WELCOME}</p><p class="small made">{MADE_WITH}</p></div>
<div class="qrbox">{"Join the waitlist" if c["title"][-1] == "is full." else "Scan to reserve"}{qr}{SHORT_URL}</div></div>"""
    if c is CONCEPTS["whatsapp"]:
        foot = f"""<div class="chatfoot"><p><b>Saturday, January 30 · 10 AM to 1:30 PM</b><br>Free halal lunch at 1:30 PM, after the workshop<br>Bayaan Academy, Temple Terrace<br>$15 · only 20 seats · brothers and sisters</p>
<p class="link">{SHORT_URL}</p><p class="small made">{MADE_WITH}</p></div>"""
    body = f"""<div class="art">{logo("color" if paper or light else "reverse")}
<h1>{"<br>".join(c["title"])}</h1><p class="sub">{c["sub"]}</p>
<div class="visual">{c["visual"]}</div>
{foot}</div>"""
    return f"<!doctype html><html lang='en'><head><meta charset='utf-8'><style>{font_face()}{css}</style></head><body>{body}</body></html>"


def build(name, fmt):
    html = TMP / f"{name}-{fmt}.html"
    html.write_text(page(CONCEPTS[name], fmt), encoding="utf-8")
    stem = OUT / f"workshop-{name}-{fmt}"
    png = Path(f"{stem}.png")
    png.unlink(missing_ok=True)
    if fmt == "letter":
        pdf = Path(f"{stem}.pdf")
        pdf.unlink(missing_ok=True)
        edge(["--no-pdf-header-footer", f"--print-to-pdf={pdf}", html.as_uri()])
        wait_for(pdf)
        info = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
        assert "Pages:           1" in info and "612 x 792" in info, info
        cmd = ["pdftoppm", "-png", "-r", "150", "-singlefile", str(pdf), str(stem)]
        subprocess.run(cmd, check=True, capture_output=True)
    else:
        w, h = 1440, 1800 if fmt == "post" else 2560
        edge([f"--screenshot={png}", f"--window-size={w},{h}", "--force-device-scale-factor=1", html.as_uri()])
        wait_for(png)
        assert Image.open(png).size == (w, h)
    if name != "whatsapp":
        decode(png)
    return png.name


COVER = "workshop-facebook-cover.png"


def cover():
    """The Facebook event cover, 1920 x 1005. The event page already shows the date, so it sells the result."""
    c = CONCEPTS["website"]
    css = f""":root{{--w:1920px;--h:1005px;--bg:{NAVY};--fg:{CREAM};--soft:{MUTED};--line:transparent}}{CSS}
.cover{{position:absolute;inset:0;padding:96px;display:grid;grid-template-columns:840px 1fr;gap:72px;align-items:center}}
.cover h1{{font-size:116px;margin:64px 0 40px}}.cover p{{font-size:44px;line-height:60px}}
.cover .shop{{display:block;padding:44px}}.cover .shop svg{{width:100%;margin-top:28px}}.cover .btn{{display:none}}
.cover .ask{{font-size:34px;line-height:44px}}.cover .ask b{{font-size:26px;line-height:32px}}"""
    body = f"""<div class="cover"><div>{logo("reverse")}<h1>Walk in with<br>a laptop.<br>Leave with<br>a website.</h1>
<p><b>Put AI to Work</b></p><p>Saturday, January 30 · 10 AM to 1:30 PM</p></div>{c["visual"]}</div>"""
    html = TMP / "cover.html"
    html.write_text(f"<!doctype html><html lang='en'><head><meta charset='utf-8'><style>{font_face()}{css}</style></head><body>{body}</body></html>", encoding="utf-8")
    png = OUT / COVER
    png.unlink(missing_ok=True)
    edge([f"--screenshot={png}", "--window-size=1920,1005", "--force-device-scale-factor=1", html.as_uri()])
    wait_for(png)
    assert Image.open(png).size == (1920, 1005)


def main(only):
    OUT.mkdir(exist_ok=True)
    TMP.mkdir(exist_ok=True)
    if only == ["seats"]:
        (OUT / "seats").mkdir(exist_ok=True)
        names = [f"seats-{n}" for n in range(5, 21)]
        CONCEPTS.update({name: seat_count(int(name[6:])) for name in names})
        with ThreadPoolExecutor(3) as pool:
            for done in pool.map(lambda name: build(name, "post"), names):
                (OUT / done).replace(OUT / "seats" / done)
                print("built: seats/", done, sep="")
        return
    jobs = [(name, fmt) for name in only or CONCEPTS for fmt in (("post",) if name == "whatsapp" else ("letter", "post", "story"))]
    # Three browsers at a time; each has its own profile.
    with ThreadPoolExecutor(3) as pool:
        for done in pool.map(lambda job: build(*job), jobs):
            print("built:", done)
    cover()
    print("built:", COVER)


if __name__ == "__main__":
    main(sys.argv[1:])
