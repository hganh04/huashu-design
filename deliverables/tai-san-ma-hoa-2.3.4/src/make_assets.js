const sharp = require("sharp");
const path = require("path");
const out = (f) => path.join(__dirname, "assets", f);

(async () => {
  // Soft green background (1920x1080), like the template
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
    <defs>
      <radialGradient id="tl" cx="0" cy="0" r="1"><stop offset="0" stop-color="#EAF8DA"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
      <radialGradient id="tr" cx="1" cy="0" r="1"><stop offset="0" stop-color="#EFFADF"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
      <radialGradient id="br" cx="1" cy="1" r="1"><stop offset="0" stop-color="#E3F5D2"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
      <radialGradient id="bl" cx="0" cy="1" r="1"><stop offset="0" stop-color="#EDF8E2"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1920" height="1080" fill="#FFFFFF"/>
    <rect width="1920" height="1080" fill="url(#tl)" transform="scale(0.55 0.75)"/>
    <rect x="0" y="0" width="1920" height="1080" fill="url(#tr)" transform="translate(864 0) scale(0.55 0.6)"/>
    <rect x="0" y="0" width="1920" height="1080" fill="url(#br)" transform="translate(1152 540) scale(0.4 0.5)"/>
    <rect x="0" y="0" width="1920" height="1080" fill="url(#bl)" transform="translate(0 702) scale(0.3 0.35)"/>
  </svg>`;
  await sharp(Buffer.from(bg)).png().toFile(out("bg.png"));

  // Hand-drawn style arrow (black stroke with a beige halo), as in template slide 1
  const arrow = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 210 C 110 250, 230 220, 330 70" stroke="#EBCB8B" stroke-width="30"/>
      <path d="M255 75 L 335 60 L 320 145" stroke="#EBCB8B" stroke-width="30"/>
      <path d="M20 210 C 110 250, 230 220, 330 70" stroke="#2A2A2A" stroke-width="12"/>
      <path d="M255 75 L 335 60 L 320 145" stroke="#2A2A2A" stroke-width="12"/>
    </g>
  </svg>`;
  await sharp(Buffer.from(arrow)).png().toFile(out("arrow.png"));

  // Red "spark" marks, as in template slide 2
  const wedge = (rot) => `<g transform="translate(40 200) rotate(${rot})"><polygon points="70,-9 165,-20 165,20 70,9" fill="#E0393E"/></g>`;
  const spark = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    ${wedge(-80)}${wedge(-50)}${wedge(-20)}
  </svg>`;
  await sharp(Buffer.from(spark)).png().toFile(out("spark.png"));

  // Logo cropped from the user's template screenshot (upscaled)
  await sharp(process.argv[2])
    .extract({ left: 14, top: 4, width: 29, height: 40 })
    .resize(232, 320, { kernel: "lanczos3" })
    .png().toFile(out("logo.png"));
})();
