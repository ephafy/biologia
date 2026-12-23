#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════════
   tools/kontrola.js — všetky strojové kontroly jednej kapitoly jedným príkazom (CLAUDE.md §6; od 19. 12. 2026)

     node tools/kontrola.js 08                    všetko; kód 0 = kapitola prešla, 1 = niečo zlyhalo
     node tools/kontrola.js 08 --bez-protokolu    priebežne pri písaní: vynechá legálny protokol (ten vzniká až na konci)
     node tools/kontrola.js 08 --bez-rozlozenia   vynechá skúšku v Chrome (rýchle opakovanie po oprave textu)
     node tools/kontrola.js 08 --vypis legal_check   po behu: celý výpis jednej kontroly (inak je v pracovne/_kontrola/08/)

   Prečo vznikol: §6 mal 11 príkazov, relácia ich spúšťala po jednom a výsledok prepisovala do histórie ručne – pri kap. 4
   BIOLY stálo v histórii „ok“, hoci pokrytie.py hlásilo chyby. Výpisy kontrol navyše plnili kontext (desiatky riadkov
   na pohľad autora pri každom behu). Tento nástroj:
     1. spustí build (ostatné kontroly čítajú hotové .html) a potom všetko ostatné SÚBEŽNE;
     2. vypíše jeden riadok na kontrolu, pri chybe najviac 4 riadky príčiny; celé výpisy uloží do pracovne/_kontrola/NN/;
     3. zapíše pracovne/NN_stav.json – stav do histórie sa berie odtiaľ, nie z pamäti.
   „Hotovo“ (hotovo: true) je len beh bez vynechanej kontroly, v ktorom prešlo všetko.

   Čo sa kontroluje: build bez chyby a bez upozornenia pri tejto kapitole (aj strop rozsahu, book.json → policy.rozsah; chyba buildu
   v inej kapitole sa len vypíše – pri súbežnej práci sa práve prepisuje) ·
   pracovné súbory kapitoly existujú (book.json → kontrolaSubory, predvolene osnova, fakty, pokrytie – bez nich by
   overenie.py a pokrytie.py kapitolu ticho preskočili) · karta v hub.json má slug · legal_check = „ok“ (aj „pozor“ je chyba:
   zverejňuje sa len ok) · pokrytie · overenie · legalita --kontrola · rozlozenie · kontrast (tmavý režim) · schemy · glossary-audit · znacky · anki ·
   príkazy knihy z book.json → kontrolaNavyse: ["py -E -P -X utf8 pracovne/_pomocne/odkazy.py", …] ({NN} a {stem} sa doplnia).
   Kontrola, ktorej nástroj v knihe nie je, sa vypíše ako „nie je“ a nezlyhá; chýbajúce zdroje/ = legal_check zlyhá.
   ══════════════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const crypto = require("crypto");
const os = require("os");

const ROOT = path.resolve(__dirname, "..");
const argv = process.argv.slice(2);
const flag = (f) => argv.includes(f);
let nn = argv.find((a) => !a.startsWith("--") && argv[argv.indexOf(a) - 1] !== "--vypis");
if (!nn) { console.error("použitie: node tools/kontrola.js NN [--bez-protokolu] [--bez-rozlozenia] [--vypis meno]"); process.exit(2); }
if (/^\d$/.test(nn)) nn = "0" + nn;
const CH = path.join(ROOT, "chapters");
const md = fs.readdirSync(CH).find((f) => f.startsWith(nn + "_") && f.endsWith(".md"));
if (!md) { console.error(`kontrola: kapitola ${nn} nie je v chapters/ (hľadám ${nn}_*.md)`); process.exit(2); }
const stem = md.replace(/\.md$/, "");
const LOGS = path.join(ROOT, "pracovne", "_kontrola", nn);

if (flag("--vypis")) {
  const f = path.join(LOGS, argv[argv.indexOf("--vypis") + 1] + ".log");
  console.log(fs.existsSync(f) ? fs.readFileSync(f, "utf8") : `výpis ${f} nie je – najprv spusti kontrolu`);
  process.exit(0);
}

const BOOK = JSON.parse(fs.readFileSync(path.join(ROOT, "book.json"), "utf8"));
const PY = ["-E", "-P", "-X", "utf8"];
const ma = (rel) => fs.existsSync(path.join(ROOT, rel));
fs.rmSync(LOGS, { recursive: true, force: true });
fs.mkdirSync(LOGS, { recursive: true });

