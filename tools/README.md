# tools/ — generátor kníh z Markdownu (zdieľaný systém KNIHY-CORE)

Tento priečinok a všetko, čo je zdieľané (`assets/js`, `assets/styles`, `assets/fonts`, `tools/*`, `admin/*`,
`.gitignore`, `LICENSE.md`, `ZVEREJNIT.cmd`), je **rovnaké vo všetkých knihách** (PATOLA, BIOCHEM, PATFYZ, MIKRA).
Upravuje sa výhradne v `Desktop\KNIHY-CORE\core\` a do kníh sa kopíruje `node KNIHY-CORE\sync.js`
(pozri `KNIHY-CORE\README.md`). Kniha sa líši len **dátami**:

| Čo | Kde |
|---|---|
| názov, farba témy, sada boxov, adresy, pravidlá kontroly | `book.json` |
| podklady v podpriečinkoch `zdroje/` – kontrola zhody so zdrojmi a pokrytia prejde aj podpriečinky (okrem `_…`) | `book.json` → `"zdrojePodpriecinky": true` |
| karty a texty hlavnej stránky | `hub.json` |
| farby knihy | `assets/styles/palette.css` |
| kapitoly, schémy | `chapters/*.md`, `chapters/fig/*.svg` |
| glosár, skratky | `assets/glossary/*.js`, `chapters/_skratky.md` |
| fotografie a ich register | `assets/images/`, `ZDROJE-OBRAZKOV.md` |
| ikony appky | `assets/img/` (`py tools/make_icons.py`) |

## Spustenie

```
node tools/build.js                     # všetky kapitoly + hlavná stránka + manifest + service worker
node tools/build.js 07a_voda_osmolarita # jedna kapitola (hub a service worker sa vždy prepočítajú)
                                        #   kontroly na úrovni knihy (upozornenie, nie chyba; od 21. 12. 2026):
                                        #   „glosár – neúplná značka“ = značka hesla nepokrýva celý viacslovný názov (Thayerovom | –Martinovom
                                        #   agare); detektor je nezávislý od pf-match.js (grow), aby chybu matchera nevidel slepo;
                                        #   „strom v Súhrne“ = kapitola so stromom (SVG s data-strom / data-okraje="rovnake" / fig-strom-…,
                                        #   fig-suhrn-…) nemá v Súhrne strom, alebo ten nemá najviac uzlov (MIKRA, autor: „strom na konci
                                        #   kapitoly nech je najpodrobnejší“)
node tools/karty.js [--vypis]           # kartičky (len kniha s "karty" v book.json): assets/karty/karty-data.js + karty.html; eponym bez karty = chyba; výber ľahkých pojmov: chapters/_karty.txt
                                        #   atlas reakcií (kniha so schémami <rx> a knižnicou chapters/fig/mol, t. j. BIOCHEM): z každej schémy
                                        #   karty „dráha“ (film po krokoch za časťou kapitoly, len v Učení), „reakcia“ (s dierou: produkt, enzým,
                                        #   koenzým, šípka), „nakresli“, „vzorec“ (čo je to za molekulu), zoraď enzýmy; strany jednej reakcie majú
                                        #   spoločné rg – v Skúšaní za reláciu len jedna. Krok nakreslený ručne zapíš do schémy komentárom
                                        #   <!--rx krok="4" od="f16" do="dhap gap" enzym="aldoláza" typ="vratna"-->. Chyba = rozdielny koenzým či
                                        #   vratnosť tej istej reakcie v dvoch schémach, medzera v krokoch schémy.
                                        #   pravda/nepravda: chapters/_chytaky.md („- P|N | sekcia | tvrdenie | vysvetlenie“, pravidlá v hlavičke súboru)
node tools/anki.js                      # kartičky do Anki: anki/glosar.txt, anki/otazky.txt a anki/glosar.apkg (glosár s obrázkami; mimo gitu, do verejnej verzie ho pridá zverejni.ps1)
py tools/make_icons.py                  # ikony appky z book.json (monogram) a palette.css (farby)
node tools/rozlozenie.js                # rozloženie v headless Chrome: bočný posuv, biela plocha dole (všetky strany)
node tools/rozlozenie.js 09             # len vybrané kapitoly (--zmenene = len tie, ktoré git hlási ako zmenené)
node tools/znacky.js [09]               # HTML značka viditeľná ako text (.md, .html, vysvetlivky) a holé „<“ v .md (od 21. 12. 2026):
                                        #   „(< 10⁴/ml)“ je pasca pre nástroje, ktoré mažú značky – píše sa „menej než“, „pod“, „do“
                                        #   (zápis `&lt;` sa v .md zobrazí doslova). Čo je značka, hovorí tools/znacka.js (jedna definícia
                                        #   pre build, karty, glosár a počítadlo slov); počítadlo stráži samotest v build.js (kód 1).
node tools/kontrast.js 09               # tmavý režim v headless Chrome: čitateľnosť písma, zabudnuté biele plochy, zaniknuté čiary schém, okná, tlač (bez čísla = všetko)
node tools/kontrola.js 09               # VŠETKY kontroly jednej kapitoly jedným príkazom (od 19. 12. 2026): build, legal_check, pokrytie, overenie,
                                        #   legalita, rozlozenie, schemy, glossary-audit, znacky, anki + príkazy z book.json → kontrolaNavyse.
                                        #   Riadok na kontrolu, pri chybe najviac 4 riadky príčiny; celé výpisy pracovne/_kontrola/NN/<meno>.log,
                                        #   stav pracovne/NN_stav.json. Voľby: --bez-protokolu (pred krokom 5), --bez-rozlozenia (rýchle opakovanie),
                                        #   --vypis <meno> (celý výpis jednej kontroly). Kód 1 = niečo zlyhalo; „HOTOVO“ len keď nič nebolo vynechané.
node tools/offline.js                   # offline appka v Chrome: stiahne celú knihu, vypne server a bez siete otvorí každú stránku a súbor (beží v zverejni.ps1)
```

Žiadne `npm install` — len Node. **Upravuj `.md` a `hub.json`, nie `.html`** — `chapters/*.html`, `index.html`,
`manifest.json` a `service-worker.js` sa pri každom builde prepíšu.

Build vypíše pri každej kapitole rozsah, počet živých odkazov, `[R]`, klinických mostov, boxov v okraji, skratiek,
tabuliek, otázok, schém a odhad času („Prejsť / Naučiť sa“), a varuje pri: chýbajúcom obrázku, odkaze na neexistujúcu
kotvu, sekcii nad 600 slov bez vizuálu, menej než `minXref` odkazoch, prázdnom `next:`, chýbajúcom circulus vitiosus,
menej než 3 klinických mostoch, chýbajúcom Jadre sekcie (ak `requireJadro`), žiadnom `[R]`, menej než 5 otázkach,
Zdrojoch bez titulu z posledných 5 rokov, kapitole bez odkazov z dvoch iných kapitol.

**Chyby (build skončí kódom 1, `publish.ps1` nič neuloží, `zverejni.ps1` sa zastaví)** – od 30. 10. 2026: riadok so
zvyškom dávkovej úpravy alebo konfliktu (`<<<`, `===`, `>>>`, `<<<<<<<` …), vnorená citácia (`> >`, `>>`) a prázdny
box. Vznikli by z nich prázdne vnorené boxy, ktoré `site.js` odsunie mimo stránky (bočný posuv, biela plocha dole).

**Strop rozsahu** (od 19. 12. 2026; len kniha s `book.json → policy.rozsah`, napr. `{ "A": [2100, 2700], "B": [1300, 1700], "C": [800, 1200] }`): hlavička kapitoly musí mať `stupen: A|B|C` (chýba alebo neznámy = chyba). Build spočíta slová súvislého textu (sekcie `##` okrem Otázok a Zdrojov, bez blokov `:::rozsirenie`, komentárov, adries a značiek; to isté číslo ako ručné počítanie v knihe) a nad hornou hranicou skončí chybou – ak hlavička nemá `rozsah_dovod: …` (potom len upozornenie s dôvodom). Pod dolnou hranicou upozornenie. Kniha bez `policy.rozsah` sa nekontroluje.

**Jedna kontrola kapitoly** (`tools/kontrola.js`): súbory, ktoré musia ku kapitole existovať, určuje `book.json → kontrolaSubory` (predvolené `pracovne/NN_osnova.md`, `NN_fakty.md`, `NN_pokrytie.md`) a kontrola `subory` overí aj kartu so `slug` v `hub.json`. `legal_check` musí vypísať „ok“ (aj „pozor“ je chyba; bez priečinka `zdroje/` kontrola neprebehla = chyba). Upozornenie buildu pri tejto kapitole je chyba. Rozloženie bez Chrome = chyba (nevie sa).

**Rozloženie** (`tools/rozlozenie.js`) otvorí každú stranu v headless Chrome na šírke 1400, 1000 a 400 px (mobil)
a nahlási bočný posuv a bielu plochu pod koncom stránky aj s prvkom, ktorý ich spôsobil. Build ani ostatné kontroly
výsledné rozloženie nevidia. Spúšťa ho `publish.ps1` pre zmenené kapitoly (chyba = nič sa neuloží; bez Chrome sa
preskočí) a `zverejni.ps1` pre všetky strany (chyba = zverejnenie sa zastaví).

**Tmavý režim** (od 20. 12. 2026; prepínač ⚙ → Vzhľad: Svetlý · Tmavý · Systém, predvolený svetlý): `tools/tmavy.js` pri každom builde vypočíta
z `assets/styles/palette.css` tmavú paletu knihy, pridá k nej spoločné pravidlá `tools/tmavy.css` a zapíše `assets/styles/tmavy.css` (generovaný,
neupravovať; celý v `@media screen`, preto sú tlač a PDF vždy svetlé). Chyba buildu je slabý kontrast palety a **holá farba v zdieľanom štýle** –
píše sa premennou: `--paper` plocha stránky, `--raised` okno nad ňou, `--on-accent` písmo na akcente, `--color-neutral-*`, `--color-accent-*`;
zámerne rovnaká farba má za sebou `/* aj v tmavom: dôvod */`. **Schémy:** farby palety prepne build sám, pevná farba písma dostane svetlejšiu podobu,
schéma so štyrmi a viac vlastnými farbami sa v tmavom otočí celá (trieda `pf-svetla`); nová schéma má preto používať premenné palety. Fotografie sa
neotáčajú, len mierne stlmia (v lupe plný jas). `tools/kontrast.js` meria hotové stránky: `NN --text` len kapitolu (beží v `kontrola.js`),
`--rychlo` hlavnú stránku, jednu kapitolu a okná (spúšťa ho `sync.js` po zmene štýlov), bez čísla celú knihu.

## Ako sa píše `.md`

| Čo | Zápis v `.md` | Výsledok v HTML |
|---|---|---|
| Hlavička | front matter: `num`, `title`, `part`, `crumb`, `eyebrow`, `standfirst`, `deps`, `next`, `reviewed` (± `cas_citanie`, `cas_ucenie` v minútach) | hlavička, predpoklady, pokračuje v; `reviewed` = kto kapitolu vecne skontroloval (prázdne/`—` → „zatiaľ neprebehla“) |
| Sekcia | `## 7a.4 Názov` | `h2.sec-h#sec-7a-4` (značky `[P]` `[S]` `[+]` `[R]` v backtickoch sa do HTML nenesú) |
| Podsekcia | `### 7a.4.1 Názov` | `h3.sub-h#sub-7a-4-1` (pod sekciou „Kazuistiky“: `#kaz-7a-1`) |
| Odsek, zoznam, tabuľka | bežný Markdown; **tučný**, *kurzíva*, `kód`, `<sup>`, `<sub>`, `<br>` | `p`, `ul/ol` (jedna úroveň vnorenia), `table.table#tab-7a-N` |
| Úvodná veta sekcie | odsek začínajúci `{lede} ` | menší tlmený `p.lede` |
| Šírka stĺpca tabuľky, farebný stĺpec | na konci hlavičky stĺpca `{w25}` (25 %), `{zel}` `{fial}` `{ruz}` `{tyrk}` | `th style="width:25%"`, trieda `c-…` |
| Odkaz na inú kapitolu | `[→ 7a.4 Názov](07a_voda_osmolarita#sec-7a-4)` — meno súboru **bez** `.html`; odkaz vedie na **sekciu** | `a.xref`, ak cieľ existuje; inak `span.xref-soon` |
| Odkaz v tej istej kapitole | `[→ 7a.5](#sec-7a-5)`; na obrázok/tabuľku `[Graf 7a.1](#fig-7a-2)` | `a.xref` / `a.figref` |
| Vonkajší odkaz | `[doi:…](https://…)` | `target="_blank" rel="noopener noreferrer"` |
| Reťazec | ` ```chain ` … ` ``` ` (riadok = riadok) | `p.chain` |
| Rozvetvenie | ` ```fork ` s riadkami `Nadpis \| text` | `div.fork` |
| Stĺpce vedľa seba | ` ```cols ` stĺpce oddelené riadkom `---`; samostatný tučný odsek = drobný nadpis stĺpca | `div.cols nN` |
| Rozloženie v stĺpcoch (z editora; text, odrážky, obrázky) | `:::stlpce 60 40` · obsah 1. stĺpca · `:::stlpec` · obsah 2. stĺpca · `:::`; šírky v % sú východisko (bez nich rovnaké), smú sa vnárať; nie nadpis, Klinika/Pozor/Zapamätaj/Jadro/Môžeš počuť ani rozšírenie (build = chyba) | `div.stlpce > div.stlpec`; `site.js` posunie šírky 2–4 stĺpcov najviac o 15 bodov, aby končili rovnako nízko; mobil pod seba (vnorené ostávajú vedľa seba), tlač vedľa seba |
| Prepínače stĺpcov (slová za šírkami, 16. 11. 2026) | `:::stlpce 60 40 pevne` – šírky presne podľa zápisu · `:::stlpce 50 50 obrazky` – šírky sa určia tak, aby prvé obrázky stĺpcov boli rovnako vysoké · `stred` / `dole` – kratší stĺpec zvislo na stred / k spodku (dá sa spojiť: `:::stlpce 60 40 pevne stred`); neznáme slovo = chyba buildu | `data-vyrovnat="nie|obrazky"`, `data-zvislo="stred|dole"`; stráži `tools/rozlozenie.js` |
| Mriežka so zlúčenými bunkami (z editora, 16. 11. 2026) | `:::mriezka 30 30 40` (šírky stĺpcov) · `:::bunka 2x1` (šírka x výška v poliach; bez údaja 1x1) · obsah · `:::bunka` · … · `:::`; bunky idú po riadkoch na prvé voľné miesto, prázdna bunka drží miesto, mriežka musí vyjsť ako plný obdĺžnik (inak chyba); smie `stred` / `dole` | `div.stlpce.mriezka > div.stlpec` so `grid-column/row: span`; mobil pod seba |
| Číslovaný zoznam v 2 stĺpcoch | ` ```flow ` (riadok = položka) | `ol.flow-2` |
| Textová schéma | ` ```diagram fig-7a-4 \| Schéma 7a.2 — Titulok. Popis. ` | `figure` + `div.diagram` + `figcaption` |
| Vlastná schéma / graf (SVG) | `![Graf 7a.1 — Titulok. Popis.](fig/fig-7a-2.svg)` | `figure.chart` s inline `<svg>` |
| Ikonka ⓘ – mechanizmus | `zvyšuje tlak v kapilárach {{i:i-venostaza-opuch}};` | krúžok „i“ za slovom; klik otvorí vysvetlivku glosára s týmto id (spravidla `info: true` – mechanizmus bez vlastného výskytu v texte) |
| Fotografia s atribúciou | `![Obr. 1.2 — Titulok. Popis.](img/x.jpg "Autor · licencia \| https://stránka-súboru \| fw=420 side right alt=popis pre čítačky")` | `figure.fig` s TASL; dva obrázky na susedných riadkoch = dvojica vedľa seba; `side` = obrázok obtekaný textom, `fw` = najväčšia šírka v px, `w=60` = šírka v % textu alebo stĺpca (ako úchyt v editore) |
| Farebný box | `> [!MECH]` + voliteľný štítok `> **Vlastný štítok**` + obsah (boxy podľa `book.json → boxes`; kľúče: MECH, MORF, DETEK, REG, LAB, KVANT, KLINIKA, POZOR, ZAPAMATAJ, FYZ, CHEM, POCUT, JADRO) | `div.box.k-…`; KLINIKA, POZOR, ZAPAMATAJ, JADRO, POCUT a krátke boxy z `asideShort` idú na širokej obrazovke do okraja |
| Revízia (dnešné poznanie sa líši od staršieho) | `> [!IMPORTANT]` + `> **[R] Revízia — názov**` | `div.rev` |
| Staré callouty | `> [!NOTE]`, `[!WARNING]`, `[!TIP]` | `div.note`, `div.flag`, `div.plain` (v nových kapitolách sa nepoužívajú) |
| Kľúčové body | číslovaný zoznam v sekcii, ktorej názov obsahuje „kľúčové body“ | modrý rámček v 2 stĺpcoch |
| Otázky na zopakovanie | sekcia „Otázky…“ s blokom ` ```quiz `: `? otázka` a pod ňou `= odpoveď`; voliteľne `@ fig-meno` = schéma knihy pri odpovedi (otázka o mechanizme, vetvení, mieste zásahu) | `ol.quiz` s rozbaľovacími `details`, schéma v odpovedi s číslom obrázka a odkazom; vo Flows pod odpoveďou karty; export do Anki |
| Schéma ako obrázok | schéma so značkami `<mol>`, `<rx>`… je zdroj; build zapíše rozvinutú kópiu `chapters/fig/r/<meno>.svg` | vysvetlivky a Flows ukazujú kópiu; zdroj ako obrázok = chyba buildu (bol by prázdny) |
| Zdroje | sekcia, ktorej názov začína „Zdroje“; riadok len z tučného textu = podnadpis | menšie písmo |
| Rozšírenie (text navyše, bežne skrytý; od 10. 11. 2026) | riadok `:::rozsirenie Krátky nadpis` (nadpis voliteľný), obsah (odsek, odrážky, tabuľka, `chain`, box, `[R]`), riadok `:::` | `div.rozsir` so štítkom „+ Rozšírenie“; hore v kapitole tlačidlo **Rozšírená verzia** (+N % textu), stav sa pamätá pre kapitolu. **Chyba buildu:** nadpis, obrázok či schéma, `JADRO`, `POCUT`, vnorené alebo neuzavreté rozšírenie. Box v rozšírení ostáva v texte (nie na okraji), skratky sa v ňom na okraji nezavádzajú, tabuľka nemá kotvu, slová sa rátajú zvlášť a do povinných prvkov (KLINIKA, `[R]`) sa nerátajú; `pokrytie.py` ho za doklad hesla podkladu neberie; `rozlozenie.js` meria obe verzie |
| Surový HTML (núdzové východisko) | ` ```html ` … ` ``` ` | vloží sa bez zmeny — len keď md konštrukcia neexistuje (napr. tabuľka s `colspan`) |

Všetko pred prvým `## ` je len pracovná hlavička `.md` a do HTML sa nedostane.

