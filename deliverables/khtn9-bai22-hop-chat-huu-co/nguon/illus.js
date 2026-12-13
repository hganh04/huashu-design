// Flat illustrations for the "Mảnh ghép" puzzle (SVG -> PNG via sharp)
const sharp = require("sharp");
const path = require("path");
const OUT = process.argv[2] || "assets";

const F = `font-family="Inter Display, Inter, DejaVu Sans" font-weight="800"`;

function flame(cx, cy, s, c1 = "#3D8BFF", c2 = "#9CCBFF") {
  // small gas-flame tongue
  return `<path d="M ${cx} ${cy - 46 * s} C ${cx + 16 * s} ${cy - 22 * s}, ${cx + 14 * s} ${cy - 4 * s}, ${cx} ${cy} C ${cx - 14 * s} ${cy - 4 * s}, ${cx - 16 * s} ${cy - 22 * s}, ${cx} ${cy - 46 * s} Z" fill="${c1}"/>
  <path d="M ${cx} ${cy - 26 * s} C ${cx + 8 * s} ${cy - 13 * s}, ${cx + 7 * s} ${cy - 3 * s}, ${cx} ${cy} C ${cx - 7 * s} ${cy - 3 * s}, ${cx - 8 * s} ${cy - 13 * s}, ${cx} ${cy - 26 * s} Z" fill="${c2}"/>`;
}

function burner(cx, cy) {
  let s = `<ellipse cx="${cx}" cy="${cy + 6}" rx="92" ry="22" fill="#151827"/>
  <ellipse cx="${cx}" cy="${cy}" rx="62" ry="14" fill="#5B6180"/>`;
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n;
    const x = cx + Math.cos(a) * 56;
    const y = cy + Math.sin(a) * 12;
    if (Math.sin(a) < -0.2) s += flame(x, y, 0.85);
  }
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n;
    const x = cx + Math.cos(a) * 56;
    const y = cy + Math.sin(a) * 12;
    if (Math.sin(a) >= -0.2) s += flame(x, y, 1.0);
  }
  return s;
}

const gas = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
<rect width="800" height="800" fill="#E3F6F1"/>
<circle cx="640" cy="170" r="120" fill="#CDEFE6"/>
<ellipse cx="400" cy="690" rx="340" ry="34" fill="#C4E8DE"/>
<path d="M 600 600 C 600 660, 470 640, 470 560" stroke="#59607A" stroke-width="14" fill="none" stroke-linecap="round"/>
<!-- stove -->
<rect x="60" y="440" width="470" height="210" rx="26" fill="#2A2F45"/>
<rect x="44" y="410" width="502" height="60" rx="22" fill="#3B4163"/>
<rect x="44" y="452" width="502" height="10" fill="#2A2F45" opacity="0.5"/>
${burner(180, 420)}
${burner(410, 420)}
<rect x="210" y="520" width="170" height="70" rx="16" fill="#1C2033"/>
<circle cx="130" cy="555" r="34" fill="#CBD3E3"/><rect x="125" y="526" width="10" height="30" rx="5" fill="#2A2F45"/>
<circle cx="460" cy="555" r="34" fill="#CBD3E3"/><rect x="455" y="526" width="10" height="30" rx="5" fill="#2A2F45"/>
<circle cx="295" cy="555" r="10" fill="#12B89A"/>
<!-- gas cylinder -->
<rect x="580" y="300" width="170" height="380" rx="70" fill="#E8553E"/>
<rect x="600" y="300" width="40" height="370" rx="20" fill="#F37A62"/>
<rect x="612" y="250" width="106" height="70" rx="18" fill="#B53A28"/>
<rect x="640" y="212" width="50" height="46" rx="10" fill="#9AA3B8"/>
<rect x="580" y="430" width="170" height="90" fill="#FFFFFF"/>
<text x="665" y="494" text-anchor="middle" ${F} font-size="56" fill="#E8553E">GAS</text>
<rect x="580" y="640" width="170" height="40" rx="14" fill="#B53A28"/>
</svg>`;

const ruou = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
<rect width="800" height="800" fill="#EEEAFF"/>
<circle cx="170" cy="170" r="120" fill="#E1DAFF"/>
<ellipse cx="400" cy="700" rx="320" ry="32" fill="#DCD4FF"/>
<!-- bottle -->
<rect x="330" y="88" width="70" height="60" rx="12" fill="#B9835A"/>
<rect x="320" y="140" width="90" height="26" rx="8" fill="#8E5E3C"/>
<path d="M 335 166 L 395 166 L 395 250 C 395 290, 480 300, 480 380 L 480 660 C 480 690, 460 706, 430 706 L 300 706 C 270 706, 250 690, 250 660 L 250 380 C 250 300, 335 290, 335 250 Z" fill="#D9F0FF" stroke="#8FB8D8" stroke-width="8"/>
<path d="M 262 420 L 468 420 L 468 660 C 468 684, 452 694, 430 694 L 300 694 C 278 694, 262 684, 262 660 Z" fill="#F4FBFF"/>
<path d="M 285 330 C 290 300, 320 290, 335 280 L 335 640" stroke="#FFFFFF" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.9"/>
<rect x="262" y="470" width="206" height="150" rx="12" fill="#7B61FF"/>
<rect x="276" y="484" width="178" height="122" rx="8" fill="none" stroke="#FFD66B" stroke-width="4"/>
<text x="365" y="566" text-anchor="middle" ${F} font-size="60" fill="#FFFFFF">RƯỢU</text>
<!-- small cup -->
<path d="M 540 560 L 660 560 L 645 690 C 644 700, 636 706, 626 706 L 574 706 C 564 706, 556 700, 555 690 Z" fill="#D9F0FF" stroke="#8FB8D8" stroke-width="8"/>
<path d="M 552 610 L 648 610 L 641 688 L 559 688 Z" fill="#F4FBFF"/>
</svg>`;

