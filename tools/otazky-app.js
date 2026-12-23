#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════════
   tools/otazky-app.js — appka len s testovými otázkami: po otvorení sú hneď Flows (30. 11. 2026, prvá je CH)

     node tools/otazky-app.js          otazky/*.json → assets/karty/karty-data.js, index.html, manifest.json, service-worker.js
     node tools/otazky-app.js --check  len kontrola otázok (exit 1 pri chybe), nič nezapisuje

   Zdieľaný súbor (KNIHY-CORE/core/tools). Kniha typu "otazky" v books.json dostane zo synchronizácie len Flows
   (sync.js → OTAZKY_APP), nie stavbu kníh. Dáta sú v appke: book.json, assets/styles/palette.css, otazky/*.json.

   Otázka v otazky/*.json:
     { "id": "t2-08", "tema": "7", "q": "O hypokaliémii platí:", "o": ["…", "…", "…", "…"], "k": 1,
       "w": "zdôvodnenie (HTML)", "foto": 2, "sporna": "prečo odpoveď nie je istá (nepovinné)", "obr": "ekg-1.png" }
     tag (nepovinné) = krátka značka na karte (napr. „★ zápočet 2023“).
     obr (nepovinné) = obrázok k otázke v assets/obr/. Otázka, ktorej možnosť odkazuje na písmeno („platí a) aj c)“), sa nemieša.
     o = možnosti v poradí z testu (a, b, c…), k = index správnej (0 = a). Appka možnosti zamieša; „všetky uvedené“,
     „ani jedna…“ a pod. ostávajú na konci (pole d.fx), aby dávali zmysel.
   Témy: "temy": [{ "n": "7", "t": "Šok a vnútorné prostredie" }, …] – poradie tém = poradie v appke.
   ══════════════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.dirname(__dirname);
const CHECK = process.argv.includes("--check");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const write = (p, s) => { const f = path.join(ROOT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== s) { fs.writeFileSync(f, s); return true; } return false; };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const BOOK = JSON.parse(read("book.json"));
const errs = [];

/* ── otázky ── */
const dir = path.join(ROOT, "otazky");
const sets = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.json$/.test(f)).sort() : [];
if (!sets.length) errs.push("chýba otazky/*.json");
const ch = [], chIdx = {}, cards = [], ids = {};
/* zápor v otázke sa zvýrazní – „nepatrí“ prehliadnuté pri rýchlom čítaní je najčastejšia chyba v teste */
const NEG = /(^|[^\p{L}])(nepatrí|nepatria|neplatí|nesprávn[ea]|nezahŕňa|nie je|nie sú)(?=[^\p{L}]|$)/giu;
/* možnosti, ktoré odkazujú na ostatné – pri miešaní ostávajú na konci */
const FIX = /^(všetk|ani jed|neplatí ani|platí všetko|žiadn)/i;
/* 14. 12. 2026 (INTERNA): možnosť, ktorá odkazuje na iné písmeno („platí a) aj c)“, „a+b“, „B,c je správne“) –
   po zamiešaní by písmená nesedeli, preto sa taká otázka nemieša vôbec */
const REF = /(^|[^\p{L}])[a-f](\s*\)|\s*\+\s*[a-f](?![\p{L}])|\s*,\s*[a-f](?![\p{L}])|\s+aj\s+[a-f](?![\p{L}]))/iu;

sets.forEach((file) => {
  let S;
  try { S = JSON.parse(read("otazky/" + file)); } catch (e) { errs.push(`${file}: neplatný JSON (${e.message})`); return; }
  (S.temy || []).forEach((t) => {
    if (chIdx[t.n] != null) return;
    chIdx[t.n] = ch.length;
    ch.push({ n: String(t.n), t: t.t, s: "tema-" + String(t.n).replace(/[^\w-]+/g, "-") });
  });
  (S.otazky || []).forEach((q, n) => {
    const where = `${file} #${n + 1} (${q.id || "bez id"})`;
    if (!q.id || !/^[\w-]+$/.test(q.id)) errs.push(`${where}: chýba alebo zlé id`);
    else if (ids[q.id]) errs.push(`${where}: id už má iná otázka`);
    ids[q.id] = 1;
    if (chIdx[q.tema] == null) errs.push(`${where}: téma „${q.tema}“ nie je v „temy“`);
    if (!q.q || !String(q.q).trim()) errs.push(`${where}: chýba text otázky`);
    if (!Array.isArray(q.o) || q.o.length < 2) { errs.push(`${where}: menej ako 2 možnosti`); return; }
    if (new Set(q.o.map((x) => String(x).trim().toLowerCase())).size !== q.o.length) errs.push(`${where}: dve rovnaké možnosti`);
    if (!Number.isInteger(q.k) || q.k < 0 || q.k >= q.o.length) errs.push(`${where}: k mimo možností`);
    if (!q.w || String(q.w).replace(/<[^>]+>/g, "").trim().length < 20) errs.push(`${where}: chýba zdôvodnenie (w)`);
    if (/<(?!\/?(b|i|sup|sub|br)\b)[^>]*>/.test(q.w || "")) errs.push(`${where}: vo w je iná značka než b, i, sup, sub, br`);
    const fx = q.o.some((x) => REF.test(String(x))) ? q.o.map((x, i) => i)
      : q.o.map((x, i) => (FIX.test(String(x).trim()) ? i : -1)).filter((i) => i >= 0);
    /* obr = obrázok k otázke (napr. EKG) v assets/obr/ – ide do offline cache s ostatnými assets */
    if (q.obr && !fs.existsSync(path.join(ROOT, "assets/obr", q.obr))) errs.push(`${where}: chýba obrázok assets/obr/${q.obr}`);
    const tags = [S.test || "", q.tag || "", q.foto > 1 ? q.foto + "× na fotkách" : "", q.sporna ? "⚠ sporná" : ""].filter(Boolean).join(" · ");
    cards.push({
      i: q.id, k: "i", it: "abc", c: chIdx[q.tema], j: 1, s: tags,
      f: esc(String(q.q).trim()).replace(NEG, (m, a, w) => a + "<b>" + w + "</b>") +
        (q.obr ? '<img src="assets/obr/' + esc(q.obr) + '" alt="" loading="lazy" style="display:block;width:100%;height:auto;margin-top:.7em;border-radius:6px;background:#fff">' : ""),
      d: { o: q.o.map((x) => esc(String(x).trim())), k: q.k, w: q.w, fx: fx },
      a: esc(String(q.o[q.k] || "").trim()),
      m: "<p>" + q.w + "</p>"
    });
  });
});