Skratky: každá skratka v texte má riadok v `chapters/_skratky.md`; build ju pri prvom výskyte v kapitole vysvetlí na okraji.

## Hlavná stránka (`hub.json`)

`index.html` sa generuje z `hub.json` a `tools/hub.template.html`. Karta = jeden objekt v poli `chapters`:

```json
{"n": "7a", "slug": "07a_voda_osmolarita", "blok": "a", "spolu": true, "title": "…", "topics": "téma · téma"}
```

`slug` chýba = plánovaná (vypnutá) karta. `blok` (`a`–`d`) = jemné podfarbenie študijného bloku (rovnaké pre kapitoly, ktoré sa
učia spolu), `spolu` = ďalšia karta je z toho istého bloku. Odhad času na karte sa dopočíta z rozsahu kapitoly.
`oddiel` = nadpis časti knihy pred touto kartou (napr. `"oddiel": "Špeciálna patológia"`); karty pod ním až po ďalší oddiel patria doň.

## Schémy z rámčekov a šípok (`tools/kresli.js`, od 7. 11. 2026)

Mapa kapitoly, kaskáda alebo rozhodovací strom – rámčeky v radoch a šípky medzi nimi – sa **nekreslí súradnicami**, ale
popíše v `chapters/fig/<meno>.kresba.json` (rady rámčekov s názvom a riadkami textu, šípky „od → do“ s popisom). Build
z neho zapíše `chapters/fig/<meno>.svg`: veľkosť rámčeka plynie z textu (dlhý riadok sa zalomí), medzery, okraje a vedenie
šípok z pevných pravidiel, popis šípky dostane miesto, kde nič nezakryje. Chyby, ktoré `schemy.js` u ručných schém hľadá
(presah, nerovnaké okraje, „tesno“, čiara cez popis, hrot za ohybom), tak nevznikajú; `schemy.js` ostáva ako sieť a
vygenerovanú schému `--fix` nemení. Vygenerované SVG sa neupravuje (prepíše sa) – upravuje sa `.json`. Formát a čo nástroj
zatiaľ nevie (šípka nahor či cez rad, kruh ⟳ – tie ostávajú ručné) je na začiatku `tools/kresli.js`; ručne:
`node tools/kresli.js [meno]`. Vzor: PATOLA `fig-dignita-mapa.kresba.json`.
Schéma s `<svg data-okraje="rovnake">` (od 21. 12. 2026; zapisujú ho generátory s meranými šírkami písma, napr. stromy MIKRY)
sľubuje rovnaký vnútorný okraj rámčekov: `schemy.js` ju meria v prehliadači a hlási „okraj v rámčeku“, keď je text pri
hrane bližšie než 4 px alebo sa ľavý a pravý okraj líšia o viac než 5 px (chyba odhadu šírky písma – text narážal na
pravú hranu). Takú schému netreba opravovať ručne, pregeneruje sa.

