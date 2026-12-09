// Build: 2.3.4 Đánh giá và bài học kinh nghiệm cho Việt Nam — theo mẫu slide DUE (Chương 2)
const pptxgen = require("pptxgenjs");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { execFileSync } = require("child_process");
const path = require("path");

const SKILL = "/root/.claude/skills/synced/1cc421d9-dcc7-4925-a18f-6647e5594bc1_0aa1c4de-cf9c-4d3b-9642-9f409fe98269/pptx";
const { applyTheme } = require(path.join(SKILL, "scripts/apply_theme.js"));
const OUT = process.argv[2] || path.join(__dirname, "deck.pptx");
const A = (f) => path.join(__dirname, "assets", f);

// ---------- Theme (màu lấy từ mẫu) ----------
const THEME = {
  name: "DUE Green",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "1F1F1F", lt1: "FFFFFF", dk2: "2E6B12", lt2: "EAF5DF",
    accent1: "438D12", accent2: "3F7F1E", accent3: "8DBF68", accent4: "E0393E",
    accent5: "EBCB8B", accent6: "5E5E5E", hlink: "438D12", folHlink: "2E6B12",
  },
};
const HEX = THEME.colors;

// ---------- Helpers ----------
function measure(items) {
  const res = execFileSync("python3", [path.join(__dirname, "measure.py")], { input: JSON.stringify(items) });
  return JSON.parse(res.toString());
}
async function icon(Comp, color, size = 256) {
  const svg = renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function fixParagraphProps(file) {
  const fs = require("fs");
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  let fixed = 0;
  for (const name of Object.keys(zip.files)) {
    if (!/^ppt\/(slides|slideLayouts|slideMasters)\/[^/]+\.xml$/.test(name)) continue;
    const xml = await zip.file(name).async("string");
    const out = xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (m, inner) => {
      const k = inner.search(/<a:(r|br|fld)[ >\/]/);
      if (k < 0) return m;
      const tail = inner.slice(k).replace(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/g, () => { fixed++; return ""; });
      return "<a:p>" + inner.slice(0, k) + tail + "</a:p>";
    });
    if (out !== xml) zip.file(name, out);
  }
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("Removed", fixed, "mid-paragraph pPr");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "2.3.4. Đánh giá và bài học kinh nghiệm cho Việt Nam";
  pres.subject = "Quy chế pháp lý của tài sản mã hóa";
  const C = pres.SchemeColor;

  const X0 = 0.56, CW = 8.88, X1 = X0 + CW;
  const PILL_Y = 1.17, PILL_H = 0.31;
  const Y0 = 1.7, Y1 = 5.27;
  const GAP = 0.22;

  // Icons
  const IC = {
    check: await icon(fa.FaCheckCircle, "FFFFFF"),
    checkG: await icon(fa.FaCheckCircle, HEX.accent1),
    bulb: await icon(fa.FaLightbulb, HEX.accent1),
    key: await icon(fa.FaKey, "FFFFFF"),
    tx: await icon(fa.FaExchangeAlt, "FFFFFF"),
    id: await icon(fa.FaIdCard, "FFFFFF"),
    folder: await icon(fa.FaFolderOpen, "FFFFFF"),
    scale: await icon(fa.FaBalanceScale, "FFFFFF"),
    shield: await icon(fa.FaShieldAlt, "FFFFFF"),
    book: await icon(fa.FaBook, "FFFFFF"),
    chart: await icon(fa.FaChartLine, "FFFFFF"),
    gavel: await icon(fa.FaGavel, "FFFFFF"),
    warn: await icon(fa.FaExclamationTriangle, "FFFFFF"),
    userShield: await icon(fa.FaUserShield, "FFFFFF"),
    lock: await icon(fa.FaLock, "FFFFFF"),
    wallet: await icon(fa.FaWallet, "FFFFFF"),
  };

  // ---------- Layout (khung trang theo mẫu) ----------
  const TITLE_TEXT = [
    { text: "THỰC TRẠNG QUY ĐỊNH PHÁP LUẬT VIỆT NAM VỀ QUY CHẾ", options: { breakLine: true } },
    { text: "PHÁP LÝ CỦA TÀI SẢN MÃ HÓA" },
  ];
  pres.defineSlideMaster({
    title: "DUE_CONTENT",
    background: { path: A("bg.png") },
    objects: [
      { image: { x: 0.16, y: 0.05, w: 0.3, h: 0.414, path: A("logo.png"), altText: "Logo Trường Đại học Kinh tế - Đại học Đà Nẵng" } },
      { text: { text: "Trường Đại học Kinh tế - Đại học Đà Nẵng", options: { x: 0.52, y: 0.13, w: 3.3, h: 0.26, fontSize: 10, color: C.text1, margin: 0, valign: "middle" } } },
      { text: { text: "CHƯƠNG 2", options: { x: 4.0, y: 0.1, w: 2.3, h: 0.32, fontSize: 14, bold: true, color: C.text1, align: "center", margin: 0, valign: "middle" } } },
      { line: { x: 0.52, y: 0.44, w: 9.0, h: 0, line: { color: C.accent1, width: 1 } } },
      { rect: { x: 0, y: 5.51, w: 10, h: 0.115, fill: { color: C.accent1 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.47, w: 8.8, h: 0.66, align: "center", valign: "middle", bold: true, fontSize: 20, color: C.accent1, margin: 0, lineSpacingMultiple: 0.95 }, text: "" } },
    ],
  });

  // ---------- Building blocks ----------
  function newSlide(section, pillText) {
    const s = pres.addSlide({ masterName: "DUE_CONTENT", sectionTitle: section });
    s.addText(TITLE_TEXT, { placeholder: "title" });
    pill(s, pillText);
    return s;
  }
  function pill(s, text) {
    const [tw] = measure([{ text, size: 13, bold: true }]);
    const w = tw + 0.52;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Section pill", x: X0, y: PILL_Y, w, h: PILL_H, rectRadius: 0.155, fill: { color: C.accent2 }, line: { color: C.accent3, width: 2 } });
    s.addImage({ data: IC.check, x: X0 + 0.07, y: PILL_Y + 0.05, w: 0.21, h: 0.21, altText: "Biểu tượng trang trí" });
    s.addText(text, { isTextBox: true, objectName: "Section pill text", x: X0 + 0.33, y: PILL_Y, w: tw + 0.15, h: PILL_H, fontSize: 13, bold: true, color: C.background1, margin: 0, valign: "middle" });
  }
  function card(s, x, y, w, h, name, opts = {}) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      objectName: name, x, y, w, h, rectRadius: 0.12,
      fill: { color: opts.fill || C.background1 },
      line: { color: opts.line || C.text1, width: 1.25 },
      shadow: { type: "outer", color: HEX.dk2, blur: 2, offset: 3, angle: 45, opacity: 0.55 },
    });
  }
  // paragraphs -> runs. p: { t: string | [[text, {bold, color, italic}]...], bullet, arrow, after, size, color, bold }
  function runs(paras) {
    const out = [];
    paras.forEach((p, pi) => {
      const parts = typeof p.t === "string" ? [[p.t, {}]] : p.t;
      const po = {};
      if (p.bullet) po.bullet = { indent: 13 };
      po.paraSpaceAfter = p.after != null ? p.after : 4;
      if (p.align) po.align = p.align;
      parts.forEach(([text, o], ri) => {
        const ro = Object.assign({}, ri === 0 ? po : {}, o || {});
        if (p.size) ro.fontSize = p.size;
        if (p.color && !ro.color) ro.color = p.color;
        if (p.bold && ro.bold == null) ro.bold = true;
        if (ri === parts.length - 1 && pi < paras.length - 1) ro.breakLine = true;
        out.push({ text, options: ro });
      });
    });
    return out;
  }
  function text(s, paras, x, y, w, h, o = {}) {
    s.addText(runs(paras), Object.assign({ isTextBox: true, x, y, w, h, fontSize: 14, color: C.text1, valign: "top", margin: 0, lineSpacingMultiple: 1.05 }, o));
  }
  function badge(s, x, y, label, d = 0.42) {
    s.addShape(pres.shapes.OVAL, { objectName: "Badge " + label, x, y, w: d, h: d, fill: { color: C.accent2 }, line: { color: C.accent3, width: 1.5 } });
    s.addText(label, { isTextBox: true, x, y, w: d, h: d, fontSize: 11, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
  }
  function iconCircle(s, data, x, y, d, fill) {
    s.addShape(pres.shapes.OVAL, { objectName: "Icon circle", x, y, w: d, h: d, fill: { color: fill || C.accent2 }, line: { color: C.accent3, width: 1.5 } });
    const p = d * 0.27;
    s.addImage({ data, x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, altText: "Biểu tượng trang trí" });
  }
  // 3 cột so sánh EU / Singapore / Vương quốc Anh
  function countryColumns(s, cols, y, h, size = 14) {
    const w = (CW - 2 * GAP) / 3;
    cols.forEach((c, i) => {
      const x = X0 + i * (w + GAP);
      card(s, x, y, w, h, "Card " + c.name);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Header " + c.name, x: x + 0.14, y: y + 0.14, w: w - 0.28, h: 0.56, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.background2, width: 0 } });
      badge(s, x + 0.22, y + 0.21, c.code);
      s.addText(c.name, { isTextBox: true, x: x + 0.74, y: y + 0.14, w: w - 0.92, h: 0.56, fontSize: 15, bold: true, color: C.text2, valign: "middle", margin: 0 });
      text(s, c.body, x + 0.2, y + 0.86, w - 0.38, h - 1.0, { fontSize: size });
    });
  }
  function spark(s, x, y, size = 0.42) {
    s.addImage({ path: A("spark.png"), x, y, w: size, h: size, altText: "Họa tiết trang trí" });
  }
  function arrowDeco(s, x, y, w = 0.62) {
    s.addImage({ path: A("arrow.png"), x, y, w, h: w * 0.65, altText: "Mũi tên trang trí" });
  }

  const SEC0 = "Tổng quan";
  const SEC1 = "Thứ nhất: Đối tượng của quyền";
  const SEC2 = "Thứ hai: Sở hữu, kiểm soát, bằng chứng";
  const SEC3 = "Thứ ba: Chuyển giao, bảo vệ quyền";
  const SEC4 = "Định hướng cho Việt Nam";

  // =========================================================
  // Slide 1 — Tổng quan
  // =========================================================
  pres.addSection({ title: SEC0 });
  {
    const s = newSlide(SEC0, "2.3.4. ĐÁNH GIÁ VÀ BÀI HỌC KINH NGHIỆM CHO VIỆT NAM");
    const h = 1.74;
    card(s, X0, Y0, CW, h, "Card nhận định chung");
    text(s, [
      { t: [["So sánh pháp luật ", {}], ["Liên minh châu Âu, Singapore và Vương quốc Anh", { bold: true }], [": không có hệ thống pháp luật nào giải quyết toàn diện mọi vấn đề của quy chế pháp lý đối với tài sản mã hóa theo cùng một phương thức.", {}]], after: 5 },
      { t: "=> Trọng tâm điều chỉnh khác nhau, nhưng đều cho thấy yêu cầu kết hợp giữa:", bold: true, color: C.text2 },
    ], X0 + 0.22, Y0 + 0.14, CW - 0.44, 1.0);
    // 3 chip yêu cầu kết hợp
    const chips = ["Ghi nhận tài sản", "Xác định chủ thể có quyền", "Cơ chế bảo vệ quyền trong giao dịch"];
    const cw = measure(chips.map((t) => ({ text: t, size: 13, bold: true })));
    const PADC = 0.3, PLUS = 0.36;
    const total = cw.reduce((a, b) => a + b + PADC, 0) + PLUS * (chips.length - 1);
    let cx = X0 + (CW - total) / 2;
    const cy = Y0 + 1.24;
    chips.forEach((t, i) => {
      const w = cw[i] + PADC;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Chip " + t, x: cx, y: cy, w, h: 0.36, rectRadius: 0.18, fill: { color: C.background2 }, line: { color: C.accent3, width: 1 } });
      s.addText(t, { isTextBox: true, x: cx, y: cy, w, h: 0.36, fontSize: 13, bold: true, color: C.text2, align: "center", valign: "middle", margin: 0 });
      cx += w;
      if (i < chips.length - 1) {
        s.addText("+", { isTextBox: true, x: cx, y: cy, w: PLUS, h: 0.36, fontSize: 16, bold: true, color: C.accent1, align: "center", valign: "middle", margin: 0 });
        cx += PLUS;
      }
    });

    // Ba phương diện đánh giá
    const ly = Y0 + h + 0.16;
    s.addText("Ba phương diện đánh giá", { isTextBox: true, x: X0, y: ly, w: 4, h: 0.3, fontSize: 14, bold: true, color: C.text2, margin: 0, valign: "middle" });
    const items = [
      ["01.", "Xác định tài sản mã hóa là đối tượng của quyền và xác lập quyền"],
      ["02.", "Quyền sở hữu, quyền kiểm soát và bằng chứng về quyền"],
      ["03.", "Chuyển giao, bảo vệ quyền và xác định pháp luật áp dụng"],
    ];
    const w = (CW - 2 * GAP) / 3, cy2 = ly + 0.38, ch = Y1 - cy2;
    items.forEach(([n, t], i) => {
      const x = X0 + i * (w + GAP);
      card(s, x, cy2, w, ch, "Card phương diện " + n);
      s.addText(n, { isTextBox: true, x: x + 0.2, y: cy2 + 0.08, w: 0.8, h: 0.38, fontSize: 20, bold: true, color: C.accent1, margin: 0, valign: "middle" });
      s.addText(t, { isTextBox: true, x: x + 0.2, y: cy2 + 0.48, w: w - 0.4, h: ch - 0.54, fontSize: 14, bold: true, color: C.text1, margin: 0, valign: "top" });
    });
    s.addNotes("Việc so sánh pháp luật Liên minh châu Âu, Singapore và Vương quốc Anh cho thấy không có hệ thống pháp luật nào giải quyết toàn diện mọi vấn đề của quy chế pháp lý đối với tài sản mã hóa theo cùng một phương thức. Mỗi hệ thống lựa chọn trọng tâm điều chỉnh khác nhau, nhưng đều cho thấy yêu cầu kết hợp giữa việc ghi nhận tài sản, xác định chủ thể có quyền và thiết lập cơ chế bảo vệ quyền trong các giao dịch.");
  }

  // =========================================================
  // Slide 2 — Thứ nhất: so sánh
  // =========================================================
  const P1 = "THỨ NHẤT: TÀI SẢN MÃ HÓA LÀ ĐỐI TƯỢNG CỦA QUYỀN VÀ XÁC LẬP QUYỀN";
  pres.addSection({ title: SEC1 });
  {
    const s = newSlide(SEC1, P1);
    countryColumns(s, [
      { code: "EU", name: "Liên minh châu Âu", body: [
        { t: "Xây dựng định nghĩa và phân loại tài sản mã hóa phục vụ quản lý thị trường.", bullet: true },
        { t: [["MiCA", { bold: true }], [": tài sản mã hóa có thể thể hiện giá trị hoặc quyền.", {}]], bullet: true },
        { t: "Không xây dựng chế độ quyền sở hữu thống nhất cho toàn Liên minh.", bullet: true },
      ] },
      { code: "SG", name: "Singapore", body: [
        { t: [["DPT là một nhóm đối tượng thuộc phạm vi quản lý của ", {}], ["PSA", { bold: true }], [".", {}]], bullet: true },
        { t: [["Địa vị đối tượng của quyền được Tòa án làm rõ qua vụ ", {}], ["ByBit Fintech Ltd v Ho Kai Xin [2023] SGHC 199", { italic: true }], [".", {}]], bullet: true },
      ] },
      { code: "UK", name: "Vương quốc Anh", body: [
        { t: "Có bước phát triển hơn ở phương diện luật tư.", bullet: true },
        { t: [["Điều 1 ", {}], ["Property (Digital Assets etc) Act 2025", { bold: true }], [": một đối tượng không bị loại trừ khỏi khả năng là đối tượng của quyền tài sản chỉ vì không thuộc hai nhóm tài sản truyền thống.", {}]], bullet: true },
      ] },
    ], Y0, Y1 - Y0);
    s.addNotes("Thứ nhất, về việc xác định tài sản mã hóa là đối tượng của quyền và xác lập quyền, Liên minh châu Âu tiếp cận thông qua việc xây dựng định nghĩa và phân loại tài sản mã hóa phục vụ quản lý thị trường. MiCA xác định tài sản mã hóa có thể thể hiện giá trị hoặc quyền nhưng không xây dựng một chế độ quyền sở hữu thống nhất cho toàn Liên minh. Singapore lại xác định DPT là một nhóm đối tượng thuộc phạm vi quản lý của PSA, trong khi địa vị của tài sản mã hóa với tư cách đối tượng của quyền được Tòa án làm rõ thêm qua vụ ByBit Fintech Ltd v Ho Kai Xin [2023] SGHC 199. Bên cạnh đó, Vương quốc Anh lại có bước phát triển hơn ở phương diện luật tư khi Điều 1 Property (Digital Assets etc) Act 2025 xác nhận rằng một đối tượng không bị loại trừ khỏi khả năng trở thành đối tượng của quyền tài sản chỉ vì không thuộc hai nhóm tài sản truyền thống.");
  }

  // =========================================================
  // Slide 3 — Thứ nhất: bài học
  // =========================================================
  {
    const s = newSlide(SEC1, P1);
    const w = (CW - GAP) / 2, h = 3.15;
    const blocks = [
      { head: "Bài học cho Việt Nam", lead: "Cần phân biệt rõ giữa:", a: "Phân loại tài sản nhằm mục đích quản lý thị trường", b: "Xác định bản chất pháp lý, nội dung quyền đối với từng loại tài sản mã hóa", op: "≠" },
      { head: "Thừa nhận tài sản mã hóa là tài sản", lead: "Cần đi kèm cơ chế xác định quyền mà người nắm giữ có thể xác lập, đặc biệt phân biệt:", a: "Quyền trực tiếp đối với tài sản", b: "Quyền yêu cầu phát sinh từ token đại diện cho quyền của chủ thể khác", op: "≠" },
    ];
    blocks.forEach((bk, i) => {
      const x = X0 + i * (w + GAP);
      card(s, x, Y0, w, h, "Card " + bk.head);
      s.addImage({ data: IC.bulb, x: x + 0.2, y: Y0 + 0.17, w: 0.26, h: 0.26, altText: "Biểu tượng trang trí" });
      s.addText(bk.head, { isTextBox: true, x: x + 0.54, y: Y0 + 0.12, w: w - 0.74, h: 0.36, fontSize: 15, bold: true, color: C.accent1, margin: 0, valign: "middle" });
      const leadH = 0.52;
      text(s, [{ t: bk.lead }], x + 0.2, Y0 + 0.56, w - 0.4, leadH);
      const by = Y0 + 0.56 + leadH + 0.1;
      const bh = i === 0 ? 0.88 : 0.72;
      const opD = 0.36;
      const remaining = Y0 + h - 0.18 - by;
      const boxH = (remaining - opD) / 2;
      // box a
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Box A", x: x + 0.2, y: by, w: w - 0.4, h: boxH, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.accent3, width: 1 } });
      s.addText(bk.a, { isTextBox: true, x: x + 0.34, y: by, w: w - 0.68, h: boxH, fontSize: 14, bold: true, color: C.text2, align: "center", valign: "middle", margin: 0 });
      // operator
      const oy = by + boxH;
      s.addShape(pres.shapes.OVAL, { objectName: "Khác biệt", x: x + w / 2 - opD / 2, y: oy, w: opD, h: opD, fill: { color: C.accent4 }, line: { color: C.background1, width: 1.5 } });
      s.addText(bk.op, { isTextBox: true, x: x + w / 2 - opD / 2, y: oy, w: opD, h: opD, fontSize: 16, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
      // box b
      const by2 = oy + opD;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Box B", x: x + 0.2, y: by2, w: w - 0.4, h: boxH, rectRadius: 0.1, fill: { color: C.accent2 }, line: { color: C.accent3, width: 1 } });
      s.addText(bk.b, { isTextBox: true, x: x + 0.34, y: by2, w: w - 0.68, h: boxH, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    });
    arrowDeco(s, X0 + w - 0.2, Y0 + h + 0.08, 0.66);
    s.addNotes("Bài học đối với Việt Nam là cần phân biệt rõ giữa việc phân loại tài sản nhằm mục đích quản lý thị trường và việc xác định bản chất pháp lý, nội dung quyền đối với từng loại tài sản mã hóa. Việc thừa nhận tài sản mã hóa là tài sản cần đi kèm với cơ chế xác định quyền mà người nắm giữ có thể xác lập, đặc biệt là sự khác biệt giữa quyền trực tiếp đối với tài sản và quyền yêu cầu phát sinh từ token đại diện cho quyền của chủ thể khác.");
  }

  // =========================================================
  // Slide 4 — Thứ hai: so sánh
  // =========================================================
  const P2 = "THỨ HAI: QUYỀN SỞ HỮU, QUYỀN KIỂM SOÁT VÀ BẰNG CHỨNG VỀ QUYỀN";
  pres.addSection({ title: SEC2 });
  {
    const s = newSlide(SEC2, P2);
    countryColumns(s, [
      { code: "EU", name: "Liên minh châu Âu", body: [
        { t: [["MiCA", { bold: true }], [" chú trọng:", {}]] },
        { t: "Nghĩa vụ lập sổ đăng ký vị thế;", bullet: true },
        { t: "Cung cấp thông tin về tài sản;", bullet: true },
        { t: "Bảo đảm khả năng xác định quyền lợi của từng khách hàng trong quan hệ lưu ký.", bullet: true },
      ] },
      { code: "SG", name: "Singapore", body: [
        { t: "Kết hợp:" },
        { t: "Hồ sơ quản lý;", bullet: true },
        { t: "Tài khoản ủy thác;", bullet: true },
        { t: "Cơ chế tách biệt tài sản.", bullet: true },
        { t: "=> Nhằm xác định, bảo vệ tài sản khách hàng.", bold: true, color: C.text2 },
      ] },
      { code: "UK", name: "Vương quốc Anh", body: [
        { t: [["Báo cáo ", {}], ["Law Commission năm 2023", { bold: true }], [":", {}]] },
        { t: "Tiếp cận kiểm soát như một vấn đề thực tế;", bullet: true },
        { t: "Có thể kết hợp với ý chí của chủ thể để làm bằng chứng về quyền pháp lý đối với tài sản số.", bullet: true },
      ] },
    ], Y0, Y1 - Y0);
    s.addNotes("Thứ hai, về quyền sở hữu, quyền kiểm soát và bằng chứng về quyền, MiCA chú trọng nghĩa vụ lập sổ đăng ký vị thế, cung cấp thông tin về tài sản và bảo đảm khả năng xác định quyền lợi của từng khách hàng trong quan hệ lưu ký. Singapore kết hợp hồ sơ quản lý, tài khoản ủy thác và cơ chế tách biệt tài sản nhằm xác định, bảo vệ tài sản khách hàng. Trong khi đó, Báo cáo Law Commission năm 2023 của Vương quốc Anh tiếp cận kiểm soát như một vấn đề thực tế, có thể được sử dụng kết hợp với ý chí của chủ thể để làm bằng chứng về quyền pháp lý đối với tài sản số.");
  }

  // =========================================================
  // Slide 5 — Thứ hai: bài học
  // =========================================================
  {
    const s = newSlide(SEC2, P2);
    // Thẻ trên: không đánh đồng
    const h1 = 1.42;
    card(s, X0, Y0, CW, h1, "Card không đánh đồng");
    s.addImage({ data: IC.bulb, x: X0 + 0.2, y: Y0 + 0.15, w: 0.26, h: 0.26, altText: "Biểu tượng trang trí" });
    s.addText("Pháp luật không nên đánh đồng giữa:", { isTextBox: true, x: X0 + 0.54, y: Y0 + 0.1, w: 6, h: 0.36, fontSize: 15, bold: true, color: C.accent1, margin: 0, valign: "middle" });
    const bw = 3.85, by = Y0 + 0.56, bh = 0.46, opD = 0.38;
    const bx1 = X0 + 0.2, bx2 = X1 - 0.2 - bw;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Kiểm soát kỹ thuật", x: bx1, y: by, w: bw, h: bh, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.accent3, width: 1 } });
    s.addText("Khả năng kiểm soát tài sản về kỹ thuật", { isTextBox: true, x: bx1, y: by, w: bw, h: bh, fontSize: 14, bold: true, color: C.text2, align: "center", valign: "middle", margin: 0 });
    s.addShape(pres.shapes.OVAL, { objectName: "Khác biệt", x: X0 + CW / 2 - opD / 2, y: by + (bh - opD) / 2, w: opD, h: opD, fill: { color: C.accent4 }, line: { color: C.background1, width: 1.5 } });
    s.addText("≠", { isTextBox: true, x: X0 + CW / 2 - opD / 2, y: by + (bh - opD) / 2, w: opD, h: opD, fontSize: 17, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Quyền sở hữu hợp pháp", x: bx2, y: by, w: bw, h: bh, rectRadius: 0.1, fill: { color: C.accent2 }, line: { color: C.accent3, width: 1 } });
    s.addText("Quyền sở hữu hợp pháp", { isTextBox: true, x: bx2, y: by, w: bw, h: bh, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle", margin: 0 });
    text(s, [{ t: "=> Thiết lập các căn cứ chứng minh phù hợp với đặc điểm của tài sản mã hóa.", bold: true, color: C.text2 }], X0 + 0.2, by + bh + 0.13, CW - 0.4, 0.3);

    // Thẻ dưới: Việt Nam cần làm rõ
    const y2 = Y0 + h1 + 0.24, h2 = Y1 - y2;
    card(s, X0, y2, CW, h2, "Card Việt Nam cần làm rõ");
    s.addText("Đối với Việt Nam, cần làm rõ giá trị pháp lý của:", { isTextBox: true, x: X0 + 0.2, y: y2 + 0.1, w: 7, h: 0.34, fontSize: 15, bold: true, color: C.accent1, margin: 0, valign: "middle" });
    const tiles = [[IC.key, "Khóa riêng"], [IC.tx, "Dữ liệu giao dịch"], [IC.id, "Thông tin tài khoản"], [IC.folder, "Hồ sơ lưu ký"]];
    const tw = (CW - 0.4 - 3 * 0.18) / 4, ty = y2 + 0.52;
    tiles.forEach(([ic, label], i) => {
      const tx = X0 + 0.2 + i * (tw + 0.18);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: "Tile " + label, x: tx, y: ty, w: tw, h: 0.56, rectRadius: 0.1, fill: { color: C.background2 }, line: { color: C.accent3, width: 1 } });
      iconCircle(s, ic, tx + 0.1, ty + 0.08, 0.4);
      s.addText(label, { isTextBox: true, x: tx + 0.58, y: ty, w: tw - 0.64, h: 0.56, fontSize: 13, bold: true, color: C.text2, margin: 0, valign: "middle" });
    });
    text(s, [{ t: [["Cùng với đó: ", { bold: true, color: C.text2 }], ["cơ chế xác định chủ thể có quyền khi quyền kiểm soát và quyền sở hữu thuộc về những chủ thể khác nhau.", {}]] }], X0 + 0.2, ty + 0.7, CW - 0.4, h2 - 1.3);
    spark(s, X1 - 0.16, y2 - 0.3, 0.44);
    s.addNotes("Những kinh nghiệm này cho thấy pháp luật không nên đánh đồng giữa khả năng kiểm soát tài sản trên phương diện kỹ thuật và quyền sở hữu hợp pháp, đồng thời thiết lập các căn cứ chứng minh phù hợp với đặc điểm của tài sản mã hóa. Đối với Việt Nam, điều này đòi hỏi phải làm rõ giá trị pháp lý của khóa riêng, dữ liệu giao dịch, thông tin tài khoản và hồ sơ lưu ký, cũng như cơ chế xác định chủ thể có quyền khi quyền kiểm soát và quyền sở hữu thuộc về những chủ thể khác nhau.");
  }

  // =========================================================
  // Slide 6 — Thứ ba: so sánh
  // =========================================================
  const P3 = "THỨ BA: CHUYỂN GIAO, BẢO VỆ QUYỀN VÀ XÁC ĐỊNH PHÁP LUẬT ÁP DỤNG";
  pres.addSection({ title: SEC3 });
  {
    const s = newSlide(SEC3, P3);
    countryColumns(s, [
      { code: "EU", name: "Liên minh châu Âu", body: [
        { t: [["MiCA", { bold: true }], [" bảo vệ tài sản khách hàng qua:", {}]] },
        { t: "Yêu cầu tách biệt về vận hành và pháp lý;", bullet: true },
        { t: "Hoàn trả tài sản;", bullet: true },
        { t: "Trách nhiệm của tổ chức lưu ký khi tài sản bị mất do sự cố thuộc phạm vi trách nhiệm của mình.", bullet: true },
      ] },
      { code: "SG", name: "Singapore", body: [
        { t: [["Tài khoản ủy thác theo ", {}], ["Payment Services Regulations 2019", { bold: true }], [";", {}]], bullet: true },
        { t: [["Cơ chế ", {}], ["constructive trust", { italic: true }], [" theo thông luật;", {}]], bullet: true },
        { t: "=> Bảo vệ quyền của khách hàng hoặc chủ thể bị mất tài sản trong những trường hợp cụ thể.", bold: true, color: C.text2 },
      ] },
      { code: "UK", name: "Vương quốc Anh", body: [
        { t: "Chuyển giao thông qua khả năng thay đổi quyền kiểm soát trên hoặc ngoài chuỗi;", bullet: true },
        { t: "Kết hợp với ý chí chuyển giao;", bullet: true },
        { t: "Quy tắc bảo vệ người nhận ngay tình có thể được phát triển thông qua án lệ.", bullet: true },
      ] },
    ], Y0, Y1 - Y0);
    s.addNotes("Thứ ba, về chuyển giao, bảo vệ quyền và xác định pháp luật áp dụng, MiCA nổi bật ở cơ chế bảo vệ tài sản khách hàng thông qua yêu cầu tách biệt về vận hành và pháp lý, hoàn trả tài sản và trách nhiệm của tổ chức lưu ký khi tài sản bị mất do sự cố thuộc phạm vi trách nhiệm của mình. Singapore sử dụng tài khoản ủy thác theo các quy định tại Payment Services Regulations 2019 và cơ chế constructive trust theo thông luật để bảo vệ quyền của khách hàng hoặc chủ thể bị mất tài sản trong những trường hợp cụ thể. Vương quốc Anh tiếp cận vấn đề chuyển giao thông qua khả năng thay đổi quyền kiểm soát trên hoặc ngoài chuỗi, kết hợp với ý chí chuyển giao và các quy tắc về bảo vệ người nhận ngay tình có thể được phát triển thông qua án lệ.");
  }

  // =========================================================
  // Slide 7 — Thứ ba: giới hạn
  // =========================================================
  {
    const s = newSlide(SEC3, P3);
    const h1 = 0.5;
    card(s, X0, Y0, CW, h1, "Card giới hạn chung", { fill: C.background2 });
    iconCircle(s, IC.warn, X0 + 0.14, Y0 + 0.06, 0.38, C.accent4);
    s.addText("Tuy nhiên, cả ba hệ thống đều cho thấy giới hạn nhất định", { isTextBox: true, x: X0 + 0.7, y: Y0, w: CW - 0.9, h: h1, fontSize: 15, bold: true, color: C.text2, margin: 0, valign: "middle" });
    const limits = [
      ["EU", "Liên minh châu Âu", [["MiCA", { bold: true }], [" chưa thống nhất toàn bộ các quy tắc về nhận chuyển giao ngay tình và quyền tài sản trong pháp luật dân sự của các quốc gia thành viên.", {}]]],
      ["SG", "Singapore", [["Phụ thuộc đáng kể vào các chế định ủy thác và luật công bằng.", {}]]],
      ["UK", "Vương quốc Anh", [["Cần tiếp tục phát triển quy tắc về giao dịch bảo đảm và pháp luật áp dụng đối với các quan hệ có yếu tố nước ngoài.", {}]]],
    ];
    const top = Y0 + h1 + 0.2, rg = 0.16, rh = (Y1 - top - 2 * rg) / 3;
    limits.forEach(([code, name, t], i) => {
      const y = top + i * (rh + rg);
      card(s, X0, y, CW, rh, "Card giới hạn " + code);
      badge(s, X0 + 0.2, y + (rh - 0.42) / 2, code);
      s.addText(name, { isTextBox: true, x: X0 + 0.74, y, w: 2.0, h: rh, fontSize: 15, bold: true, color: C.text2, margin: 0, valign: "middle" });
      text(s, [{ t }], X0 + 2.85, y, CW - 3.05, rh, { valign: "middle", fontSize: 13 });
    });
    s.addNotes("Tuy nhiên, cả ba hệ thống đều cho thấy giới hạn nhất định. MiCA chưa thống nhất toàn bộ các quy tắc về nhận chuyển giao ngay tình và quyền tài sản trong pháp luật dân sự của các quốc gia thành viên. Singapore phụ thuộc đáng kể vào các chế định ủy thác và luật công bằng. Vương quốc Anh vẫn cần tiếp tục phát triển quy tắc về giao dịch bảo đảm và pháp luật áp dụng đối với các quan hệ có yếu tố nước ngoài.");
  }

  // =========================================================
  // Slide 8 — Thứ ba: bài học
  // =========================================================
  {
    const s = newSlide(SEC3, P3);
    s.addImage({ data: IC.bulb, x: X0, y: Y0 - 0.02, w: 0.28, h: 0.28, altText: "Biểu tượng trang trí" });
    s.addText("Bài học: Việt Nam cần xây dựng, làm rõ", { isTextBox: true, x: X0 + 0.36, y: Y0 - 0.06, w: 7, h: 0.36, fontSize: 15, bold: true, color: C.accent1, margin: 0, valign: "middle" });
    const tiles = [
      [IC.tx, "Cơ chế chuyển giao quyền", "Phù hợp với phương thức vận hành của tài sản mã hóa"],
      [IC.userShield, "Người nhận ngay tình", "Làm rõ điều kiện bảo vệ người nhận chuyển giao ngay tình"],
      [IC.lock, "Quyền bảo đảm", "Làm rõ hiệu lực đối kháng của quyền bảo đảm"],
      [IC.wallet, "Tài sản khách hàng", "Làm rõ địa vị pháp lý khi tổ chức lưu ký mất khả năng thanh toán"],
    ];
    const ty0 = Y0 + 0.44, tg = 0.22;
    const tw = (CW - tg) / 2, th = (Y1 - ty0 - tg) / 2;
    tiles.forEach(([ic, head, desc], i) => {
      const x = X0 + (i % 2) * (tw + tg), y = ty0 + Math.floor(i / 2) * (th + tg);
      card(s, x, y, tw, th, "Card " + head);
      iconCircle(s, ic, x + 0.2, y + 0.2, 0.56);
      s.addText(head, { isTextBox: true, x: x + 0.92, y: y + 0.16, w: tw - 1.1, h: 0.4, fontSize: 15, bold: true, color: C.text2, margin: 0, valign: "middle" });
      text(s, [{ t: desc }], x + 0.92, y + 0.6, tw - 1.1, th - 0.7);
    });
    spark(s, X1 - 0.16, ty0 - 0.3, 0.44);
    s.addNotes("Từ đó, Việt Nam cần xây dựng cơ chế chuyển giao quyền phù hợp với phương thức vận hành của tài sản mã hóa, làm rõ điều kiện bảo vệ người nhận chuyển giao ngay tình, hiệu lực đối kháng của quyền bảo đảm và địa vị pháp lý của tài sản khách hàng khi tổ chức lưu ký mất khả năng thanh toán.");
  }

  // =========================================================
  // Slide 9 — Định hướng hoàn thiện
  // =========================================================
  pres.addSection({ title: SEC4 });
  {
    const s = newSlide(SEC4, "ĐỊNH HƯỚNG HOÀN THIỆN PHÁP LUẬT VIỆT NAM");
    const rows = [
      [IC.scale, "Pháp luật dân sự", [
        "Tiếp tục cụ thể hóa việc thừa nhận tài sản mã hóa",
        "Phân biệt tài sản mã hóa với quyền tài sản thể hiện qua token",
        "Xác định, chứng minh quyền: căn cứ pháp lý + chứng cứ kỹ thuật",
      ]],
      [IC.shield, "Hoạt động lưu ký", [
        "Gắn nghĩa vụ tách biệt tài sản khách hàng với quyền của khách hàng",
        "Cơ chế hoàn trả và xử lý tài sản khi tổ chức cung cấp dịch vụ mất khả năng thanh toán",
      ]],
      [IC.tx, "Chuyển giao và giao dịch", [
        "Điều kiện chuyển giao quyền; bảo vệ người nhận ngay tình",
        "Hiệu lực đối kháng của quyền bảo đảm",
        "Pháp luật áp dụng đối với giao dịch có yếu tố nước ngoài",
      ]],
    ];
    const rg = 0.16, rh = (Y1 - Y0 - 2 * rg) / 3;
    rows.forEach(([ic, head, items], i) => {
      const y = Y0 + i * (rh + rg);
      card(s, X0, y, CW, rh, "Card " + head);
      iconCircle(s, ic, X0 + 0.2, y + (rh - 0.58) / 2, 0.58);
      s.addText(head, { isTextBox: true, x: X0 + 0.92, y, w: 1.84, h: rh, fontSize: 15, bold: true, color: C.accent1, margin: 0, valign: "middle" });
      text(s, items.map((t) => ({ t, bullet: true, after: 3 })), X0 + 2.84, y + 0.06, CW - 3.02, rh - 0.12, { fontSize: 13, valign: "middle" });
    });
    s.addNotes("Từ những kinh nghiệm trên, Việt Nam cần tiếp tục cụ thể hóa việc thừa nhận tài sản mã hóa trong pháp luật dân sự, phân biệt tài sản mã hóa với quyền tài sản được thể hiện thông qua token, xây dựng cơ chế xác định và chứng minh quyền dựa trên căn cứ pháp lý kết hợp với chứng cứ kỹ thuật. Đối với hoạt động lưu ký, cần gắn nghĩa vụ tách biệt tài sản khách hàng với quyền của khách hàng, cơ chế hoàn trả và xử lý tài sản khi tổ chức cung cấp dịch vụ mất khả năng thanh toán. Bên cạnh đó, cần làm rõ điều kiện chuyển giao quyền, bảo vệ người nhận ngay tình, hiệu lực đối kháng của quyền bảo đảm và pháp luật áp dụng đối với giao dịch có yếu tố nước ngoài.");
  }

  // =========================================================
  // Slide 10 — Nguyên tắc tiếp nhận kinh nghiệm
  // =========================================================
  {
    const s = newSlide(SEC4, "NGUYÊN TẮC TIẾP NHẬN KINH NGHIỆM");
    const h1 = 0.62;
    card(s, X0, Y0, CW, h1, "Card không tiếp nhận nguyên vẹn");
    iconCircle(s, IC.gavel, X0 + 0.16, Y0 + 0.1, 0.42);
    s.addText([
      { text: "Việt Nam ", options: {} },
      { text: "không nhất thiết tiếp nhận nguyên vẹn", options: { color: C.accent4 } },
      { text: " mô hình của một hệ thống pháp luật cụ thể.", options: {} },
    ], { isTextBox: true, x: X0 + 0.72, y: Y0, w: CW - 0.9, h: h1, fontSize: 15, bold: true, color: C.text1, margin: 0, valign: "middle" });
    spark(s, X1 - 0.16, Y0 - 0.3, 0.44);

    const ly = Y0 + h1 + 0.2;
    s.addText("Kinh nghiệm cần được lựa chọn phù hợp với:", { isTextBox: true, x: X0, y: ly, w: CW, h: 0.3, fontSize: 14, bold: true, color: C.text2, margin: 0, valign: "middle" });
    const fits = [[IC.book, "Cấu trúc pháp luật thành văn"], [IC.chart, "Điều kiện quản lý thị trường"], [IC.scale, "Nguyên tắc cơ bản của pháp luật dân sự Việt Nam"]];
    const w = (CW - 2 * GAP) / 3, fy = ly + 0.4, fh = 0.86;
    fits.forEach(([ic, t], i) => {
      const x = X0 + i * (w + GAP);
      card(s, x, fy, w, fh, "Card " + t);
      iconCircle(s, ic, x + 0.16, fy + (fh - 0.46) / 2, 0.46);
      s.addText(t, { isTextBox: true, x: x + 0.74, y: fy, w: w - 0.88, h: fh, fontSize: 14, bold: true, color: C.text1, margin: 0, valign: "middle" });
    });

    // Phương trình kết hợp
    const ey = fy + fh + 0.38, eh = Y1 - ey;
    const opW = 0.42, bw = (CW - 2 * opW) / 3;
    const eqs = [
      ["Quy định chuyên ngành về quản lý thị trường", false],
      ["Quy tắc luật tư về xác lập, chuyển giao và bảo vệ quyền", false],
      ["Cơ sở hoàn thiện quy chế pháp lý đối với tài sản mã hóa", true],
    ];
    eqs.forEach(([t, strong], i) => {
      const x = X0 + i * (bw + opW);
      if (strong) card(s, x, ey, bw, eh, "Kết quả", { fill: C.accent2, line: C.text2 });
      else card(s, x, ey, bw, eh, "Yếu tố " + (i + 1));
      s.addText(t, { isTextBox: true, x: x + 0.16, y: ey, w: bw - 0.32, h: eh, fontSize: 14, bold: true, color: strong ? C.background1 : C.text2, align: "center", valign: "middle", margin: 0 });
      if (i === 0) s.addText("+", { isTextBox: true, x: x + bw, y: ey, w: opW, h: eh, fontSize: 24, bold: true, color: C.accent1, align: "center", valign: "middle", margin: 0 });
      if (i === 1) s.addShape(pres.shapes.RIGHT_ARROW, { objectName: "Mũi tên kết quả", x: x + bw + 0.07, y: ey + eh / 2 - 0.15, w: opW - 0.14, h: 0.3, fill: { color: C.accent1 }, line: { color: C.accent1, width: 0 } });
    });
    s.addNotes("Việt Nam không nhất thiết tiếp nhận nguyên vẹn mô hình của một hệ thống pháp luật cụ thể. Các kinh nghiệm cần được lựa chọn phù hợp với cấu trúc pháp luật thành văn, điều kiện quản lý thị trường và nguyên tắc cơ bản của pháp luật dân sự Việt Nam. Việc kết hợp quy định chuyên ngành về quản lý thị trường với quy tắc luật tư về xác lập, chuyển giao và bảo vệ quyền sẽ tạo cơ sở hoàn thiện quy chế pháp lý đối với tài sản mã hóa.");
  }

  await pres.writeFile({ fileName: OUT });
  await fixParagraphProps(OUT);
  await applyTheme(OUT, THEME);
  console.log("Wrote", OUT);
})();
