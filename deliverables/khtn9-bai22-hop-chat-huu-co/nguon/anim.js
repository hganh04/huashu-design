// Post-processor: injects transitions (incl. Morph), click/auto animations, trigger
// animations, effect sounds and paragraph-split speaker notes into a pptxgenjs deck.
const fs = require("fs");
const path = require("path");
const JSZip = require("jszip");

const SW = 13.333, SH = 7.5;
const P14 = 'xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main"';
const MC = 'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"';

function transitionXML(t) {
  if (!t || t === "none") return "";
  const [name, arg] = t.split(":");
  const fallback = `<mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback>`;
  if (name === "morph") {
    return `<mc:AlternateContent ${MC}><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" ${P14} Requires="p159"><p:transition spd="slow" p14:dur="1500"><p159:morph option="byObject"/></p:transition></mc:Choice>${fallback}</mc:AlternateContent>`;
  }
  const p14 = {
    vortex: `<p14:vortex dir="${arg || "r"}"/>`,
    honeycomb: `<p14:honeycomb/>`,
    glitter: `<p14:glitter dir="${arg || "l"}" pattern="hexagon"/>`,
    flip: `<p14:flip dir="${arg || "r"}"/>`,
    ripple: `<p14:ripple dir="center"/>`,
    prism: `<p14:prism dir="${arg || "l"}"/>`,
    switch: `<p14:switch dir="${arg || "r"}"/>`,
    gallery: `<p14:gallery dir="${arg || "l"}"/>`,
    conveyor: `<p14:conveyor dir="${arg || "l"}"/>`,
    ferris: `<p14:ferris dir="${arg || "l"}"/>`,
    flythrough: `<p14:flythrough dir="in"/>`,
    reveal: `<p14:reveal dir="${arg || "l"}"/>`,
  };
  const dur = { vortex: 3000, honeycomb: 3000, glitter: 1800, flip: 1000, ripple: 1400, prism: 1200, switch: 1200, gallery: 1400, conveyor: 1400, ferris: 1400, flythrough: 1000, reveal: 1400 };
  if (p14[name]) {
    return `<mc:AlternateContent ${MC}><mc:Choice ${P14} Requires="p14"><p:transition spd="slow" p14:dur="${dur[name]}">${p14[name]}</p:transition></mc:Choice>${fallback}</mc:AlternateContent>`;
  }
  if (name === "fade") return `<p:transition spd="med"><p:fade/></p:transition>`;
  if (name === "push") return `<p:transition spd="slow"><p:push dir="${arg || "u"}"/></p:transition>`;
  if (name === "wipe") return `<p:transition spd="slow"><p:wipe dir="${arg || "r"}"/></p:transition>`;
  throw new Error("unknown transition " + t);
}

// ---------------------------------------------------------------- behaviours
class Ctx {
  constructor() { this.id = 0; }
  next() { return ++this.id; }
}
const tgt = (spid) => `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`;
function ctn(ctx, dur, delay, extra = "") {
  const st = delay ? `<p:stCondLst><p:cond delay="${delay}"/></p:stCondLst>` : "";
  return st ? `<p:cTn id="${ctx.next()}" dur="${dur}" fill="hold"${extra}>${st}</p:cTn>` : `<p:cTn id="${ctx.next()}" dur="${dur}" fill="hold"${extra}/>`;
}
function setVis(ctx, spid, val, delay = 0) {
  return `<p:set><p:cBhvr><p:cTn id="${ctx.next()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst></p:cTn>${tgt(spid)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="${val}"/></p:to></p:set>`;
}
function effect(ctx, spid, dir, filter, dur, delay = 0) {
  return `<p:animEffect transition="${dir}" filter="${filter}"><p:cBhvr>${ctn(ctx, dur, delay)}${tgt(spid)}</p:cBhvr></p:animEffect>`;
}
function val(v) { return typeof v === "number" ? `<p:fltVal val="${v}"/>` : `<p:strVal val="${v}"/>`; }
function anim(ctx, spid, attr, tavs, dur, delay = 0, extra = "") {
  const tl = tavs.map(([tm, v]) => `<p:tav tm="${tm}"><p:val>${val(v)}</p:val></p:tav>`).join("");
  return `<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base">${ctn(ctx, dur, delay, extra)}${tgt(spid)}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>${tl}</p:tavLst></p:anim>`;
}
function scale(ctx, spid, by, dur, delay = 0, autoRev = false) {
  const extra = autoRev ? ' autoRev="1"' : "";
  return `<p:animScale><p:cBhvr>${ctn(ctx, dur, delay, extra)}${tgt(spid)}</p:cBhvr><p:by x="${by * 1000}" y="${by * 1000}"/></p:animScale>`;
}
function rot(ctx, spid, deg, dur, delay = 0) {
  return `<p:animRot by="${Math.round(deg * 60000)}"><p:cBhvr>${ctn(ctx, dur, delay)}${tgt(spid)}<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>`;
}
function motion(ctx, spid, p, dur, delay = 0) {
  return `<p:animMotion origin="layout" path="${p}" pathEditMode="relative" rAng="0"><p:cBhvr>${ctn(ctx, dur, delay, ' decel="60000"')}${tgt(spid)}<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr></p:animMotion>`;
}

