"""Render rotating 3D ball-and-stick molecule GIFs (RDKit geometry + numpy shading)."""
import math, sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from rdkit import Chem
from rdkit.Chem import AllChem

OUT = sys.argv[1] if len(sys.argv) > 1 else "assets"
os.makedirs(OUT, exist_ok=True)

ELEM = {
    "C": dict(r=0.44, col=(62, 70, 90)),
    "H": dict(r=0.29, col=(238, 242, 248)),
    "O": dict(r=0.42, col=(232, 72, 85)),
    "N": dict(r=0.42, col=(52, 120, 246)),
    "Cl": dict(r=0.70, col=(46, 196, 112)),
}


def coords(smiles, seed=7):
    m = Chem.AddHs(Chem.MolFromSmiles(smiles))
    AllChem.EmbedMolecule(m, randomSeed=seed)
    AllChem.MMFFOptimizeMolecule(m)
    conf = m.GetConformer()
    atoms = []
    for a in m.GetAtoms():
        p = conf.GetAtomPosition(a.GetIdx())
        atoms.append((a.GetSymbol(), np.array([p.x, p.y, p.z])))
    bonds = [(b.GetBeginAtomIdx(), b.GetEndAtomIdx(), b.GetBondTypeAsDouble()) for b in m.GetBonds()]
    return atoms, bonds


def principal_align(P):
    """Rotate so the longest axis is horizontal (x), second is y."""
    c = P - P.mean(0)
    u, s, vt = np.linalg.svd(c, full_matrices=False)
    R = vt
    if np.linalg.det(R) < 0:
        R[2] *= -1
    return c @ R.T


def sphere_sprite(rad, col, light, rim=None, ss=1):
    d = int(math.ceil(rad)) * 2 + 2
    yy, xx = np.mgrid[0:d, 0:d].astype(np.float32)
    cx = cy = d / 2
    u = (xx + 0.5 - cx) / rad
    v = (yy + 0.5 - cy) / rad
    rr = u * u + v * v
    inside = rr <= 1.0
    nz = np.sqrt(np.clip(1 - rr, 0, 1))
    n = np.stack([u, v, nz], -1)
    L = np.array(light, np.float32)
    L /= np.linalg.norm(L)
    diff = np.clip((n * L).sum(-1), 0, 1)
    H = L + np.array([0, 0, 1], np.float32)
    H /= np.linalg.norm(H)
    spec = np.clip((n * H).sum(-1), 0, 1) ** 40
    base = np.array(col, np.float32) / 255.0
    c = base[None, None, :] * (0.30 + 0.78 * diff[..., None]) + 0.55 * spec[..., None]
    if rim is not None:
        fres = (1 - nz) ** 3
        c = c + np.array(rim, np.float32)[None, None, :] / 255.0 * 0.55 * fres[..., None]
    c = np.clip(c, 0, 1)
    # anti-aliased edge
    dist = np.sqrt(rr) * rad
    alpha = np.clip(rad - dist + 0.5, 0, 1)
    img = np.zeros((d, d, 4), np.uint8)
    img[..., :3] = (c * 255).astype(np.uint8)
    img[..., 3] = (alpha * 255).astype(np.uint8)
    return Image.fromarray(img, "RGBA")


