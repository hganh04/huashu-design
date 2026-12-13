// Tiết 2: CTPT, CTCT, đặc điểm cấu tạo, mạch carbon, Kỹ sư phân tử
const { C, Slide, E, R, shadow, card, hexBadge, chip, noteCue, mol, icon, hlFormula } = require("./lib");
const { A, sectionSlide } = require("./parts");
const SEC = "Tiết 2 – Công thức & cấu tạo";

// ASCII structural formula renderer: letters = atoms, '-' '|' '=' = bonds
function ascii(s, pre, art, x0, y0, o = {}) {
  const dx = o.dx || 0.22, dy = o.dy || 0.26, fs = o.fs || 15, t = o.t || 0.028;
  const rows = art.split("\n");
  const names = [];
  rows.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const cx = x0 + c * dx, cy = y0 + r * dy;
      if (ch === " ") return;
      if (ch === "-") names.push(s.shape("rect", { x: cx - dx * 0.42, y: cy - t / 2, w: dx * 0.84, h: t, fill: C.ink, name: `${pre}${r}_${c}` }));
      else if (ch === "=") {
        names.push(s.shape("rect", { x: cx - dx * 0.42, y: cy - t / 2 - 0.035, w: dx * 0.84, h: t, fill: C.ink, name: `${pre}${r}_${c}a` }));
        names.push(s.shape("rect", { x: cx - dx * 0.42, y: cy - t / 2 + 0.035, w: dx * 0.84, h: t, fill: C.ink, name: `${pre}${r}_${c}b` }));
      } else if (ch === "|") names.push(s.shape("rect", { x: cx - t / 2, y: cy - dy * 0.32, w: t, h: dy * 0.64, fill: C.ink, name: `${pre}${r}_${c}` }));
      else {
        const col = ch === "O" ? C.red : ch === "C" ? C.ink : C.ink2;
        names.push(s.text(ch, { x: cx - 0.2, y: cy - 0.16, w: 0.4, h: 0.32, fontSize: fs, bold: true, color: col, align: "center", valign: "middle", name: `${pre}${r}_${c}` }));
      }
    });
  });
  return names;
}
function asciiSize(art, dx, dy) {
  const rows = art.split("\n");
  return { w: (Math.max(...rows.map((r) => r.length)) - 1) * dx, h: (rows.length - 1) * dy };
}