const giam = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
<rect width="800" height="800" fill="#FFF4D6"/>
<circle cx="630" cy="180" r="130" fill="#FFEBB5"/>
<ellipse cx="400" cy="700" rx="320" ry="32" fill="#FBE3A6"/>
<rect x="345" y="70" width="110" height="80" rx="16" fill="#E8553E"/>
<rect x="345" y="70" width="110" height="18" rx="9" fill="#F37A62"/>
<rect x="355" y="146" width="90" height="40" rx="8" fill="#EDE2C8"/>
<path d="M 355 186 L 445 186 L 445 230 C 445 262, 530 280, 530 340 L 530 650 C 530 684, 506 706, 472 706 L 328 706 C 294 706, 270 684, 270 650 L 270 340 C 270 280, 355 262, 355 230 Z" fill="#FFFDF5" stroke="#D9B76A" stroke-width="8"/>
<path d="M 282 380 L 518 380 L 518 650 C 518 676, 500 694, 472 694 L 328 694 C 300 694, 282 676, 282 650 Z" fill="#F7D98A"/>
<path d="M 305 330 C 312 300, 340 290, 360 282 L 360 640" stroke="#FFFFFF" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.85"/>
<rect x="282" y="440" width="236" height="170" rx="14" fill="#12B89A"/>
<text x="400" y="510" text-anchor="middle" ${F} font-size="58" fill="#FFFFFF">GIẤM</text>
<text x="400" y="578" text-anchor="middle" ${F} font-size="58" fill="#FFFFFF">ĂN</text>
</svg>`;

let granules = "";
{
  let seed = 3;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) {
    const t = rnd();
    const x = 470 + (rnd() - 0.5) * 300 * (1 - t * 0.6);
    const y = 700 - t * 70 - rnd() * 10;
    granules += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(7 + rnd() * 5).toFixed(1)}" fill="#FFFFFF" stroke="#B9C6D8" stroke-width="2"/>`;
  }
}
const urea = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
<rect width="800" height="800" fill="#E3F1FB"/>
<circle cx="160" cy="160" r="120" fill="#CFE6F7"/>
<ellipse cx="400" cy="705" rx="330" ry="30" fill="#C6DFF2"/>
<!-- sack -->
<path d="M 170 150 L 520 150 C 540 260, 560 420, 545 690 L 145 690 C 130 420, 150 260, 170 150 Z" fill="#F6F8FB" stroke="#AFBED3" stroke-width="8"/>
<path d="M 160 150 C 230 128, 460 128, 530 150 L 525 190 C 450 172, 240 172, 165 190 Z" fill="#E1E7F0" stroke="#AFBED3" stroke-width="6"/>
<path d="M 175 172 L 515 172" stroke="#7F8DA6" stroke-width="5" stroke-dasharray="14 10"/>
<rect x="185" y="250" width="320" height="330" rx="18" fill="#1FA463"/>
<text x="345" y="330" text-anchor="middle" ${F} font-size="48" fill="#FFFFFF">PHÂN ĐẠM</text>
<text x="345" y="430" text-anchor="middle" ${F} font-size="96" fill="#FFD66B">URÊ</text>
<rect x="245" y="470" width="200" height="66" rx="33" fill="#FFFFFF"/>
<text x="345" y="518" text-anchor="middle" ${F} font-size="40" fill="#1FA463">46% N</text>
<path d="M 470 240 C 520 240, 540 200, 540 200 C 500 196, 470 214, 470 240 Z" fill="#7DDB9F"/>
${granules}
</svg>`;

async function main() {
  const items = { pic_gas: gas, pic_ruou: ruou, pic_giam: giam, pic_urea: urea };
  for (const [k, svg] of Object.entries(items)) {
    await sharp(Buffer.from(svg)).png().toFile(path.join(OUT, k + ".png"));
    console.log("wrote", k);
  }
}
main();
