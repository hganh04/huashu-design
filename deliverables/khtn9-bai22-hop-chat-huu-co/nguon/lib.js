// Helpers: palette, rich text with chemical formulas, slide wrapper, shapes, molecules, icons
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

const W = 13.333, H = 7.5;
const C = {
  ink: "1B1F3B", ink2: "2B2F6B", muted: "5A6178", faint: "8A90A6", line: "DDE2EE",
  mint: "12B89A", mintD: "0A8A73", mintT: "E3F6F1",
  coral: "FF6B4A", coralD: "D9472A", coralT: "FFE9E3",
  sun: "FFC23C", sunD: "B9820A", sunT: "FFF4D6",
  violet: "7B61FF", violetD: "5A3FE0", violetT: "EEEAFF",
  sky: "2D9CDB", skyD: "1C6FA3", skyT: "E3F1FB",
  red: "E84855", green: "1FA463", white: "FFFFFF",
  gameCard: "3A2478", gameCard2: "4A2F94", gameText: "F3EEFF", gameMuted: "C9BDF5",
  darkText: "B8C0E8",
};

// ---------------------------------------------------------------- rich text
// {C4H10} formula (digits after a letter or ')' become subscript, _x explicit),
// **bold**, [[accent]], lines split by \n, a line starting with "• " becomes a bullet.
function formulaRuns(f, base) {
  const out = [];
  let buf = "";
  const flush = (sub) => {
    if (!buf) return;
    out.push({ text: buf, options: { ...base, ...(sub ? { baseline: -500 } : {}) } });
    buf = "";
  };
  for (let i = 0; i < f.length; i++) {
    const ch = f[i];
    if (ch === "_") {
      flush(false);
      let j = i + 1;
      while (j < f.length && /[0-9nxy]/.test(f[j])) j++;
      buf = f.slice(i + 1, j);
      flush(true);
      i = j - 1;
      continue;
    }
    if (/[0-9]/.test(ch) && i > 0 && /[A-Za-z)]/.test(f[i - 1])) {
      flush(false);
      let j = i;
      while (j < f.length && /[0-9]/.test(f[j])) j++;
      buf = f.slice(i, j);
      flush(true);
      i = j - 1;
      continue;
    }
    buf += ch;
  }
  flush(false);
  return out;
}

function parseSeg(str, flags, o) {
  const out = [];
  const re = /(\*\*.+?\*\*|\[\[.+?\]\]|\{[^{}]+\})/g;
  let last = 0, m;
  const base = () => {
    const b = {};
    if (flags.bold) b.bold = true;
    if (flags.hl) b.color = o.hl || C.coral;
    if (flags.italic) b.italic = true;
    return b;
  };
  while ((m = re.exec(str))) {
    if (m.index > last) out.push({ text: str.slice(last, m.index), options: base() });
    const tok = m[0];
    if (tok.startsWith("**")) out.push(...parseSeg(tok.slice(2, -2), { ...flags, bold: true }, o));
    else if (tok.startsWith("[[")) out.push(...parseSeg(tok.slice(2, -2), { ...flags, hl: true }, o));
    else out.push(...formulaRuns(tok.slice(1, -1), base()));
    last = m.index + tok.length;
  }
  if (last < str.length) out.push({ text: str.slice(last), options: base() });
  return out;
}

function R(str, o = {}) {
  const lines = String(str).split("\n");
  const out = [];
  lines.forEach((line, li) => {
    let bullet = false;
    if (line.startsWith("• ")) { bullet = true; line = line.slice(2); }
    let runs = parseSeg(line, {}, o);
    if (!runs.length) runs = [{ text: " ", options: {} }];
    runs.forEach((r) => {
      if (bullet) { r.options.bullet = { indent: o.bulletIndent || 16 }; }
      if (o.paraSpaceAfter) r.options.paraSpaceAfter = o.paraSpaceAfter;
      if (o.align) r.options.align = o.align;
    });
    if (li < lines.length - 1) runs[runs.length - 1].options.breakLine = true;
    out.push(...runs);
  });
  return out;
}

