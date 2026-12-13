"""Timers, lamp flame, bubbling flask GIFs; slide backgrounds; sound effects."""
import math, os, sys, random, wave, struct
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
from gen_mol_gifs import save_gif

OUT = sys.argv[1] if len(sys.argv) > 1 else "assets"
os.makedirs(OUT, exist_ok=True)
FB = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
FXB = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"

INK = (20, 24, 58)
GAME = (36, 20, 84)
WHITE = (255, 255, 255)
YEL = (255, 194, 60)
CORAL = (255, 107, 74)
MINT = (18, 184, 154)
VIOLET = (123, 97, 255)


def font(path, px):
    return ImageFont.truetype(path, px)


# ---------------------------------------------------------------- timers
def q_save(frames, path, durs, tbg=None, loop=None):
    sample = Image.new("RGB", (frames[0].width, frames[0].height * 3))
    for k in range(3):
        sample.paste(frames[(k * (len(frames) - 1)) // 2], (0, frames[0].height * k))
    pal = sample.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
    kw = dict(save_all=True, append_images=q[1:], duration=durs, optimize=False, disposal=1)
    if loop is not None:
        kw["loop"] = loop
    if tbg is not None:
        kw["transparency"] = q[0].getpixel((0, 0))
        kw["disposal"] = 2
    q[0].save(path, **kw)
    print("wrote", path, os.path.getsize(path) // 1024, "KB", len(frames), "frames")


def timer_gif2(total_s, fps, name, size=340, bg=GAME, track=None, inner=(255, 255, 255)):
    """Same as timer_gif but numbers centred with anchors."""
    SS = 2
    W = size * SS
    frames, durs = [], []
    n = int(round(total_s * fps))
    track = track or tuple(min(255, int(c * 1.0 + 40)) for c in bg)
    for k in range(n + 1):
        t = k / fps
        rem = max(total_s - t, 0.0)
        im = Image.new("RGB", (W, W), bg)
        d = ImageDraw.Draw(im)
        pad = int(W * 0.06)
        th = int(W * 0.08)
        box = [pad, pad, W - pad, W - pad]
        innerbox = [pad + th * 1.4, pad + th * 1.4, W - pad - th * 1.4, W - pad - th * 1.4]
        warn = rem <= min(5, total_s * 0.25)
        col = CORAL if warn else YEL
        if rem > 1e-9:
            d.ellipse(innerbox, fill=inner)
            d.arc(box, start=0, end=360, fill=track, width=th)
            frac = rem / total_s
            d.arc(box, start=-90, end=-90 + 360 * frac, fill=col, width=th)
            rr = (W - 2 * pad - th) / 2
            for a in (math.radians(-90), math.radians(-90 + 360 * frac)):
                cx = W / 2 + rr * math.cos(a); cy = W / 2 + rr * math.sin(a)
                d.ellipse([cx - th / 2, cy - th / 2, cx + th / 2, cy + th / 2], fill=col)
            s = int(math.ceil(rem - 1e-9))
            if total_s >= 60:
                txt = f"{s // 60}:{s % 60:02d}"
                f1 = font(FXB, int(W * 0.22))
            else:
                txt = str(s)
                f1 = font(FXB, int(W * 0.34))
            d.text((W / 2, W / 2 + W * 0.005), txt, font=f1, fill=(36, 20, 84) if not warn else CORAL, anchor="mm")
            durs.append(int(round(1000 / fps)))
        else:
            d.ellipse(box, fill=CORAL)
            f2 = font(FXB, int(W * 0.15))
            d.text((W / 2, W * 0.41), "HẾT", font=f2, fill=WHITE, anchor="mm")
            d.text((W / 2, W * 0.60), "GIỜ!", font=f2, fill=WHITE, anchor="mm")
            durs.append(5000)
        frames.append(im.resize((size, size), Image.LANCZOS))
    q_save(frames, os.path.join(OUT, name + ".gif"), durs, bg)


# ---------------------------------------------------------------- alcohol lamp
def lamp_gif(name="lamp", size=420, bg=INK, nfr=30):
    SS = 2
    W = size * SS
    frames = []
    rnd = random.Random(3)
    for k in range(nfr):
        ph = 2 * math.pi * k / nfr
        im = Image.new("RGB", (W, W), bg)
        # glow
        glow = Image.new("RGBA", (W, W), (0, 0, 0, 0))
        g = ImageDraw.Draw(glow)
        gr = W * (0.26 + 0.015 * math.sin(ph * 2))
        cx, cy = W * 0.5, W * 0.40
        g.ellipse([cx - gr, cy - gr * 1.1, cx + gr, cy + gr * 1.1], fill=(255, 140, 40, 90))
        glow = glow.filter(ImageFilter.GaussianBlur(W * 0.07))
        im = Image.alpha_composite(im.convert("RGBA"), glow)
        d = ImageDraw.Draw(im)
        # flame layers (teardrops)
        base_y = W * 0.585
        def tear(h, w, sway, colr, yoff=0):
            pts = []
            for i in range(60):
                t = i / 59
                # parametric teardrop: from bottom round to top tip
                ang = math.pi * 2 * t
                x = math.sin(ang) * w * (0.5 - 0.5 * math.cos(ang)) ** 0.9 * 0.5
                y = -h * (0.5 - 0.5 * math.cos(ang))
                ly = -y / h
                x += sway * ly ** 2
                pts.append((cx + x * 1.6, base_y + y * 1.0 + yoff))
            d.polygon(pts, fill=colr)
        s1 = W * 0.03 * math.sin(ph) + W * 0.012 * math.sin(ph * 3 + 1)
        s2 = W * 0.022 * math.sin(ph + 0.6)
        hh = W * (0.40 + 0.025 * math.sin(ph * 2 + 0.3))
        tear(hh, W * 0.20, s1, (255, 120, 30, 255))
        tear(hh * 0.78, W * 0.15, s1 * 0.8, (255, 170, 40, 255), yoff=-W * 0.005)
        tear(hh * 0.52, W * 0.10, s2, (255, 232, 140, 255), yoff=-W * 0.01)
        tear(hh * 0.22, W * 0.07, 0, (90, 170, 255, 255), yoff=-W * 0.0)
        # soften
        im = im.filter(ImageFilter.GaussianBlur(W * 0.004))
        d = ImageDraw.Draw(im)
        # wick
        d.rectangle([cx - W * 0.012, base_y - W * 0.005, cx + W * 0.012, base_y + W * 0.06], fill=(60, 50, 50))
        # cap/collar
        d.rounded_rectangle([cx - W * 0.06, base_y + W * 0.05, cx + W * 0.06, base_y + W * 0.10], radius=W * 0.012, fill=(170, 180, 200))
        # glass body
        body = [cx - W * 0.20, base_y + W * 0.09, cx + W * 0.20, base_y + W * 0.38]
        d.rounded_rectangle(body, radius=W * 0.10, fill=(150, 200, 235))
        # liquid
        liq = [cx - W * 0.185, base_y + W * 0.20, cx + W * 0.185, base_y + W * 0.37]
        d.rounded_rectangle(liq, radius=W * 0.085, fill=(90, 150, 230))
        d.rectangle([cx - W * 0.18, base_y + W * 0.20, cx + W * 0.18, base_y + W * 0.24], fill=(110, 170, 240))
        # highlight
        d.rounded_rectangle([cx - W * 0.16, base_y + W * 0.12, cx - W * 0.12, base_y + W * 0.30], radius=W * 0.02, fill=(225, 242, 255))
        frames.append(im.convert("RGB").resize((size, size), Image.LANCZOS))
    save_gif(frames, os.path.join(OUT, name + ".gif"), bg, ms=60, loop=0)


# ---------------------------------------------------------------- bubbling flask
def flask_gif(name="flask", size=420, bg=WHITE, nfr=36):
    SS = 2
    W = size * SS
    rnd = random.Random(11)
    bubbles = [dict(x=rnd.uniform(-0.15, 0.15), ph=rnd.random(), r=rnd.uniform(0.012, 0.03), sp=rnd.choice([1, 2])) for _ in range(16)]
    frames = []
    for k in range(nfr):
        t = k / nfr
        im = Image.new("RGBA", (W, W), bg + (255,))
        d = ImageDraw.Draw(im)
        cx = W * 0.5
        neck_w = W * 0.10
        top = W * 0.24
        neck_bot = W * 0.48
        base_y = W * 0.92
        base_w = W * 0.34
        flask = [(cx - neck_w, top), (cx + neck_w, top), (cx + neck_w, neck_bot), (cx + base_w, base_y - W * 0.03),
                 (cx + base_w - W * 0.03, base_y), (cx - base_w + W * 0.03, base_y), (cx - base_w, base_y - W * 0.03), (cx - neck_w, neck_bot)]
        # liquid polygon (below level)
        lvl = W * 0.66 + W * 0.006 * math.sin(2 * math.pi * t * 2)
        def xat(y):
            f = (y - neck_bot) / (base_y - W * 0.03 - neck_bot)
            return neck_w + (base_w - neck_w) * f
        lw = xat(lvl)
        liquid = [(cx - lw, lvl), (cx + lw, lvl), (cx + base_w, base_y - W * 0.03), (cx + base_w - W * 0.03, base_y),
                  (cx - base_w + W * 0.03, base_y), (cx - base_w, base_y - W * 0.03)]
        d.polygon(flask, fill=(232, 244, 252, 255))
        d.polygon(liquid, fill=(18, 184, 154, 255))
        # surface wave
        pts = []
        for i in range(41):
            x = -lw + 2 * lw * i / 40
            y = lvl + W * 0.008 * math.sin(i / 3 + 2 * math.pi * t * 3)
            pts.append((cx + x, y))
        pts += [(cx + lw, lvl + W * 0.03), (cx - lw, lvl + W * 0.03)]
        d.polygon(pts, fill=(60, 205, 178, 255))
        # bubbles in liquid
        for b in bubbles:
            p = (b["ph"] + t * b["sp"]) % 1.0
            y = base_y - W * 0.05 - p * (base_y - W * 0.05 - lvl)
            x = cx + b["x"] * W * (1 - 0.5 * p) + W * 0.01 * math.sin(p * 12 + b["ph"] * 6)
            r = b["r"] * W * (0.6 + 0.6 * p)
            d.ellipse([x - r, y - r, x + r, y + r], outline=(225, 255, 248, 255), width=max(2, int(W * 0.004)), fill=(120, 225, 205, 255))
        # vapour puffs above the neck
        for j in range(3):
            p = (t + j / 3) % 1.0
            y = top - W * 0.02 - p * W * 0.10
            r = W * (0.025 + 0.03 * p)
            x = cx + W * 0.03 * math.sin(p * 6 + j)
            a = int(150 * (1 - p))
            d.ellipse([x - r, y - r, x + r, y + r], fill=(18, 184, 154, a))
        # glass outline + highlight
        d.line(flask + [flask[0]], fill=(120, 150, 180, 255), width=int(W * 0.012), joint="curve")
        d.rounded_rectangle([cx - neck_w - W * 0.02, top - W * 0.02, cx + neck_w + W * 0.02, top + W * 0.02], radius=W * 0.015, fill=(120, 150, 180, 255))
        d.line([(cx - neck_w * 0.5, top + W * 0.06), (cx - neck_w * 0.5, neck_bot - W * 0.02), (cx - base_w * 0.55, base_y - W * 0.16)], fill=(255, 255, 255, 230), width=int(W * 0.014), joint="curve")
        frames.append(im.convert("RGB").resize((size, size), Image.LANCZOS))
    save_gif(frames, os.path.join(OUT, name + ".gif"), bg, ms=70, loop=0)


# ---------------------------------------------------------------- backgrounds
def hex_lattice(d, W, H, s, col, region):
    """Draw hexagon lattice lines (pointy-top) over a region mask callback."""
    h = math.sqrt(3) * s
    for row in range(-1, int(H / (1.5 * s)) + 2):
        for colx in range(-1, int(W / h) + 2):
            cx = colx * h + (h / 2 if row % 2 else 0)
            cy = row * 1.5 * s
            a = region(cx, cy)
            if a <= 0:
                continue
            pts = [(cx + s * math.cos(math.radians(60 * i - 30)), cy + s * math.sin(math.radians(60 * i - 30))) for i in range(6)]
            d.line(pts + [pts[0]], fill=col + (int(a),), width=2)
            for p in pts:
                d.ellipse([p[0] - 3.5, p[1] - 3.5, p[0] + 3.5, p[1] + 3.5], fill=col + (int(a * 1.4),))


def backgrounds():
    W, H = 2000, 1125
    # dark
    im = Image.new("RGBA", (W, H), INK + (255,))
    orb = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    o = ImageDraw.Draw(orb)
    o.ellipse([-300, -400, 900, 600], fill=(48, 56, 130, 150))
    o.ellipse([1350, 650, 2300, 1500], fill=(18, 184, 154, 70))
    o.ellipse([1500, -350, 2300, 350], fill=(123, 97, 255, 70))
    orb = orb.filter(ImageFilter.GaussianBlur(180))
    im = Image.alpha_composite(im, orb)
    lat = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hex_lattice(ImageDraw.Draw(lat), W, H, 46, (160, 175, 255),
                lambda x, y: 26 * max(0, 1 - math.hypot(x - W, y - H * 0.0) / 1100))
    im = Image.alpha_composite(im, lat)
    im.convert("RGB").save(os.path.join(OUT, "bg_dark.png"))
    # section (dark, lattice on left)
    im = Image.new("RGBA", (W, H), INK + (255,))
    orb = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    o = ImageDraw.Draw(orb)
    o.ellipse([1100, 200, 2300, 1300], fill=(18, 184, 154, 60))
    o.ellipse([-400, 600, 700, 1500], fill=(123, 97, 255, 70))
    orb = orb.filter(ImageFilter.GaussianBlur(200))
    im = Image.alpha_composite(im, orb)
    lat = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hex_lattice(ImageDraw.Draw(lat), W, H, 46, (160, 175, 255),
                lambda x, y: 24 * max(0, 1 - math.hypot(x - 0, y - H) / 1000))
    im = Image.alpha_composite(im, lat)
    im.convert("RGB").save(os.path.join(OUT, "bg_section.png"))
    # light
    im = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    lat = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hex_lattice(ImageDraw.Draw(lat), W, H, 40, (20, 24, 58),
                lambda x, y: 16 * max(0, 1 - math.hypot(x - W, y) / 640))
    im = Image.alpha_composite(im, lat)
    im.convert("RGB").save(os.path.join(OUT, "bg_light.png"))
    # game
    im = Image.new("RGBA", (W, H), GAME + (255,))
    rays = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    r = ImageDraw.Draw(rays)
    cx, cy = W / 2, H * 0.42
    for i in range(24):
        a0 = 2 * math.pi * i / 24
        a1 = a0 + math.pi / 24
        R = 2600
        r.polygon([(cx, cy), (cx + R * math.cos(a0), cy + R * math.sin(a0)), (cx + R * math.cos(a1), cy + R * math.sin(a1))], fill=(255, 255, 255, 9))
    im = Image.alpha_composite(im, rays)
    spot = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    s = ImageDraw.Draw(spot)
    s.ellipse([cx - 700, cy - 450, cx + 700, cy + 450], fill=(110, 70, 220, 90))
    spot = spot.filter(ImageFilter.GaussianBlur(160))
    im = Image.alpha_composite(im, spot)
    # vignette
    vig = Image.new("L", (W, H), 0)
    v = ImageDraw.Draw(vig)
    v.ellipse([-300, -300, W + 300, H + 300], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(220))
    dark = Image.new("RGBA", (W, H), (14, 8, 38, 255))
    im = Image.composite(im, dark, vig)
    # confetti dots near the edges
    rnd = random.Random(5)
    cf = ImageDraw.Draw(im)
    cols = [(255, 194, 60), (18, 184, 154), (255, 107, 74), (160, 140, 255)]
    for _ in range(46):
        x = rnd.uniform(0, W); y = rnd.uniform(0, H)
        if 260 < x < W - 260 and 180 < y < H - 160:
            continue
        rr = rnd.uniform(5, 11)
        c = rnd.choice(cols)
        if rnd.random() < 0.5:
            cf.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c + (170,))
        else:
            a = rnd.uniform(0, math.pi)
            pts = [(x + rr * 1.6 * math.cos(a + k * math.pi / 2) * (1 if k % 2 == 0 else 0.45), y + rr * 1.6 * math.sin(a + k * math.pi / 2) * (1 if k % 2 == 0 else 0.45)) for k in range(4)]
            cf.polygon(pts, fill=c + (170,))
    im.convert("RGB").save(os.path.join(OUT, "bg_game.png"))
    print("backgrounds done")


# ---------------------------------------------------------------- sounds
SR = 22050


def write_wav(name, sig):
    sig = np.clip(sig, -1, 1)
    data = (sig * 32000).astype(np.int16)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(data.tobytes())
    print("wrote", name, len(data) / SR, "s")


def env(n, a=0.005, decay=6.0):
    t = np.arange(n) / SR
    e = np.exp(-decay * t)
    na = int(a * SR)
    if na > 0:
        e[:na] *= np.linspace(0, 1, na)
    return e


def bell(f, dur, decay=5.0, vol=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3.01 * f * t)
    return vol * s * env(n, decay=decay) / 1.47


def sounds():
    a = bell(1046.5, 0.16, 9)
    b = bell(1568.0, 0.7, 4.5)
    write_wav("correct.wav", np.concatenate([a, b]) * 0.9)
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    buzz = np.sign(np.sin(2 * np.pi * 150 * t)) * 0.25 + 0.25 * np.sin(2 * np.pi * 300 * t)
    buzz *= np.minimum(1, (n - np.arange(n)) / (0.03 * SR))
    gap = np.zeros(int(0.06 * SR))
    write_wav("wrong.wav", np.concatenate([buzz, gap, buzz * 0.9]) * 0.8)
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    f = 380 + 900 * t / t[-1]
    pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, decay=25) * 0.7
    write_wav("pop.wav", pop)
    notes = [523.25, 659.25, 783.99, 1046.5]
    seq = [bell(fq, 0.13, 8, 0.45) for fq in notes]
    chord = sum(bell(fq, 1.1, 3.2, 0.32) for fq in [523.25, 659.25, 783.99, 1046.5])
    write_wav("win.wav", np.concatenate(seq + [chord]) * 0.9)
    n = int(0.22 * SR)
    noise = np.random.default_rng(2).standard_normal(n)
    # crude band-pass sweep: moving average differences
    k = np.linspace(1, 0, n)
    sw = np.convolve(noise, np.ones(6) / 6, mode="same") * np.sin(np.pi * np.arange(n) / n) * 0.35
    write_wav("whoosh.wav", sw)


if __name__ == "__main__":
    timer_gif2(15, 10, "timer15", size=300)
    timer_gif2(120, 2, "timer120", size=300)
    timer_gif2(300, 1, "timer300_game", size=300)
    timer_gif2(300, 1, "timer300_light", size=300, bg=WHITE, track=(232, 227, 250), inner=(246, 243, 255))
    lamp_gif()
    flask_gif()
    backgrounds()
    sounds()