console.log(`otázky: ${cards.length} v ${ch.length} témach (${sets.join(", ")})`);
ch.forEach((t, i) => console.log(`  ${t.n.padStart(3)}  ${t.t}  –  ${cards.filter((c) => c.c === i).length}`));
const sporne = cards.filter((c) => /sporná/.test(c.s));
if (sporne.length) console.log(`  ⚠ sporné: ${sporne.map((c) => c.i).join(", ")}`);
if (errs.length) { errs.forEach((e) => console.log("  ✖ " + e)); process.exit(1); }
if (CHECK) process.exit(0);

/* ── dáta pre Flows (assets/js/karty-app.js) ── */
const D = { book: { slug: BOOK.slug, brand: BOOK.brand, theme: BOOK.themeColor }, ch, c: cards };
write("assets/karty/karty-data.js", "/* GENEROVANÉ nástrojom tools/otazky-app.js z otazky/*.json. Neupravuj ručne. */\nwindow.PF_KARTY=" + JSON.stringify(D) + ";\n");

/* ── index.html = Flows (šablóna knihy, bez šípky „Späť do knihy“ – appka nemá knihu) ── */
let html = read("tools/karty.template.html").replace(/\{\{BRAND\}\}/g, () => esc(BOOK.brand)).replace(/\{\{SLUG\}\}/g, () => esc(BOOK.slug));
html = html.replace(/<title>[^<]*<\/title>/, () => "<title>" + esc(BOOK.title || BOOK.brand) + "</title>")
  .replace(/<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + esc(BOOK.description || "") + '">')
  .replace(/\s*<a class="kt-ico" id="ktBack"[^]*?<\/a>/, "");
if (/id="ktBack"/.test(html)) { console.log("  ✖ šablóna: šípka Späť sa nedala odstrániť"); process.exit(1); }
write("index.html", html);

/* ── manifest (inštalácia na plochu) ── */
write("manifest.json", JSON.stringify({
  name: BOOK.title || BOOK.brand, short_name: BOOK.brand, description: BOOK.description || "", lang: "sk",
  start_url: "index.html", scope: "./", display: "standalone", orientation: "portrait-primary",
  background_color: "#0f0c15", theme_color: "#0f0c15",
  icons: [
    { src: "assets/img/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "assets/img/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "assets/img/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2) + "\n");

/* ── service worker: offline appka (rovnaký výpočet odtlačkov ako tools/build.js kníh) ── */
const files = [];
(function walk(d) {
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    if (e.name.startsWith(".")) return;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else files.push(p);
  });
})(path.join(ROOT, "assets"));
["index.html", "manifest.json"].forEach((f) => files.push(path.join(ROOT, f)));
const TEXT = /\.(html|css|js|svg|json|txt|md)$/i;
const list = {};
files.map((p) => path.relative(ROOT, p).split(path.sep).join("/")).sort().forEach((u) => {
  let b = fs.readFileSync(path.join(ROOT, u));
  const size = b.length;
  if (TEXT.test(u)) b = Buffer.from(b.filter((x) => x !== 13));
  list[u] = [crypto.createHash("sha256").update(b).digest("hex").slice(0, 16), size];
});
const tpl = read("tools/service-worker.template.js");
const stable = {}; Object.keys(list).forEach((u) => { stable[u] = list[u][0]; });
const id = crypto.createHash("sha256").update(tpl + JSON.stringify(stable)).digest("hex").slice(0, 16);
const swPath = path.join(ROOT, "service-worker.js");
const prev = fs.existsSync(swPath) ? fs.readFileSync(swPath, "utf8") : "";
const prevId = (prev.match(/^\/\/ build-id: (\w+)/m) || [])[1];
const prevVer = (prev.match(/const VERSION = "(\d+)"/) || [])[1];
const version = prevId === id && prevVer ? prevVer : String(Date.now());
const sw = tpl.replace("{{BRAND}}", () => BOOK.brand).replace("{{SLUG}}", () => JSON.stringify(BOOK.slug))
  .replace("{{VERSION}}", () => version).replace("{{FILES}}", () => JSON.stringify(list)) + `// build-id: ${id}\n`;
if (prev !== sw) fs.writeFileSync(swPath, sw);
console.log(`index.html, manifest.json, service-worker.js (${Object.keys(list).length} súborov offline, verzia ${version}${prevId === id ? ", bez zmeny" : ""})`);
