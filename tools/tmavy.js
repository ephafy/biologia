#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════════
   tools/tmavy.js — tmavý režim: paleta z farieb knihy + kontrola štýlov

   Zdieľaný súbor všetkých kníh (KNIHY-CORE) – v knihe ho nemeň. Volá ho tools/build.js pri každom builde.

   Čo robí
     1. Prečíta assets/styles/palette.css (dve stupnice po 9 farieb) a z ich odtieňa vypočíta tmavé stupnice s pevnou
        svetlosťou (OKLCH). Číslovanie drží význam: 100–300 = podklady a linky, 500–600 = výplne a čiary, 700–900 = písmo.
        Kniha nič nové nepíše; zmena palety = nový build.
     2. Overí kontrast dvojíc, ktoré štýly používajú (písmo 4,5 : 1 a viac, čiary 3 : 1). Nesplnené = chyba.
     3. Zapíše assets/styles/tmavy.css = paleta + pravidlá z tools/tmavy.css, všetko v @media screen (tlač je svetlá).
     4. Prejde zdieľané štýly (kontrolaStylov): holá farba mimo premennej alebo premenná bez tmavej hodnoty = chyba –
        taký prvok by v tmavom režime ostal biely alebo by jeho písmo zmizlo. Farba, ktorá má byť v oboch režimoch
        rovnaká, sa píše s poznámkou:  background:#fff/* aj v tmavom: dôvod * /

     node tools/tmavy.js            vyrobí súbor a vypíše paletu s kontrastmi
   ══════════════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(f, "utf8");

