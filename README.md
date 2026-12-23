# BIOLA — poznámky z lekárskej biológie a genetiky

Bezplatná študijná učebnica lekárskej biológie a genetiky, kapitola po kapitole: bunka, tok genetickej informácie,
dedičnosť, mutácie, genetika baktérií a vírusov, nádory a vývin, imunogenetika a molekulové metódy. Funguje aj offline
(appka), bez servera a bez internetu. Postavená **na tom istom systéme ako PATOLA, BIOCHEM, PATFYZ a MIKRA** — rovnaký shell,
bočný obsah, okno vysvetlivky, okraj stránky, náhľad kapitoly, generátor kapitol z `.md`, hub, offline appka. Líši sa paleta
(Giemsova purpurová a indigo – farby z farbenia chromozómov a jadra), štyri vrstvy výkladu (mechanizmus, čo uvidíš,
v laboratóriu, klinika), riešené príklady z genetiky a obsah.

> **Zdieľaný systém.** Vzhľad, skripty, build, hub, offline appka, admin aj publikovanie sú rovnaké vo
> všetkých knihách a majú jediný zdroj v `Desktop\KNIHY-CORE\core\` (návod: `KNIHY-CORE\README.md`, formát `.md` a hubu:
> [`tools/README.md`](tools/README.md)). Kniha sa líši len dátami: `book.json`, `hub.json`, `assets/styles/palette.css`, kapitoly, glosár, obrázky.

> Licencie obrázkov: [`ZDROJE-OBRAZKOV.md`](ZDROJE-OBRAZKOV.md). Pravidlá písania sú v pracovnom súbore autora `CLAUDE.md` (nie je súčasťou
> zverejneného repozitára; odkazy „CLAUDE.md §…“ v komentároch mieria naň). Tento README hovorí len **ako je to postavené**.

## Štruktúra

```
BIOLA/
├─ index.html              hub — generovaný z hub.json (needituj)
├─ book.json, hub.json     dáta knihy: názov, farba témy, sada boxov, adresy · karty a texty hlavnej stránky
├─ ZDROJE-OBRAZKOV.md      register obrázkov
├─ chapters/               NN_nazov.md  →  NN_nazov.html (generované, needituj); fig/ = vlastné SVG schémy
│  ├─ _TEMPLATE.md         šablóna kapitoly
│  └─ _skratky.md          skratky, ktoré build vysvetlí na okraji
├─ assets/
│  ├─ glossary/            glosár: NN-nazov.js + README.md s formátom
│  ├─ images/              fotografie a obrázky s licenciou, jeden súbor na obrázok
│  ├─ img/                 ikony appky (py tools/make_icons.py)
│  ├─ styles/palette.css   JEDINÝ rozdiel vo vzhľade oproti ostatným knihám (farby)
│  └─ js, styles, fonts    zdieľané z KNIHY-CORE — neupravovať tu
├─ tools/                  build.js, chapter*.css, hub.template.html, anki.js, … — zdieľané z KNIHY-CORE (tools/README.md)
├─ anki/                   kartičky (glosár, otázky) — node tools/anki.js
├─ admin/                  lokálny nástroj (nie je v gite, port 8793)
├─ manifest.json, service-worker.js   offline appka (generuje build)
└─ CLAUDE.md, PLAN_OBSAHU.md, zdroje/, pracovne/   interné dokumenty a podklady autora (nie sú v gite)
```

## Ako sa pracuje

```
node tools/build.js        # kapitoly + index.html + manifest + service worker
node tools/anki.js         # kartičky do Anki
node ..\KNIHY-CORE\sync.js --check   # sú zdieľané súbory zhodné s jadrom?
```

Kapitola sa píše **len raz — v `.md`**; `.html` sa z nej generuje. Formát `.md`, boxy, obrázky s atribúciou, hub a pravidlá kontroly sú v
[`tools/README.md`](tools/README.md). Zmenu vzhľadu alebo správania (tooltip, animácia, tlačidlo…) nerob v tejto knihe, ale v `KNIHY-CORE\core\`
a spusti `node KNIHY-CORE\sync.js --build` — dostane ju každá kniha.

**Boxy BIOLY:** `> [!MECH]` Mechanizmus · `> [!MORF]` Čo uvidíš (mikroskop, karyogram, gél, rodokmeň) · `> [!LAB]` V laboratóriu ·
`> [!KVANT]` Príklad (riešená úloha) · `> [!KLINIKA]` · `> [!POZOR]` · `> [!ZAPAMATAJ]` · `> [!POCUT]` · `> [!JADRO]`.

## Offline appka

Po zverejnení na https sa dá kniha nainštalovať (tlačidlo **Stiahnuť appku** na hube) a funguje bez pripojenia; **Aktualizovať appku** dole na hube stiahne novú verziu.
Z `file://` (otvorenie `index.html` priamo z disku) funguje všetko okrem inštalácie appky.

## Licencia

Text a vlastné schémy CC BY-NC-SA 4.0, kód MIT, písmo Source Serif 4 (OFL), fotografie majú vlastné licencie — pozri [`LICENSE.md`](LICENSE.md).
