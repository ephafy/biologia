#!/usr/bin/env node
/* tools/znacka.js — jedna definícia toho, čo je v texte knihy HTML značka, a kde je v .md holé „<“.
   Vznik: MIKRA kap. 28b, 21. 12. 2026. Počítadlo slov súvislého textu (tools/build.js → slovaSuvisle,
   pracovne/_pomocne/slova.py) mazalo značky vzorom `<[^>]*>`. Trieda znaku „[^>]“ zahŕňa aj nový riadok,
   preto holé „<“ v texte (zápis prahu „(< 10⁴/ml)“) zožralo VŠETKO až po najbližšie „>“ – v kap. 28b
   takto z počtu zmizlo 257 slov a kapitola vyzerala pod stropom rozsahu.
   Poistka: `<[^>]*>` sa v jadre nesmie vrátiť – stráži to samotest v build.js (kód 1 pri každom builde)
   a kontrola `node tools/znacky.js` (holé „<“ v .md) pri každej kapitole.

   ZNACKA = za „<“ musí nasledovať písmeno, „/“, „!“ alebo „?“ a značka sa nesmie preniesť cez riadok. */
"use strict";

const ZNACKA_SRC = "<\\/?[A-Za-z!?][^<>\\n]*>";
const KOMENTAR_SRC = "<!--[\\s\\S]*?-->";

/** Nová inštancia vzoru značky (vlastný lastIndex pre každé volanie). */
const znacka = (flags) => new RegExp(ZNACKA_SRC, flags || "g");

/** Text bez HTML značiek a bez komentárov; holé „<“ v texte ostáva textom. */
function bezZnaciek(s, nahrada) {
  return String(s == null ? "" : s)
    .replace(new RegExp(KOMENTAR_SRC, "g"), nahrada === undefined ? " " : nahrada)
    .replace(znacka(), nahrada === undefined ? " " : nahrada);
}

/* Holé „<“ v .md: nie je to chyba zobrazenia (build ho escapuje na „&lt;“ a čitateľ vidí „<“), ale pasca pre
   každý nástroj, ktorý maže značky, a pre budúce úpravy. Píše sa „menej než“, „pod“, „do“ – zápis `&lt;`
   sa v .md zobrazí doslova (build escapuje aj „&“). Bloky ```chain, ```fork, ```quiz, ```cols a ```flow sú text
   (rátajú sa do rozsahu), preto sa hľadá aj v nich – vynecháva sa len ```html a komentáre. */
function holeMensie(md) {
  const out = [];
  let fence = "", komentar = false;
  String(md).replace(/\r\n/g, "\n").split("\n").forEach((riadok, i) => {
    const f = riadok.match(/^\s*```(\w*)/);
    if (f) { fence = fence ? "" : (f[1] || "text"); return; }
    if (fence === "html") return;
    let l = riadok;
    if (komentar) { const k = l.indexOf("-->"); if (k < 0) return; l = " ".repeat(k + 3) + l.slice(k + 3); komentar = false; }
    l = l.replace(new RegExp(KOMENTAR_SRC, "g"), (m) => " ".repeat(m.length));
    const o = l.indexOf("<!--");
    if (o >= 0) { komentar = true; l = l.slice(0, o); }
    let m;
    const re = /<(?![A-Za-z!?/])/g;
    while ((m = re.exec(l))) out.push({ riadok: i + 1, stlpec: m.index + 1, text: riadok.trim().slice(Math.max(0, m.index - 30), m.index + 40) });
  });
  return out;
}

module.exports = { ZNACKA_SRC, KOMENTAR_SRC, znacka, bezZnaciek, holeMensie };