## Schémy dráh a vzorce

SVG v `chapters/fig/` smie obsahovať značky `<mol>`, `<rx>`, `<uzol>`, `<vplyv>`, `<legenda>`, `<vyrez>` (rozvíja ich
`tools/schema.js`, vzorce kreslí `tools/vzorce.js`; opis značiek je na začiatku `tools/schema.js`). Obyčajné SVG prejde bez zmeny.
Rozkliknutie schém (⊕ výrezy) obsluhuje `assets/js/schema.js`; načíta sa len v kapitole, kde je potrebné.

**Vzorec vo vysvetlivke** (od 19. 10. 2026): heslo glosára s poľom `vzorec: "pyruvat"` (alebo `["glukoza", "glukoza-fischer"]`)
ukáže v okne pod úvodnou vetou vzorec z knižnice `chapters/fig/mol/` – tú istú kresbu ako v schémach – a pod ním
sumárny vzorec; názov molekuly sa pripíše, keď je vzorcov viac alebo keď ho nadpis hesla nemenuje. Build kreslí len
vzorce, na ktoré heslá odkazujú, do `assets/glossary/97-vzorce.js` (generovaný, ručne sa neupravuje); vzorec, ktorý
v knižnici chýba, ohlási. Kniha bez knižnice vzorcov súbor nemá. Klik na vzorec ho zväčší v lupe.

