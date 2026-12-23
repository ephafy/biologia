/* tools/profil.js — dočasný profil prehliadača pre kontroly (rozlozenie, schemy, kontrast, offline; dev/browse, dev/flow-test)

   Prečo (20. 12. 2026): každá kontrola si robila profil v %TEMP% (kn-rozl-…, kn-schemy-…) a mazala ho pol sekundy po ukončení
   prehliadača. Windows vtedy súbory ešte drží, mazanie zlyhalo a chyba sa ticho zahodila; kontrola ukončená zvonka (časový
   limit) nemazala nič. Za jednu noc série kapitol ostalo 1 083 profilov po 8–120 MB a disk C: klesol na 4,6 GB voľných.

   novy("rozl")   zametie staré profily a vytvorí nový priečinok kn-rozl-XXXXXX
   zmaz(profil)   zmaže s opakovaním (Windows uvoľňuje súbory až chvíľu po skončení prehliadača); vráti true/false
   zamet()        zmaže profily kn-* staršie než STARE_MIN minút – tie nepatria žiadnej bežiacej kontrole              */
const fs = require("fs"), os = require("os"), path = require("path");

const STARE_MIN = 90;          // najdlhšia kontrola celej knihy trvá ≈ 30 min
const NARAZ = 40;              // koľko starých profilov zmaže jeden beh (aby štart kontroly netrval minúty)
const NASE = /^kn-(rozl|schemy|kontrast|offline|chrome|flow|cdp|cmp)-/;

function zmaz(profil) {
  try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }); return !fs.existsSync(profil); } catch (e) { return false; }
}

function zamet(limit = NARAZ) {
  let n = 0;
  try {
    for (const e of fs.readdirSync(os.tmpdir(), { withFileTypes: true })) {
      if (n >= limit) break;
      if (!e.isDirectory() || !NASE.test(e.name)) continue;
      const p = path.join(os.tmpdir(), e.name);
      try {
        if (Date.now() - fs.statSync(p).mtimeMs < STARE_MIN * 60000) continue;
        fs.rmSync(p, { recursive: true, force: true, maxRetries: 1, retryDelay: 100 });
        n++;
      } catch (err) { /* používa ho iný beh alebo ho drží systém – skúsi ďalší beh */ }
    }
  } catch (e) { /* %TEMP% sa nedá čítať – kontrola beží ďalej */ }
  return n;
}

function novy(meno) {
  zamet();
  return fs.mkdtempSync(path.join(os.tmpdir(), "kn-" + meno + "-"));
}

/* koľko našich profilov je práve v %TEMP% – pre poistku v kontrola.js */
function pocet() {
  try { return fs.readdirSync(os.tmpdir(), { withFileTypes: true }).filter((e) => e.isDirectory() && NASE.test(e.name)).length; } catch (e) { return 0; }
}

module.exports = { novy, zmaz, zamet, pocet, STARE_MIN };

if (require.main === module) {            // node tools/profil.js [--zamet]  – stav a ručné upratanie
  if (process.argv.includes("--zamet")) { let s = 0, k; while ((k = zamet(200)) > 0) s += k; console.log("zmazaných starých profilov: " + s); }
  console.log("profilov kn-* v " + os.tmpdir() + ": " + pocet());
}
