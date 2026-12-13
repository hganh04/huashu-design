// Reusable slide components: section divider, quiz options, step rows
const path = require("path");
const { C, Slide, E, R, shadow, card, hexBadge, chip } = require("./lib");
const A = (f) => path.join(__dirname, "assets", f);

function sectionSlide(pres, o) {
  const s = new Slide(pres, "SECTION", { section: o.section, transition: "vortex:r", notes: o.notes });
  // big hexagon with lesson number
  const hx = s.shape("hexagon", { x: 8.55, y: 1.45, w: 4.1, h: 3.66, fill: o.color, name: "bighex", shadow: shadow(0.35, 30, 6) });
  const hl = s.text("TIẾT", { x: 8.55, y: 2.05, w: 4.1, h: 0.5, fontSize: 22, bold: true, color: C.ink, align: "center", charSpacing: 4, name: "hexlbl" });
  const hn = s.text(String(o.num), { x: 8.55, y: 2.45, w: 4.1, h: 2.1, fontSize: 130, bold: true, color: C.ink, align: "center", valign: "middle", name: "hexnum" });
  const d1 = s.shape("hexagon", { x: 7.85, y: 4.85, w: 0.9, h: 0.8, fill: { type: "none" }, line: { color: o.color, width: 2.5 }, name: "d1" });
  const d2 = s.shape("hexagon", { x: 12.25, y: 0.75, w: 0.62, h: 0.55, fill: { type: "none" }, line: { color: C.white, width: 2 }, name: "d2" });
  const d3 = s.shape("hexagon", { x: 12.0, y: 5.55, w: 0.45, h: 0.4, fill: C.sun, name: "d3" });
  const k = s.text(o.kicker, { x: 0.8, y: 1.45, w: 7, h: 0.45, fontSize: 20, bold: true, color: o.color, name: "kicker" });
  const t = s.text(o.title, { x: 0.8, y: 1.95, w: 7.3, h: 1.9, fontSize: 46, bold: true, color: C.white, valign: "top", name: "title", hl: C.sun });
  const items = o.items.map((it, i) => {
    const y = 4.05 + i * 0.62;
    const b = s.shape("hexagon", { x: 0.85, y: y + 0.08, w: 0.32, h: 0.28, fill: o.color, name: `ib${i}` });
    const tx = s.text(it, { x: 1.35, y, w: 6.6, h: 0.45, fontSize: 19, color: C.darkText, valign: "middle", name: `it${i}` });
    return [b, tx];
  });
  s.autoStages(
    [E(hx, "spin-in", { dur: 800 }), E(hl, "fade", { delay: 500 }), E(hn, "zoom", { delay: 450 })],
    [E(k, "rise"), E(t, "rise", { delay: 150 }), E(d1, "spin-in", { delay: 200 }), E(d2, "spin-in", { delay: 350 }), E(d3, "spin-in", { delay: 500 })],
    items.flatMap(([b, tx], i) => [E(b, "zoom", { delay: i * 150, dur: 350 }), E(tx, "fly-l", { delay: i * 150, dur: 500 })])
  );
  return s;
}

// Interactive A–D options. opts: [{text, fb}] ; correct index; geometry g
function quizOptions(s, opts, correct, g) {
  const L = ["A", "B", "C", "D"];
  const cols = [C.mint, C.coral, C.sun, C.violet];
  opts.forEach((op, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = g.x0 + col * (g.w + g.gx), y = g.y0 + row * (g.h + g.gy);
    const bg = s.shape("roundRect", { x, y, w: g.w, h: g.h, rectRadius: 0.18, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, name: `opt${i}`, shadow: shadow(0.3, 12, 4) });
    s.shape("hexagon", { x: x + 0.25, y: y + (g.h - 0.8) / 2 - (g.fbh ? 0.18 : 0), w: 0.9, h: 0.8, fill: cols[i], text: L[i], fontSize: 26, bold: true, color: C.ink, margin: 0, name: `ol${i}` });
    s.text(op.text, { x: x + 1.35, y: y + 0.14, w: g.w - 2.0, h: g.h - 0.14 - (g.fbh || 0.5), fontSize: g.fs || 18, color: C.white, valign: "middle", name: `ot${i}`, hl: C.sun });
    const ok = i === correct;
    const fb = s.text((ok ? "Chính xác! " : "Chưa đúng: ") + (op.fb || ""), {
      x: x + 1.35, y: y + g.h - (g.fbh || 0.5) - 0.06, w: g.w - 1.55, h: g.fbh || 0.5, fontSize: g.fbs || 14, bold: true,
      color: ok ? "7FF0D4" : "FFB3A3", valign: "middle", name: `fb${i}`,
    });
    const bd = s.image(A(ok ? "badge_ok.png" : "badge_no.png"), { x: x + g.w - 0.72, y: y - 0.16, w: 0.62, h: 0.62, name: `bd${i}` });
    const hit = s.hit(x, y, g.w, g.h, `hit${i}`);
    if (ok) {
      s.on(hit, [E(bd, "pop", { snd: "correct" }), E(bg, "pulse", { by: 106 }), E(fb, "fade", { delay: 150 })]);
    } else {
      s.on(hit, [E(bd, "pop", { snd: "wrong" }), E(fb, "fade", { delay: 150 })], [E(bd, "teeter")]);
    }
  });
}

module.exports = { A, sectionSlide, quizOptions };