**Kontrola glosára v builde** (od 21. 10. 2026): build ohlási heslo s rovnakým `id` v dvoch súboroch (engine by si
pamätal len posledné), vzor s jednou spätnou lomkou (`"bacil\w*"` je v JS reťazci `bacilw*`, `"\b"` je znak backspace –
heslo sa potichu nenaviaže) a neplatný regulárny výraz. Každé z toho je upozornenie buildu. **Ten istý názov v dvoch
heslách s rôznym `id` je chyba buildu** (kód 1; od 27. 11. 2026 – „Kyselina bempedoová“ v BIOCHEM bola v kap. 8 aj 10,
Flows z nej mali dve karty): heslá sa zlúčia do jedného.

## Obrázky

Vlastné schémy sú samostatné `.svg` súbory; **text v nich zalamuj ručne cez `<tspan>`** alebo `data-wrap="N"` (zalomí `site.js`).
Fotografie idú do `assets/images/` a každá má riadok v `ZDROJE-OBRAZKOV.md`.

**Box v texte:** `> [!KLINIKA|text]` (aj POZOR, ZAPAMATAJ) ostane v texte namiesto okraja – napr. v stĺpci.
**Latinské názvy:** `book.json → policy.latinNames: [["regex slovensky", "regex latinsky"]]` – build upozorní na riadok bez latinského názvu.