/* ── farby: sRGB ↔ OKLCH ─────────────────────────────────────────────────── */
const hex2rgb = (h) => { h = h.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255); };
const rgb2hex = (c) => "#" + c.map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, "0")).join("");
const lin = (x) => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
const gam = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
function toOklch(hex) {
  const [r, g, b] = hex2rgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, C: Math.hypot(A, B), h: Math.atan2(B, A) };
}
function fromOklch(L, C, h) {
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
/* farba mimo rozsahu displeja: uberá sa sýtosť, svetlosť (a s ňou kontrast) ostáva */
function hexOf(L, C, h) {
  let c = C;
  for (let i = 0; i < 60; i++) { const x = fromOklch(L, c, h); if (x.every((v) => v >= -0.0005 && v <= 1.0005)) return rgb2hex(x.map((v) => gam(Math.max(0, v)))); c *= 0.95; }
  return rgb2hex([L, L, L]);
}
const lum = (hex) => { const [r, g, b] = hex2rgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const kontrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/* ── pevná časť: modrastá tmavosivá k bielej „novinovej“ strane (plocha #171920 – autor 21. 12. 2026; predtým teplá #191817) ── */
const PLOCHY = { "paper": "#171920", "raised": "#21232b", "on-accent": "#14151b" };
const PEVNE = {
  "site-text": "#e7e3df", "site-bg": "#2a2d36", "site-border": "color-mix(in srgb,#e7e3df 17%,transparent)", "site-muted": "#aaa49f",
  "color-bg": "#21232b", "color-surface": "#21232b", "color-text": "#e7e3df", "color-divider": "color-mix(in srgb,#e7e3df 19%,transparent)",
  "color-neutral-50": "#1c1e25", "color-neutral-100": "#21232b", "color-neutral-200": "#2c2e37", "color-neutral-300": "#3d3f49",
  "color-neutral-400": "#625e5a", "color-neutral-500": "#928c87", "color-neutral-600": "#aaa49f", "color-neutral-700": "#c2bcb7",
  "color-neutral-800": "#d7d2cd", "color-neutral-900": "#ebe7e3",
};
/* stupeň → [svetlosť, podiel sýtosti svetlej palety]; 0 = základná farba (--color-accent): odkazy, čísla sekcií, tlačidlá */
const STUPNE = { 100: [0.262, 0.28], 200: [0.315, 0.4], 300: [0.395, 0.52], 400: [0.51, 0.68], 500: [0.61, 0.85], 600: [0.69, 0.88], 0: [0.75, 0.82], 700: [0.79, 0.7], 800: [0.855, 0.5], 900: [0.915, 0.26] };

function premenne(css) {
  const v = {};
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/--([\w-]+)\s*:\s*([^;}]+)/g)) v[m[1]] = m[2].trim();
  return v;
}
function paleta(vars) {
  const out = Object.assign({}, PLOCHY, PEVNE), chyby = [];
  for (const meno of ["color-accent", "color-accent-2"]) {
    const zakl = vars[meno + "-600"] || vars[meno];
    if (!/^#[0-9a-f]{3,6}$/i.test(zakl || "")) { chyby.push(`palette.css: --${meno} nie je farba v tvare #rrggbb – tmavá paleta sa nedá vypočítať`); continue; }
    const { C, h } = toOklch(zakl), c = Math.min(C, 0.17);
    for (const k of Object.keys(STUPNE)) out[meno + (+k ? "-" + k : "")] = hexOf(STUPNE[k][0], c * STUPNE[k][1], h);
    out[meno.replace("color", "site")] = out[meno];
  }
  if (chyby.length) return { out, chyby, pary: [] };
  const pary = [];
  const over = (pismo, podklad, min) => {
    const k = kontrast(out[pismo], out[podklad]);
    pary.push(`${pismo} na ${podklad}: ${k.toFixed(1)}`);
    if (k < min) chyby.push(`tmavá paleta: --${pismo} (${out[pismo]}) na --${podklad} (${out[podklad]}) má kontrast ${k.toFixed(2)} : 1, treba aspoň ${min} (tools/tmavy.js → STUPNE)`);
  };
  for (const p of ["paper", "raised", "color-neutral-100"]) { over("color-text", p, 10); over("color-neutral-600", p, 4.5); over("color-neutral-700", p, 6); }
  for (const a of ["color-accent", "color-accent-2"]) {
    for (const p of ["paper", "raised", a + "-100", a + "-200"]) { over(a, p, 4.5); over(a + "-700", p, 5); over(a + "-800", p, 7); over(a + "-900", p, 9); over("color-neutral-800", p, 7); }
    over(a + "-600", "paper", 4.5); over(a + "-500", "paper", 3); over("on-accent", a, 6); over("on-accent", a + "-600", 4.5);
  }
  return { out, chyby, pary };
}

/* ── kontrola zdieľaných štýlov ───────────────────────────────────────────── */
const STYLY = ["assets/styles/site.css", "assets/styles/glossary.css", "assets/styles/view-toggle.css", "assets/styles/ai-chat.css", "assets/styles/karty-flow.css",
  "tools/chapter.css", "tools/chapter-extra.css", "tools/hub.template.html"];
const prazdne = (s) => s.replace(/[^\n]/g, " ");
function bezBlokov(s, re) {
  let m, o = s;
  while ((m = re.exec(s))) {
    let d = 0, j = m.index + m[0].length - 1;
    for (; j < s.length; j++) { if (s[j] === "{") d++; else if (s[j] === "}" && --d === 0) break; }
    o = o.slice(0, m.index) + prazdne(s.slice(m.index, j + 1)) + o.slice(j + 1);
  }
  return o;
}
function kontrolaTextu(meno, zdroj, tmave) {
  const chyby = [];
  let s = /\.html$/.test(meno) ? (zdroj.match(/^[\s\S]*?<style>/) || [""])[0].replace(/[^\n]/g, " ") + ((zdroj.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || "") : zdroj;
  s = s.replace(/\/\*\s*(?:aj v tmavom|Flows sú tmavé)[\s\S]*?\*\//g, (m) => "§" + prazdne(m.slice(1)));   // zámerne rovnaká farba
  s = s.replace(/\/\*[\s\S]*?\*\//g, prazdne);
  s = bezBlokov(s, /@media print\s*\{/g);
  const re = /([{;]\s*|^\s*)([\w-]+)\s*:([^;{}]*)/gm;
  let m;
  while ((m = re.exec(s))) {
    const prop = m[2], hod = m[3], riadok = s.slice(0, m.index + m[1].length).split("\n").length;
    if (/§/.test(hod)) continue;
    if (prop.startsWith("--")) {
      if (/#[0-9a-f]{3,8}\b|rgba?\(/i.test(hod.replace(/var\([^()]*(\([^()]*\))?[^()]*\)/g, "")) && !tmave.has(prop.slice(2))) chyby.push(`${meno}:${riadok} premenná ${prop} má farbu, ale tools/tmavy.css k nej nemá tmavú hodnotu`);
      continue;
    }
    if (/^(box-shadow|text-shadow|(-webkit-)?mask(-image)?|filter)$/.test(prop)) continue;
    const holé = hod.replace(/var\(\s*--[\w-]+\s*,\s*(#[0-9a-f]{3,8}|rgba?\([^()]*\))\s*\)/gi, "").replace(/,\s*#000\b/g, "");
    const f = holé.match(/#[0-9a-f]{3,8}\b|\bwhite\b|\bblack\b/i);
    if (f) chyby.push(`${meno}:${riadok} „${prop}:${hod.trim().slice(0, 60)}“ – holá farba ${f[0]} (použi premennú, alebo pripíš /* aj v tmavom: dôvod */)`);
  }
  return chyby;
}
function kontrolaStylov(tmavyCss) {
  const tmave = new Set(Object.keys(premenne(tmavyCss)));
  return STYLY.filter((f) => fs.existsSync(path.join(ROOT, f))).flatMap((f) => kontrolaTextu(f, read(path.join(ROOT, f)), tmave));
}
/* Premenná, ktorá má hodnotu len v tmavom režime, vo svetlom zmizne aj s celým pravidlom (20. 12. 2026: --paper na hlavnej stránke –
   študijné bloky stratili podfarbenie a „Flows“ biele písmo; chapter.css, kde premenná bola, hlavná stránka nenačítava).
   strany = { názov: [súbory, ktoré stránka načíta] }; pouzitie sa hľadá v súboroch `pouzitia`. */
function bezSvetlej(nazov, definicie, pouzitia, tmave) {
  const cisty = (s) => bezBlokov(s.replace(/\/\*[\s\S]*?\*\//g, prazdne), /@media print\s*\{/g), svetle = new Set();
  definicie.forEach((s) => { for (const m of cisty(s).matchAll(/(?:^|[{;\s])--([\w-]+)\s*:/g)) svetle.add(m[1]); });
  const chyby = new Set();
  pouzitia.forEach(([f, s]) => { for (const m of cisty(s).matchAll(/var\(\s*--([\w-]+)\s*\)/g)) if (tmave.has(m[1]) && !svetle.has(m[1]))
    chyby.add(`${f}: --${m[1]} nemá na stránke „${nazov}“ svetlú hodnotu – doplň ju do site.css, alebo píš var(--${m[1]},#…)`); });
  return [...chyby];
}
function kontrolaSvetlych(tmavyCss) {
  const tmave = new Set(Object.keys(premenne(tmavyCss))), st = "assets/styles/", nac = (f) => { const p = path.join(ROOT, f); return fs.existsSync(p) ? read(p) : ""; };
  const styl = (f) => (/\.html$/.test(f) ? (nac(f).match(/<style>([\s\S]*?)<\/style>/) || [])[1] || "" : /build\.js$/.test(f) ? (nac(f).match(/<style>\.cover-karty[\s\S]*?<\/style>/) || [""])[0] : nac(f));
  const strana = (nazov, defs, uses) => bezSvetlej(nazov, defs.map(styl), uses.map((f) => [f, styl(f)]), tmave);
  return [
    ...strana("hlavná stránka", [st + "site.css", st + "view-toggle.css", st + "palette.css", "tools/hub.template.html"], [st + "site.css", st + "view-toggle.css", "tools/hub.template.html", "tools/build.js"]),
    ...strana("kapitola", [st + "site.css", st + "glossary.css", st + "view-toggle.css", st + "palette.css", "tools/chapter.css", "tools/chapter-extra.css"],
      [st + "site.css", st + "glossary.css", st + "view-toggle.css", "tools/chapter.css", "tools/chapter-extra.css"]),
    /* okná, ktoré sa otvoria aj nad hlavnou stránkou: vlastné premenné si nesú samy */
    ...["glossary.css", "ai-chat.css", "karty-flow.css"].flatMap((f) => strana("hlavná stránka", [st + "site.css", st + "view-toggle.css", st + "palette.css", "tools/hub.template.html", st + f], [st + f])),
  ];
}
/* trvalá vzorka: pokazené pravidlo musí zlyhať, správne prejsť (inak by kontrola mohla potichu prestať chytať) */
function samotest() {
  const T = new Set(["ok"]);
  const zle = [".a{background:#fff}", ".a{color:#201e1d;margin:0}", ".a{\n  background:color-mix(in srgb,var(--c) 8%,#fff)}", ".a{--nova:#faf9f9}"];
  const dobre = [".a{background:var(--paper,#fff)}", ".a{background:#fff/* aj v tmavom: obrázok */}", "@media print{.a{background:#fff}}", ".a{box-shadow:0 1px 2px rgba(0,0,0,.2)}", ".a{--ok:#faf9f9}", "#fff{margin:0}", ".a{background:color-mix(in srgb,var(--x) 86%,#000)}"];
  const sv = (d, p) => bezSvetlej("vzorka", [d], [["vzorka.css", p]], T).length;
  if (!sv(".a{margin:0}", ".a{color:var(--ok)}") || sv(":root{--ok:#fff}", ".a{color:var(--ok)}") || sv("", ".a{color:var(--ok,#fff)}") || !sv("/* --ok:#fff */", ".a{color:var( --ok )}"))
    return ["tmavy.js: kontrola svetlých hodnôt premenných nechytí pokazenú vzorku"];
  return zle.filter((z) => !kontrolaTextu("vzorka.css", z, T).length).map((z) => "tmavy.js: kontrola štýlov nechytí " + z.replace(/\n/g, " "))
    .concat(dobre.filter((z) => kontrolaTextu("vzorka.css", z, T).length).map((z) => "tmavy.js: kontrola štýlov planým poplachom hlási " + z));
}

function zostav() {
  const vars = premenne(read(path.join(ROOT, "assets", "styles", "palette.css")));
  const { out, chyby, pary } = paleta(vars);
  const pravidla = read(path.join(__dirname, "tmavy.css")).replace(/\/\*[\s\S]*?\*\/\s*/g, "").trim();
  /* schéma s pevnými farbami (.pf-svetla, build.js) sa kreslí svetlými hodnotami a otočí ju filter */
  const svetle = premenne(read(path.join(__dirname, "chapter.css")).match(/:root\{[\s\S]*?\n\}/)[0]);
  const spat = Object.keys(out).concat(["pf-hl"]).filter((k) => k !== "color-neutral-50").map((k) => {
    const v = vars[k] || svetle[k] || { "site-text": "#201e1d", "site-bg": "#f3f2f2", "site-border": "rgba(32,30,29,.14)", "site-muted": "#6b6764", "pf-hl": "#fafa7f" }[k];
    return v ? `--${k}:${v}` : "";
  }).filter(Boolean).join(";");
  const css = `/* GENEROVANÉ nástrojom tools/tmavy.js z assets/styles/palette.css a tools/tmavy.css – neupravuj ručne. */\n@media screen{\nhtml.pf-dark{${Object.keys(out).map((k) => `--${k}:${out[k]}`).concat(Object.entries(farbyPisma()).map(([k, v]) => `--${k}:${v}`)).join(";")}}\n` +
    `html.pf-dark .page{--color-bg:var(--paper)}\nhtml.pf-dark .pf-svetla,html.pf-dark .pf-schema-stage>svg{${spat}}\n${pravidla}\n}\n`;
  chyby.push(...samotest(), ...kontrolaStylov(css), ...kontrolaSvetlych(css));
  /* horný pás prehliadača na mobile má farbu plochy stránky (view-early.js nemá prístup k štýlu pred vykreslením) */
  const ve = path.join(ROOT, "assets", "js", "view-early.js");
  if (fs.existsSync(ve) && !read(ve).includes(`BAR = "${PLOCHY.paper}"`)) chyby.push(`view-early.js: BAR sa nezhoduje s --paper tmavého režimu (${PLOCHY.paper})`);
  return { css, chyby, pary, out };
}
/* pevné farby písma v schémach (schemaVTmavom) použité v hotových kapitolách → ich svetlejšia podoba pre tmavý režim */
function farbyPisma() {
  const dir = path.join(ROOT, "chapters"), o = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((x) => /\.html$/.test(x)))
    for (const m of read(path.join(dir, f)).matchAll(/var\(--t-([0-9a-f]{6}),/g)) { const { C, h } = toOklch("#" + m[1]); o["t-" + m[1]] = hexOf(0.8, Math.min(C, 0.12), h); }
  return o;
}
/* → zoznam chýb (prázdny = ok) */
function run() {
  const { css, chyby } = zostav();
  const p = path.join(ROOT, "assets", "styles", "tmavy.css");
  if (!fs.existsSync(p) || read(p) !== css) fs.writeFileSync(p, css);
  return chyby;
}

/* ── schéma vložená v stránke (build.js) ──────────────────────────────────────
   Farba zapísaná v schéme napevno sa v tmavom režime neprepne. Ak je to farba palety alebo textu, zamení sa za jej
   premennú (vo svetlom vyzerá rovnako); biela plocha aj biely obrys písma je farba stránky. Iná farba písma dostane
   premennú --t-rrggbb: vo svetlom neexistuje (platí pôvodná farba), v tmavom má ten istý odtieň, len svetlejší. Schéma, ktorej aj potom ostanú aspoň štyri
   pevné farby, je kreslená vlastnou paletou → trieda pf-svetla (svetlé hodnoty + otočenie jasu v tmavy.css). */
let NAOPAK = null;
function schemaVTmavom(svg) {
  if (!NAOPAK) {
    const v = Object.assign(premenne(read(path.join(__dirname, "chapter.css")).match(/:root\{[\s\S]*?\n\}/)[0]), premenne(read(path.join(ROOT, "assets", "styles", "palette.css"))));
    NAOPAK = {};
    Object.keys(v).filter((k) => /^color-(text|neutral|accent)/.test(k) && /^#[0-9a-f]{6}$/i.test(v[k])).forEach((k) => { const h = v[k].toLowerCase(); if (!NAOPAK[h]) NAOPAK[h] = `var(--${k})`; });
  }
  let s = svg.replace(/(<[\w:]+)([^>]*)>/g, (cely, zn, at) => zn + at.replace(/((?:fill|stroke|stop-color)(?:="|:\s*))(#[0-9a-fA-F]{3,6})\b/g, (m, p, f) => {
    const h = f.toLowerCase(), hh = h.length === 4 ? "#" + h.slice(1).replace(/./g, "$&$&") : h;
    const pismo = /<(text|tspan)$/.test(zn), vypln = p.startsWith("fill");
    if (hh === "#ffffff") return pismo && vypln ? m : p + "var(--paper)";
    if (NAOPAK[hh]) return p + NAOPAK[hh];
    return pismo && vypln ? `${p}var(--t-${hh.slice(1)},${hh})` : m;
  }) + ">");
  const pevne = new Set((s.match(/(?:fill|stroke|stop-color)(?:="|:\s*)#[0-9a-fA-F]{3,6}\b/g) || []).map((x) => x.replace(/^.*#/, "#").toLowerCase()).filter((x) => x !== "#fff" && x !== "#ffffff"));
  if (pevne.size >= 4) s = svg.replace(/<svg\b([^>]*)>/, (m, a) => /\bclass="/.test(a) ? `<svg${a.replace(/class="/, 'class="pf-svetla ')}>` : `<svg class="pf-svetla"${a}>`);
  return s;
}

module.exports = { run, zostav, schemaVTmavom, kontrast };
if (require.main === module) {
  const { chyby, pary, out } = zostav();
  Object.keys(out).filter((k) => /accent/.test(k)).forEach((k) => console.log(`--${k.padEnd(20)} ${out[k]}`));
  console.log("\n" + pary.join("\n"));
  chyby.forEach((c) => console.log("✖ " + c));
  run();
  console.log(chyby.length ? `\n✖ ${chyby.length} chýb` : "\nok → assets/styles/tmavy.css");
  process.exit(chyby.length ? 1 : 0);
}