const FLY = {
  b: { sub: 4, x: ["#ppt_x", "#ppt_x"], y: ["1+#ppt_h/2", "#ppt_y"] },
  t: { sub: 1, x: ["#ppt_x", "#ppt_x"], y: ["0-#ppt_h/2", "#ppt_y"] },
  l: { sub: 8, x: ["0-#ppt_w/2", "#ppt_x"], y: ["#ppt_y", "#ppt_y"] },
  r: { sub: 2, x: ["1+#ppt_w/2", "#ppt_x"], y: ["#ppt_y", "#ppt_y"] },
};
const WIPE = { l: [8, "left"], r: [2, "right"], t: [1, "up"], b: [4, "down"] };

// returns {cls, pid, sub, len, xml}
function fxXML(ctx, e, spid) {
  const d = e.dur;
  const f = e.fx;
  if (f === "appear") return { cls: "entr", pid: 1, sub: 0, len: 1, xml: setVis(ctx, spid, "visible") };
  if (f === "fade") { const D = d || 500; return { cls: "entr", pid: 10, sub: 0, len: D, xml: setVis(ctx, spid, "visible") + effect(ctx, spid, "in", "fade", D) }; }
  if (f === "zoom" || f === "pop") {
    const D = d || (f === "pop" ? 450 : 500);
    const tv = f === "pop" ? (a) => [[0, 0], [65000, `#${a}*1.12`], [100000, `#${a}`]] : (a) => [[0, 0], [100000, `#${a}`]];
    return { cls: "entr", pid: 53, sub: 16, len: D, xml: setVis(ctx, spid, "visible") + anim(ctx, spid, "ppt_w", tv("ppt_w"), D) + anim(ctx, spid, "ppt_h", tv("ppt_h"), D) + effect(ctx, spid, "in", "fade", Math.round(D * 0.6)) };
  }
  if (f.startsWith("fly-")) {
    const D = d || 600, k = FLY[f[4]];
    return { cls: "entr", pid: 2, sub: k.sub, len: D, xml: setVis(ctx, spid, "visible") + anim(ctx, spid, "ppt_x", [[0, k.x[0]], [100000, k.x[1]]], D, 0, ' decel="100000"') + anim(ctx, spid, "ppt_y", [[0, k.y[0]], [100000, k.y[1]]], D, 0, ' decel="100000"') };
  }
  if (f === "rise") {
    const D = d || 650;
    return { cls: "entr", pid: 42, sub: 0, len: D, xml: setVis(ctx, spid, "visible") + effect(ctx, spid, "in", "fade", D) + anim(ctx, spid, "ppt_x", [[0, "#ppt_x"], [100000, "#ppt_x"]], D, 0, ' decel="100000"') + anim(ctx, spid, "ppt_y", [[0, "#ppt_y+.08"], [100000, "#ppt_y"]], D, 0, ' decel="100000"') };
  }
  if (f.startsWith("wipe-")) {
    const D = d || 500, [sub, dir] = WIPE[f[5]];
    return { cls: "entr", pid: 22, sub, len: D, xml: setVis(ctx, spid, "visible") + effect(ctx, spid, "in", `wipe(${dir})`, D) };
  }
  if (f === "spin-in") {
    const D = d || 650;
    return { cls: "entr", pid: 31, sub: 0, len: D, xml: setVis(ctx, spid, "visible") + anim(ctx, spid, "ppt_w", [[0, 0], [100000, "#ppt_w"]], D) + anim(ctx, spid, "ppt_h", [[0, 0], [100000, "#ppt_h"]], D) + anim(ctx, spid, "style.rotation", [[0, -90], [100000, 0]], D) + effect(ctx, spid, "in", "fade", D) };
  }
  if (f === "flip-in") {
    const D = d || 260;
    return { cls: "entr", pid: 53, sub: 16, len: D, xml: setVis(ctx, spid, "visible") + anim(ctx, spid, "ppt_w", [[0, 0], [100000, "#ppt_w"]], D) + anim(ctx, spid, "ppt_h", [[0, "#ppt_h"], [100000, "#ppt_h"]], D) };
  }
  if (f === "out-fade") { const D = d || 400; return { cls: "exit", pid: 10, sub: 0, len: D, xml: effect(ctx, spid, "out", "fade", D) + setVis(ctx, spid, "hidden", D - 1) }; }
  if (f === "out-zoom") {
    const D = d || 400;
    return { cls: "exit", pid: 53, sub: 16, len: D, xml: anim(ctx, spid, "ppt_w", [[0, "#ppt_w"], [100000, 0]], D) + anim(ctx, spid, "ppt_h", [[0, "#ppt_h"], [100000, 0]], D) + effect(ctx, spid, "out", "fade", D) + setVis(ctx, spid, "hidden", D - 1) };
  }
  if (f === "out-spin") {
    const D = d || 500;
    return { cls: "exit", pid: 31, sub: 0, len: D, xml: anim(ctx, spid, "ppt_w", [[0, "#ppt_w"], [100000, 0]], D) + anim(ctx, spid, "ppt_h", [[0, "#ppt_h"], [100000, 0]], D) + anim(ctx, spid, "style.rotation", [[0, 0], [100000, 120]], D) + effect(ctx, spid, "out", "fade", D) + setVis(ctx, spid, "hidden", D - 1) };
  }
  if (f === "out-flip") {
    const D = d || 220;
    return { cls: "exit", pid: 53, sub: 16, len: D, xml: anim(ctx, spid, "ppt_w", [[0, "#ppt_w"], [100000, 0]], D) + anim(ctx, spid, "ppt_h", [[0, "#ppt_h"], [100000, "#ppt_h"]], D) + setVis(ctx, spid, "hidden", D - 1) };
  }
  if (f === "pulse") { const D = d || 220; return { cls: "emph", pid: 6, sub: 0, len: 2 * D, xml: scale(ctx, spid, e.by || 112, D, 0, true) }; }
  if (f === "grow") { const D = d || 400; return { cls: "emph", pid: 6, sub: 0, len: D, xml: scale(ctx, spid, e.by || 110, D) }; }
  if (f === "teeter") {
    const xml = rot(ctx, spid, 4, 90) + rot(ctx, spid, -8, 160, 90) + rot(ctx, spid, 8, 160, 250) + rot(ctx, spid, -8, 160, 410) + rot(ctx, spid, 4, 90, 570);
    return { cls: "emph", pid: 32, sub: 0, len: 660, xml };
  }
  if (f === "spin") { const D = d || 900; return { cls: "emph", pid: 8, sub: 0, len: D, xml: rot(ctx, spid, e.deg || 360, D) }; }
  if (f === "path") {
    const D = d || 900;
    const dx = +(e.dx / SW).toFixed(4), dy = +(e.dy / SH).toFixed(4);
    const lift = e.lift === undefined ? -0.12 : e.lift;
    const p = e.curve === false
      ? `M 0 0 L ${dx} ${dy} E`
      : `M 0 0 C ${(dx * 0.15).toFixed(4)} ${lift} ${(dx * 0.75).toFixed(4)} ${(dy + lift).toFixed(4)} ${dx} ${dy} E`;
    return { cls: "path", pid: 0, sub: 0, len: D, xml: motion(ctx, spid, p, D) };
  }
  throw new Error("unknown fx " + f);
}