## Spoločné pomocné skripty (`core/_pomocne/` → `pracovne/_pomocne/`; od 20. 12. 2026)

Kopíruje ich `node sync.js` (len ony: `node sync.js --pomocne`). Nie sú v gite kníh (`pracovne/` je v `.gitignore`), verziu drží jadro.
`kapitola.py` zadanie kapitoly a fronta (plán BIOLY, jednoduchý plán `| N | \`slug\` | názov | St. | …`, alebo len `hub.json`) · `kniha.py`,
`pmc.py` doslovné čítanie prameňov · `nahlady.py`, `prepis.py` hárky snímok a prepisy podkladov · `zhody.py` kde je zhoda s podkladom ·
`slova.py` rozsah po sekciách · `anonymita.py` zakázané slová z `admin/zakazane-slova.txt` a hlavičky klientov v skriptoch pri každej kontrole · `odkazy.py` kontrola navyše (`book.json` → `kontrolaNavyse`; odkazy mimo plánu, register obrázkov, záznam
recenzie podľa `policy.recenziaOd` a `policy.recenziaOkrem`; staré kapitoly, ktoré `tools/pokrytie.py` pri kontrole inej kapitoly vynechá,
vymenuje `policy.pokrytieOkrem` – po dokončení kapitoly ju vyškrtni z oboch) · `protokol.py`, `zmeny_posud.py` · `glosar_zapis.py`, `schemy_spol.py`,
`stiahni_commons.py` · `recenzia.js`, `recenzia.md` (10 úloh + zlúčený variant 5) · `zadania/` (osnova, fakty, porovnanie, pisateľ).
Vlastná verzia v knihe: `books.json` → `"vlastne"`; skript len pre jednu knihu: `"lenTu"`. Audit kníh: `node dev/audit.js` (README jadra).