/* jedna kontrola: { meno, cmd, args | shell, ok(kod, výpis) → true | text chyby, preskoc: dôvod } */
function spusti(k) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    if (k.preskoc) return resolve(Object.assign(k, { stav: k.preskoc === "nie je" ? "nie je" : "vynechané", s: 0, out: "" }));
    if (k.lokalne) {   // kontrola bez procesu (súbory, hub)
      const r = k.lokalne();
      fs.writeFileSync(path.join(LOGS, k.meno + ".log"), r === true ? "ok\n" : r + "\n");
      return resolve(Object.assign(k, { stav: r === true ? "ok" : "chyba", s: 0, out: r === true ? "" : r, kod: r === true ? 0 : 1 }));
    }
    const p = k.shell ? cp.spawn(k.shell, { cwd: ROOT, shell: true }) : cp.spawn(k.cmd, k.args, { cwd: ROOT });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (out += d));
    p.on("error", (e) => { out += `\nnedá sa spustiť: ${e.message}`; });
    p.on("close", (kod) => {
      out = out.replace(/\r/g, "");
      fs.writeFileSync(path.join(LOGS, k.meno + ".log"), out);
      const r = kod === null ? "proces sa nespustil" : k.ok ? k.ok(kod, out) : kod === 0;
      resolve(Object.assign(k, { stav: r === true ? "ok" : "chyba", kod, s: Math.round((Date.now() - t0) / 1000), out, preco: r === true || r === false ? "" : r }));
    });
  });
}

/* riadky buildu, ktoré patria tejto kapitole: blok „  stem:“ a pod ním „    ✖ CHYBA: …“ / „    ⚠ …“ */
function riadkyKapitoly(out) {
  const L = out.split("\n"), i = L.findIndex((l) => l.trim() === stem + ":");
  if (i < 0) return [];
  const r = [];
  for (let j = i + 1; j < L.length && /^\s{4}\S/.test(L[j]); j++) r.push(L[j].trim());
  return r;
}

/* Zdôvodnený rozsah nad hornou hranicou (`rozsah_dovod:` v hlavičke) je pravidlom dovolená výnimka: build ju vypíše ako upozornenie, kontrola ju
   ukáže, ale nezlyhá. Bez dôvodu je to v builde CHYBA. (20. 12. 2026, BIOLA kap. 15, MIKRA kap. 3, 4, 25: hotová kapitola nikdy nemohla byť HOTOVO.) */
const zdovodnene = (l) => /^⚠ rozsah \d+ slov .*nad hornou hranicou .* – dôvod: \S/.test(l);

/* Chyby buildu v blokoch INÝCH kapitol. Pri súbežnej práci (20. 12. 2026, MIKRA: kap. 3 a 4 boli v poriadku a „zlyhali“, lebo agent práve
   prepisoval kap. 2) to nie je chyba kontrolovanej kapitoly. null = v builde je aj chyba, ktorá nepatrí žiadnej kapitole → kontrola zlyhá. */
function cudzieChyby(out) {
  const cudzie = []; let blok = "", mimo = 0;
  for (const l of out.split("\n")) {
    const h = l.match(/^ {2}(\d\d[a-z]?_[^\s:]+):\s*$/);
    if (h) { blok = h[1]; continue; }
    if (!/^ {4}\S/.test(l)) blok = "";
    if (!/✖ CHYBA/.test(l)) continue;
    if (blok && blok !== stem && /^ {4}✖ CHYBA: /.test(l)) cudzie.push(blok); else mimo++;   // „CHYBA (tmavý režim)“ nepatrí kapitole
  }
  return mimo || !cudzie.length ? null : [...new Set(cudzie)];
}