// ---------------------------------------------------------------- icons
const ICON_CACHE = {};
async function icon(lib, name, color = C.white, px = 256) {
  const key = `${lib}.${name}.${color}`;
  if (ICON_CACHE[key]) return ICON_CACHE[key];
  const mod = require(`react-icons/${lib}`);
  const comp = mod[name];
  if (!comp) throw new Error("icon missing " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(comp, { color: "#" + color, size: String(px) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  ICON_CACHE[key] = "image/png;base64," + buf.toString("base64");
  return ICON_CACHE[key];
}


// alt text for pictures (never the build path)
const ALT = {
  "butane_dark.gif": "Mô hình phân tử butane C4H10 xoay", "butane.gif": "Mô hình phân tử butane C4H10 xoay",
  "isobutane.gif": "Mô hình phân tử isobutane xoay", "methane.gif": "Mô hình phân tử methane CH4 xoay",
  "ethanol.gif": "Mô hình phân tử ethylic alcohol xoay", "dimethylether.gif": "Mô hình phân tử dimethyl ether xoay",
  "acetic_dark.gif": "Mô hình phân tử acetic acid xoay", "flask.gif": "Bình cầu sủi bọt",
  "lamp.gif": "Đèn cồn đang cháy", "timer15.gif": "Đồng hồ đếm ngược 15 giây", "timer120.gif": "Đồng hồ đếm ngược 2 phút",
  "timer300_game.gif": "Đồng hồ đếm ngược 5 phút", "timer300_light.gif": "Đồng hồ đếm ngược 5 phút",
  "pic_gas.png": "Bếp gas và bình gas", "pic_ruou.png": "Chai rượu", "pic_giam.png": "Chai giấm ăn", "pic_urea.png": "Bao phân đạm urea",
  "badge_ok.png": "Dấu đúng", "badge_no.png": "Dấu sai", "star.png": "Ngôi sao",
};

// ---------------------------------------------------------------- slide wrapper
const REG = []; // animation/transition spec per slide (1-based index = position + 1)
const SECTIONS = new Set();

function shadow(op = 0.14, blur = 10, off = 3) {
  return { type: "outer", color: "1B1F3B", opacity: op, blur, offset: off, angle: 90 };
}

class Slide {
  constructor(pres, layout, opts = {}) {
    this.pres = pres;
    if (opts.section && !SECTIONS.has(opts.section)) { pres.addSection({ title: opts.section }); SECTIONS.add(opts.section); }
    this.s = pres.addSlide({ masterName: layout, sectionTitle: opts.section });
    this.layout = layout;
    this.names = new Set();
    this.main = [];
    this.trig = [];
    this.transition = opts.transition || "fade";
    this.idx = REG.length + 1;
    this.seq = 0;
    REG.push(this);
    if (opts.title) this.title(opts.title);
    if (opts.notes) this.s.addNotes(opts.notes);
  }
  name(n) {
    if (!n) n = `obj${++this.seq}`;
    if (this.names.has(n)) throw new Error(`duplicate name ${n} on slide ${this.idx}`);
    this.names.add(n);
    return n;
  }
  notes(t) { this.s.addNotes(t); }
  title(t, o = {}) {
    this.s.addText(R(t, { hl: this.layout === "GAME" ? C.sun : C.mintD }), { placeholder: "title", ...o });
  }
  // text box (no fill by default)
  text(t, o = {}) {
    const { name, hl, paraSpaceAfter, bulletIndent, align, ...rest } = o;
    const opts = {
      isTextBox: true, margin: 0, valign: "top", fontSize: 16, color: C.ink, align: align || "left",
      ...rest, objectName: this.name(name),
    };
    this.s.addText(R(t, { hl, paraSpaceAfter, bulletIndent, align: opts.align }), opts);
    return opts.objectName;
  }
  // text box from prepared runs
  rich(runs, o = {}) {
    const { name, ...rest } = o;
    const opts = { isTextBox: true, margin: 0, valign: "top", fontSize: 16, color: C.ink, ...rest, objectName: this.name(name) };
    this.s.addText(runs, opts);
    return opts.objectName;
  }
  // invisible click target on top of a composite object
  hit(x, y, w, h, name) {
    return this.shape("rect", { x, y, w, h, fill: { color: "FFFFFF", transparency: 100 }, name });
  }
  // shape, optionally with text
  shape(type, o = {}) {
    const { name, text, hl, paraSpaceAfter, align, ...rest } = o;
    const shp = this.pres.ShapeType[type] || type;
    const opts = { shape: shp, ...rest, objectName: this.name(name) };
    if (opts.fill && typeof opts.fill === "string") opts.fill = { color: opts.fill };
    if (opts.line && typeof opts.line === "string") opts.line = { color: opts.line, width: 1 };
    if (!opts.line) opts.line = { type: "none" };
    if (text !== undefined) {
      opts.align = align || "center";
      opts.valign = opts.valign || "middle";
      if (opts.margin === undefined) opts.margin = 4;
      this.s.addText(R(text, { hl, paraSpaceAfter, align: opts.align }), opts);
    } else {
      this.s.addShape(shp, opts);
    }
    return opts.objectName;
  }
  image(src, o = {}) {
    const { name, alt, ...rest } = o;
    const base = src.startsWith("image/") ? "" : src.split("/").pop();
    const opts = { altText: alt || ALT[base] || "Biểu tượng minh hoạ", ...rest, objectName: this.name(name) };
    if (src.startsWith("image/")) opts.data = src; else opts.path = src;
    this.s.addImage(opts);
    return opts.objectName;
  }
  // animation spec helpers
  click(...fx) { this.main.push({ on: "click", stages: [fx.flat()] }); return this; }
  clickStages(...stages) { this.main.push({ on: "click", stages }); return this; }
  auto(...fx) { this.main.push({ on: "auto", stages: [fx.flat()] }); return this; }
  autoStages(...stages) { this.main.push({ on: "auto", stages }); return this; }
  on(trigger, ...stages) { this.trig.push({ on: trigger, stages }); return this; }
}

// effect constructors: e(name, fx, {dur, delay, snd, path})
function E(n, fx, o = {}) { return { n, fx, ...o }; }

// ---------------------------------------------------------------- common components
function card(S, x, y, w, h, o = {}) {
  return S.shape("roundRect", {
    x, y, w, h, rectRadius: o.r ?? 0.16, fill: o.fill || C.white,
    line: o.line ? { color: o.line, width: o.lineW || 1.25 } : undefined,
    shadow: o.shadow === false ? undefined : shadow(o.sop ?? 0.12, 12, 3), name: o.name,
  });
}

function hexBadge(S, x, y, d, label, fill, o = {}) {
  return S.shape("hexagon", {
    x, y, w: d * 1.12, h: d, fill, text: label, fontSize: o.fontSize || 18, bold: true,
    color: o.color || C.white, name: o.name, margin: 0, shadow: o.shadow ? shadow(0.18, 8, 2) : undefined,
    rotate: o.rotate,
  });
}

function chip(S, x, y, w, h, text, fill, color, o = {}) {
  return S.shape("roundRect", {
    x, y, w, h, rectRadius: h / 2, fill, text, color, fontSize: o.fontSize || 14, bold: o.bold !== false,
    name: o.name, margin: 2, line: o.line ? { color: o.line, width: 1.25 } : undefined,
    shadow: o.shadow ? shadow(0.16, 8, 2) : undefined,
  });
}

// "Ghi vở" cue
function noteCue(S, x = 11.05, y = 0.5) {
  return chip(S, x, y, 1.65, 0.42, "✎  Ghi vở", C.sunT, C.sunD, { fontSize: 13, name: "cue_note" });
}

// ---------------------------------------------------------------- molecules (2D) for morph
const ATOM = {
  C: { fill: "3B4256", txt: "FFFFFF", r: 0.34 },
  H: { fill: "FFFFFF", txt: "1B1F3B", r: 0.22, line: "AEB6C8" },
  O: { fill: "E84855", txt: "FFFFFF", r: 0.31 },
  N: { fill: "2D6FE8", txt: "FFFFFF", r: 0.31 },
  Cl: { fill: "1FA463", txt: "FFFFFF", r: 0.36 },
};

// atoms: [{id, el, x, y}] (centre, inches); bonds: [{id, a, b, off}]
function mol(S, pre, atoms, bonds, o = {}) {
  const P = {};
  atoms.forEach((a) => (P[a.id] = a));
  const k = o.scale || 1;
  const bt = (o.bt || 0.085) * k;
  const names = { atoms: {}, bonds: {} };
  for (const b of bonds) {
    const A = P[b.a], B = P[b.b];
    let dx = B.x - A.x, dy = B.y - A.y;
    const len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;
    const off = (b.off || 0) * k;
    const cx = (A.x + B.x) / 2 + nx * off, cy = (A.y + B.y) / 2 + ny * off;
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    let L = len;
    if (o.style === "text") L = len - 2 * (o.gap || 0.24) * k;
    names.bonds[b.id] = S.shape("rect", {
      x: cx - L / 2, y: cy - bt / 2, w: L, h: bt, rotate: ang, fill: o.bondColor || (o.style === "text" ? C.ink : "A3ABBE"),
      name: `${pre}${b.id}`,
    });
  }
  for (const a of atoms) {
    const st = ATOM[a.el];
    if (o.style === "text") {
      const fs = (o.fontSize || 32) * k;
      const bw = 0.5 * k, bh = 0.6 * k;
      names.atoms[a.id] = S.text(a.label || a.el, {
        x: a.x - bw / 2, y: a.y - bh / 2, w: bw, h: bh, fontSize: fs, bold: true, align: "center", valign: "middle",
        color: a.color || (a.el === "C" ? C.ink : a.el === "O" ? C.red : C.ink2), name: `${pre}${a.id}`,
      });
    } else {
      const r = (a.r || st.r) * k;
      names.atoms[a.id] = S.shape("ellipse", {
        x: a.x - r, y: a.y - r, w: 2 * r, h: 2 * r, fill: st.fill,
        line: st.line ? { color: st.line, width: 1.5 } : undefined,
        text: o.noLabels ? undefined : a.label || a.el, color: st.txt, bold: true,
        fontSize: (a.el === "H" ? 13 : 17) * k * (o.fontK || 1), margin: 0,
        shadow: o.shadow === false ? undefined : shadow(0.22, 6, 2), name: `${pre}${a.id}`,
      });
    }
  }
  return names;
}

// formula with chosen elements highlighted (subscripts follow their element)
function hlFormula(f, els, base, hl, o = {}) {
  const runs = formulaRuns(f, {});
  const out = [];
  let lastHL = false;
  for (const r of runs) {
    if (r.options.baseline) { out.push({ text: r.text, options: { ...o, baseline: -500, color: lastHL ? hl : base } }); continue; }
    const toks = r.text.match(/[A-Z][a-z]?|[^A-Z]+/g) || [];
    for (const t of toks) {
      const h = els.includes(t);
      out.push({ text: t, options: { ...o, color: h ? hl : base } });
      lastHL = h;
    }
  }
  return out;
}

module.exports = { hlFormula, W, H, C, R, formulaRuns, icon, Slide, REG, E, shadow, card, hexBadge, chip, noteCue, mol, ATOM };