function soundXML(ctx, rid, name) {
  return `<p:subTnLst><p:audio><p:cMediaNode showWhenStopped="0"><p:cTn id="${ctx.next()}" display="0" masterRel="sameClick"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:endCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:endCondLst></p:cTn><p:tgtEl><p:sndTgt r:embed="${rid}" name="${name}"/></p:tgtEl></p:cMediaNode></p:audio></p:subTnLst>`;
}

function buildGroup(ctx, S, group, condXML, firstNode, env) {
  const gid = ctx.next();
  let inner = "";
  let t = 0;
  group.stages.forEach((stage, si) => {
    const sid = ctx.next();
    let effs = "";
    let maxLen = 0;
    stage.forEach((e, ei) => {
      const spid = env.map[e.n];
      if (!spid) throw new Error(`slide ${S.idx}: no shape named ${e.n}`);
      const node = si === 0 && ei === 0 ? firstNode : ei === 0 ? "afterEffect" : "withEffect";
      const eid = ctx.next();
      const fx = fxXML(ctx, e, spid);
      const g = (env.grp[spid] = (env.grp[spid] ?? -1) + 1);
      if (env.kind[spid] === "sp") env.bld.push(`<p:bldP spid="${spid}" grpId="${g}" animBg="1"/>`);
      let snd = "";
      if (e.snd && env.sound) snd = soundXML(ctx, env.sound(e.snd), e.snd + ".wav");
      const delay = e.delay || 0;
      effs += `<p:par><p:cTn id="${eid}" presetID="${fx.pid}" presetClass="${fx.cls}" presetSubtype="${fx.sub}"${fx.cls === "path" ? ' accel="0" decel="0"' : ""} fill="hold" grpId="${g}" nodeType="${node}"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>${fx.xml}</p:childTnLst>${snd}</p:cTn></p:par>`;
      maxLen = Math.max(maxLen, delay + fx.len);
    });
    inner += `<p:par><p:cTn id="${sid}" fill="hold"><p:stCondLst><p:cond delay="${t}"/></p:stCondLst><p:childTnLst>${effs}</p:childTnLst></p:cTn></p:par>`;
    t += maxLen;
  });
  return `<p:par><p:cTn id="${gid}" fill="hold"><p:stCondLst>${condXML}</p:stCondLst><p:childTnLst>${inner}</p:childTnLst></p:cTn></p:par>`;
}