const SUBORY = BOOK.kontrolaSubory || ["osnova", "fakty", "pokrytie"];
const kontroly = [
  { meno: "subory", lokalne: () => {
      const chyba = SUBORY.filter((s) => !ma(`pracovne/${nn}_${s}.md`)).map((s) => `pracovne/${nn}_${s}.md`);
      let hub = "";
      try {
        const karty = JSON.parse(fs.readFileSync(path.join(ROOT, "hub.json"), "utf8")).chapters || [];
        if (!karty.some((c) => c.slug === stem)) hub = `hub.json nemá kartu so „slug“: „${stem}“`;
      } catch (e) { hub = "hub.json sa nedá prečítať"; }
      const v = [chyba.length ? "chýba " + chyba.join(", ") : "", hub].filter(Boolean).join(" · ");
      return v || true;
    } },
  { meno: "legal_check", cmd: "py", args: [...PY, "tools/legal_check.py", stem], preskoc: ma("tools/legal_check.py") ? "" : "nie je",
    ok: (kod, out) => {
      if (!ma("zdroje")) return "chýba priečinok zdroje/ – legálna kontrola sa nedá urobiť";
      const l = out.split("\n").find((x) => x.startsWith("▸ " + stem + ":")) || "";
      return kod === 0 && /:\s*ok\b/.test(l) ? true : (l || "bez výsledku") + " (zverejňuje sa len „ok“)";
    } },
  { meno: "pokrytie", cmd: "py", args: [...PY, "tools/pokrytie.py", nn], preskoc: ma("tools/pokrytie.py") ? "" : "nie je" },
  { meno: "overenie", cmd: "py", args: [...PY, "tools/overenie.py", nn], preskoc: ma("tools/overenie.py") ? "" : "nie je" },
  { meno: "legalita", cmd: "py", args: [...PY, "tools/legalita.py", nn, "--kontrola"],
    preskoc: !ma("tools/legalita.py") ? "nie je" : flag("--bez-protokolu") ? "--bez-protokolu" : "" },
  { meno: "rozlozenie", cmd: process.execPath, args: ["tools/rozlozenie.js", nn],
    preskoc: !ma("tools/rozlozenie.js") ? "nie je" : flag("--bez-rozlozenia") ? "--bez-rozlozenia" : "",
    ok: (kod) => (kod === 0 ? true : kod === 2 ? "skúška v Chrome sa nedala spustiť" : false) },
  { meno: "kontrast", cmd: process.execPath, args: ["tools/kontrast.js", nn, "--text"], preskoc: !ma("tools/kontrast.js") ? "nie je" : flag("--bez-rozlozenia") ? "--bez-rozlozenia" : "",
    ok: (kod) => (kod === 0 ? true : kod === 2 ? "skúška v Chrome sa nedala spustiť" : false) },
  { meno: "schemy", cmd: process.execPath, args: ["tools/schemy.js", nn], preskoc: ma("tools/schemy.js") ? "" : "nie je" },
  { meno: "glossary-audit", cmd: process.execPath, args: ["tools/glossary-audit.js", "kap", stem], preskoc: ma("tools/glossary-audit.js") ? "" : "nie je" },
  { meno: "znacky", cmd: process.execPath, args: ["tools/znacky.js", nn], preskoc: ma("tools/znacky.js") ? "" : "nie je" },
  { meno: "anki", cmd: process.execPath, args: ["tools/anki.js"], preskoc: ma("tools/anki.js") ? "" : "nie je" },
  ...(BOOK.kontrolaNavyse || []).map((c, i) => ({
    meno: (c.match(/([\w-]+)\.(?:py|js|ps1)\b/) || [, "navyse" + (i + 1)])[1], shell: c.replace(/\{NN\}/g, nn).replace(/\{stem\}/g, stem) })),
];

/* Naraz beží v počítači len jedna kontrola kapitoly; ďalšia počká (20. 12. 2026: dvaja pisatelia kapitol naraz → build jednej prepísal
   stránky, ktoré skúšala druhá, a štyri Chromy naraz dali „Chrome neodpovedá“ – chyba bez chyby v kapitole). */
const ZAMOK = path.join(os.tmpdir(), "knihy-kontrola.lock");
const zije = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } };
async function zamkni() {
  for (let i = 0, povedane = false; ; i++) {
    try {
      fs.writeFileSync(ZAMOK, `${process.pid} ${path.basename(ROOT)} ${nn}`, { flag: "wx" });
      process.on("exit", () => { try { if (parseInt(fs.readFileSync(ZAMOK, "utf8"), 10) === process.pid) fs.unlinkSync(ZAMOK); } catch (e) {} });
      for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(130));
      return;
    } catch (e) { if (!["EEXIST", "EPERM", "EBUSY", "EACCES"].includes(e.code)) throw e; }
    let kto = "", vek = 0;
    try { kto = fs.readFileSync(ZAMOK, "utf8"); vek = Date.now() - fs.statSync(ZAMOK).mtimeMs; } catch (e) { continue; }
    const pid = parseInt(kto, 10);
    if (pid ? !zije(pid) : vek > 10000) { try { fs.unlinkSync(ZAMOK); } catch (e) {} continue; }   // po zabitom behu
    if (!povedane) { console.log(`čakám na bežiacu kontrolu (${kto.split(" ").slice(1).join(" ")})…`); povedane = true; }
    await new Promise((r) => setTimeout(r, 1500));
  }
}

