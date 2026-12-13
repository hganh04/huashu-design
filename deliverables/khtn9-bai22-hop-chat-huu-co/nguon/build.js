const pptxgen = require("pptxgenjs");
const path = require("path");
const { C, REG } = require("./lib");
const { postProcess } = require("./anim");
const SKILL = "/root/.claude/skills/synced/1cc421d9-dcc7-4925-a18f-6647e5594bc1_0aa1c4de-cf9c-4d3b-9642-9f409fe98269/pptx";
const { applyTheme } = require(path.join(SKILL, "scripts/apply_theme.js"));
const A = (f) => path.join(__dirname, "assets", f);

const THEME = {
  name: "Hop chat huu co",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1B1F3B", lt1: "FFFFFF", dk2: "2B2F6B", lt2: "EEF3FA",
    accent1: "12B89A", accent2: "FF6B4A", accent3: "FFC23C", accent4: "7B61FF", accent5: "2D9CDB", accent6: "E84855",
    hlink: "2D9CDB", folHlink: "7B61FF",
  },
};

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Bài 22: Giới thiệu về hợp chất hữu cơ";
  pres.subject = "Khoa học tự nhiên 9 – Hoá học";
  pres.author = "Giáo viên KHTN 9";
  pres.company = "KHTN 9";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

  const footer = (color) => ({ text: { text: "KHTN 9  ·  Bài 22: Giới thiệu về hợp chất hữu cơ", options: { x: 0.6, y: 7.02, w: 7, h: 0.3, fontSize: 10, color, margin: 0 } } });
  pres.defineSlideMaster({ title: "DARK", background: { path: A("bg_dark.png") }, objects: [] });
  pres.defineSlideMaster({ title: "SECTION", background: { path: A("bg_section.png") }, objects: [] });
  pres.defineSlideMaster({
    title: "CONTENT", background: { path: A("bg_light.png") },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.4, w: 10.3, h: 0.85, fontSize: 32, bold: true, color: C.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
      footer("8A90A6"),
    ],
    slideNumber: { x: 12.13, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: "8A90A6", align: "right" },
  });
  pres.defineSlideMaster({
    title: "GAME", background: { path: A("bg_game.png") },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.4, w: 10.3, h: 0.85, fontSize: 32, bold: true, color: C.white, valign: "middle", align: "left", margin: 0 }, text: "" } },
      footer("A99BE0"),
    ],
    slideNumber: { x: 12.13, y: 7.02, w: 0.6, h: 0.3, fontSize: 10, color: "A99BE0", align: "right" },
  });

  const parts = (process.env.PARTS || "a,b,c").split(",");
  if (parts.includes("a")) await require("./deck_a")(pres);
  if (parts.includes("b")) await require("./deck_b")(pres);
  if (parts.includes("c")) await require("./deck_c")(pres);

  const out = path.resolve(process.argv[2] || "out.pptx");
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  const rep = await postProcess(out, REG, {
    useSound: process.env.NOSOUND ? false : true,
    sounds: { correct: A("correct.wav"), wrong: A("wrong.wav"), pop: A("pop.wav"), win: A("win.wav"), whoosh: A("whoosh.wav") },
  });
  console.log(rep.join("\n"));
  console.log("slides:", REG.length, "->", out);
})().catch((e) => { console.error(e); process.exit(1); });
