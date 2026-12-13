// Mở đầu + Tiết 1
const { C, Slide, E, R, shadow, card, hexBadge, chip, noteCue, mol, icon, hlFormula } = require("./lib");
const { A, sectionSlide, quizOptions } = require("./parts");

module.exports = async function (pres) {
  // ============================================================ S1 Title
  {
    const s = new Slide(pres, "DARK", {
      section: "Mở đầu", transition: "fade",
      notes: "BÀI 22: GIỚI THIỆU VỀ HỢP CHẤT HỮU CƠ (KHTN 9 – phân môn Hoá học, bộ Kết nối tri thức).\nThời lượng: 3 tiết (Tiết PPCT 58, 59, 62).\nMô hình 3D bên phải là phân tử butane C4H10 – thành phần chính của khí gas (ảnh động, tự xoay khi trình chiếu).\nGV điền tên, lớp vào dòng cuối trước khi dạy.",
    });
    const hero = s.image(A("butane_dark.gif"), { x: 7.15, y: 0.6, w: 5.7, h: 5.7, name: "!!hero" });
    const cap = s.text("Phân tử butane {C4H10} – thành phần chính của khí gas", { x: 7.15, y: 6.3, w: 5.7, h: 0.4, fontSize: 13, color: C.darkText, align: "center", name: "!!herocap" });
    const b = chip(s, 0.8, 1.3, 1.35, 0.5, "Bài 22", C.mint, C.ink, { fontSize: 18, name: "!!bai" });
    const k = s.text("KHOA HỌC TỰ NHIÊN 9  ·  HOÁ HỌC", { x: 2.35, y: 1.37, w: 4.8, h: 0.38, fontSize: 15, bold: true, color: C.mint, charSpacing: 1.5, valign: "middle", name: "kicker" });
    const t = s.text("Giới thiệu về\nhợp chất hữu cơ", { x: 0.8, y: 1.95, w: 6.6, h: 2.15, fontSize: 58, bold: true, color: C.white, name: "!!maintitle" });
    const sub = s.text("Vì sao chỉ từ vài nguyên tố C, H, O, N, … lại tạo nên cả một thế giới chất quanh ta?", { x: 0.8, y: 4.2, w: 6.1, h: 0.95, fontSize: 20, color: C.darkText, name: "sub" });
    const chips = ["3 tiết học", "6 trò chơi", "Mô hình phân tử 3D"].map((tx, i) =>
      chip(s, 0.8 + [0, 1.65, 3.3][i], 5.4, [1.5, 1.5, 2.3][i], 0.46, tx, "252B5C", C.white, { fontSize: 13, line: [C.mint, C.coral, C.sun][i], name: `c${i}` }));
    const gv = s.text("Giáo viên: ………………………………      Lớp: 9……", { x: 0.8, y: 6.35, w: 6.2, h: 0.4, fontSize: 14, color: C.darkText, name: "gv" });
    const h1 = s.shape("hexagon", { x: 12.05, y: 0.45, w: 0.85, h: 0.75, fill: { type: "none" }, line: { color: C.mint, width: 2.5 }, name: "!!hx1" });
    const h2 = s.shape("hexagon", { x: 6.55, y: 0.7, w: 0.6, h: 0.52, fill: { type: "none" }, line: { color: C.violet, width: 2.5 }, name: "!!hx2" });
    const h3 = s.shape("hexagon", { x: 12.4, y: 6.55, w: 0.45, h: 0.4, fill: C.sun, name: "!!hx3" });
    s.autoStages(
      [E(hero, "zoom", { dur: 900 }), E(b, "pop", { delay: 300 }), E(k, "fade", { delay: 450 })],
      [E(t, "rise", { dur: 700 }), E(sub, "rise", { delay: 250 }), E(cap, "fade", { delay: 300 })],
      [...chips.map((c, i) => E(c, "pop", { delay: i * 120, dur: 350 })), E(gv, "fade", { delay: 300 }),
        E(h1, "spin-in", { delay: 100 }), E(h2, "spin-in", { delay: 250 }), E(h3, "spin-in", { delay: 400 })]
    );
  }

  // ============================================================ S2 Objectives (morph)
  {
    const s = new Slide(pres, "DARK", {
      section: "Mở đầu", transition: "morph",
      notes: "Giới thiệu mục tiêu bài học và lộ trình 3 tiết.\nHSKT (yêu cầu giảm nhẹ): nhắc lại được hợp chất hữu cơ là hợp chất của carbon; đọc được thành phần nguyên tố trong CTPT đơn giản; nhận ra 3 dạng mạch carbon; phân loại hydrocarbon – dẫn xuất với 4 – 5 chất đơn giản.",
    });
    s.image(A("butane_dark.gif"), { x: 9.75, y: 0.35, w: 2.9, h: 2.9, name: "!!hero" });
    s.text("Phân tử butane {C4H10}", { x: 9.75, y: 3.2, w: 2.9, h: 0.35, fontSize: 12, color: C.darkText, align: "center", name: "!!herocap" });
    chip(s, 0.8, 0.55, 1.35, 0.5, "Bài 22", C.mint, C.ink, { fontSize: 18, name: "!!bai" });
    s.text("Mục tiêu bài học", { x: 2.35, y: 0.45, w: 6.5, h: 0.7, fontSize: 36, bold: true, color: C.white, valign: "middle", name: "!!maintitle" });
    s.shape("hexagon", { x: 12.45, y: 6.6, w: 0.5, h: 0.44, fill: { type: "none" }, line: { color: C.mint, width: 2.5 }, name: "!!hx1" });
    s.shape("hexagon", { x: 8.95, y: 0.5, w: 0.5, h: 0.44, fill: { type: "none" }, line: { color: C.violet, width: 2.5 }, name: "!!hx2" });
    s.shape("hexagon", { x: 0.35, y: 6.85, w: 0.35, h: 0.31, fill: C.sun, name: "!!hx3" });
    const goals = [
      "Nêu được khái niệm **hợp chất hữu cơ**, **hoá học hữu cơ**; phân biệt chất vô cơ – hữu cơ theo công thức phân tử.",
      "Nêu được khái niệm **công thức phân tử**, **công thức cấu tạo** và ý nghĩa của chúng.",
      "Nêu được **đặc điểm cấu tạo**: liên kết cộng hoá trị, carbon hoá trị IV, mạch carbon.",
      "**Phân loại** sơ bộ hợp chất hữu cơ: hydrocarbon và dẫn xuất của hydrocarbon.",
      "**Vận dụng**: viết CTCT đơn giản; xác định CTPT từ dữ kiện đốt cháy.",
    ];
    const cols = [C.mint, C.coral, C.sun, C.violet, C.sky];
    const fx = [];
    goals.forEach((g, i) => {
      const y = 1.55 + i * 0.98;
      const hb = hexBadge(s, 0.8, y + 0.04, 0.62, String(i + 1), cols[i], { color: C.ink, name: `g${i}b`, fontSize: 20 });
      const tx = s.text(g, { x: 1.7, y, w: 7.4, h: 0.78, fontSize: 17, color: C.white, valign: "middle", name: `g${i}t`, hl: C.sun });
      fx.push(E(hb, "zoom", { delay: i * 160, dur: 350 }), E(tx, "fly-l", { delay: i * 160, dur: 550 }));
    });
    const legs = ["Tiết 1 · Hợp chất hữu cơ là gì?", "Tiết 2 · Công thức & cấu tạo", "Tiết 3 · Phân loại & vận dụng"];
    const lf = [];
    legs.forEach((l, i) => {
      const y = 4.05 + i * 0.84;
      const r = s.shape("roundRect", { x: 9.55, y, w: 3.25, h: 0.7, rectRadius: 0.12, fill: "252B5C", text: l, fontSize: 14, bold: true, color: C.white, align: "left", margin: [40, 6, 0, 0], name: `leg${i}` });
      const d = s.shape("ellipse", { x: 9.72, y: y + 0.23, w: 0.24, h: 0.24, fill: cols[i], name: `legd${i}` });
      lf.push(E(r, "rise", { delay: i * 150 }), E(d, "zoom", { delay: i * 150 + 200, dur: 300 }));
    });
    s.autoStages(fx, lf);
  }

  // ============================================================ S3 Section Tiết 1
  sectionSlide(pres, {
    section: "Tiết 1 – Khái niệm", num: 1, color: C.mint, kicker: "Tiết 1",
    title: "Hợp chất hữu cơ là gì?",
    items: ["Khởi động: Mảnh ghép bí ẩn", "Khái niệm hợp chất hữu cơ, hoá học hữu cơ", "Trò chơi: Ai về nhà nấy"],
    notes: "TIẾT 1 (Tiết PPCT 58).\nHoạt động 1 – Khởi động (khoảng 5 phút).\nHoạt động 2.1 – Khái niệm hợp chất hữu cơ và hoá học hữu cơ (khoảng 40 phút, có lồng ghép luyện tập, vận dụng).",
  });

  // ============================================================ S4 Game 1 rules
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "honeycomb", title: "Trò chơi khởi động: [[Mảnh ghép bí ẩn]]",
      notes: "HOẠT ĐỘNG 1: KHỞI ĐỘNG (khoảng 5 phút).\nGV chia lớp thành 4 đội, phát 4 bộ tranh cắt rời (bếp gas, chai rượu, chai giấm ăn, bao phân đạm urea).\nBấm chuột để hiện lần lượt từng luật chơi. Slide sau có đồng hồ 2 phút tự chạy khi mở slide.\nHỗ trợ HSKT: HS khuyết tật vận động không phải thao tác ghép, quan sát và nói tên sự vật cho nhóm; HS khuyết tật nghe, nói đọc luật chơi trên màn chiếu, viết tên sự vật ra giấy nháp; HS khuyết tật thần kinh cùng nhóm ghép 1 – 2 mảnh ở góc ảnh, không tính thời gian cá nhân.",
    });
    const circ = s.shape("ellipse", { x: 0.9, y: 1.75, w: 3.3, h: 3.3, fill: C.gameCard2, name: "circ", shadow: shadow(0.35, 20, 5) });
    const ic = s.image(await icon("gi", "GiPuzzle", C.sun), { x: 1.45, y: 2.3, w: 2.2, h: 2.2, name: "ic" });
    const tag = chip(s, 1.15, 5.35, 2.8, 0.55, "4 đội · 2 phút", C.sun, C.ink, { fontSize: 18, name: "tag" });
    const rules = [
      "Lớp chia thành **4 đội**, mỗi đội nhận **1 bộ mảnh ghép**.",
      "Ghép thành bức ảnh hoàn chỉnh trong **2 phút**.",
      "Nêu tên sự vật chính trong ảnh. Đội ghép **đúng** và **nhanh nhất** chiến thắng!",
    ];
    const rf = rules.map((r, i) => {
      const y = 1.65 + i * 1.45;
      const bg = s.shape("roundRect", { x: 4.75, y, w: 8.0, h: 1.2, rectRadius: 0.16, fill: C.gameCard, line: { color: C.gameCard2, width: 1.25 }, name: `rbg${i}` });
      const hb = hexBadge(s, 5.0, y + 0.25, 0.7, String(i + 1), C.sun, { color: C.ink, name: `rb${i}`, fontSize: 22 });
      const tx = s.text(r, { x: 6.0, y: y + 0.12, w: 6.55, h: 0.96, fontSize: 21, color: C.white, valign: "middle", name: `rt${i}`, hl: C.sun });
      return [bg, hb, tx];
    });
    const note = s.text("Bạn nào khó thao tác ghép hình: quan sát và nói tên sự vật cho cả đội.", { x: 4.75, y: 6.05, w: 8.0, h: 0.4, fontSize: 14, color: C.gameMuted, italic: true, name: "note" });
    s.auto(E(circ, "zoom", { dur: 500 }), E(ic, "spin-in", { delay: 200 }), E(tag, "pop", { delay: 600 }));
    rf.forEach(([bg, hb, tx]) => s.click(E(bg, "fly-r", { dur: 500 }), E(hb, "spin-in", { delay: 250 }), E(tx, "fly-r", { dur: 500 })));
    s.click(E(note, "fade"));
  }

  // ============================================================ S5 Timer 2 minutes
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Bắt đầu ghép hình!",
      notes: "Đồng hồ 2 phút tự chạy khi slide xuất hiện (ảnh động chạy 1 lần, kết thúc ở chữ HẾT GIỜ!).\nTrong lúc các đội ghép hình, GV quan sát, hỗ trợ; ghi nhận thứ tự đội hoàn thành.",
    });
    const tm = s.image(A("timer120.gif"), { x: 4.67, y: 1.45, w: 4.0, h: 4.0, name: "timer" });
    const teams = [["Đội 1", C.mint], ["Đội 2", C.coral], ["Đội 3", C.sun], ["Đội 4", C.violet]];
    const tf = teams.map(([t, c], i) => {
      const x = i < 2 ? 1.0 : 9.83, y = i % 2 === 0 ? 2.05 : 3.85;
      return s.shape("roundRect", { x, y, w: 2.5, h: 1.15, rectRadius: 0.2, fill: c, text: t, fontSize: 30, bold: true, color: C.ink, name: `team${i}`, shadow: shadow(0.35, 14, 4) });
    });
    const msg = s.text("Ghép xong – cả đội cùng giơ tay và hô to tên sự vật!", { x: 1.5, y: 5.75, w: 10.33, h: 0.5, fontSize: 20, bold: true, color: C.sun, align: "center", name: "msg" });
    s.auto(...tf.map((t, i) => E(t, "pop", { delay: i * 150 })), E(msg, "rise", { delay: 700 }));
  }

  // ============================================================ S6 Puzzle reveal
  const PICS = [
    ["pic_gas.png", "Bếp gas", C.mint],
    ["pic_ruou.png", "Chai rượu", C.coral],
    ["pic_giam.png", "Chai giấm ăn", C.sun],
    ["pic_urea.png", "Bao phân đạm urea", C.violet],
  ];
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Lật mảnh ghép – đó là gì?",
      notes: "Báo cáo kết quả trò chơi: đại diện 4 đội nêu tên sự vật; các đội nhận xét, bổ sung.\nCách dùng: bấm vào từng mảnh ghép (dấu ?) để lật; bấm vào bức ảnh để hiện tên sự vật. Bấm ra ngoài vùng ảnh (hoặc phím →) để hiện câu hỏi gợi mở rồi sang slide sau.\nGV công bố kết quả, tuyên dương đội thắng.",
    });
    const sz = 2.8, gap = 0.33, x0 = (13.333 - (4 * sz + 3 * gap)) / 2, y0 = 1.45;
    PICS.forEach(([f, lab, col], i) => {
      const x = x0 + i * (sz + gap);
      const pic = s.image(A(f), { x, y: y0, w: sz, h: sz, name: `!!pic${i}` });
      const lb = chip(s, x + 0.1, y0 + sz + 0.2, sz - 0.2, 0.58, lab, C.white, C.ink, { fontSize: 17, name: `!!lab${i}`, shadow: true });
      s.on(pic, [E(lb, "pop", { snd: "correct" })]);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const t = s.shape("roundRect", {
          x: x + c * (sz / 2) + 0.03, y: y0 + r * (sz / 2) + 0.03, w: sz / 2 - 0.06, h: sz / 2 - 0.06, rectRadius: 0.12,
          fill: col, text: "?", fontSize: 44, bold: true, color: C.ink, name: `tile${i}${r}${c}`, line: { color: C.white, width: 1.5 },
        });
        s.on(t, [E(t, "out-spin", { snd: "pop" })]);
      }
    });
    const q = s.text("Cả 4 vật dụng này có điểm gì chung về thành phần hoá học?", { x: 0.6, y: 5.25, w: 12.13, h: 0.55, fontSize: 24, bold: true, color: C.sun, align: "center", name: "q" });
    s.text("Bấm vào mảnh ghép để lật · Bấm vào ảnh để hiện tên", { x: 0.6, y: 6.15, w: 12.13, h: 0.35, fontSize: 13, color: C.gameMuted, align: "center", name: "hint" });
    s.click(E(q, "rise"));
  }

  // ============================================================ S7 Main components (morph)
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "morph", title: "Thành phần chính của các vật dụng quen thuộc",
      notes: "GV chiếu Hình 22.1 (SGK trang 103), giới thiệu thành phần chính:\n• khí gas – butane C4H10\n• rượu – ethylic alcohol C2H5OH\n• giấm ăn – acetic acid CH3COOH\n• phân đạm – urea CO(NH2)2\nĐây đều là các hợp chất hữu cơ. Bấm chuột để hiện lần lượt công thức và kết luận.",
    });
    const info = [["butane", "C4H10", C.mintD], ["ethylic alcohol", "C2H5OH", C.coralD], ["acetic acid", "CH3COOH", C.sunD], ["urea", "CO(NH2)2", C.violetD]];
    const fx = [];
    PICS.forEach(([f, lab], i) => {
      const x = 0.6 + i * 3.13, y = 1.45;
      card(s, x, y, 2.88, 4.35, { name: `card${i}` });
      s.image(A(f), { x: x + 0.29, y: y + 0.22, w: 2.3, h: 2.3, name: `!!pic${i}` });
      chip(s, x + 0.19, y + 2.62, 2.5, 0.5, lab, C.ink, C.white, { fontSize: 15, name: `!!lab${i}` });
      const nm = s.text("Thành phần chính: **" + info[i][0] + "**", { x: x + 0.15, y: y + 3.22, w: 2.58, h: 0.35, fontSize: 13, color: C.muted, align: "center", name: `nm${i}` });
      const fm = s.text("{" + info[i][1] + "}", { x: x + 0.1, y: y + 3.6, w: 2.68, h: 0.6, fontSize: 30, bold: true, color: info[i][2], align: "center", valign: "middle", name: `fm${i}` });
      fx.push(E(nm, "fade", { delay: i * 200 }), E(fm, "pop", { delay: i * 200 }));
    });
    const bar = s.shape("roundRect", { x: 0.6, y: 6.0, w: 12.13, h: 0.72, rectRadius: 0.14, fill: C.mintT, text: "→  Butane, ethylic alcohol, acetic acid, urea đều là các **hợp chất hữu cơ**.", fontSize: 20, color: C.ink, align: "left", margin: [18, 8, 0, 0], name: "bar" });
    s.click(...fx);
    s.click(E(bar, "rise"));
  }

  // ============================================================ S8 Problem question
  {
    const s = new Slide(pres, "DARK", {
      section: "Tiết 1 – Khái niệm", transition: "fade",
      notes: "GV nêu vấn đề (SGK trang 103): Hợp chất hữu cơ đóng vai trò thiết yếu cho sự sống, số lượng lớn hơn rất nhiều so với chất vô cơ. Vậy hợp chất hữu cơ là gì và có gì khác biệt về cấu tạo so với hợp chất vô cơ?",
    });
    const hx = s.shape("hexagon", { x: 0.9, y: 1.7, w: 3.9, h: 3.45, fill: C.sun, text: "?", fontSize: 150, bold: true, color: C.ink, name: "qhex", shadow: shadow(0.4, 30, 6) });
    const k = s.text("Vấn đề đặt ra", { x: 5.4, y: 1.35, w: 7, h: 0.45, fontSize: 20, bold: true, color: C.mint, name: "k" });
    const lead = s.text("Hợp chất hữu cơ đóng vai trò **thiết yếu** cho sự sống. Số lượng hợp chất hữu cơ lớn hơn **rất nhiều** so với chất vô cơ.", { x: 5.4, y: 1.85, w: 7.3, h: 1.1, fontSize: 20, color: C.darkText, name: "lead", hl: C.sun });
    const qs = ["Hợp chất hữu cơ là gì?", "Chúng có gì khác biệt về **cấu tạo** so với hợp chất vô cơ?"].map((q, i) =>
      s.shape("roundRect", { x: 5.4, y: 3.25 + i * 1.3, w: 7.3, h: 1.08, rectRadius: 0.16, fill: "252B5C", line: { color: [C.mint, C.coral][i], width: 2 }, text: q, fontSize: 24, bold: true, color: C.white, align: "left", margin: [22, 8, 0, 0], name: `q${i}`, hl: C.sun }));
    s.auto(E(hx, "spin-in", { dur: 800 }), E(k, "fade", { delay: 300 }), E(lead, "rise", { delay: 400 }));
    s.click(E(qs[0], "fly-r"));
    s.click(E(qs[1], "fly-r"), E(hx, "pulse", { delay: 400, by: 108 }));
  }

  // ============================================================ S9 Group discussion
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Thảo luận nhóm 4 – trả lời 4 câu hỏi",
      notes: "Hoạt động 2.1 – Giao nhiệm vụ: HS thảo luận nhóm 4 (5 phút), đọc SGK trang 103 – 104, ghi kết quả vào bảng nhóm. Đồng hồ 5 phút tự chạy khi mở slide.\nGV quan sát, gợi ý: “Gạch chân kí hiệu nguyên tố có mặt trong tất cả các công thức”.\nHỗ trợ HSKT: HSKT thực hiện Câu 1 và Câu 2 – gạch chân kí hiệu C trong các công thức trên bảng nhóm (HS khuyết tật vận động đọc to kí hiệu để bạn gạch chân); HS khuyết tật nghe, nói được bạn chỉ vào câu hỏi trên màn chiếu, trả lời bằng cách viết hoặc khoanh đáp án; HS khuyết tật thần kinh được GV nhắc lại từng câu hỏi, trả lời một câu mỗi lần.",
    });
    const qs = [
      "Nhận xét đặc điểm chung về **thành phần nguyên tố** của các hợp chất hữu cơ: {C4H10}, {C2H5OH}, {CH3COOH}, {CO(NH2)2}.",
      "Dãy chất nào dưới đây **đều là** hợp chất hữu cơ?\nA. {C4H10}, {CaC2}, {NaHCO3}\nB. {CaCO3}, {CH4}, {CCl4}\nC. {CO2}, {C2H4}, {KCl}\nD. {C12H22O11}, {C4H10}, {CCl4}",
      "Hợp chất hữu cơ **là gì**? Kể tên một số hợp chất hữu cơ xung quanh em và nêu **vai trò** của chúng.",
      "Đọc thông tin SGK trang 103, cho biết **hoá học hữu cơ** là gì?",
    ];
    const cols = [C.mint, C.coral, C.sun, C.violet];
    const fx = [];
    qs.forEach((q, i) => {
      const x = 0.6 + (i % 2) * 4.45, y = 1.45 + Math.floor(i / 2) * 2.7;
      const c = card(s, x, y, 4.25, 2.5, { name: `qc${i}` });
      const hb = hexBadge(s, x + 0.22, y + 0.24, 0.55, String(i + 1), cols[i], { color: C.ink, name: `qb${i}` });
      const t = s.text(q, { x: x + 0.95, y: y + 0.2, w: 3.12, h: 2.15, fontSize: i === 1 ? 14 : 16, color: C.ink, name: `qt${i}`, hl: C.mintD, paraSpaceAfter: i === 1 ? 2 : 0 });
      fx.push(E(c, "rise", { delay: i * 150 }), E(hb, "zoom", { delay: i * 150 + 150, dur: 300 }), E(t, "fade", { delay: i * 150 + 100 }));
    });
    s.image(A("timer300_light.gif"), { x: 9.85, y: 1.4, w: 2.85, h: 2.85, name: "timer" });
    s.text("5 phút", { x: 9.85, y: 4.25, w: 2.85, h: 0.4, fontSize: 18, bold: true, color: C.violetD, align: "center", name: "tl" });
    const tip = s.shape("roundRect", { x: 9.6, y: 4.85, w: 3.13, h: 1.8, rectRadius: 0.14, fill: C.sunT, text: "**Gợi ý:** gạch chân kí hiệu nguyên tố có mặt trong **tất cả** các công thức.", fontSize: 15, color: C.ink, align: "left", valign: "middle", margin: [14, 12, 0, 0], name: "tip" });
    s.auto(...fx, E(tip, "rise", { delay: 700 }));
  }

  // ============================================================ S10 Câu 1 answer
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Câu 1: Thành phần nguyên tố có gì chung?",
      notes: "Đại diện 1 nhóm trình bày; các nhóm khác nhận xét, bổ sung.\nBấm 1: tô màu nguyên tố C trong cả 4 công thức. Bấm 2: hiện kết luận.\nĐáp án Câu 1: Các hợp chất hữu cơ đều chứa nguyên tố carbon (C); ngoài ra thường có H, O, N, …",
    });
    const F = ["C4H10", "C2H5OH", "CH3COOH", "CO(NH2)2"], N = ["butane", "ethylic alcohol", "acetic acid", "urea"];
    const ov = [];
    F.forEach((f, i) => {
      const x = 0.6 + i * 3.13, y = 1.5;
      card(s, x, y, 2.88, 1.75, { name: `fc${i}` });
      s.text("{" + f + "}", { x, y: y + 0.25, w: 2.88, h: 0.85, fontSize: 40, bold: true, color: C.ink, align: "center", valign: "middle", name: `f${i}` });
      ov.push(s.rich(hlFormula(f, ["C"], C.ink, C.coral, { bold: true }), { x, y: y + 0.25, w: 2.88, h: 0.85, fontSize: 40, bold: true, align: "center", valign: "middle", name: `fh${i}` }));
      s.text(N[i], { x, y: y + 1.15, w: 2.88, h: 0.4, fontSize: 15, color: C.muted, align: "center", name: `fn${i}` });
    });
    const box = s.shape("roundRect", { x: 0.6, y: 3.65, w: 12.13, h: 1.75, rectRadius: 0.18, fill: C.mintT, name: "ansbox" });
    const atom = s.shape("ellipse", { x: 1.0, y: 3.95, w: 1.15, h: 1.15, fill: "3B4256", text: "C", fontSize: 40, bold: true, color: C.white, name: "atomC", shadow: shadow(0.25, 8, 3) });
    const ans = s.text("Các hợp chất hữu cơ đều chứa nguyên tố **carbon (C)**; ngoài ra thường có H, O, N, …", { x: 2.5, y: 3.85, w: 9.9, h: 1.35, fontSize: 26, color: C.ink, valign: "middle", name: "ans", hl: C.mintD });
    const tip = s.text("Mẹo: gạch chân kí hiệu nguyên tố có mặt trong **tất cả** các công thức.", { x: 0.6, y: 5.75, w: 12.13, h: 0.45, fontSize: 16, color: C.muted, italic: true, name: "tip" });
    s.click(...ov.map((o, i) => E(o, "fade", { delay: i * 180, snd: i === 0 ? "pop" : undefined })));
    s.click(E(box, "rise"), E(atom, "spin-in", { delay: 200 }), E(ans, "fade", { delay: 300 }), E(tip, "fade", { delay: 600 }));
  }

  // ============================================================ S11 Câu 2 quiz
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "flip:r", title: "Câu 2: Dãy nào **đều là** hợp chất hữu cơ?",
      notes: "Bấm vào từng phương án để kiểm tra (có âm thanh đúng/sai).\nĐáp án Câu 2: D. (Dãy A có CaC2, NaHCO3; dãy B có CaCO3; dãy C có CO2, KCl là chất vô cơ.)",
    });
    quizOptions(s, [
      { text: "{C4H10}, {CaC2}, {NaHCO3}", fb: "{CaC2}, {NaHCO3} là chất vô cơ." },
      { text: "{CaCO3}, {CH4}, {CCl4}", fb: "{CaCO3} là chất vô cơ." },
      { text: "{CO2}, {C2H4}, {KCl}", fb: "{CO2}, {KCl} là chất vô cơ." },
      { text: "{C12H22O11}, {C4H10}, {CCl4}", fb: "cả 3 chất đều là hợp chất của carbon." },
    ], 3, { x0: 0.6, y0: 1.6, w: 5.9, h: 2.05, gx: 0.33, gy: 0.35, fs: 26, fbs: 15, fbh: 0.55 });
    s.text("Bấm vào phương án để kiểm tra", { x: 0.6, y: 6.25, w: 12.13, h: 0.35, fontSize: 13, color: C.gameMuted, align: "center", name: "hint" });
  }

  // ============================================================ S12 Kết luận I
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "glitter:l", title: "I. Khái niệm hợp chất hữu cơ và hoá học hữu cơ",
      notes: "Đáp án Câu 3, Câu 4 – GV chốt kiến thức, HS ghi vở.\nKết luận (ghi bảng):\n• Hợp chất của carbon là hợp chất hữu cơ (trừ CO, CO2, H2CO3, muối carbonate, muối cyanide, muối carbide, …).\n• Hoá học hữu cơ là chuyên ngành của Hoá học nghiên cứu về các hợp chất hữu cơ.\nDự kiến tình huống: HS thắc mắc vì sao CCl4 không chứa H vẫn là hợp chất hữu cơ → hợp chất hữu cơ là hợp chất của carbon, không bắt buộc phải có H; CCl4 thuộc loại dẫn xuất của hydrocarbon (mục IV).",
    });
    noteCue(s);
    const cA = card(s, 0.6, 1.5, 7.65, 3.75, { fill: C.mintT, shadow: false, name: "cA" });
    const atom = s.shape("ellipse", { x: 0.95, y: 1.85, w: 1.15, h: 1.15, fill: "3B4256", text: "C", fontSize: 40, bold: true, color: C.white, name: "atom", shadow: shadow(0.25, 8, 3) });
    const h1 = s.text("Hợp chất hữu cơ", { x: 2.4, y: 1.78, w: 5.6, h: 0.55, fontSize: 28, bold: true, color: C.mintD, name: "h1" });
    const d1 = s.text("là hợp chất của **carbon**", { x: 2.4, y: 2.35, w: 5.6, h: 0.55, fontSize: 24, color: C.ink, name: "d1", hl: C.mintD });
    const tru = s.text("Trừ (là chất vô cơ):", { x: 2.4, y: 3.1, w: 5.6, h: 0.35, fontSize: 15, bold: true, color: C.coralD, name: "tru" });
    const ex = [["{CO}", 0.8], ["{CO2}", 0.95], ["{H2CO3}", 1.25], ["muối carbonate", 1.62], ["muối cyanide", 1.48], ["muối carbide", 1.45], ["…", 0.5]];
    let xx = 2.4, yy = 3.55;
    const exf = ex.map(([t, w], i) => {
      if (i === 3) { xx = 2.4; yy = 4.18; }
      const c = chip(s, xx, yy, w, 0.48, t, C.white, C.coralD, { fontSize: 14, line: C.coral, name: `ex${i}` });
      xx += w + 0.12;
      return c;
    });
    const cB = card(s, 8.5, 1.5, 4.23, 3.75, { fill: C.violetT, shadow: false, name: "cB" });
    const icB = s.image(await icon("gi", "GiTestTubes", C.violet), { x: 8.85, y: 1.8, w: 0.95, h: 0.95, name: "icB" });
    const h2 = s.text("Hoá học hữu cơ", { x: 8.85, y: 2.85, w: 3.7, h: 0.55, fontSize: 26, bold: true, color: C.violetD, name: "h2" });
    const d2 = s.text("là chuyên ngành của Hoá học nghiên cứu về các **hợp chất hữu cơ**.", { x: 8.85, y: 3.45, w: 3.65, h: 1.5, fontSize: 19, color: C.ink, name: "d2", hl: C.violetD });
    const nt = s.shape("roundRect", { x: 0.6, y: 5.5, w: 12.13, h: 1.2, rectRadius: 0.16, fill: C.white, line: { color: C.line, width: 1 }, name: "nt" });
    const bulb = s.image(await icon("gi", "GiLightBulb", C.sunD), { x: 0.9, y: 5.72, w: 0.75, h: 0.75, name: "bulb" });
    const ntt = s.text("Hợp chất hữu cơ **không bắt buộc** chứa H. Ví dụ: {CCl4} vẫn là hợp chất hữu cơ (thuộc loại dẫn xuất của hydrocarbon – tìm hiểu ở mục IV).", { x: 1.9, y: 5.6, w: 10.6, h: 1.0, fontSize: 17, color: C.ink, valign: "middle", name: "ntt", hl: C.coralD });
    s.auto(E(cA, "rise"), E(atom, "spin-in", { delay: 200 }), E(h1, "fade", { delay: 300 }), E(d1, "fade", { delay: 500 }));
    s.click(E(tru, "fade"), ...exf.map((c, i) => E(c, "pop", { delay: 150 + i * 110, dur: 350 })));
    s.click(E(cB, "rise"), E(icB, "zoom", { delay: 200 }), E(h2, "fade", { delay: 300 }), E(d2, "fade", { delay: 450 }));
    s.click(E(nt, "rise"), E(bulb, "spin-in", { delay: 150 }), E(ntt, "fade", { delay: 250 }));
  }

  // ============================================================ S13 Organic compounds around us
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Hợp chất hữu cơ có ở khắp nơi quanh em",
      notes: "Đáp án Câu 3 (phần vai trò): tinh bột, đường, chất béo, protein (trong lương thực, thực phẩm – cung cấp năng lượng, cấu tạo cơ thể); xăng, dầu, khí gas (nhiên liệu); ethylic alcohol, acetic acid (đồ uống, giấm ăn); chất dẻo, tơ sợi (đồ dùng).\n→ Hợp chất hữu cơ có ở khắp nơi, đóng vai trò thiết yếu cho sự sống và đời sống.",
    });
    const T = [
      ["GiWheat", C.sun, C.sunT, "Lương thực, thực phẩm", "tinh bột, đường, chất béo, protein", "Cung cấp năng lượng, cấu tạo cơ thể"],
      ["GiGasPump", C.coral, C.coralT, "Nhiên liệu", "xăng, dầu, khí gas", "Đun nấu, chạy máy móc, phương tiện"],
      ["GiWaterBottle", C.mint, C.mintT, "Đồ uống, gia vị", "ethylic alcohol, acetic acid (giấm ăn)", "Dùng trong ăn uống, chế biến món ăn"],
      ["GiTShirt", C.violet, C.violetT, "Đồ dùng", "chất dẻo, tơ sợi", "Làm vật dụng, quần áo"],
    ];
    const fx = [];
    for (let i = 0; i < 4; i++) {
      const [ic, col, tint, h, ex, role] = T[i];
      const x = 0.6 + i * 3.13, y = 1.5;
      const c = card(s, x, y, 2.88, 4.25, { name: `t${i}` });
      const circ = s.shape("ellipse", { x: x + 0.79, y: y + 0.3, w: 1.3, h: 1.3, fill: tint, name: `tc${i}` });
      const im = s.image(await icon("gi", ic, col), { x: x + 1.07, y: y + 0.58, w: 0.74, h: 0.74, name: `ti${i}` });
      const hh = s.text(h, { x: x + 0.15, y: y + 1.8, w: 2.58, h: 0.75, fontSize: 20, bold: true, color: C.ink, align: "center", valign: "middle", name: `th${i}` });
      const ee = s.text(ex, { x: x + 0.2, y: y + 2.55, w: 2.48, h: 0.8, fontSize: 16, color: C.ink, align: "center", name: `te${i}` });
      const rr = s.text(role, { x: x + 0.2, y: y + 3.4, w: 2.48, h: 0.7, fontSize: 14, italic: true, color: C.muted, align: "center", name: `tr${i}` });
      const d = i * 180;
      fx.push(E(c, "pop", { delay: d }), E(circ, "zoom", { delay: d + 150 }), E(im, "spin-in", { delay: d + 200 }), E(hh, "fade", { delay: d + 250 }), E(ee, "fade", { delay: d + 300 }), E(rr, "fade", { delay: d + 350 }));
    }
    const bar = s.shape("roundRect", { x: 0.6, y: 6.0, w: 12.13, h: 0.72, rectRadius: 0.14, fill: C.ink, text: "→  Hợp chất hữu cơ đóng vai trò **thiết yếu** cho sự sống và đời sống con người.", fontSize: 20, color: C.white, align: "left", margin: [18, 8, 0, 0], name: "bar", hl: C.sun });
    s.click(...fx);
    s.click(E(bar, "rise"));
  }

  // ============================================================ S14 True / False
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "switch:r", title: "Khắc sâu: [[Đúng hay sai?]]",
      notes: "GV hỏi khắc sâu: “Hợp chất hữu cơ bắt buộc chứa carbon. Vậy mọi hợp chất chứa carbon đều là hợp chất hữu cơ, đúng hay sai?”\nCả lớp biểu quyết, sau đó bấm vào nút ĐÚNG hoặc SAI để kiểm tra (có âm thanh).\nĐáp án: SAI. Một số hợp chất chứa carbon là hợp chất vô cơ: CO, CO2, H2CO3, muối carbonate (CaCO3, NaHCO3, …), muối carbide (CaC2), …",
    });
    const st = s.shape("roundRect", { x: 0.6, y: 1.45, w: 12.13, h: 1.05, rectRadius: 0.18, fill: C.gameCard, line: { color: C.gameCard2, width: 1.5 }, text: "“Mọi hợp chất chứa carbon đều là hợp chất hữu cơ.”", fontSize: 28, bold: true, italic: true, color: C.white, name: "st" });
    const bT = s.shape("roundRect", { x: 2.1, y: 2.8, w: 3.8, h: 1.05, rectRadius: 0.25, fill: C.mint, text: "ĐÚNG", fontSize: 34, bold: true, color: C.ink, name: "btnT", shadow: shadow(0.35, 12, 4) });
    const bF = s.shape("roundRect", { x: 7.43, y: 2.8, w: 3.8, h: 1.05, rectRadius: 0.25, fill: C.coral, text: "SAI", fontSize: 34, bold: true, color: C.ink, name: "btnF", shadow: shadow(0.35, 12, 4) });
    const fT = s.text("Chưa đúng – suy nghĩ lại nhé!", { x: 2.1, y: 3.95, w: 3.8, h: 0.45, fontSize: 17, bold: true, color: "FFB3A3", align: "center", name: "fT" });
    const fF = s.text("Chính xác! Có những ngoại lệ:", { x: 7.43, y: 3.95, w: 3.8, h: 0.45, fontSize: 17, bold: true, color: "7FF0D4", align: "center", name: "fF" });
    const ex = [["{CO2}", "khí carbonic"], ["{CaCO3}", "đá vôi"], ["{NaHCO3}", "baking soda"], ["{CaC2}", "đất đèn"]];
    const exf = ex.map(([f, n], i) => s.shape("roundRect", { x: 0.6 + i * 3.13, y: 4.6, w: 2.88, h: 1.35, rectRadius: 0.16, fill: C.gameCard2, text: f + "\n" + n, fontSize: 28, bold: true, color: C.white, name: `ex${i}` }));
    const fin = s.text("→ Chứa carbon nhưng là **chất vô cơ**!", { x: 0.6, y: 6.12, w: 12.13, h: 0.45, fontSize: 20, bold: true, color: C.sun, align: "center", name: "fin", hl: C.coral });
    s.on(bT, [E(bT, "teeter", { snd: "wrong" }), E(fT, "fade")]);
    s.on(bF, [E(bF, "pulse", { snd: "correct" }), E(fF, "fade")], exf.map((e, i) => E(e, "pop", { delay: i * 150 })), [E(fin, "rise")]);
    s.auto(E(st, "zoom"));
  }

  // ============================================================ S15 Em có biết
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Em có biết? Câu chuyện về “lực sống”",
      notes: "Giáo dục lịch sử khoa học – mục “Em có biết” (SGK trang 104): năm 1806, J. Berzelius đưa ra thuật ngữ “hoá học hữu cơ”, khi đó người ta cho rằng hợp chất hữu cơ chỉ được tạo thành trong cơ thể sinh vật nhờ “lực sống”; năm 1828, F. Wöhler tổng hợp được urea từ chất vô cơ, thuật ngữ “hoá học hữu cơ” bắt đầu được hiểu như ngày nay.",
    });
    const line = s.shape("rect", { x: 1.2, y: 2.38, w: 6.95, h: 0.06, fill: C.line, name: "line" });
    const n1 = hexBadge(s, 1.25, 1.85, 1.1, "1806", C.mint, { color: C.ink, fontSize: 20, name: "n1" });
    const n2 = hexBadge(s, 5.4, 1.85, 1.1, "1828", C.coral, { color: C.ink, fontSize: 20, name: "n2" });
    const c1 = card(s, 0.6, 3.25, 3.95, 3.35, { name: "c1" });
    const t1 = s.text("**J. Berzelius**\nĐưa ra thuật ngữ **“hoá học hữu cơ”**. Khi đó, người ta cho rằng hợp chất hữu cơ chỉ được tạo thành trong cơ thể sinh vật nhờ **“lực sống”**.", { x: 0.85, y: 3.45, w: 3.45, h: 3.0, fontSize: 17, color: C.ink, name: "t1", hl: C.mintD, paraSpaceAfter: 6 });
    const c2 = card(s, 4.75, 3.25, 3.95, 3.35, { name: "c2" });
    const t2 = s.text("**F. Wöhler**\nTổng hợp được **urea** từ chất vô cơ → quan niệm “lực sống” bị bác bỏ; thuật ngữ “hoá học hữu cơ” bắt đầu được hiểu **như ngày nay**.", { x: 5.0, y: 3.45, w: 3.45, h: 3.0, fontSize: 17, color: C.ink, name: "t2", hl: C.coralD, paraSpaceAfter: 6 });
    s.image(A("flask.gif"), { x: 9.05, y: 1.4, w: 3.7, h: 3.7, name: "flask" });
    const cap = s.text("Wöhler tổng hợp urea {CO(NH2)2} từ chất vô cơ (năm 1828)", { x: 9.05, y: 5.2, w: 3.7, h: 0.75, fontSize: 15, color: C.muted, align: "center", name: "cap" });
    s.click(E(line, "wipe-l"), E(n1, "pop", { delay: 200 }), E(c1, "rise", { delay: 350 }), E(t1, "fade", { delay: 450 }));
    s.click(E(n2, "pop"), E(c2, "rise", { delay: 150 }), E(t2, "fade", { delay: 250 }), E(cap, "fade", { delay: 400 }));
  }

  // ============================================================ S16 Game 2: sorting
  {
    const s = new Slide(pres, "GAME", {
      section: "Tiết 1 – Khái niệm", transition: "honeycomb", title: "Trò chơi: [[Ai về nhà nấy]]",
      notes: "NHIỆM VỤ LUYỆN TẬP CUỐI TIẾT 1 (khoảng 10 phút).\nLuyện tập (cá nhân, 4 phút): sắp xếp 11 hợp chất thành hai nhóm (SGK trang 104): nhóm 1 – hữu cơ, nhóm 2 – vô cơ. HS làm vào vở.\nKiểm tra: gọi HS nêu đáp án từng chất, GV bấm vào chất đó – chất sẽ “bay” về đúng nhà.\nĐáp án: Hữu cơ: C6H6, C6H12O6, C2H4, CH3Cl, CH3OH. Vô cơ: H2SO4, H2CO3, CaCO3, KNO3, NaOH, Al2O3.\nGV lưu ý các chất dễ nhầm: H2CO3, CaCO3 chứa C nhưng là chất vô cơ (có nhãn “chứa C!”).\nHỗ trợ HSKT: phân loại 5 chất đầu (C6H6, H2SO4, C6H12O6, H2CO3, CaCO3); HS khuyết tật vận động đọc to kết quả, bạn cùng bàn ghi vào vở giúp.",
    });
    const chemsList = ["C6H6", "H2SO4", "C6H12O6", "H2CO3", "CaCO3", "KNO3", "C2H4", "NaOH", "Al2O3", "CH3Cl", "CH3OH"];
    const org = new Set(["C6H6", "C6H12O6", "C2H4", "CH3Cl", "CH3OH"]);
    const tricky = new Set(["H2CO3", "CaCO3"]);
    const cw = 1.6, ch = 0.62;
    // houses
    const houses = [[0.6, "Nhà HỮU CƠ", C.mint], [7.13, "Nhà VÔ CƠ", C.coral]];
    for (const [hx, ht, col] of houses) {
      s.shape("roundRect", { x: hx, y: 3.42, w: 5.6, h: 2.7, rectRadius: 0.2, fill: { color: col, transparency: 82 }, line: { color: col, width: 2.5 }, name: `house${hx}` });
      s.image(await icon("gi", "GiHouse", col), { x: hx + 0.25, y: 3.52, w: 0.5, h: 0.5, name: `hic${hx}` });
      s.text(ht, { x: hx + 0.85, y: 3.5, w: 4.5, h: 0.55, fontSize: 22, bold: true, color: col, valign: "middle", name: `ht${hx}` });
    }
    const slot = (isOrg, k) => {
      const hx = isOrg ? 0.6 : 7.13;
      return { x: hx + 0.25 + (k % 3) * (cw + 0.2), y: 4.3 + Math.floor(k / 3) * 0.85 };
    };
    let ko = 0, ki = 0;
    chemsList.forEach((f, i) => {
      const row = i < 6 ? 0 : 1;
      const n = row === 0 ? 6 : 5;
      const idx = row === 0 ? i : i - 6;
      const x0 = (13.333 - (n * cw + (n - 1) * 0.28)) / 2;
      const x = x0 + idx * (cw + 0.28), y = 1.5 + row * 0.88;
      const isOrg = org.has(f);
      const sl = slot(isOrg, isOrg ? ko++ : ki++);
      const c = s.shape("roundRect", { x, y, w: cw, h: ch, rectRadius: 0.31, fill: C.white, text: "{" + f + "}", fontSize: 21, bold: true, color: C.ink, name: `ch${i}`, shadow: shadow(0.3, 8, 3) });
      const stages = [[E(c, "path", { dx: sl.x - x, dy: sl.y - y, dur: 900, snd: "pop" })]];
      if (tricky.has(f)) {
        const tg = chip(s, sl.x + cw - 0.55, sl.y - 0.22, 0.95, 0.32, "chứa C!", C.sun, C.ink, { fontSize: 11, name: `tg${i}` });
        stages.push([E(tg, "pop", { snd: "wrong" })]);
      }
      s.on(c, ...stages);
    });
    s.text("Bấm vào từng chất – chất sẽ tự “về nhà”!", { x: 0.6, y: 6.3, w: 12.13, h: 0.4, fontSize: 15, color: C.gameMuted, align: "center", name: "hint" });
  }

  // ============================================================ S17 Homework: label detective
  {
    const s = new Slide(pres, "CONTENT", {
      section: "Tiết 1 – Khái niệm", transition: "fade", title: "Vận dụng về nhà: Thám tử nhãn mác",
      notes: "Vận dụng (về nhà) – “Truy tìm hợp chất hữu cơ”: đọc nhãn mác của ít nhất 3 sản phẩm trong gia đình (giấm ăn, cồn y tế, đường, nước rửa tay, …), ghi lại tên (hoặc công thức) của hợp chất hữu cơ có trong thành phần. Báo cáo đầu Tiết 2.\nGiáo dục kĩ năng sống: đọc nhãn mác, nhận biết thành phần hoá học của sản phẩm để sử dụng an toàn.\nHSKT: chỉ cần tìm 1 – 2 sản phẩm, có thể chụp ảnh nhãn mác với sự giúp đỡ của người thân.",
    });
    const steps = [
      "Đọc nhãn mác của **ít nhất 3 sản phẩm** trong gia đình (giấm ăn, cồn y tế, đường, nước rửa tay, …).",
      "Ghi lại tên (hoặc công thức) của **hợp chất hữu cơ** có trong thành phần.",
      "Báo cáo ngắn **đầu Tiết 2**: Tên sản phẩm – Tên hợp chất hữu cơ.",
    ];
    const cols = [C.mint, C.sun, C.coral];
    const fx = [];
    steps.forEach((t, i) => {
      const y = 1.55 + i * 1.45;
      const c = card(s, 0.6, y, 7.2, 1.25, { name: `sc${i}` });
      const hb = hexBadge(s, 0.85, y + 0.3, 0.65, String(i + 1), cols[i], { color: C.ink, name: `sb${i}`, fontSize: 20 });
      const tx = s.text(t, { x: 1.8, y: y + 0.12, w: 5.8, h: 1.0, fontSize: 18, color: C.ink, valign: "middle", name: `st${i}`, hl: C.mintD });
      fx.push([E(c, "fly-l"), E(hb, "spin-in", { delay: 200 }), E(tx, "fade", { delay: 200 })]);
    });
    const note = s.text("Có thể chụp ảnh nhãn mác (nhờ người thân hỗ trợ) để báo cáo.", { x: 0.6, y: 6.0, w: 7.2, h: 0.45, fontSize: 15, italic: true, color: C.muted, name: "note" });
    const ex = card(s, 8.15, 1.55, 4.58, 4.95, { fill: C.skyT, shadow: false, name: "ex" });
    const mg = s.image(await icon("gi", "GiMagnifyingGlass", C.skyD), { x: 8.45, y: 1.78, w: 0.6, h: 0.6, name: "mg" });
    const eh = s.text("Ví dụ", { x: 9.2, y: 1.8, w: 3, h: 0.55, fontSize: 22, bold: true, color: C.skyD, valign: "middle", name: "eh" });
    const rows = [["Giấm ăn", "acetic acid", "CH3COOH"], ["Cồn y tế", "ethylic alcohol", "C2H5OH"], ["Đường kính", "saccharose", "C12H22O11"]];
    const rf = rows.map(([p, n, f], i) => {
      const y = 2.6 + i * 1.25;
      return s.shape("roundRect", { x: 8.4, y, w: 4.08, h: 1.05, rectRadius: 0.12, fill: C.white, text: `**${p}** → ${n}\n{${f}}`, fontSize: 17, color: C.ink, align: "left", margin: [14, 8, 0, 0], name: `er${i}` });
    });
    s.auto(E(ex, "rise"), E(mg, "spin-in", { delay: 200 }), E(eh, "fade", { delay: 200 }));
    fx.forEach((f) => s.click(...f));
    s.click(...rf.map((r, i) => E(r, "fly-r", { delay: i * 180 })), E(note, "fade", { delay: 600 }));
  }
};