(async () => {
  await zamkni();
  const t0 = Date.now();
  // 1. build celej knihy (hub, odkazy z iných kapitol, karty) – ostatné kontroly čítajú jeho výstup
  let cudziBuild = null, vynimka = "";
  const build = await spusti({ meno: "build", cmd: process.execPath, args: ["tools/build.js"],
    ok: (kod, out) => {
      const r = riadkyKapitoly(out);
      const inde = kod !== 0 ? cudzieChyby(out) : null;
      if (inde) cudziBuild = inde;
      else if (kod !== 0) return r.filter((l) => l.startsWith("✖")).join("\n") || (out.split("\n").filter((l) => /✖|CHYBA/.test(l)).slice(0, 4).join("\n") || "build skončil s chybou");
      vynimka = r.find(zdovodnene) || "";
      const ostatne = r.filter((l) => !zdovodnene(l));
      return ostatne.length ? ostatne.join("\n") : true;
    } });
  const slov = +((build.out.match(new RegExp("▸ " + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\.html\\s+(\\d+) slov")) || [])[1] || 0);
  // 2. ostatné súbežne
  const vysl = [build, ...(await Promise.all(kontroly.map(spusti)))];
  // 3. skúšky v prehliadači pod záťažou občas padnú zakaždým na inom (20. 12. 2026, kap. 11 a 13 BIOLY: dok editora, licencia, tlač na iPade,
  //    #appInstall – text kapitoly to nebol). Pád sa preto raz zopakuje bez súbežných kontrol. Skutočná chyba padne znova; čo prejde, sa nezamlčí.
  for (const k of vysl.filter((x) => x.stav === "chyba" && ["rozlozenie", "kontrast"].includes(x.meno))) {
    const prvy = k.preco ? k.preco.split("\n") : k.out.split("\n").filter((l) => /✖|CHYBA|⚠|nedal/i.test(l));
    const s1 = k.s;
    try { fs.copyFileSync(path.join(LOGS, k.meno + ".log"), path.join(LOGS, k.meno + "-1.log")); } catch (e) {}
    Object.assign(k, { preco: "", out: "" });
    await spusti(k);
    k.s += s1;
    if (k.stav === "ok") k.kolisavo = (prvy[0] || "bez výpisu").trim().slice(0, 150);
  }

  const PRICINA = /✖|CHYBA|chyba|pozor|⚠|chýba|nedal/i;
  vysl.forEach((k) => {
    const znak = k.stav === "ok" ? "✓" : k.stav === "chyba" ? "✖" : "–";
    console.log(`${znak} ${k.meno.padEnd(15)} ${k.stav === "ok" ? "ok" : k.stav === "chyba" ? "CHYBA" : k.stav + (k.preskoc && k.preskoc !== "nie je" ? " (" + k.preskoc + ")" : "")}${k.s ? `  ${k.s} s` : ""}`);
    if (k.kolisavo) console.log(`    prvý beh pod záťažou zlyhal, druhý samostatný prešiel (pracovne/_kontrola/${nn}/${k.meno}-1.log): ${k.kolisavo}`);
    if (k.stav !== "chyba") return;
    const riadky = (k.preco ? k.preco.split("\n") : []).concat(k.preco ? [] : k.out.split("\n").filter((l) => PRICINA.test(l)));
    (riadky.length ? riadky : k.out.trim().split("\n").slice(-3)).slice(0, 4).forEach((l) => console.log("    " + l.trim().slice(0, 170)));
  });

  if (vynimka) console.log(`    (zdôvodnená výnimka: ${vynimka.slice(2, 260)})`);
  if (cudziBuild) console.log(`    (build celej knihy má chybu v inej kapitole: ${cudziBuild.join(", ")} – tejto kapitoly sa netýka, zverejnenie to zastaví)`);
  const zle = vysl.filter((k) => k.stav === "chyba").map((k) => k.meno);
  const vynechane = vysl.filter((k) => k.stav === "vynechané").map((k) => k.meno);
  const hotovo = !zle.length && !vynechane.length;
  const stav = {
    kapitola: nn, stem, kedy: new Date().toISOString().slice(0, 16).replace("T", " "),
    odtlacok: crypto.createHash("sha1").update(fs.readFileSync(path.join(CH, md))).digest("hex").slice(0, 12),
    slov_html: slov, hotovo, chyby: zle, vynechane,
    kontroly: Object.fromEntries(vysl.map((k) => [k.meno, Object.assign({ stav: k.stav, s: k.s }, k.kolisavo ? { prvy_beh: k.kolisavo } : {})])),
  };
  fs.writeFileSync(path.join(ROOT, "pracovne", `${nn}_stav.json`), JSON.stringify(stav, null, 1) + "\n");
  const cas = Math.round((Date.now() - t0) / 1000);
  if (zle.length) console.log(`\nkap. ${nn}: ZLYHALO ${zle.length} – ${zle.join(", ")}  (${cas} s; celý výpis: node tools/kontrola.js ${nn} --vypis <meno>)`);
  else if (vynechane.length) console.log(`\nkap. ${nn}: priebežne ok, vynechané ${vynechane.join(", ")} – „hotovo“ až po behu bez vynechania  (${cas} s)`);
  else console.log(`\nkap. ${nn}: HOTOVO – všetky kontroly ok  (${cas} s; stav v pracovne/${nn}_stav.json)`);
  process.exit(zle.length ? 1 : 0);
})();