function timingXML(S, env) {
  if (!S.main.length && !S.trig.length) return "";
  const ctx = new Ctx();
  const root = ctx.next(); // 1
  let parts = "";
  if (S.main.length) {
    // fold auto steps into the preceding group
    const groups = [];
    for (const st of S.main) {
      if (st.on === "auto" && groups.length) groups[groups.length - 1].stages.push(...st.stages);
      else groups.push({ on: st.on, stages: [...st.stages] });
    }
    const seqId = ctx.next(); // 2
    let gx = "";
    groups.forEach((g) => {
      const cond = g.on === "auto"
        ? `<p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="${seqId}"/></p:cond>`
        : `<p:cond delay="indefinite"/>`;
      gx += buildGroup(ctx, S, g, cond, g.on === "auto" ? "afterEffect" : "clickEffect", env);
    });
    parts += `<p:seq concurrent="1" nextAc="seek"><p:cTn id="${seqId}" dur="indefinite" nodeType="mainSeq"><p:childTnLst>${gx}</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>`;
  }
  for (const tr of S.trig) {
    const trg = env.map[tr.on];
    if (!trg) throw new Error(`slide ${S.idx}: no trigger shape ${tr.on}`);
    const seqId = ctx.next();
    const g = buildGroup(ctx, S, { stages: tr.stages }, `<p:cond delay="0"/>`, "clickEffect", env);
    parts += `<p:seq concurrent="1" nextAc="seek"><p:cTn id="${seqId}" restart="whenNotActive" fill="hold" evtFilter="cancelBubble" nodeType="interactiveSeq"><p:stCondLst><p:cond evt="onClick" delay="0"><p:tgtEl><p:spTgt spid="${trg}"/></p:tgtEl></p:cond></p:stCondLst><p:endSync evt="end" delay="0"><p:rtn val="all"/></p:endSync><p:childTnLst>${g}</p:childTnLst></p:cTn><p:nextCondLst><p:cond evt="onClick" delay="0"><p:tgtEl><p:spTgt spid="${trg}"/></p:tgtEl></p:cond></p:nextCondLst></p:seq>`;
  }
  const bld = env.bld.length ? `<p:bldLst>${env.bld.join("")}</p:bldLst>` : "";
  return `<p:timing><p:tnLst><p:par><p:cTn id="${root}" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>${parts}</p:childTnLst></p:cTn></p:par></p:tnLst>${bld}</p:timing>`;
}

function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