def rot_y(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def rot_x(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def rot_z(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def render(smiles, name, size=520, bg=(255, 255, 255), frames=48, tilt=18, roll=0,
           glow=None, rim=None, ctint=None, fill=0.80, transparent=True, ms=70, seed=7):
    atoms, bonds = coords(smiles, seed)
    P = principal_align(np.array([p for _, p in atoms]))
    P = P @ rot_z(math.radians(roll)).T
    syms = [s for s, _ in atoms]
    SS = 2
    W = size * SS
    # scale so that the bounding sphere fits
    radmax = max(np.linalg.norm(P[i]) + ELEM[syms[i]]["r"] for i in range(len(P)))
    scale = (W * fill / 2) / radmax
    camd = radmax * 5.0
    light = (-0.45, -0.6, 0.66)

    bgimg = Image.new("RGBA", (W, W), bg + (255,))
    if glow is not None:
        g = Image.new("RGBA", (W, W), (0, 0, 0, 0))
        gd = ImageDraw.Draw(g)
        rr = int(W * 0.36)
        gd.ellipse([W / 2 - rr, W / 2 - rr, W / 2 + rr, W / 2 + rr], fill=glow + (95,))
        g = g.filter(ImageFilter.GaussianBlur(W * 0.09))
        bgimg = Image.alpha_composite(bgimg, g)

    sprite_cache = {}
    out_frames = []
    for f in range(frames):
        ang = 2 * math.pi * f / frames
        R = rot_x(math.radians(tilt)) @ rot_y(ang)
        Q = P @ R.T
        proj = []
        for i, q in enumerate(Q):
            persp = camd / (camd - q[2])
            x = W / 2 + q[0] * scale * persp
            y = W / 2 + q[1] * scale * persp
            proj.append((x, y, q[2], persp))
        items = []
        for i, (x, y, z, ps) in enumerate(proj):
            items.append((z, "a", i))
        for (a, b, order) in bonds:
            z = (proj[a][2] + proj[b][2]) / 2 - 0.35
            items.append((z, "b", (a, b, order)))
        items.sort(key=lambda t: t[0])
        im = bgimg.copy()
        dr = ImageDraw.Draw(im)
        for z, kind, data in items:
            if kind == "b":
                a, b, order = data
                xa, ya, _, pa = proj[a]
                xb, yb, _, pb = proj[b]
                dx, dy = xb - xa, yb - ya
                L = math.hypot(dx, dy) or 1
                nx, ny = -dy / L, dx / L
                offs = [0] if order < 1.5 else [-0.17, 0.17]
                for o in offs:
                    ox, oy = nx * o * scale, ny * o * scale
                    w = 0.085 * scale * (pa + pb) / 2
                    if order >= 1.5:
                        w *= 0.7
                    poly = [(xa + ox + nx * w, ya + oy + ny * w), (xb + ox + nx * w, yb + oy + ny * w),
                            (xb + ox - nx * w, yb + oy - ny * w), (xa + ox - nx * w, ya + oy - ny * w)]
                    dr.polygon(poly, fill=(150, 158, 176, 255))
                    hw = w * 0.45
                    poly2 = [(xa + ox + nx * hw * 1.2, ya + oy + ny * hw * 1.2), (xb + ox + nx * hw * 1.2, yb + oy + ny * hw * 1.2),
                             (xb + ox + nx * hw * 0.1, yb + oy + ny * hw * 0.1), (xa + ox + nx * hw * 0.1, ya + oy + ny * hw * 0.1)]
                    dr.polygon(poly2, fill=(184, 191, 206, 255))
            else:
                i = data
                x, y, _, ps = proj[i]
                s = syms[i]
                rad = ELEM[s]["r"] * scale * ps
                col = ELEM[s]["col"]
                if ctint and s == "C":
                    col = ctint
                key = (s, round(rad))
                if key not in sprite_cache:
                    sprite_cache[key] = sphere_sprite(round(rad), col, light, rim)
                sp = sprite_cache[key]
                im.alpha_composite(sp, (int(round(x - sp.width / 2)), int(round(y - sp.height / 2))))
                dr = ImageDraw.Draw(im)
        out_frames.append(im.resize((size, size), Image.LANCZOS).convert("RGB"))

    save_gif(out_frames, os.path.join(OUT, name + ".gif"), bg if transparent else None, ms, loop=0)
    out_frames[frames // 8].save(os.path.join(OUT, name + "_still.png"))


def save_gif(frames, path, transparent_bg=None, ms=70, loop=0):
    # shared palette across frames
    sample = Image.new("RGB", (frames[0].width, frames[0].height * 4))
    for k in range(4):
        sample.paste(frames[(k * len(frames)) // 4], (0, frames[0].height * k))
    if transparent_bg is not None:
        sw = Image.new("RGB", (frames[0].width, 8), transparent_bg)
        s2 = Image.new("RGB", (sample.width, sample.height + 8))
        s2.paste(sample, (0, 0)); s2.paste(sw, (0, sample.height))
        sample = s2
    pal = sample.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
    kw = dict(save_all=True, append_images=q[1:], duration=ms, optimize=False)
    if loop is not None:
        kw["loop"] = loop
    if transparent_bg is not None:
        kw["transparency"] = q[0].getpixel((0, 0))
        kw["disposal"] = 2
    q[0].save(path, **kw)
    print("wrote", path, os.path.getsize(path) // 1024, "KB")


if __name__ == "__main__":
    INK = (20, 24, 58)
    WHITE = (255, 255, 255)
    # hero: butane on dark title slide (teal glow, rim light)
    render("CCCC", "butane_dark", size=560, bg=INK, glow=(18, 184, 154), rim=(120, 240, 220),
           ctint=(92, 104, 132), frames=60, tilt=20, fill=0.86, ms=60)
    # light versions for content slides
    render("C", "methane", size=440, bg=WHITE, frames=48, tilt=12, fill=0.66, ms=60)
    render("CCO", "ethanol", size=440, bg=WHITE, frames=48, tilt=15, fill=0.86, ms=60)
    render("COC", "dimethylether", size=440, bg=WHITE, frames=48, tilt=15, fill=0.86, ms=60)
    render("CCCC", "butane", size=440, bg=WHITE, frames=48, tilt=18, fill=0.90, ms=60)
    render("CC(C)C", "isobutane", size=440, bg=WHITE, frames=48, tilt=18, fill=0.86, ms=60)
    # closing slide: glucose-ish? keep ethanol on dark
    render("CC(=O)O", "acetic_dark", size=520, bg=INK, glow=(123, 97, 255), rim=(190, 170, 255),
           ctint=(92, 104, 132), frames=60, tilt=15, fill=0.86, ms=60)
