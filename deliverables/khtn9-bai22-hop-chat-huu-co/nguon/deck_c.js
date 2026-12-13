// Tiết 3: phân loại, luyện tập, vận dụng, tổng kết
const { C, Slide, E, R, shadow, card, hexBadge, chip, noteCue, mol, icon, hlFormula } = require("./lib");
const { A, sectionSlide, quizOptions } = require("./parts");
const SEC = "Tiết 3 – Phân loại & vận dụng";

module.exports = async function (pres) {
  // ============================================================ S39 Section 3
  sectionSlide(pres, {
    section: SEC, num: 3, color: C.sun, kicker: "Tiết 3",
    title: "Phân loại hợp chất hữu cơ & vận dụng",
    items: ["Chữa bài: các CTCT của {C5H12}", "Hydrocarbon và dẫn xuất của hydrocarbon", "Trò chơi: Lật thẻ · Ai nhanh – Ai đúng", "Giải bài toán đốt cháy · Ô chữ hữu cơ"],
    notes: "TIẾT 3 (Tiết PPCT 62).\nHoạt động 2.4 – Phân loại hợp chất hữu cơ (khoảng 15 phút).\nHoạt động 3 – Luyện tập (khoảng 12 phút).\nHoạt động 4 – Vận dụng (khoảng 18 phút).",
  });

  // ============================================================ S40 C5H12 answers
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Chữa bài về nhà: {C5H12} có 3 CTCT",
      notes: "Mở đầu (5 phút): GV gọi 2 HS lên bảng viết các CTCT của C5H12; HS dưới lớp mở vở để GV kiểm tra.\nBấm 1, 2, 3: lần lượt hiện 3 CTCT (mô hình mạch carbon + CTCT thu gọn).\nGV nhấn mạnh: cùng 5 nguyên tử C nhưng có 3 cách sắp xếp mạch → 3 chất khác nhau.\nHSKT: kiểm tra bài của mình (1 CTCT mạch không nhánh) bằng cách đếm hoá trị của C.",
    });
    const items = [
      { t: "Mạch không phân nhánh", f: "{CH3–CH2–CH2–CH2–CH3}", col: C.mint, tint: C.mintT,
        P: { a: [0, 0.35], b: [0.68, 0], c: [1.36, 0.35], d: [2.04, 0], e: [2.72, 0.35] }, B: [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"]] },
      { t: "Mạch phân nhánh (1 nhánh)", f: "{CH3–CH(CH3)–CH2–CH3}", col: C.coral, tint: C.coralT,
        P: { a: [0.2, 0.55], b: [0.9, 0.2], c: [1.6, 0.55], d: [2.3, 0.2], e: [0.9, -0.55] }, B: [["a", "b"], ["b", "c"], ["c", "d"], ["b", "e"]] },
      { t: "Mạch phân nhánh (2 nhánh)", f: "{C(CH3)4}", col: C.violet, tint: C.violetT,
        P: { a: [1.36, 0.15], b: [0.56, 0.15], c: [2.16, 0.15], d: [1.36, -0.65], e: [1.36, 0.95] }, B: [["a", "b"], ["a", "c"], ["a", "d"], ["a", "e"]] },
    ];
    items.forEach((it, i) => {
      const x = 0.6 + i * 4.14, y = 1.5, w = 3.85, h = 4.45;
      const c = card(s, x, y, w, h, { name: `c${i}` });
      const hd = chip(s, x + 0.25, y + 0.25, w - 0.5, 0.5, it.t, it.col, C.ink, { fontSize: 15, name: `h${i}` });
      const ox = x + (w - 2.72) / 2, oy = y + 1.95;
      const atoms = Object.entries(it.P).map(([id, [px, py]]) => ({ id, el: "C", x: ox + px, y: oy + py, r: 0.27 }));
      const m = mol(s, `m${i}`, atoms, it.B.map(([a, b], j) => ({ id: `b${j}`, a, b })), { bt: 0.09, bondColor: "8F98AE" });
      const ff = s.shape("roundRect", { x: x + 0.2, y: y + 3.4, w: w - 0.4, h: 0.8, rectRadius: 0.12, fill: it.tint, text: it.f, fontSize: i === 2 ? 22 : 15, bold: true, color: C.ink, name: `f${i}` });
      s.click(E(c, "rise"), E(hd, "pop", { delay: 150, snd: "pop" }), ...Object.values(m.atoms).map((a, j) => E(a, "zoom", { delay: 250 + j * 80, dur: 300 })), ...Object.values(m.bonds).map((b) => E(b, "fade", { delay: 500 })), E(ff, "wipe-l", { delay: 700 }));
    });
    const bar = s.shape("roundRect", { x: 0.6, y: 6.15, w: 12.13, h: 0.6, rectRadius: 0.12, fill: C.ink, text: "Cùng **5 C + 12 H** nhưng có **3** cách sắp xếp mạch carbon → **3 chất khác nhau**.", fontSize: 17, color: C.white, name: "bar", hl: C.sun });
    s.click(E(bar, "rise", { snd: "correct" }));
  }

  // ============================================================ S41 Two groups
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Nhiệm vụ 1: Hai nhóm chất khác nhau ở điểm nào?",
      notes: "Nhiệm vụ 1 (cặp đôi): quan sát hai nhóm chất, nhận xét thành phần nguyên tố của mỗi nhóm.\nBấm 1: tô màu các nguyên tố khác C, H ở Nhóm 2. Bấm 2: hiện nhận xét và tên gọi hai nhóm.\nĐáp án: Nhóm 1 chỉ chứa C và H. Nhóm 2: ngoài C (và thường có H) còn có nguyên tố khác như Cl, O, N.",
    });
    const g1 = ["CH4", "C2H2", "C3H6", "C4H10"], g2 = ["CCl4", "C2H6O", "C2H4O2", "C3H7O2N"];
    const col = (x, title, fill, tint, list, nm) => {
      card(s, x, 1.5, 5.95, 3.55, { name: `${nm}c` });
      chip(s, x + 0.3, 1.72, 1.7, 0.5, title, fill, C.ink, { fontSize: 17, name: `${nm}h` });
      const ov = [];
      list.forEach((f, i) => {
        const cx = x + 0.3 + (i % 2) * 2.75, cy = 2.45 + Math.floor(i / 2) * 1.2;
        s.shape("roundRect", { x: cx, y: cy, w: 2.6, h: 1.0, rectRadius: 0.14, fill: tint, name: `${nm}b${i}` });
        s.text("{" + f + "}", { x: cx, y: cy, w: 2.6, h: 1.0, fontSize: 30, bold: true, color: C.ink, align: "center", valign: "middle", name: `${nm}f${i}` });
        if (nm === "R") ov.push(s.rich(hlFormula(f, ["O", "N", "Cl"], C.ink, C.coralD, { bold: true }), { x: cx, y: cy, w: 2.6, h: 1.0, fontSize: 30, bold: true, align: "center", valign: "middle", name: `${nm}o${i}` }));
      });
      return ov;
    };
    col(0.6, "Nhóm 1", C.mint, C.mintT, g1, "L");
    const ov = col(6.78, "Nhóm 2", C.violet, C.violetT, g2, "R");
    const n1 = s.shape("roundRect", { x: 0.6, y: 5.3, w: 5.95, h: 1.4, rectRadius: 0.16, fill: C.mint, text: "Chỉ chứa **C** và **H**\n→ [[**HYDROCARBON**]]", fontSize: 20, color: C.ink, name: "n1", hl: C.white });
    const n2 = s.shape("roundRect", { x: 6.78, y: 5.3, w: 5.95, h: 1.4, rectRadius: 0.16, fill: C.violet, text: "Ngoài C (thường có H) còn có **O, N, Cl, …**\n→ [[**DẪN XUẤT CỦA HYDROCARBON**]]", fontSize: 20, color: C.white, name: "n2", hl: C.sun });
    s.click(...ov.map((o, i) => E(o, "fade", { delay: i * 200, snd: i === 0 ? "pop" : undefined })));
    s.click(E(n1, "fly-l"), E(n2, "fly-r", { delay: 250 }));
  }

  // ============================================================ S42 Conclusion IV (tree)
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "glitter:l", title: "IV. Phân loại hợp chất hữu cơ",
      notes: "Kết luận (ghi bảng): Dựa vào thành phần nguyên tố, hợp chất hữu cơ chia làm 2 loại:\n• Hydrocarbon: thành phần phân tử chỉ chứa C và H. VD: CH4, C2H4, C4H10.\n• Dẫn xuất của hydrocarbon: ngoài C còn có nguyên tố khác như O, N, Cl, … và thường có H. VD: C2H6O, CH3Cl, CCl4.\nKhắc sâu: dấu hiệu nhận biết nhanh dẫn xuất của hydrocarbon – trong CTPT có kí hiệu nguyên tố khác ngoài C, H (O, N, Cl, …).",
    });
    noteCue(s);
    const root = s.shape("roundRect", { x: 4.17, y: 1.4, w: 5.0, h: 0.85, rectRadius: 0.42, fill: C.ink, text: "HỢP CHẤT HỮU CƠ", fontSize: 24, bold: true, color: C.white, name: "root", shadow: shadow(0.25, 10, 3) });
    const sub = s.text("dựa vào thành phần nguyên tố", { x: 6.85, y: 2.33, w: 4.0, h: 0.35, fontSize: 14, italic: true, color: C.muted, name: "sub" });
    const lv = s.shape("rect", { x: 6.645, y: 2.25, w: 0.04, h: 0.63, fill: C.line, name: "lv" });
    const lh = s.shape("rect", { x: 3.6, y: 2.86, w: 6.13, h: 0.04, fill: C.line, name: "lh2" });
    const ll = s.shape("rect", { x: 3.6, y: 2.86, w: 0.04, h: 0.4, fill: C.line, name: "ll" });
    const lr = s.shape("rect", { x: 9.69, y: 2.86, w: 0.04, h: 0.4, fill: C.line, name: "lr" });
    const mk = (x, fill, tint, head, def, ex, nm, dark) => {
      const c = s.shape("roundRect", { x, y: 3.25, w: 5.95, h: 3.45, rectRadius: 0.18, fill: tint, name: `${nm}c` });
      const h = s.shape("roundRect", { x: x + 0.3, y: 3.45, w: 5.35, h: 0.7, rectRadius: 0.35, fill, text: head, fontSize: 22, bold: true, color: dark ? C.white : C.ink, name: `${nm}h` });
      const d = s.text(def, { x: x + 0.35, y: 4.3, w: 5.25, h: 1.05, fontSize: 18, color: C.ink, name: `${nm}d`, hl: C.coralD });
      const e = s.text(ex, { x: x + 0.35, y: 5.45, w: 5.25, h: 1.0, fontSize: 22, bold: true, color: C.ink, valign: "middle", name: `${nm}e` });
      return [c, h, d, e];
    };
    const L = mk(0.6, C.mint, C.mintT, "Hydrocarbon", "Thành phần phân tử **chỉ chứa C và H**.", "VD: {CH4}, {C2H4}, {C4H10}", "L");
    const Rr = mk(6.78, C.violet, C.violetT, "Dẫn xuất của hydrocarbon", "Ngoài C còn có nguyên tố khác như **O, N, Cl, …** và thường có H.", "VD: {C2H6O}, {CH3Cl}, {CCl4}", "R", true);
    s.auto(E(root, "zoom"), E(sub, "fade", { delay: 300 }), E(lv, "wipe-t", { delay: 400 }), E(lh, "fade", { delay: 550 }), E(ll, "wipe-t", { delay: 650 }), E(lr, "wipe-t", { delay: 650 }));
    s.click(...L.map((o, i) => E(o, i === 0 ? "rise" : "fade", { delay: i * 150 })));
    s.click(...Rr.map((o, i) => E(o, i === 0 ? "rise" : "fade", { delay: i * 150 })));
  }

  // ============================================================ S43 Game: flip cards
  {
    const s = new Slide(pres, "GAME", {
      section: SEC, transition: "honeycomb", title: "Trò chơi: [[Lật thẻ – đoán loại]]",
      notes: "Nhiệm vụ 2 (SGK trang 106): HS đoán mỗi chất là hydrocarbon hay dẫn xuất của hydrocarbon (giơ tay: 1 ngón = hydrocarbon, 2 ngón = dẫn xuất).\nBấm vào từng thẻ để lật: thẻ XANH = hydrocarbon, thẻ TÍM = dẫn xuất của hydrocarbon.\nĐáp án: Hydrocarbon: CH4, CH2=CH2, CH3CH2CH3, CH3CH=CH2. Dẫn xuất: CH3Cl, CH3CH2OH, CH3COOH, CH3NH2, CH3COOCH2CH3.\nHSKT: phân loại 5 chất đầu bằng cách gạch chân nguyên tố khác C, H; HS khuyết tật vận động nói kết quả, bạn ghi giúp.",
    });
    const F = [["CH4", 0], ["CH3Cl", 1], ["CH2=CH2", 0], ["CH3CH2OH", 1], ["CH3COOH", 1], ["CH3NH2", 1], ["CH3CH2CH3", 0], ["CH3CH=CH2", 0], ["CH3COOCH2CH3", 1]];
    const x0 = 0.6, y0 = 1.45, w = 2.9, h = 1.62, gx = 0.2, gy = 0.2;
    F.forEach(([f, k], i) => {
      const x = x0 + (i % 3) * (w + gx), y = y0 + Math.floor(i / 3) * (h + gy);
      const back = s.shape("roundRect", {
        x, y, w, h, rectRadius: 0.18, fill: k ? C.violet : C.mint, name: `bk${i}`, shadow: shadow(0.3, 12, 4),
        text: `{${f}}\n${k ? "Dẫn xuất" : "Hydrocarbon"}`, fontSize: f.length > 9 ? 19 : 23, bold: true, color: k ? C.white : C.ink,
      });
      const front = s.shape("roundRect", {
        x, y, w, h, rectRadius: 0.18, fill: C.gameCard, line: { color: C.gameCard2, width: 2 }, name: `fr${i}`, shadow: shadow(0.3, 12, 4),
        text: `{${f}}`, fontSize: f.length > 9 ? 21 : 26, bold: true, color: C.white,
      });
      s.on(front, [E(front, "out-flip", { snd: "whoosh" })], [E(back, "flip-in", { snd: k ? "pop" : "correct" })]);
    });
    // legend
    const lx = 10.15;
    s.shape("roundRect", { x: lx, y: 1.45, w: 2.6, h: 5.22, rectRadius: 0.2, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, name: "lg" });
    s.text("Lật thẻ để kiểm tra", { x: lx + 0.2, y: 1.65, w: 2.2, h: 0.75, fontSize: 17, bold: true, color: C.white, align: "center", name: "lgt" });
    s.shape("roundRect", { x: lx + 0.25, y: 2.55, w: 2.1, h: 0.95, rectRadius: 0.14, fill: C.mint, text: "Hydrocarbon\n(chỉ C, H)", fontSize: 15, bold: true, color: C.ink, name: "lg1" });
    s.shape("roundRect", { x: lx + 0.25, y: 3.7, w: 2.1, h: 0.95, rectRadius: 0.14, fill: C.violet, text: "Dẫn xuất\n(có O, N, Cl…)", fontSize: 15, bold: true, color: C.white, name: "lg2" });
    s.text("Giơ tay đoán trước:\n1 ngón = hydrocarbon\n2 ngón = dẫn xuất", { x: lx + 0.2, y: 4.9, w: 2.2, h: 1.6, fontSize: 14, color: C.gameMuted, align: "center", name: "lgh" });
  }

  // ============================================================ S44 Quiz intro
  {
    const s = new Slide(pres, "GAME", {
      section: SEC, transition: "vortex:r", title: "Luyện tập: [[Ai nhanh – Ai đúng]]",
      notes: "HOẠT ĐỘNG 3. LUYỆN TẬP (khoảng 12 phút).\nGV lần lượt trình chiếu 5 câu hỏi; đồng hồ 15 giây tự chạy khi mở mỗi câu. Hết giờ, khi có hiệu lệnh, mỗi HS giơ bảng con (hoặc thẻ chữ cái) ghi đáp án.\nGV bấm vào phương án để kiểm tra (có âm thanh đúng/sai); thống kê nhanh số HS đúng; với câu có nhiều HS sai, mời 1 – 2 HS giải thích.\nHSKT: trả lời các câu 1, 2, 3; không tính thời gian. HS khuyết tật nghe, nói đọc câu hỏi trên màn chiếu, GV dùng hiệu lệnh bằng tay; HS khuyết tật vận động nói đáp án, bạn cùng bàn giơ bảng giúp.",
    });
    const ic = s.image(await icon("gi", "GiStopwatch", C.sun), { x: 1.0, y: 1.75, w: 3.0, h: 3.0, name: "ic" });
    const num = s.text("5 câu · 15 giây", { x: 0.6, y: 4.95, w: 3.8, h: 0.6, fontSize: 24, bold: true, color: C.sun, align: "center", name: "num" });
    const steps = [
      ["1", "Đọc câu hỏi, suy nghĩ **15 giây** (đồng hồ tự chạy).", C.mint],
      ["2", "Nghe hiệu lệnh → cả lớp **giơ bảng con** (A, B, C, D).", C.coral],
      ["3", "Thầy/cô bấm đáp án → nghe âm thanh **đúng / sai**.", C.sun],
      ["4", "Ai đúng nhiều nhất → **Nhà hoá học nhí** của lớp!", C.violet],
    ];
    const fx = [];
    steps.forEach(([n, t, col], i) => {
      const y = 1.55 + i * 1.22;
      const c = s.shape("roundRect", { x: 5.0, y, w: 7.73, h: 1.0, rectRadius: 0.18, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, name: `c${i}` });
      const b = hexBadge(s, 5.25, y + 0.16, 0.68, n, col, { color: C.ink, name: `b${i}`, fontSize: 22 });
      const tx = s.text(t, { x: 6.25, y, w: 6.3, h: 1.0, fontSize: 19, color: C.white, valign: "middle", name: `t${i}`, hl: C.sun });
      fx.push(E(c, "fly-r", { delay: i * 180 }), E(b, "spin-in", { delay: i * 180 + 250 }), E(tx, "fade", { delay: i * 180 + 200 }));
    });
    s.auto(E(ic, "spin-in", { dur: 800 }), E(num, "pop", { delay: 500, snd: "pop" }), ...fx);
  }

  // ============================================================ S45–S49 Quiz questions
  const Q = [
    {
      q: "Câu 1: Chất hữu cơ là", c: 2, fs: 18,
      o: [
        ["hợp chất khó tan trong nước.", "nhiều hợp chất hữu cơ tan tốt trong nước (đường, rượu)."],
        ["hợp chất của carbon và một số nguyên tố khác trừ N, Cl, O.", "hợp chất hữu cơ vẫn có thể chứa N, Cl, O."],
        ["hợp chất của carbon trừ {CO}, {CO2}, {H2CO3}, muối carbonate kim loại, …", "đúng khái niệm hợp chất hữu cơ."],
        ["hợp chất có nhiệt độ sôi cao.", "đây không phải dấu hiệu nhận biết."],
      ],
      note: "Đáp án C. Hợp chất hữu cơ là hợp chất của carbon (trừ CO, CO2, H2CO3, muối carbonate kim loại, …).",
    },
    {
      q: "Câu 2: Công thức cấu tạo của một chất cho biết", c: 3, fs: 18,
      o: [
        ["chỉ thành phần của phân tử.", "CTCT cho biết nhiều hơn thế."],
        ["số lượng nguyên tử mỗi nguyên tố trong phân tử.", "đó là thông tin của CTPT."],
        ["các nguyên tố hoá học trong phân tử.", "đó là thông tin của CTPT."],
        ["trật tự liên kết và cách thức liên kết giữa các nguyên tử trong phân tử.", "đúng ý nghĩa của CTCT."],
      ],
      note: "Đáp án D. CTCT cho biết trật tự liên kết và cách thức liên kết giữa các nguyên tử trong phân tử.",
    },
    {
      q: "Câu 3: Đặc điểm nào sau đây **không đúng** khi nói về cấu tạo hợp chất hữu cơ?", c: 1, fs: 18,
      o: [
        ["Liên kết chủ yếu là liên kết cộng hoá trị.", "đây là đặc điểm đúng."],
        ["Carbon luôn có hoá trị II.", "carbon luôn có hoá trị IV."],
        ["Các nguyên tử C có thể liên kết trực tiếp với nhau.", "đây là đặc điểm đúng (tạo mạch carbon)."],
        ["Mỗi hợp chất có một trật tự liên kết xác định.", "đây là đặc điểm đúng."],
      ],
      note: "Đáp án B (carbon luôn có hoá trị IV).",
    },
    {
      q: "Câu 4: Cách biểu diễn nào **không phải** là công thức cấu tạo?", c: 0, fs: 28,
      o: [
        ["{C2H6O}", "{C2H6O} là CTPT."],
        ["{CH3–O–CH3}", "đây là CTCT thu gọn."],
        ["{C2H5–OH}", "đây là CTCT thu gọn."],
        ["{CH3–CH2–OH}", "đây là CTCT thu gọn."],
      ],
      note: "Đáp án A (C2H6O là CTPT).",
    },
    {
      q: "Câu 5: Cho các chất: {CH4}, {CO2}, {C2H4}, {Na2CO3}, {C2H5ONa}. Số hợp chất hữu cơ là", c: 2, fs: 32,
      o: [
        ["1", "còn thiếu chất."],
        ["2", "còn thiếu chất."],
        ["3", "{CH4}, {C2H4}, {C2H5ONa}."],
        ["4", "{CO2}, {Na2CO3} là chất vô cơ."],
      ],
      note: "Đáp án C – có 3 hợp chất hữu cơ: CH4, C2H4, C2H5ONa (CO2, Na2CO3 là chất vô cơ).",
    },
  ];
  Q.forEach((qq, qi) => {
    const s = new Slide(pres, "GAME", {
      section: SEC, transition: "flip:r",
      notes: `Ai nhanh – Ai đúng · Câu ${qi + 1}/5. Đồng hồ 15 giây tự chạy khi mở slide.\nBấm vào phương án để kiểm tra.\n${qq.note}${qi === 4 ? "\nSau câu 5: GV tuyên dương HS trả lời đúng nhiều câu; nhắc lại các lỗi thường gặp." : ""}`,
    });
    // progress dots
    for (let k = 0; k < 5; k++) s.shape("ellipse", { x: 0.62 + k * 0.32, y: 0.42, w: 0.2, h: 0.2, fill: k <= qi ? C.sun : C.gameCard2, name: `dot${k}` });
    const qb = s.shape("roundRect", { x: 0.6, y: 0.85, w: 10.15, h: 1.45, rectRadius: 0.2, fill: C.white, text: qq.q, fontSize: 24, bold: true, color: C.ink, align: "left", margin: [20, 12, 0, 0], name: "qb", hl: C.coralD, shadow: shadow(0.3, 12, 4) });
    s.image(A("timer15.gif"), { x: 11.0, y: 0.55, w: 1.85, h: 1.85, name: "timer" });
    quizOptions(s, qq.o.map(([text, fb]) => ({ text, fb })), qq.c, { x0: 0.6, y0: 2.65, w: 5.9, h: 1.85, gx: 0.33, gy: 0.3, fs: qq.fs, fbs: 14, fbh: 0.5 });
    s.auto(E(qb, "zoom", { dur: 400 }));
  });

  // ============================================================ S50 Combustion problem
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Vận dụng: Xác định CTPT từ dữ kiện đốt cháy",
      notes: "HOẠT ĐỘNG 4. VẬN DỤNG (khoảng 18 phút). GV chia nhóm 4 – 6 HS, phát Phiếu học tập số 1.\nGV đàm thoại gợi mở (bấm chuột để hiện từng câu): A là hợp chất hữu cơ, khi cháy sinh ra nước – vậy hai nguyên tố trong A là gì? Biết khối lượng A và khối lượng H, làm thế nào tìm khối lượng C?\nHSKT: thực hiện bước 1 (tính n(H2O) = 5,4 : 18) với gợi ý; HS khuyết tật vận động bấm máy tính và đọc kết quả cho thư kí nhóm ghi.",
    });
    const pc = s.shape("roundRect", { x: 0.6, y: 1.5, w: 4.3, h: 5.2, rectRadius: 0.2, fill: "14183A", name: "pc" });
    s.image(A("lamp.gif"), { x: 0.9, y: 1.7, w: 3.7, h: 3.7, name: "lamp" });
    s.text("Đốt cháy chất A", { x: 0.6, y: 5.55, w: 4.3, h: 0.45, fontSize: 18, bold: true, color: C.white, align: "center", name: "pcl" });
    s.text("A + {O2} → {CO2} + {H2O}", { x: 0.6, y: 6.0, w: 4.3, h: 0.45, fontSize: 17, color: C.darkText, align: "center", name: "pce" });
    const pb = card(s, 5.2, 1.5, 7.53, 2.25, { name: "pb" });
    const pt = s.text("**Bài toán:** Phân tử hợp chất hữu cơ A có **hai nguyên tố**. Khi đốt cháy **3 gam** chất A thu được **5,4 gam** {H2O}. Xác định CTPT của A, biết khối lượng mol của A là **30 g/mol**.", { x: 5.5, y: 1.68, w: 7.0, h: 1.9, fontSize: 19, color: C.ink, valign: "middle", name: "pt" });
    const data = [["m(A) = 3 g", C.mintT, C.mintD], ["m({H2O}) = 5,4 g", C.skyT, C.skyD], ["M(A) = 30 g/mol", C.sunT, C.sunD]];
    const dfx = data.map(([t, f, c], i) => {
      const n = chip(s, 5.2 + i * 2.55, 3.95, 2.38, 0.62, t, f, c, { fontSize: 17, name: `d${i}` });
      return E(n, "pop", { delay: i * 150 });
    });
    const q1 = s.shape("roundRect", { x: 5.2, y: 4.8, w: 7.53, h: 0.85, rectRadius: 0.14, fill: C.coralT, text: "**?** A cháy sinh ra nước – vậy hai nguyên tố trong A là gì?", fontSize: 17, color: C.ink, align: "left", margin: [16, 10, 0, 0], name: "q1" });
    const q2 = s.shape("roundRect", { x: 5.2, y: 5.85, w: 7.53, h: 0.85, rectRadius: 0.14, fill: C.violetT, text: "**?** Biết m(A) và m(H), làm thế nào tìm khối lượng C?", fontSize: 17, color: C.ink, align: "left", margin: [16, 10, 0, 0], name: "q2" });
    s.auto(E(pb, "rise"), E(pt, "fade", { delay: 200 }), ...dfx.map((e) => ({ ...e, delay: e.delay + 600 })));
    s.click(E(q1, "fly-r", { snd: "pop" }));
    s.click(E(q2, "fly-r", { snd: "pop" }));
  }

  // ============================================================ S51 Solution steps
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Lời giải – 4 bước xác định CTPT",
      notes: "Đại diện 1 nhóm trình bày; GV hỏi chéo: “Vì sao n(H) = 2n(H2O)?” (mỗi phân tử H2O có 2 nguyên tử H), “Từ tỉ lệ 1 : 3 làm thế nào tìm ra CTPT?”.\nBấm chuột để hiện từng bước; bước cuối có âm thanh chiến thắng.\nĐáp án: n(H2O) = 0,3 mol; n(H) = 0,6 mol; m(H) = 0,6 g. m(C) = 3 – 0,6 = 2,4 g; n(C) = 0,2 mol. x : y = 0,2 : 0,6 = 1 : 3 → (CH3)n. 15n = 30 → n = 2 → A là C2H6.\nGV phát Phiếu đánh giá số 1, số 2 cho HS tự đánh giá, nhóm đánh giá; nhận xét tiết học.",
    });
    const steps = [
      ["1", "Tìm m(H)", "n({H2O}) = 5,4 : 18 = **0,3** mol  →  n(H) = 2 × 0,3 = **0,6** mol  →  m(H) = **0,6** g", C.mint, C.mintT],
      ["2", "Tìm m(C)", "A gồm **C** và **H**:  m(C) = 3 – 0,6 = **2,4** g  →  n(C) = 2,4 : 12 = **0,2** mol", C.coral, C.coralT],
      ["3", "Lập tỉ lệ", "Gọi A là {C_xH_y}:  x : y = 0,2 : 0,6 = **1 : 3**  →  công thức đơn giản nhất {(CH3)_n}", C.sun, C.sunT],
      ["4", "Tìm n", "M(A) = 15n = 30  →  n = **2**", C.violet, C.violetT],
    ];
    steps.forEach(([n, h, t, col, tint], i) => {
      const y = 1.45 + i * 1.12;
      const row = s.shape("roundRect", { x: 0.6, y, w: 12.13, h: 0.95, rectRadius: 0.16, fill: tint, name: `r${i}` });
      const b = hexBadge(s, 0.85, y + 0.14, 0.68, n, col, { color: C.ink, name: `b${i}`, fontSize: 22 });
      const hd = s.text(h, { x: 1.8, y, w: 1.75, h: 0.95, fontSize: 19, bold: true, color: C.ink, valign: "middle", name: `h${i}` });
      const tx = s.text(t, { x: 3.6, y, w: 8.95, h: 0.95, fontSize: 19, color: C.ink, valign: "middle", name: `t${i}`, hl: C.coralD });
      s.click(E(row, "wipe-l", { dur: 450 }), E(b, "spin-in", { delay: 150 }), E(hd, "fade", { delay: 250 }), E(tx, "fade", { delay: 350 }));
    });
    const fin = s.shape("roundRect", { x: 3.2, y: 5.95, w: 6.93, h: 0.82, rectRadius: 0.41, fill: C.ink, text: "CTPT của A là  [[{C2H6}]]  (ethane)", fontSize: 24, bold: true, color: C.white, name: "fin", hl: C.sun, shadow: shadow(0.3, 12, 4) });
    const st1 = s.image(A("star.png"), { x: 2.45, y: 5.98, w: 0.72, h: 0.72, name: "st1" });
    const st2 = s.image(A("star.png"), { x: 10.17, y: 5.98, w: 0.72, h: 0.72, name: "st2" });
    s.click(E(fin, "zoom", { snd: "win" }), E(st1, "spin-in", { delay: 300 }), E(st2, "spin-in", { delay: 300 }));
  }

  // ============================================================ S52 Crossword
  {
    const s = new Slide(pres, "GAME", {
      section: SEC, transition: "honeycomb", title: "Trò chơi: [[Ô chữ hữu cơ]]",
      notes: "Củng cố cuối bài (nếu còn thời gian). Chia lớp 2 – 4 đội chọn hàng ngang.\nCách chơi: bấm vào SỐ của hàng → hiện câu hỏi. Đội trả lời xong, bấm vào THẺ CÂU HỎI → thẻ biến mất và chữ hiện ra trong ô.\nBấm nút “TỪ KHOÁ” để mở từ khoá.\nĐáp án: 1. CỘNG HOÁ TRỊ · 2. UREA · 3. BUTANE · 4. CẤU TẠO · 5. VÒNG → Từ khoá: HỮU CƠ.",
    });
    const rows = [
      ["CONGHOATRI", 4, "Liên kết chủ yếu trong phân tử hợp chất hữu cơ là liên kết … (10 chữ cái)"],
      ["UREA", 0, "Chất hữu cơ đầu tiên được Wöhler tổng hợp từ chất vô cơ năm 1828 (4 chữ cái)"],
      ["BUTANE", 1, "Thành phần chính của khí gas, có CTPT {C4H10} (6 chữ cái)"],
      ["CAUTAO", 0, "Công thức … cho biết trật tự liên kết giữa các nguyên tử trong phân tử (6 chữ cái)"],
      ["VONG", 1, "Mạch carbon gồm: mạch hở không phân nhánh, mạch hở phân nhánh và mạch … (4 chữ cái)"],
    ];
    const KEY = 4, cs = 0.56, gx0 = 1.35, gy0 = 1.72, gap = 0.08;
    const cols = [C.mint, C.coral, C.sun, C.violet, C.sky];
    s.shape("roundRect", { x: 8.05, y: 1.72, w: 4.68, h: 3.1, rectRadius: 0.2, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5, dashType: "dash" }, name: "cluebg" });
    s.image(await icon("gi", "GiMagnifyingGlass", C.gameMuted), { x: 9.89, y: 2.2, w: 1.0, h: 1.0, name: "cluei" });
    s.text("Chọn **số hàng** để mở câu hỏi", { x: 8.3, y: 3.45, w: 4.18, h: 0.9, fontSize: 18, color: C.gameMuted, align: "center", valign: "middle", name: "cluet" });
    rows.forEach(([word, ki, clue], r) => {
      const off = KEY - ki;
      const y = gy0 + r * (cs + gap);
      const btn = s.shape("ellipse", { x: 0.6, y: y + 0.02, w: 0.52, h: 0.52, fill: cols[r], text: String(r + 1), fontSize: 18, bold: true, color: C.ink, margin: 0, name: `n${r}`, shadow: shadow(0.3, 6, 2) });
      const letters = [];
      [...word].forEach((ch, j) => {
        const x = gx0 + (off + j) * (cs + gap);
        const isKey = off + j === KEY;
        s.shape("roundRect", { x, y, w: cs, h: cs, rectRadius: 0.08, fill: isKey ? C.sun : C.white, line: { color: isKey ? C.sunD : "C9BDF5", width: 1.25 }, name: `cell${r}_${j}` });
        letters.push(s.text(ch, { x, y, w: cs, h: cs, fontSize: 24, bold: true, color: isKey ? C.ink : C.ink2, align: "center", valign: "middle", name: `L${r}_${j}` }));
      });
      const cc = s.shape("roundRect", {
        x: 8.05, y: 1.72, w: 4.68, h: 3.1, rectRadius: 0.2, fill: C.white, line: { color: cols[r], width: 3 }, name: `clue${r}`, shadow: shadow(0.35, 14, 4),
        text: `**Hàng ${r + 1}**\n${clue}\n\n(bấm vào thẻ để mở đáp án)`, fontSize: 18, color: C.ink, align: "left", valign: "middle", margin: [18, 14, 0, 0], hl: C.coralD,
      });
      s.on(btn, [E(cc, "zoom", { snd: "pop", dur: 350 })]);
      s.on(cc, [E(cc, "out-zoom", { dur: 300 }), ...letters.map((l, j) => E(l, "zoom", { delay: 150 + j * 70, dur: 300, snd: j === 0 ? "correct" : undefined }))]);
    });
    // key column header arrow
    s.shape("downArrow", { x: gx0 + KEY * (cs + gap) + 0.13, y: 1.3, w: 0.3, h: 0.36, fill: C.sun, name: "karr" });
    const kb = s.shape("roundRect", { x: 0.6, y: 5.25, w: 2.4, h: 0.7, rectRadius: 0.35, fill: C.sun, text: "TỪ KHOÁ", fontSize: 20, bold: true, color: C.ink, name: "kbtn", shadow: shadow(0.3, 8, 3) });
    const ban = s.shape("roundRect", { x: 3.3, y: 5.05, w: 9.43, h: 1.3, rectRadius: 0.25, fill: C.white, text: "Từ khoá:  [[HỮU CƠ]]", fontSize: 44, bold: true, color: C.ink, name: "ban", hl: C.violetD, shadow: shadow(0.35, 16, 5) });
    const sa = s.image(A("star.png"), { x: 3.55, y: 5.3, w: 0.8, h: 0.8, name: "sa" });
    const sb = s.image(A("star.png"), { x: 11.65, y: 5.3, w: 0.8, h: 0.8, name: "sb" });
    s.on(kb, [E(ban, "zoom", { snd: "win", dur: 500 }), E(sa, "spin-in", { delay: 300 }), E(sb, "spin-in", { delay: 300 })], [E(ban, "pulse", { by: 106 })]);
    s.text("Bấm số hàng → đọc câu hỏi · Bấm thẻ câu hỏi → mở đáp án", { x: 0.6, y: 6.5, w: 12.13, h: 0.35, fontSize: 13, color: C.gameMuted, align: "center", name: "hint" });
  }

  // ============================================================ S53 Mind map
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Tổng kết bài học",
      notes: "Hệ thống hoá kiến thức bằng sơ đồ tư duy (bấm chuột để mở từng nhánh).\nNhiệm vụ về nhà: vẽ sơ đồ tư duy tổng kết bài trên giấy A4 gồm 4 nhánh: Khái niệm – CTPT, CTCT – Đặc điểm cấu tạo – Phân loại.\nHSKT: làm sơ đồ tư duy 2 nhánh (Khái niệm – Phân loại) với sự hỗ trợ của bạn, người thân.",
    });
    const cx = 6.665, cy = 4.05;
    const br = [
      [0.6, 1.45, C.mint, C.mintT, "Khái niệm", "Hợp chất của carbon (trừ CO, {CO2}, {H2CO3}, muối carbonate, …)"],
      [8.53, 1.45, C.coral, C.coralT, "CTPT · CTCT", "CTPT: thành phần, số nguyên tử. CTCT: trật tự liên kết"],
      [0.6, 4.65, C.sun, C.sunT, "Đặc điểm cấu tạo", "Liên kết cộng hoá trị · C hoá trị IV · mạch carbon"],
      [8.53, 4.65, C.violet, C.violetT, "Phân loại", "Hydrocarbon · Dẫn xuất của hydrocarbon"],
    ];
    const lines = br.map(([x, y], i) => {
      const bx = x + 2.1, by = y + 1.0;
      const dx = bx - cx, dy = by - cy, len = Math.hypot(dx, dy);
      return s.shape("rect", { x: (bx + cx) / 2 - len / 2, y: (by + cy) / 2 - 0.03, w: len, h: 0.06, rotate: (Math.atan2(dy, dx) * 180) / Math.PI, fill: C.line, name: `ln${i}` });
    });
    const hub = s.shape("hexagon", { x: cx - 1.55, y: cy - 1.0, w: 3.1, h: 2.0, fill: C.ink, text: "Hợp chất\nhữu cơ", fontSize: 24, bold: true, color: C.white, name: "hub", shadow: shadow(0.3, 14, 4) });
    const fx = br.map(([x, y, col, tint, h, t], i) => {
      const c = s.shape("roundRect", { x, y, w: 4.2, h: 2.0, rectRadius: 0.2, fill: tint, name: `bc${i}` });
      const hh = chip(s, x + 0.25, y + 0.22, 2.6, 0.5, h, col, C.ink, { fontSize: 17, name: `bh${i}` });
      const tt = s.text(t, { x: x + 0.3, y: y + 0.85, w: 3.65, h: 1.0, fontSize: 16, color: C.ink, name: `bt${i}` });
      return [E(lines[i], "fade"), E(c, "zoom", { delay: 150 }), E(hh, "pop", { delay: 300 }), E(tt, "fade", { delay: 400 })];
    });
    s.auto(E(hub, "spin-in", { dur: 700 }));
    fx.forEach((f) => s.click(...f));
  }

  // ============================================================ S54 Homework
  {
    const s = new Slide(pres, "CONTENT", {
      section: SEC, transition: "fade", title: "Hướng dẫn về nhà",
      notes: "Bài tập thêm – đáp án: các CTCT có thể có của C3H7Cl: CH3–CH2–CH2–Cl và CH3–CHCl–CH3.\nChuẩn bị Bài 23 “Alkane”: đọc trước SGK trang 107 – 110; quan sát nhãn bình gas, bật lửa gas trong gia đình.\nHSKT: học thuộc khái niệm hợp chất hữu cơ, hydrocarbon; làm sơ đồ tư duy 2 nhánh (Khái niệm – Phân loại) với sự hỗ trợ của bạn, người thân.",
    });
    const rows = [
      ["GiBookCover", C.mint, C.mintT, "**Học thuộc:** khái niệm hợp chất hữu cơ, hoá học hữu cơ; CTPT, CTCT; đặc điểm cấu tạo; phân loại."],
      ["GiBrain", C.coral, C.coralT, "**Sơ đồ tư duy** trên giấy A4 – 4 nhánh: Khái niệm · CTPT, CTCT · Đặc điểm cấu tạo · Phân loại."],
      ["GiPencil", C.sunD, C.sunT, "**Bài tập thêm:** viết các CTCT có thể có của {C3H7Cl}."],
      ["GiMagnifyingGlass", C.violet, C.violetT, "**Chuẩn bị Bài 23 “Alkane”:** đọc SGK trang 107 – 110; quan sát nhãn bình gas, bật lửa gas."],
    ];
    for (let i = 0; i < rows.length; i++) {
      const [ic, col, tint, t] = rows[i];
      const y = 1.45 + i * 1.25;
      const c = card(s, 0.6, y, 7.75, 1.08, { name: `c${i}` });
      const cc = s.shape("ellipse", { x: 0.82, y: y + 0.17, w: 0.74, h: 0.74, fill: tint, name: `cc${i}` });
      const im = s.image(await icon("gi", ic, col), { x: 0.97, y: y + 0.32, w: 0.44, h: 0.44, name: `ic${i}` });
      const tx = s.text(t, { x: 1.8, y, w: 6.35, h: 1.08, fontSize: 17, color: C.ink, valign: "middle", name: `t${i}`, hl: C.mintD });
      s.auto(E(c, "fly-l", { delay: i * 160 }), E(cc, "zoom", { delay: i * 160 + 200 }), E(im, "zoom", { delay: i * 160 + 250 }), E(tx, "fade", { delay: i * 160 + 200 }));
    }
    const tz = s.shape("roundRect", { x: 8.75, y: 1.45, w: 3.98, h: 4.95, rectRadius: 0.2, fill: "14183A", name: "tz" });
    s.image(A("butane_dark.gif"), { x: 8.95, y: 1.6, w: 3.6, h: 3.6, name: "gif" });
    s.text("Bài sau", { x: 8.75, y: 5.15, w: 3.98, h: 0.4, fontSize: 15, bold: true, color: C.sun, align: "center", name: "tz1" });
    s.text("Alkane – họ của butane {C4H10}", { x: 8.95, y: 5.55, w: 3.6, h: 0.7, fontSize: 17, bold: true, color: C.white, align: "center", name: "tz2" });
  }

  // ============================================================ S55 Closing
  {
    const s = new Slide(pres, "DARK", {
      section: SEC, transition: "vortex:r",
      notes: "Kết thúc bài học. GV nhận xét tiết học, tuyên dương các đội thắng trong các trò chơi.",
    });
    const g = s.image(A("acetic_dark.gif"), { x: 7.35, y: 0.75, w: 5.4, h: 5.4, name: "gif" });
    s.text("Phân tử acetic acid {CH3COOH} – thành phần của giấm ăn", { x: 7.35, y: 6.2, w: 5.4, h: 0.4, fontSize: 13, color: C.darkText, align: "center", name: "gc" });
    const k = chip(s, 0.8, 1.7, 1.9, 0.48, "Bài 22", C.mint, C.ink, { fontSize: 15, name: "k" });
    const t = s.text("Cảm ơn\ncác em!", { x: 0.8, y: 2.35, w: 6.4, h: 2.4, fontSize: 64, bold: true, color: C.white, name: "t" });
    const st = s.text("Hoá học hữu cơ ở khắp quanh ta – hãy tò mò và khám phá!", { x: 0.8, y: 4.85, w: 6.2, h: 0.9, fontSize: 20, color: C.darkText, name: "st" });
    const h1 = s.shape("hexagon", { x: 0.85, y: 5.95, w: 0.5, h: 0.44, fill: C.mint, name: "h1" });
    const h2 = s.shape("hexagon", { x: 1.5, y: 5.95, w: 0.5, h: 0.44, fill: C.coral, name: "h2" });
    const h3 = s.shape("hexagon", { x: 2.15, y: 5.95, w: 0.5, h: 0.44, fill: C.sun, name: "h3" });
    const h4 = s.shape("hexagon", { x: 2.8, y: 5.95, w: 0.5, h: 0.44, fill: C.violet, name: "h4" });
    s.autoStages(
      [E(g, "zoom", { dur: 900 }), E(k, "pop", { delay: 300 })],
      [E(t, "rise"), E(st, "fade", { delay: 300 }), ...[h1, h2, h3, h4].map((h, i) => E(h, "spin-in", { delay: 400 + i * 120 }))]
    );
  }
};