module.exports = async function (pres) {
  // ============================================================ S18 Section 2
  sectionSlide(pres, {
    section: SEC, num: 2, color: C.violet, kicker: "Tiết 2",
    title: "Công thức & cấu tạo hợp chất hữu cơ",
    items: ["Báo cáo: Thám tử nhãn mác", "Công thức phân tử – công thức cấu tạo", "Đặc điểm cấu tạo · mạch carbon", "Thử thách: Kỹ sư phân tử"],
    notes: "TIẾT 2 (Tiết PPCT 59).\nHoạt động 2.2 – CTPT và CTCT (khoảng 20 phút).\nHoạt động 2.3 – Đặc điểm cấu tạo hợp chất hữu cơ (khoảng 25 phút, có lồng ghép luyện tập, vận dụng).",
  });

  // ============================================================ S19 Hook
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Chỉ vài nguyên tố mà có rất nhiều hợp chất – vì sao?",
      notes: "Mở đầu tiết học (3 phút): GV gọi 2 HS báo cáo nhanh nhiệm vụ “Truy tìm hợp chất hữu cơ” (tên sản phẩm – tên hợp chất hữu cơ). GV nhận xét và dẫn dắt: Chỉ từ một số ít nguyên tố C, H, O, N, … nhưng có rất nhiều hợp chất hữu cơ khác nhau. Để hiểu điều đó, cần biết cách biểu diễn thành phần và cấu tạo của phân tử.\nBấm 1: “bùng nổ” các công thức. Bấm 2: câu dẫn dắt.",
    });
    const atoms = [["C", "3B4256", C.white], ["H", C.white, C.ink], ["O", C.red, C.white], ["N", "2D6FE8", C.white]];
    const af = atoms.map(([e, f, t], i) => s.shape("ellipse", {
      x: 0.95 + (i % 2) * 1.55, y: 1.85 + Math.floor(i / 2) * 1.55, w: 1.25, h: 1.25, fill: f, line: e === "H" ? { color: "AEB6C8", width: 2 } : undefined,
      text: e, fontSize: 40, bold: true, color: t, name: `at${i}`, shadow: shadow(0.25, 10, 3),
    }));
    const lab = s.text("Vài nguyên tố…", { x: 0.8, y: 4.95, w: 3.3, h: 0.45, fontSize: 18, bold: true, color: C.muted, align: "center", name: "lab" });
    const arr = s.shape("rightArrow", { x: 4.3, y: 2.95, w: 1.0, h: 0.7, fill: C.sun, name: "arr" });
    const F = ["CH4", "C2H6", "C2H4", "C2H2", "C3H8", "C3H6", "C4H10", "C2H6O", "CH3COOH", "C6H12O6", "C12H22O11", "CH3Cl", "CCl4", "C6H6", "CO(NH2)2", "C3H7O2N"];
    const tints = [C.mintT, C.coralT, C.sunT, C.violetT, C.skyT];
    const jit = [[0, 0.1], [0.15, -0.05], [-0.1, 0.12], [0.08, 0], [0.12, 0.05], [-0.05, -0.08], [0.1, 0.1], [-0.12, 0], [0, -0.1], [0.14, 0.08], [-0.08, 0.06], [0.06, -0.06], [-0.1, 0.1], [0.12, -0.04], [0, 0.08], [0.1, -0.1]];
    const cf = F.map((f, i) => {
      const c = i % 4, r = Math.floor(i / 4);
      const w = f.length > 7 ? 1.7 : 1.45;
      return chip(s, 5.75 + c * 1.78 + jit[i][0], 1.6 + r * 1.0 + jit[i][1], w, 0.6, "{" + f + "}", tints[i % 5], C.ink, { fontSize: 18, name: `cf${i}` });
    });
    const lab2 = s.text("…rất nhiều hợp chất!", { x: 5.6, y: 5.55, w: 7.1, h: 0.45, fontSize: 18, bold: true, color: C.muted, align: "center", name: "lab2" });
    const bar = s.shape("roundRect", { x: 0.6, y: 6.1, w: 12.13, h: 0.68, rectRadius: 0.14, fill: C.ink, text: "→  Để giải thích, cần biết cách biểu diễn **thành phần** và **cấu tạo** của phân tử.", fontSize: 19, color: C.white, align: "left", margin: [18, 8, 0, 0], name: "bar", hl: C.sun });
    s.auto(...af.map((a, i) => E(a, "pop", { delay: i * 120 })), E(lab, "fade", { delay: 500 }));
    s.click(E(arr, "wipe-l", { dur: 400 }), ...cf.map((c, i) => E(c, "pop", { delay: 250 + i * 70, dur: 350, snd: i === 0 ? "pop" : undefined })), E(lab2, "fade", { delay: 1300 }));
    s.click(E(bar, "rise"));
  }

  // ============================================================ S20 Task 1: reading molecular formulas
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Nhiệm vụ 1: Đọc công thức phân tử",
      notes: "Nhiệm vụ 1 (cá nhân): hoàn thành bảng và điền từ vào chỗ trống. Bấm chuột để hiện đáp án từng dòng, sau đó hiện từ cần điền và thẻ “Giải mã CTPT”.\nĐáp án: C2H6 – C, H – 2 C, 6 H; C6H12O6 – C, H, O – 6 C, 12 H, 6 O; C2H4 – C, H – 2 C, 4 H; C4H10 – C, H – 4 C, 10 H.\nĐiền từ: thành phần nguyên tố – số lượng nguyên tử.\nHSKT: hoàn thành 2 dòng đầu của bảng (C2H6, C2H4); GV kiểm tra sau mỗi dòng.",
    });
    const cols = [[0.6, 2.2, "CTPT"], [2.8, 2.7, "Thành phần nguyên tố"], [5.5, 2.95, "Số nguyên tử mỗi nguyên tố"]];
    cols.forEach(([x, w, t], i) => s.shape("rect", { x, y: 1.5, w, h: 0.6, fill: C.ink, text: t, fontSize: 15, bold: true, color: C.white, name: `hd${i}` }));
    const rows = [["C2H6", "C, H", "2 C, 6 H"], ["C6H12O6", "C, H, O", "6 C, 12 H, 6 O"], ["C2H4", "C, H", "2 C, 4 H"], ["C4H10", "C, H", "4 C, 10 H"]];
    const rf = [];
    rows.forEach(([f, a, b], r) => {
      const y = 2.1 + r * 0.74;
      const fill = r % 2 ? "F3F6FB" : C.white;
      cols.forEach(([x, w], i) => s.shape("rect", { x, y, w, h: 0.74, fill, line: { color: C.line, width: 1 }, name: `cell${r}${i}` }));
      s.text("{" + f + "}", { x: 0.6, y, w: 2.2, h: 0.74, fontSize: 24, bold: true, color: C.ink, align: "center", valign: "middle", name: `f${r}` });
      const ta = s.text(a, { x: 2.8, y, w: 2.7, h: 0.74, fontSize: 20, bold: true, color: C.mintD, align: "center", valign: "middle", name: `a${r}` });
      const tb = s.text(b, { x: 5.5, y, w: 2.95, h: 0.74, fontSize: 20, bold: true, color: C.violetD, align: "center", valign: "middle", name: `b${r}` });
      rf.push([ta, tb]);
    });
    // fill-in sentence
    s.text("Công thức phân tử cho biết", { x: 0.6, y: 5.38, w: 3.3, h: 0.5, fontSize: 19, color: C.ink, valign: "middle", name: "s1" });
    s.shape("roundRect", { x: 3.95, y: 5.38, w: 1.75, h: 0.5, rectRadius: 0.08, fill: C.mintT, line: { color: C.mint, width: 1.25, dashType: "dash" }, name: "bl1" });
    s.text("nguyên tố và", { x: 5.8, y: 5.38, w: 2.4, h: 0.5, fontSize: 19, color: C.ink, valign: "middle", name: "s2" });
    s.shape("roundRect", { x: 0.6, y: 6.0, w: 1.6, h: 0.5, rectRadius: 0.08, fill: C.violetT, line: { color: C.violet, width: 1.25, dashType: "dash" }, name: "bl2" });
    s.text("nguyên tử của mỗi nguyên tố trong phân tử.", { x: 2.3, y: 6.0, w: 6.2, h: 0.5, fontSize: 19, color: C.ink, valign: "middle", name: "s3" });
    const w1 = s.text("thành phần", { x: 3.95, y: 5.38, w: 1.75, h: 0.5, fontSize: 19, bold: true, color: C.mintD, align: "center", valign: "middle", name: "w1" });
    const w2 = s.text("số lượng", { x: 0.6, y: 6.0, w: 1.6, h: 0.5, fontSize: 19, bold: true, color: C.violetD, align: "center", valign: "middle", name: "w2" });
    // decoder card
    const dc = card(s, 8.95, 1.5, 3.78, 5.0, { name: "dc" });
    const dt = s.text("Giải mã CTPT", { x: 9.2, y: 1.7, w: 3.3, h: 0.45, fontSize: 20, bold: true, color: C.ink, name: "dt" });
    const big = s.rich([
      { text: "C", options: { color: C.mintD } }, { text: "2", options: { color: C.violetD, baseline: -500 } },
      { text: "H", options: { color: C.mintD } }, { text: "6", options: { color: C.violetD, baseline: -500 } },
    ], { x: 8.95, y: 2.25, w: 3.78, h: 1.4, fontSize: 80, bold: true, align: "center", valign: "middle", name: "big" });
    const k1 = chip(s, 9.25, 3.85, 3.18, 0.62, "C, H → thành phần nguyên tố", C.mintT, C.mintD, { fontSize: 14, name: "k1" });
    const k2 = chip(s, 9.25, 4.65, 3.18, 0.62, "2, 6 → số nguyên tử", C.violetT, C.violetD, { fontSize: 14, name: "k2" });
    const k3 = s.text("Phân tử {C2H6} gồm 2 nguyên tử C và 6 nguyên tử H.", { x: 9.2, y: 5.45, w: 3.3, h: 0.85, fontSize: 14, color: C.muted, name: "k3" });
    rf.forEach(([a, b]) => s.click(E(a, "pop", { snd: "pop" }), E(b, "pop", { delay: 150 })));
    s.click(E(w1, "zoom", { snd: "correct" }), E(w2, "zoom", { delay: 250 }));
    s.click(E(dc, "rise"), E(dt, "fade", { delay: 150 }), E(big, "zoom", { delay: 250 }), E(k1, "fly-r", { delay: 550 }), E(k2, "fly-r", { delay: 700 }), E(k3, "fade", { delay: 900 }));
  }

  // ============================================================ S21 Structural formula & bonds
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Công thức cấu tạo (CTCT)",
      notes: "Nhiệm vụ 2 (cặp đôi): đọc SGK trang 104 – khái niệm CTCT, liên kết đơn, liên kết đôi.\nCTCT cho biết thành phần phân tử và trật tự liên kết giữa các nguyên tử trong phân tử.\nLiên kết đơn (một cặp electron dùng chung): một gạch nối (–); liên kết đôi (hai cặp electron dùng chung): hai gạch nối (=).\nBấm 1: ethane C2H6 (chỉ có liên kết đơn). Bấm 2: ethylene C2H4 (có 1 liên kết đôi C=C).",
    });
    const def = s.shape("roundRect", { x: 0.6, y: 1.5, w: 5.9, h: 1.55, rectRadius: 0.16, fill: C.mintT, text: "CTCT cho biết **thành phần phân tử** và **trật tự liên kết** giữa các nguyên tử trong phân tử.", fontSize: 20, color: C.ink, align: "left", margin: [16, 12, 0, 0], name: "def", hl: C.mintD });
    const b1 = card(s, 0.6, 3.3, 5.9, 1.55, { name: "b1" });
    const b1h = s.text("Liên kết đơn  [[–]]", { x: 0.9, y: 3.42, w: 5.3, h: 0.5, fontSize: 21, bold: true, color: C.ink, name: "b1h", hl: C.coralD });
    const b1t = s.text("**1 cặp** electron dùng chung → biểu diễn bằng **1 gạch nối**.", { x: 0.9, y: 3.95, w: 5.3, h: 0.75, fontSize: 17, color: C.ink, name: "b1t" });
    const b2 = card(s, 0.6, 5.05, 5.9, 1.55, { name: "b2" });
    const b2h = s.text("Liên kết đôi  [[=]]", { x: 0.9, y: 5.17, w: 5.3, h: 0.5, fontSize: 21, bold: true, color: C.ink, name: "b2h", hl: C.coralD });
    const b2t = s.text("**2 cặp** electron dùng chung → biểu diễn bằng **2 gạch nối**.", { x: 0.9, y: 5.7, w: 5.3, h: 0.75, fontSize: 17, color: C.ink, name: "b2t" });
    // ethane
    const k = 0.85;
    const eth = mol(s, "e1", [
      { id: "C1", el: "C", x: 8.6, y: 2.7 }, { id: "C2", el: "C", x: 10.0, y: 2.7 },
      { id: "H1", el: "H", x: 7.6, y: 2.7 }, { id: "H2", el: "H", x: 8.6, y: 1.85 }, { id: "H3", el: "H", x: 8.6, y: 3.55 },
      { id: "H4", el: "H", x: 11.0, y: 2.7 }, { id: "H5", el: "H", x: 10.0, y: 1.85 }, { id: "H6", el: "H", x: 10.0, y: 3.55 },
    ], [
      { id: "b0", a: "C1", b: "C2" }, { id: "b1", a: "C1", b: "H1" }, { id: "b2", a: "C1", b: "H2" }, { id: "b3", a: "C1", b: "H3" },
      { id: "b4", a: "C2", b: "H4" }, { id: "b5", a: "C2", b: "H5" }, { id: "b6", a: "C2", b: "H6" },
    ], { scale: k });
    const l1 = s.text("Ethane {C2H6}: chỉ có liên kết đơn", { x: 6.9, y: 3.95, w: 5.8, h: 0.4, fontSize: 16, bold: true, color: C.muted, align: "center", name: "l1" });
    const ety = mol(s, "e2", [
      { id: "C1", el: "C", x: 8.6, y: 5.25 }, { id: "C2", el: "C", x: 10.0, y: 5.25 },
      { id: "H1", el: "H", x: 7.85, y: 4.72 }, { id: "H2", el: "H", x: 7.85, y: 5.78 },
      { id: "H3", el: "H", x: 10.75, y: 4.72 }, { id: "H4", el: "H", x: 10.75, y: 5.78 },
    ], [
      { id: "b0a", a: "C1", b: "C2", off: -0.075 }, { id: "b0b", a: "C1", b: "C2", off: 0.075 },
      { id: "b1", a: "C1", b: "H1" }, { id: "b2", a: "C1", b: "H2" }, { id: "b3", a: "C2", b: "H3" }, { id: "b4", a: "C2", b: "H4" },
    ], { scale: k, bt: 0.065 });
    const l2 = s.text("Ethylene {C2H4}: có 1 liên kết đôi C=C", { x: 6.9, y: 6.22, w: 5.8, h: 0.4, fontSize: 16, bold: true, color: C.muted, align: "center", name: "l2" });
    const molFx = (m) => [...Object.values(m.bonds).map((b, i) => E(b, "fade", { delay: 100 + i * 40 })), ...Object.values(m.atoms).map((a, i) => E(a, "pop", { delay: i * 70, dur: 350 }))];
    s.auto(E(def, "rise"));
    s.click(E(b1, "rise"), E(b1h, "fade", { delay: 150 }), E(b1t, "fade", { delay: 250 }), ...molFx(eth), E(l1, "fade", { delay: 500 }));
    s.click(E(b2, "rise"), E(b2h, "fade", { delay: 150 }), E(b2t, "fade", { delay: 250 }), ...molFx(ety), E(l2, "fade", { delay: 500 }));
  }

  // ============================================================ S22 / S23 full vs condensed (morph)
  const FULL = {
    C1: [5.1, 3.45, "C"], C2: [6.5, 3.45, "C"], O: [7.9, 3.45, "O"],
    hA: [3.7, 3.45, "H"], hB: [5.1, 2.3, "H"], hC: [5.1, 4.6, "H"], hD: [6.5, 2.3, "H"], hE: [6.5, 4.6, "H"], hF: [9.3, 3.45, "H"],
  };
  const CONDY = 3.45;
  const COND = { C1: [4.75, CONDY], hA: [5.18, CONDY], hB: [5.18, CONDY], hC: [5.18, CONDY], C2: [6.39, CONDY], hD: [6.81, CONDY], hE: [6.81, CONDY], O: [8.05, CONDY], hF: [8.51, CONDY] };
  for (const mode of ["full", "cond"]) {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: mode === "full" ? "fade" : "morph",
      title: mode === "full" ? "CTCT dạng đầy đủ" : "CTCT dạng thu gọn",
      notes: mode === "full"
        ? "Ví dụ: ethylic alcohol (C2H6O). CTCT dạng đầy đủ biểu diễn tất cả các liên kết giữa các nguyên tử.\nChuyển sang slide sau (hiệu ứng Morph) để thấy các nguyên tử H “gom” lại thành nhóm."
        : "GV hướng dẫn cách viết CTCT thu gọn: viết gộp nguyên tử H vào nguyên tử C (hoặc O) liên kết với nó thành từng nhóm: CH3–CH2–OH.\nBấm chuột để tô màu từng nhóm nguyên tử.",
    });
    card(s, 1.0, 1.5, 11.33, 3.95, { name: "!!panel" });
    chip(s, 8.45, 1.75, 3.6, 0.5, "Ethylic alcohol · CTPT {C2H6O}", C.ink, C.white, { fontSize: 15, name: "!!tag" });
    const fs = 46;
    const P = mode === "full" ? FULL : COND;
    const groups = [];
    if (mode === "cond") {
      const g = [[4.45, 1.3, C.mintT, "{CH3}"], [6.1, 1.3, C.sunT, "{CH2}"], [7.72, 1.08, C.violetT, "{OH}"]];
      g.forEach(([x, w, f, l], i) => {
        const r = s.shape("roundRect", { x, y: CONDY - 0.52, w, h: 1.04, rectRadius: 0.16, fill: f, name: `grp${i}` });
        const t = s.text("nhóm " + l, { x: x - 0.2, y: CONDY + 0.62, w: w + 0.4, h: 0.4, fontSize: 15, bold: true, color: C.muted, align: "center", name: `grpl${i}` });
        groups.push([r, t]);
      });
    }
    // bonds
    const bt = 0.075;
    const hb = (n, x1, x2, y) => s.shape("rect", { x: x1, y: y - bt / 2, w: x2 - x1, h: bt, fill: C.ink, name: n });
    const vb = (n, x, y1, y2) => s.shape("rect", { x: x - bt / 2, y: y1, w: bt, h: y2 - y1, fill: C.ink, name: n });
    if (mode === "full") {
      hb("!!bA", 4.0, 4.8, 3.45); vb("!!bB", 5.1, 2.66, 3.1); vb("!!bC", 5.1, 3.8, 4.24);
      hb("!!b12", 5.4, 6.2, 3.45); vb("!!bD", 6.5, 2.66, 3.1); vb("!!bE", 6.5, 3.8, 4.24);
      hb("!!b2O", 6.8, 7.6, 3.45); hb("!!bF", 8.2, 9.0, 3.45);
    } else {
      hb("!!b12", 5.68, 6.1, CONDY); hb("!!b2O", 7.32, 7.74, CONDY);
      s.text("3", { x: 5.35, y: CONDY - 0.05, w: 0.32, h: 0.55, fontSize: 30, bold: true, color: C.ink2, align: "center", valign: "middle", name: "sub3" });
      s.text("2", { x: 6.98, y: CONDY - 0.05, w: 0.32, h: 0.55, fontSize: 30, bold: true, color: C.ink2, align: "center", valign: "middle", name: "sub2" });
    }
    for (const [id, v] of Object.entries(P)) {
      const el = (FULL[id] || [])[2];
      s.text(el, { x: v[0] - 0.32, y: v[1] - 0.4, w: 0.64, h: 0.8, fontSize: fs, bold: true, color: el === "O" ? C.red : el === "C" ? C.ink : C.ink2, align: "center", valign: "middle", name: `!!a${id}` });
    }
    const cap = s.shape("roundRect", {
      x: 1.0, y: 5.7, w: 11.33, h: 1.0, rectRadius: 0.16, fill: mode === "full" ? C.skyT : C.mintT, name: "!!cap",
      text: mode === "full" ? "**Dạng đầy đủ:** biểu diễn **tất cả** các liên kết giữa các nguyên tử trong phân tử." : "**Dạng thu gọn:** viết gộp nguyên tử H vào nguyên tử C (hoặc O) liên kết với nó thành từng nhóm.",
      fontSize: 19, color: C.ink, align: "left", margin: [18, 12, 0, 0],
    });
    if (mode === "cond") groups.forEach(([r, t], i) => s.click(E(r, "zoom", { snd: "pop" }), E(t, "fade", { delay: 200 })));
  }

  // ============================================================ S24 Figure 22.2 task
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Nhiệm vụ 2: CTPT hay CTCT?",
      notes: "Quan sát Hình 22.2 và thực hiện các yêu cầu 1, 2, 3 (SGK trang 105).\nBấm 1: gắn nhãn CTPT/CTCT. Bấm 2: hiện CTCT thu gọn. Bấm 3: chỉ ra các chất cùng CTPT.\nĐáp án: 1. CTPT: (1) C4H10 và (4) C2H6O. CTCT: (2), (3), (5), (6).\n2. (2) CH3–CH2–CH2–CH3; (3) CH3–CH(CH3)–CH3; (5) CH3–CH2–OH; (6) CH3–O–CH3.\n3. (2) và (3) có cùng CTPT C4H10; (5) và (6) có cùng CTPT C2H6O.\nKhắc sâu: C2H6 và C2H4 cùng chứa C và H, vì sao CTPT khác nhau? → số nguyên tử H khác nhau do cách liên kết khác nhau (C2H4 có liên kết đôi C=C). Hai chất (5) và (6) cùng CTPT nhưng CTCT khác nhau → tính chất khác nhau.\nHSKT: thực hiện câu 1 (nhận ra CTPT, CTCT).",
    });
    const q = s.shape("roundRect", { x: 0.6, y: 1.35, w: 12.13, h: 0.5, rectRadius: 0.1, fill: "F3F6FB", text: "**1.** Đâu là CTPT, đâu là CTCT?   **2.** Viết CTCT thu gọn của (2), (3), (5), (6).   **3.** Những chất nào có cùng CTPT?", fontSize: 15, color: C.ink, name: "q" });
    const art = {
      2: "  H H H H\n  | | | |\nH-C-C-C-C-H\n  | | | |\n  H H H H",
      3: "  H H H\n  | | |\nH-C-C-C-H\n  | | |\n  H | H\n  H-C-H\n    |\n    H",
      5: "  H H\n  | |\nH-C-C-O-H\n  | |\n  H H",
      6: "  H   H\n  |   |\nH-C-O-C-H\n  |   |\n  H   H",
    };
    const cond = { 2: "{CH3–CH2–CH2–CH3}", 3: "{CH3–CH(CH3)–CH3}", 5: "{CH3–CH2–OH}", 6: "{CH3–O–CH3}" };
    const isF = { 1: "C4H10", 4: "C2H6O" };
    const tags = [], conds = [];
    for (let k = 1; k <= 6; k++) {
      const col = (k - 1) % 3, row = Math.floor((k - 1) / 3);
      const x = 0.6 + col * 4.14, y = 2.0 + row * 2.45, w = 3.85, h = 2.3;
      card(s, x, y, w, h, { name: `c${k}` });
      s.shape("ellipse", { x: x + 0.15, y: y + 0.15, w: 0.5, h: 0.5, fill: C.ink, text: String(k), fontSize: 15, bold: true, color: C.white, margin: 0, name: `n${k}` });
      if (isF[k]) {
        s.text("{" + isF[k] + "}", { x, y: y + 0.55, w, h: 1.0, fontSize: 40, bold: true, color: C.ink, align: "center", valign: "middle", name: `ff${k}` });
      } else {
        const small = k === 3;
        const dx = small ? 0.22 : 0.25, dy = small ? 0.19 : 0.24, fs = small ? 13 : 16;
        const sz = asciiSize(art[k], dx, dy);
        const ax = x + (w - sz.w) / 2, ay = y + (small ? 0.3 : 0.66);
        ascii(s, `s${k}_`, art[k], ax, ay, { dx, dy, fs });
        conds.push(s.text(cond[k], { x: x + 0.1, y: y + h - 0.5, w: w - 0.2, h: 0.42, fontSize: 17, bold: true, color: C.mintD, align: "center", valign: "middle", name: `cd${k}` }));
      }
      tags.push(chip(s, x + w - 1.0, y + 0.12, 0.85, 0.34, isF[k] ? "CTPT" : "CTCT", isF[k] ? C.sun : C.mint, C.ink, { fontSize: 13, name: `tg${k}` }));
    }
    const fr1 = s.shape("roundRect", { x: 4.62, y: 1.92, w: 8.17, h: 2.46, rectRadius: 0.2, fill: { type: "none" }, line: { color: C.mint, width: 3.5 }, name: "fr1" });
    const fr2 = s.shape("roundRect", { x: 4.62, y: 4.37, w: 8.17, h: 2.46, rectRadius: 0.2, fill: { type: "none" }, line: { color: C.violet, width: 3.5 }, name: "fr2" });
    const ans = s.shape("roundRect", { x: 0.6, y: 1.35, w: 12.13, h: 0.5, rectRadius: 0.1, fill: C.ink, text: "(2), (3) cùng CTPT [[{C4H10}]]  ·  (5), (6) cùng CTPT [[{C2H6O}]]  →  **Một CTPT có thể ứng với nhiều CTCT!**", fontSize: 15, color: C.white, name: "ans", hl: C.sun });
    s.click(...tags.map((t, i) => E(t, "pop", { delay: i * 120, snd: i === 0 ? "pop" : undefined })));
    s.click(...conds.map((c, i) => E(c, "fade", { delay: i * 200 })));
    s.click(E(fr1, "zoom", { snd: "correct" }), E(fr2, "zoom", { delay: 250 }), E(ans, "wipe-l", { delay: 400 }));
  }

  // ============================================================ S25 Conclusion II
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "glitter:l", title: "II. Công thức phân tử và công thức cấu tạo",
      notes: "Kết luận (ghi bảng):\n• CTPT cho biết thành phần nguyên tố và số lượng nguyên tử của mỗi nguyên tố trong phân tử.\n• CTCT cho biết trật tự liên kết và cách thức liên kết giữa các nguyên tử trong phân tử. Liên kết đơn: một gạch nối (–); liên kết đôi: hai gạch nối (=). CTCT có dạng đầy đủ và dạng thu gọn. Ví dụ: ethylic alcohol (C2H6O) – thu gọn: CH3–CH2–OH.\nLưu ý: CTPT của hợp chất hữu cơ thường viết theo thứ tự C, H rồi đến các nguyên tố khác; một CTPT có thể ứng với nhiều CTCT khác nhau.",
    });
    noteCue(s);
    const mk = (x, col, tint, head, body, ex, nm) => {
      const c = card(s, x, 1.5, 5.95, 3.95, { name: `${nm}c` });
      const h = chip(s, x + 0.3, 1.75, 3.9, 0.55, head, col, C.ink, { fontSize: 17, name: `${nm}h` });
      const b = s.text(body, { x: x + 0.35, y: 2.5, w: 5.3, h: 1.6, fontSize: 18, color: C.ink, name: `${nm}b`, hl: C.ink2, paraSpaceAfter: 4 });
      const e = s.shape("roundRect", { x: x + 0.3, y: 4.25, w: 5.35, h: 0.95, rectRadius: 0.12, fill: tint, text: ex, fontSize: 28, bold: true, color: C.ink, name: `${nm}e` });
      return [c, h, b, e];
    };
    const L = mk(0.6, C.sun, C.sunT, "Công thức phân tử (CTPT)", "Cho biết **thành phần nguyên tố** và **số lượng nguyên tử** của mỗi nguyên tố trong phân tử.", "{C2H6O}", "L");
    const Rr = mk(6.78, C.mint, C.mintT, "Công thức cấu tạo (CTCT)", "Cho biết **trật tự liên kết** và **cách thức liên kết** giữa các nguyên tử.\n• Liên kết đơn: –    • Liên kết đôi: =\n• Có dạng **đầy đủ** và dạng **thu gọn**.", "{CH3–CH2–OH}", "R");
    const n1 = s.shape("roundRect", { x: 0.6, y: 5.7, w: 5.95, h: 1.0, rectRadius: 0.14, fill: "F3F6FB", text: "CTPT hợp chất hữu cơ thường viết theo thứ tự **C, H** rồi đến các nguyên tố khác.", fontSize: 16, color: C.ink, align: "left", margin: [16, 10, 0, 0], name: "n1" });
    const n2 = s.shape("roundRect", { x: 6.78, y: 5.7, w: 5.95, h: 1.0, rectRadius: 0.14, fill: C.coralT, text: "Một CTPT có thể ứng với **nhiều** CTCT khác nhau!", fontSize: 17, color: C.ink, align: "left", margin: [16, 10, 0, 0], name: "n2", hl: C.coralD });
    const fx = (arr) => arr.map((o, i) => E(o, i === 0 ? "rise" : i === 3 ? "zoom" : "fade", { delay: i * 150 }));
    s.auto(...fx(L));
    s.click(...fx(Rr));
    s.click(E(n1, "rise"), E(n2, "rise", { delay: 200 }));
  }

  // ============================================================ S26 Activity 2.3 questions
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Đặc điểm cấu tạo – suy nghĩ cá nhân",
      notes: "Hoạt động 2.3 (khoảng 25 phút): HS làm việc cá nhân, đọc mục III (SGK trang 105 – 106), quan sát Hình 22.2, 22.3, Bảng 22.1 và trả lời 4 câu hỏi.\nGV gợi ý: đếm số gạch nối quanh mỗi nguyên tử C, H, O trong Hình 22.2. Mô hình bên phải: phân tử methane CH4.\nHSKT: trả lời câu 2 và câu 3 (chỉ cần gọi tên 3 dạng mạch); HS khuyết tật nghe, nói chỉ vào từng dạng mạch trên Hình 22.3 khi GV gọi tên; HS khuyết tật vận động trả lời miệng; HS khuyết tật thần kinh được giao đếm số gạch nối quanh 1 nguyên tử C.",
    });
    const qs = [
      "Liên kết hoá học trong hợp chất hữu cơ chủ yếu là loại liên kết nào? Vì sao?",
      "Trong hợp chất hữu cơ, các nguyên tố **C, H, O** có hoá trị bao nhiêu?",
      "Mạch carbon được hình thành như thế nào? Có những **dạng mạch carbon** nào?",
      "Vì sao nhiều hợp chất khác nhau, tính chất khác nhau lại có **cùng CTPT**? (Bảng 22.1)",
    ];
    const cols = [C.mint, C.coral, C.sun, C.violet];
    const fx = [];
    qs.forEach((q, i) => {
      const y = 1.5 + i * 1.3;
      const c = card(s, 0.6, y, 7.9, 1.12, { name: `qc${i}` });
      const b = hexBadge(s, 0.85, y + 0.24, 0.65, String(i + 1), cols[i], { color: C.ink, name: `qb${i}`, fontSize: 20 });
      const t = s.text(q, { x: 1.8, y: y + 0.08, w: 6.5, h: 0.96, fontSize: 18, color: C.ink, valign: "middle", name: `qt${i}`, hl: C.mintD });
      fx.push(E(c, "fly-l", { delay: i * 150 }), E(b, "spin-in", { delay: i * 150 + 200 }), E(t, "fade", { delay: i * 150 + 150 }));
    });
    s.image(A("methane.gif"), { x: 8.95, y: 1.35, w: 3.75, h: 3.75, name: "gif" });
    s.text("Methane {CH4}", { x: 8.95, y: 5.05, w: 3.75, h: 0.4, fontSize: 16, bold: true, color: C.muted, align: "center", name: "gl" });
    const tip = s.shape("roundRect", { x: 8.95, y: 5.6, w: 3.78, h: 1.1, rectRadius: 0.14, fill: C.sunT, text: "**Gợi ý:** đếm số gạch nối quanh mỗi nguyên tử C, H, O.", fontSize: 15, color: C.ink, align: "left", margin: [14, 10, 0, 0], name: "tip" });
    s.auto(...fx, E(tip, "rise", { delay: 800 }));
  }

  // ============================================================ S27 Covalent bonds & valence
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Liên kết cộng hoá trị – carbon luôn hoá trị IV",
      notes: "Đáp án câu 1: chủ yếu là liên kết cộng hoá trị, vì hợp chất hữu cơ được tạo thành chủ yếu từ các nguyên tố phi kim.\nĐáp án câu 2: C hoá trị IV; H hoá trị I; O hoá trị II.\nMẹo cho HS: hoá trị = số “tay” (gạch nối) của mỗi nguyên tử.",
    });
    const top = s.shape("roundRect", { x: 0.6, y: 1.5, w: 7.6, h: 1.35, rectRadius: 0.16, fill: C.mintT, text: "Liên kết chủ yếu là **liên kết cộng hoá trị** – vì hợp chất hữu cơ được tạo thành chủ yếu từ các nguyên tố **phi kim**.", fontSize: 19, color: C.ink, align: "left", margin: [16, 12, 0, 0], name: "top", hl: C.mintD });
    const atomsDef = [["C", 1.95, 4, "IV", [0, 90, 180, 270], "3B4256", C.white], ["O", 4.6, 2, "II", [0, 180], C.red, C.white], ["H", 6.95, 1, "I", [0], C.white, C.ink]];
    const groupsFx = [];
    for (const [el, cx, n, hv, angs, fill, tc] of atomsDef) {
      const cy = 4.3, r = el === "H" ? 0.42 : 0.55, L = 0.62;
      const stubs = angs.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const mx = cx + Math.cos(rad) * (r + L / 2 - 0.05), my = cy + Math.sin(rad) * (r + L / 2 - 0.05);
        return s.shape("roundRect", { x: mx - L / 2, y: my - 0.07, w: L, h: 0.14, rectRadius: 0.07, rotate: a, fill: C.sun, name: `st${el}${i}` });
      });
      const at = s.shape("ellipse", { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, fill, line: el === "H" ? { color: "AEB6C8", width: 2 } : undefined, text: el, fontSize: el === "H" ? 28 : 36, bold: true, color: tc, name: `at${el}`, shadow: shadow(0.25, 8, 3) });
      const lb = s.text(`Hoá trị **${hv}**\n(${n} liên kết)`, { x: cx - 1.1, y: 5.65, w: 2.2, h: 0.8, fontSize: 17, color: C.ink, align: "center", name: `lb${el}`, hl: C.coralD });
      groupsFx.push([E(at, "pop", { snd: "pop" }), ...stubs.map((st, i) => E(st, "zoom", { delay: 250 + i * 120, dur: 300 })), E(lb, "fade", { delay: 400 })]);
    }
    s.image(A("methane.gif"), { x: 8.55, y: 1.35, w: 4.2, h: 4.2, name: "gif" });
    const cap = s.text("{CH4}: 1 nguyên tử C liên kết với **4** nguyên tử H", { x: 8.55, y: 5.6, w: 4.2, h: 0.75, fontSize: 16, color: C.muted, align: "center", name: "cap", hl: C.coralD });
    s.auto(E(top, "rise"));
    groupsFx.forEach((g) => s.click(...g));
    s.click(E(cap, "fade"));
  }

  // ============================================================ S28–S30 Carbon chains (morph trio)
  const CH = { C1: [6.3, 4.55], C2: [7.75, 3.65], C3: [9.2, 4.55], C4: [10.65, 3.65], C5: [12.1, 4.55] };
  const BR = { C1: [6.7, 4.55], C2: [8.15, 3.65], C3: [9.6, 4.55], C4: [11.05, 3.65], C5: [8.15, 2.2] };
  const ring = {};
  ["C1", "C2", "C3", "C4", "C5"].forEach((id, i) => {
    const th = ((198 + 72 * i) * Math.PI) / 180;
    ring[id] = [9.3 + 1.3 * Math.cos(th), 3.95 + 1.3 * Math.sin(th)];
  });
  const chainBonds = [["b1", "C1", "C2"], ["b2", "C2", "C3"], ["b3", "C3", "C4"], ["b4", "C4", "C5"]];
  const brBonds = [["b1", "C1", "C2"], ["b2", "C2", "C3"], ["b3", "C3", "C4"], ["b4", "C2", "C5"]];
  const ringBonds = [["b1", "C1", "C2"], ["b2", "C2", "C3"], ["b3", "C3", "C4"], ["b4", "C4", "C5"], ["b5", "C5", "C1"]];
  const variants = [
    [CH, chainBonds, 0, "VD: {CH3–CH2–CH2–CH2–CH3}"],
    [BR, brBonds, 1, "VD: {CH3–CH(CH3)–CH2–CH3}"],
    [ring, ringBonds, 2, "VD: vòng 5 nguyên tử C ({C5H10})"],
  ];
  for (const [pos, bonds, active, ex] of variants) {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: active === 0 ? "fade" : "morph", title: "Mạch carbon",
      notes: active === 0
        ? "Đáp án câu 3: các nguyên tử C liên kết trực tiếp với nhau tạo thành mạch carbon: mạch hở không phân nhánh, mạch hở phân nhánh, mạch vòng.\nChuyển slide (hiệu ứng Morph) để thấy mạch biến đổi: không phân nhánh → phân nhánh → mạch vòng. Mô hình chỉ vẽ các nguyên tử C."
        : active === 1 ? "Mạch hở, phân nhánh: có nguyên tử C liên kết với 3 (hoặc 4) nguyên tử C khác." : "Mạch vòng: các nguyên tử C liên kết khép kín thành vòng.",
    });
    s.text("Các nguyên tử carbon có thể liên kết **trực tiếp** với nhau tạo thành **mạch carbon**.", { x: 0.6, y: 1.5, w: 4.7, h: 1.1, fontSize: 19, color: C.ink, name: "!!intro", hl: C.mintD });
    const labels = ["Mạch hở, không phân nhánh", "Mạch hở, phân nhánh", "Mạch vòng"];
    labels.forEach((l, i) => s.shape("roundRect", { x: 0.6, y: 2.85 + i * 0.8, w: 4.6, h: 0.64, rectRadius: 0.32, fill: "EEF3FA", name: `!!lbg${i}` }));
    s.shape("roundRect", { x: 0.6, y: 2.85 + active * 0.8, w: 4.6, h: 0.64, rectRadius: 0.32, fill: C.mint, name: "!!act", shadow: shadow(0.2, 8, 2) });
    labels.forEach((l, i) => s.text(`${i + 1}   ${l}`, { x: 0.85, y: 2.85 + i * 0.8, w: 4.2, h: 0.64, fontSize: 18, bold: i === active, color: C.ink, valign: "middle", name: `!!lt${i}` }));
    s.shape("roundRect", { x: 0.6, y: 5.45, w: 4.6, h: 0.95, rectRadius: 0.14, fill: C.sunT, text: ex, fontSize: 17, bold: true, color: C.ink, align: "left", margin: [14, 8, 0, 0], name: "!!ex" });
    const atoms = Object.entries(pos).map(([id, [x, y]]) => ({ id, el: "C", x, y, r: 0.42 }));
    const m = mol(s, "!!k", atoms, bonds.map(([id, a, b]) => ({ id, a, b })), { bt: 0.14, bondColor: "8F98AE", fontK: 1.35 });
    s.text("(mô hình chỉ vẽ các nguyên tử C)", { x: 6.0, y: 6.25, w: 6.7, h: 0.35, fontSize: 13, italic: true, color: C.faint, align: "center", name: "!!note" });
    if (active === 0) {
      s.auto(...Object.values(m.atoms).map((a, i) => E(a, "pop", { delay: i * 150 })), ...Object.values(m.bonds).map((b, i) => E(b, "fade", { delay: 300 + i * 150 })));
    }
  }

  // ============================================================ S31 Same formula, different compounds
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Cùng CTPT {C2H6O} nhưng là hai chất khác nhau!",
      notes: "Đáp án câu 4: (2) và (3) cùng CTPT C4H10; (5) và (6) cùng CTPT C2H6O. Các chất này có trật tự liên kết giữa các nguyên tử khác nhau nên là những chất khác nhau, tính chất khác nhau (Bảng 22.1).\nGV hỏi mở rộng: Ethylic alcohol và dimethyl ether cùng CTPT C2H6O nhưng vì sao một chất là chất lỏng, tác dụng với natri, còn chất kia là chất khí, không tác dụng với natri?\n→ Tính chất của hợp chất hữu cơ phụ thuộc đồng thời vào thành phần phân tử và cấu tạo hoá học.",
    });
    const mk = (x, gif, name, f, st, na, pos, tint, dk, nm) => {
      const c = card(s, x, 1.5, 5.9, 4.15, { name: `${nm}c` });
      s.image(A(gif), { x: x + 0.12, y: 1.65, w: 2.75, h: 2.75, name: `${nm}g` });
      s.text(name, { x: x + 2.95, y: 1.75, w: 2.8, h: 0.45, fontSize: 21, bold: true, color: C.ink, name: `${nm}n` });
      s.text(f, { x: x + 2.95, y: 2.22, w: 2.8, h: 0.45, fontSize: 20, bold: true, color: dk, name: `${nm}f` });
      const p1 = s.shape("roundRect", { x: x + 2.95, y: 2.8, w: 2.75, h: 0.72, rectRadius: 0.1, fill: tint, text: "Trạng thái: **" + st + "**", fontSize: 16, color: C.ink, align: "left", margin: [10, 6, 0, 0], name: `${nm}p1` });
      const p2 = s.shape("roundRect", { x: x + 2.95, y: 3.62, w: 2.75, h: 0.72, rectRadius: 0.1, fill: tint, text: "Tác dụng với Na: **" + na + "**", fontSize: 16, color: C.ink, align: "left", margin: [10, 6, 0, 0], name: `${nm}p2` });
      const ps = s.text(pos, { x: x + 0.3, y: 4.6, w: 5.3, h: 0.85, fontSize: 16, color: C.ink, valign: "middle", name: `${nm}ps`, hl: dk });
      return [p1, p2, ps];
    };
    const L = mk(0.6, "ethanol.gif", "Ethylic alcohol", "{CH3–CH2–OH}", "lỏng", "có", "Nguyên tử O nằm ở **cuối** mạch, liên kết với 1 nguyên tử H.", C.mintT, C.mintD, "L");
    const Rr = mk(6.83, "dimethylether.gif", "Dimethyl ether", "{CH3–O–CH3}", "khí", "không", "Nguyên tử O nằm **giữa** hai nguyên tử C.", C.coralT, C.coralD, "R");
    const ne = s.shape("ellipse", { x: 6.29, y: 2.75, w: 0.75, h: 0.75, fill: C.coral, text: "≠", fontSize: 32, bold: true, color: C.white, margin: 0, name: "ne", shadow: shadow(0.3, 8, 3) });
    const bar = s.shape("roundRect", { x: 0.6, y: 5.85, w: 12.13, h: 0.9, rectRadius: 0.14, fill: C.ink, text: "Mỗi hợp chất hữu cơ có **một trật tự liên kết xác định** → tính chất phụ thuộc vào thành phần phân tử **và** cấu tạo hoá học.", fontSize: 18, color: C.white, align: "left", margin: [18, 12, 0, 0], name: "bar", hl: C.sun });
    s.click(...L.map((o, i) => E(o, "fly-r", { delay: i * 150 })), ...Rr.map((o, i) => E(o, "fly-r", { delay: 200 + i * 150 })), E(ne, "spin-in", { delay: 600, snd: "pop" }));
    s.click(E(bar, "rise"));
  }

  // ============================================================ S32 Conclusion III
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "glitter:l", title: "III. Đặc điểm cấu tạo hợp chất hữu cơ",
      notes: "Kết luận (ghi bảng):\n• Thành phần phân tử nhất thiết chứa C, thường có H, O, N, Cl, S, …\n• Liên kết hoá học chủ yếu là liên kết cộng hoá trị; carbon luôn có hoá trị IV.\n• Các nguyên tử C liên kết với nhau tạo mạch carbon: mạch hở không phân nhánh, mạch hở phân nhánh, mạch vòng.\n• Mỗi hợp chất hữu cơ có một trật tự liên kết xác định; tính chất phụ thuộc vào thành phần phân tử và cấu tạo hoá học.\nBấm chuột để hiện từng ý (phù hợp nhịp ghi vở).",
    });
    noteCue(s);
    const items = [
      ["GiAtom", C.mint, C.mintT, "Thành phần phân tử **nhất thiết** chứa C, thường có H, O, N, Cl, S, …"],
      ["GiLinkedRings", C.coral, C.coralT, "Liên kết chủ yếu là **liên kết cộng hoá trị**; carbon luôn có **hoá trị IV**."],
      ["GiHexes", C.sunD, C.sunT, "Các nguyên tử C liên kết với nhau tạo **mạch carbon**: không phân nhánh, phân nhánh, mạch vòng."],
      ["GiDna1", C.violet, C.violetT, "Mỗi hợp chất có **một trật tự liên kết xác định**; tính chất phụ thuộc vào thành phần và cấu tạo hoá học."],
    ];
    for (let i = 0; i < 4; i++) {
      const [ic, col, tint, t] = items[i];
      const x = 0.6 + (i % 2) * 6.18, y = 1.5 + Math.floor(i / 2) * 2.65;
      const c = card(s, x, y, 5.95, 2.4, { name: `c${i}` });
      const cc = s.shape("ellipse", { x: x + 0.3, y: y + 0.55, w: 1.3, h: 1.3, fill: tint, name: `cc${i}` });
      const im = s.image(await icon("gi", ic, col), { x: x + 0.6, y: y + 0.85, w: 0.7, h: 0.7, name: `ic${i}` });
      const tx = s.text(t, { x: x + 1.85, y: y + 0.2, w: 3.9, h: 2.0, fontSize: 19, color: C.ink, valign: "middle", name: `t${i}`, hl: C.mintD });
      s.click(E(c, "rise"), E(cc, "zoom", { delay: 150 }), E(im, "spin-in", { delay: 200 }), E(tx, "fade", { delay: 250 }));
    }
  }

  // ============================================================ S33 Game 3 intro: Kỹ sư phân tử
  {
    const s = new Slide(pres, "GAME", {
      section: SEC, transition: "honeycomb", title: "Thử thách: [[Kỹ sư phân tử]]",
      notes: "NHIỆM VỤ LUYỆN TẬP – VẬN DỤNG CUỐI TIẾT 2 (khoảng 10 phút).\nLuyện tập (nhóm 4): sử dụng bộ mô hình, lắp ghép các CTCT có thể có ứng với CTPT C4H10 và C3H6 (SGK trang 106); viết CTCT thu gọn tương ứng vào bảng nhóm. Đồng hồ 5 phút tự chạy khi mở slide.\nGV lưu ý: mỗi quả cầu C phải có đủ 4 liên kết, mỗi quả cầu H có 1 liên kết. Bấm chuột để hiện gợi ý số đáp án.\nHSKT: HS khuyết tật vận động quan sát, đếm số liên kết quanh mỗi C và nói cho nhóm kiểm tra; HS khuyết tật nghe, nói đưa đúng số quả cầu C, H cho bạn lắp; HS khuyết tật thần kinh cùng bạn lắp mô hình C4H10 mạch không nhánh.\nĐại diện 2 nhóm trưng bày mô hình trên bàn GV, giới thiệu dạng mạch carbon; các nhóm khác nhận xét.",
    });
    const m = s.shape("roundRect", { x: 0.6, y: 1.5, w: 7.6, h: 2.95, rectRadius: 0.2, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, name: "m" });
    const mt = s.text("**Nhiệm vụ (nhóm 4):** dùng bộ mô hình, lắp ghép **tất cả** các CTCT có thể có ứng với:", { x: 0.9, y: 1.7, w: 7.0, h: 1.0, fontSize: 20, color: C.white, name: "mt", hl: C.sun });
    const f1 = s.shape("hexagon", { x: 1.6, y: 2.8, w: 2.4, h: 1.4, fill: C.mint, text: "{C4H10}", fontSize: 32, bold: true, color: C.ink, name: "f1", shadow: shadow(0.35, 12, 4) });
    const f2 = s.shape("hexagon", { x: 4.8, y: 2.8, w: 2.4, h: 1.4, fill: C.coral, text: "{C3H6}", fontSize: 32, bold: true, color: C.ink, name: "f2", shadow: shadow(0.35, 12, 4) });
    const r = s.shape("roundRect", { x: 0.6, y: 4.65, w: 7.6, h: 1.95, rectRadius: 0.2, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, name: "r" });
    const rt = s.text("**Luật của kỹ sư:**\n• Mỗi quả cầu C: đủ **4** liên kết\n• Mỗi quả cầu H: đúng **1** liên kết\n• Viết CTCT thu gọn vào bảng nhóm", { x: 0.95, y: 4.8, w: 7.0, h: 1.7, fontSize: 18, color: C.white, name: "rt", hl: C.sun, paraSpaceAfter: 2 });
    s.image(A("timer300_game.gif"), { x: 8.85, y: 1.45, w: 3.7, h: 3.7, name: "timer" });
    const hint = s.shape("roundRect", { x: 8.75, y: 5.4, w: 3.9, h: 1.2, rectRadius: 0.16, fill: C.sun, text: "Gợi ý: mỗi chất có **2** CTCT!", fontSize: 19, color: C.ink, name: "hint" });
    s.auto(E(m, "rise"), E(mt, "fade", { delay: 150 }), E(f1, "spin-in", { delay: 300 }), E(f2, "spin-in", { delay: 500 }), E(r, "rise", { delay: 600 }), E(rt, "fade", { delay: 750 }));
    s.click(E(hint, "pop", { snd: "pop" }));
  }

  // ============================================================ S34–S37 Answers with morph
  const BUT = {
    C1: [5.4, 4.1], C2: [7.0, 4.1], C3: [8.6, 4.1], C4: [10.2, 4.1],
    H1: [4.4, 4.1], H2: [5.4, 3.1], H3: [5.4, 5.1], H4: [7.0, 3.1], H5: [7.0, 5.1], H6: [8.6, 3.1], H7: [8.6, 5.1], H8: [11.2, 4.1], H9: [10.2, 3.1], H10: [10.2, 5.1],
  };
  const ISO = {
    C1: [6.0, 3.6], C2: [7.6, 3.6], C3: [9.2, 3.6], C4: [7.6, 5.0],
    H1: [5.0, 3.6], H2: [6.0, 2.6], H3: [6.0, 4.6], H4: [7.6, 2.6], H6: [9.2, 2.6], H7: [9.2, 4.6], H8: [10.2, 3.6], H5: [6.75, 5.0], H9: [8.45, 5.0], H10: [7.6, 6.0],
  };
  const butBonds = (iso) => [
    ["c1", "C1", "C2"], ["c2", "C2", "C3"], iso ? ["c3", "C2", "C4"] : ["c3", "C3", "C4"],
    ["h1", "C1", "H1"], ["h2", "C1", "H2"], ["h3", "C1", "H3"], ["h4", "C2", "H4"], iso ? ["h5", "C4", "H5"] : ["h5", "C2", "H5"],
    ["h6", "C3", "H6"], ["h7", "C3", "H7"], iso ? ["h8", "C3", "H8"] : ["h8", "C4", "H8"], ["h9", "C4", "H9"], ["h10", "C4", "H10"],
  ];
  const PRO = { C1: [6.0, 4.0], C2: [7.6, 4.0], C3: [9.2, 4.0], H1: [5.2, 3.35], H2: [5.2, 4.65], H3: [7.6, 3.0], H4: [10.2, 4.0], H5: [9.2, 3.0], H6: [9.2, 5.0] };
  const CYC = { C1: [6.75, 4.85], C2: [8.45, 4.85], C3: [7.6, 3.4], H1: [5.8, 4.55], H2: [6.4, 5.8], H3: [9.4, 4.55], H6: [8.8, 5.8], H4: [6.95, 2.55], H5: [8.25, 2.55] };
  const proBonds = (cyc) => cyc
    ? [["d1", "C1", "C2", 0], ["d2", "C3", "C1", 0], ["s1", "C2", "C3", 0], ["h1", "C1", "H1"], ["h2", "C1", "H2"], ["h3", "C2", "H3"], ["h4", "C3", "H4"], ["h5", "C3", "H5"], ["h6", "C2", "H6"]]
    : [["d1", "C1", "C2", -0.075], ["d2", "C1", "C2", 0.075], ["s1", "C2", "C3", 0], ["h1", "C1", "H1"], ["h2", "C1", "H2"], ["h3", "C2", "H3"], ["h4", "C3", "H4"], ["h5", "C3", "H5"], ["h6", "C3", "H6"]];
  const answers = [
    ["{C4H10}", 1, BUT, butBonds(false), "Mạch hở, không phân nhánh", "{CH3–CH2–CH2–CH3}", C.mint, "u"],
    ["{C4H10}", 2, ISO, butBonds(true), "Mạch hở, phân nhánh", "{CH3–CH(CH3)–CH3}", C.violet, "u"],
    ["{C3H6}", 1, PRO, proBonds(false), "Mạch hở, có 1 liên kết đôi", "{CH2=CH–CH3}", C.coral, "p"],
    ["{C3H6}", 2, CYC, proBonds(true), "Mạch vòng", "3 nhóm {CH2} khép vòng", C.sun, "p"],
  ];
  for (const [f, k, pos, bonds, typ, cf, col, pre] of answers) {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: k === 1 ? "fade" : "morph", title: `Đáp án ${f} – cách ${k}`,
      notes: k === 1
        ? (f.includes("4") ? "Sản phẩm luyện tập: C4H10 – CH3–CH2–CH2–CH3 (mạch hở, không phân nhánh). Chuyển slide (Morph) để thấy các nguyên tử sắp xếp lại thành mạch phân nhánh." : "C3H6 – CH2=CH–CH3 (mạch hở, có 1 liên kết đôi). Chuyển slide (Morph) để thấy mạch khép thành vòng.")
        : (f.includes("4") ? "C4H10 – mạch hở, phân nhánh. GV chốt: cùng số nguyên tử có thể tạo nhiều CTCT với các dạng mạch khác nhau nhờ khả năng liên kết của carbon (hoá trị IV) → một nguyên nhân làm cho số lượng hợp chất hữu cơ rất lớn." : "C3H6 – mạch vòng (3 nhóm CH2 liên kết khép kín). Mỗi C vẫn đủ 4 liên kết."),
    });
    chip(s, 0.6, 1.55, 3.4, 0.55, typ, col, C.ink, { fontSize: 15, name: "!!typ" });
    s.text(cf, { x: 0.6, y: 2.3, w: 3.6, h: 0.8, fontSize: 22, bold: true, color: C.ink, valign: "middle", name: "!!cf" });
    s.shape("roundRect", { x: 0.6, y: 3.4, w: 3.4, h: 1.6, rectRadius: 0.14, fill: "F3F6FB", text: "Kiểm tra:\n• Mỗi C: đủ **4** liên kết\n• Mỗi H: đúng **1** liên kết", fontSize: 15, color: C.ink, align: "left", valign: "middle", margin: [14, 8, 0, 0], name: "!!chk", paraSpaceAfter: 2 });
    s.text(`Số CTCT của ${f}: **2**`, { x: 0.6, y: 5.3, w: 3.4, h: 0.5, fontSize: 16, color: C.muted, name: "!!cnt" });
    const atoms = Object.entries(pos).map(([id, [x, y]]) => ({ id, el: id[0], x: x + 0.8, y }));
    const m = mol(s, `!!${pre}`, atoms, bonds.map(([id, a, b, off]) => ({ id, a, b, off: off || 0 })), { bt: 0.075, scale: 1.12 });
    if (k === 1) s.auto(...Object.values(m.atoms).map((a, i) => E(a, "pop", { delay: i * 60, dur: 300 })), ...Object.values(m.bonds).map((b, i) => E(b, "fade", { delay: 200 + i * 40 })));
  }

  // ============================================================ S38 Homework C5H12
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Thử thách về nhà: viết các CTCT của {C5H12}",
      notes: "Vận dụng (về nhà): vận dụng hoá trị IV của carbon, viết các CTCT có thể có của C5H12. Nộp bài đầu Tiết 3.\nHSKT: viết 1 CTCT mạch không phân nhánh của C5H12.",
    });
    const tips = [
      ["1", "Carbon luôn có hoá trị **IV**, H hoá trị **I**."],
      ["2", "Bắt đầu với mạch **không phân nhánh** (5 C nối thành hàng)."],
      ["3", "Rút bớt C ở mạch chính để làm **nhánh** (1 nhánh, 2 nhánh)."],
      ["4", "Kiểm tra: không vẽ **trùng** – lật, xoay vẫn là một chất!"],
    ];
    const cols = [C.mint, C.coral, C.sun, C.violet];
    const fx = [];
    tips.forEach(([n, t], i) => {
      const y = 1.5 + i * 1.12;
      const b = hexBadge(s, 0.65, y + 0.15, 0.62, n, cols[i], { color: C.ink, name: `b${i}`, fontSize: 20 });
      const tx = s.text(t, { x: 1.55, y, w: 5.9, h: 0.92, fontSize: 19, color: C.ink, valign: "middle", name: `t${i}`, hl: C.mintD });
      fx.push(E(b, "spin-in", { delay: i * 160 }), E(tx, "fly-l", { delay: i * 160 }));
    });
    const due = chip(s, 0.65, 6.1, 3.2, 0.6, "Nộp bài đầu Tiết 3", C.ink, C.white, { fontSize: 17, name: "due" });
    const tray = card(s, 7.9, 1.5, 4.83, 4.95, { fill: "F3F6FB", shadow: false, name: "tray" });
    const tt = s.text("Bộ linh kiện: **5 C + 12 H**", { x: 8.15, y: 1.7, w: 4.4, h: 0.5, fontSize: 19, color: C.ink, name: "tt" });
    const parts = [];
    for (let i = 0; i < 5; i++) parts.push(s.shape("ellipse", { x: 8.3 + i * 0.85, y: 2.5, w: 0.7, h: 0.7, fill: "3B4256", text: "C", fontSize: 20, bold: true, color: C.white, margin: 0, name: `pc${i}`, shadow: shadow(0.2, 6, 2) }));
    for (let i = 0; i < 12; i++) parts.push(s.shape("ellipse", { x: 8.35 + (i % 6) * 0.7, y: 3.6 + Math.floor(i / 6) * 0.7, w: 0.48, h: 0.48, fill: C.white, line: { color: "AEB6C8", width: 1.5 }, text: "H", fontSize: 13, bold: true, color: C.ink, margin: 0, name: `ph${i}` }));
    const q = s.text("Có bao nhiêu cách lắp ghép khác nhau?", { x: 8.15, y: 5.15, w: 4.4, h: 0.9, fontSize: 18, bold: true, color: C.coralD, align: "center", valign: "middle", name: "q" });
    s.auto(...fx, E(tray, "rise", { delay: 300 }), E(tt, "fade", { delay: 400 }), ...parts.map((p, i) => E(p, "pop", { delay: 500 + i * 50, dur: 300 })), E(q, "fade", { delay: 1400 }), E(due, "pop", { delay: 1500 }));
  }
};