async function postProcess(file, REG, opts = {}) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const sounds = opts.sounds || {}; // name -> wav path
  const useSound = opts.useSound !== false;
  if (useSound) {
    for (const [k, p] of Object.entries(sounds)) zip.file(`ppt/media/sfx_${k}.wav`, fs.readFileSync(p));
    let ct = await zip.file("[Content_Types].xml").async("string");
    if (!/Extension="wav"/.test(ct)) ct = ct.replace("<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="wav" ContentType="audio/wav"/>');
    zip.file("[Content_Types].xml", ct);
  }
  const report = [];
  const usedSounds = new Set();
  for (const S of REG) {
    const p = `ppt/slides/slide${S.idx}.xml`;
    let xml = await zip.file(p).async("string");
    const map = {}, kind = {};
    const re = /<p:(sp|pic|cxnSp)>\s*<p:nv\w+Pr>\s*<p:cNvPr id="(\d+)" name="([^"]*)"/g;
    let m;
    while ((m = re.exec(xml))) { map[m[3]] = m[2]; kind[m[2]] = m[1]; }
    const relsPath = `ppt/slides/_rels/slide${S.idx}.xml.rels`;
    let rels = await zip.file(relsPath).async("string");
    const sndIds = {};
    const env = {
      map, kind, grp: {}, bld: [],
      sound: useSound ? (name) => {
        if (!sounds[name]) throw new Error("no sound " + name);
        usedSounds.add(name);
        if (!sndIds[name]) {
          sndIds[name] = `rIdSfx${Object.keys(sndIds).length + 1}`;
          rels = rels.replace("</Relationships>", `<Relationship Id="${sndIds[name]}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/audio" Target="../media/sfx_${name}.wav"/></Relationships>`);
        }
        return sndIds[name];
      } : null,
    };
    const tr = transitionXML(S.transition);
    const tm = timingXML(S, env);
    if (!xml.includes("</p:clrMapOvr></p:sld>")) throw new Error("unexpected slide xml tail " + p);
    xml = xml.replace("</p:clrMapOvr></p:sld>", `</p:clrMapOvr>${tr}${tm}</p:sld>`);
    xml = xml.replace(/lang="en-US"/g, 'lang="vi-VN"');
    zip.file(p, xml);
    zip.file(relsPath, rels);
    report.push(`${S.idx}: ${S.transition} main=${S.main.length} trig=${S.trig.length}`);
  }
  for (const k of Object.keys(sounds)) if (!usedSounds.has(k)) zip.remove(`ppt/media/sfx_${k}.wav`);
  // speaker notes: one paragraph per line
  for (const f of Object.keys(zip.files).filter((f) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(f))) {
    let x = await zip.file(f).async("string");
    x = x.replace(/<a:p><a:r><a:rPr lang="en-US" dirty="0"\/><a:t>([\s\S]*?)<\/a:t><\/a:r><a:endParaRPr lang="en-US" dirty="0"\/><\/a:p>/, (all, t) => {
      const lines = t.split(/\r?\n/);
      return lines.map((l) => (l.trim() ? `<a:p><a:r><a:rPr lang="vi-VN" dirty="0"/><a:t>${l}</a:t></a:r></a:p>` : `<a:p><a:endParaRPr lang="vi-VN" dirty="0"/></a:p>`)).join("");
    });
    zip.file(f, x);
  }
  // de-duplicate identical media (pptxgenjs embeds one copy per use)
  const crypto = require("crypto");
  const seen = {}, remap = {};
  for (const f of Object.keys(zip.files).filter((f) => f.startsWith("ppt/media/") && !zip.files[f].dir).sort()) {
    const b = await zip.file(f).async("nodebuffer");
    const h = crypto.createHash("md5").update(b).digest("hex") + path.extname(f);
    if (seen[h]) { remap[path.basename(f)] = path.basename(seen[h]); zip.remove(f); }
    else seen[h] = f;
  }
  if (Object.keys(remap).length) {
    for (const f of Object.keys(zip.files).filter((f) => f.endsWith(".rels"))) {
      let x = await zip.file(f).async("string");
      const y = x.replace(/Target="\.\.\/media\/([^"]+)"/g, (all, n) => (remap[n] ? `Target="../media/${remap[n]}"` : all));
      if (y !== x) zip.file(f, y);
    }
  }
  report.push(`media de-duplicated: ${Object.keys(remap).length}`);
  // rebuild without folder entries
  const clean = new JSZip();
  for (const [n, f] of Object.entries(zip.files)) if (!f.dir) clean.file(n, await f.async("nodebuffer"), { createFolders: false });
  const buf = await clean.generateAsync({ type: "nodebuffer", compression: "DEFLATE", compressionOptions: { level: 6 } });
  fs.writeFileSync(file, buf);
  return report;
}

module.exports = { postProcess, transitionXML };
