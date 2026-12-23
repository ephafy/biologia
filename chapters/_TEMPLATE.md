---
num: N
title: Názov kapitoly
part: Bunka
crumb: Krátky názov do hlavičky
eyebrow: Téma (napr. Bunka · organely)
standfirst: Jedna–dve vety: kde kapitola stojí na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah, o čom je a ako je rozdelená (hlavné delenie a jeho kritérium) – mapa kapitoly.
deps: [→ M.K Názov sekcie](MM_subor#sec-M-K) · [→ …](…)
next: [→ N+1 Názov ďalšej kapitoly](NN_subor)
reviewed: —
stupen: B
# stupen = stupeň rozsahu z PLAN_OBSAHU.md (A|B|C; bez neho build zlyhá). Nad hornú hranicu len s riadkom: rozsah_dovod: prečo
# voliteľné – skutočný čas v minútach, ak ho niekto zmeral (inak ho odhadne build): cas_citanie: 60 · cas_ucenie: 180
---

<!--
Šablóna kapitoly BIOLA (bunka, genetická informácia, dedičnosť, mutácie, metódy). Súbor začínajúci „_“ build preskakuje.
ZÁVÄZNÝ POSTUP (CLAUDE.md §4.0) – kroky sa nemiešajú:
  1. osnova – LEN heslá tém a pojmov, ktoré kapitola pokryje (žiadne vety, čísla, poradie, príklady),
  2. fakty  – z učebníc, databáz, odporúčaní a článkov vlastnými heslami + zdroj; každý overený ďalším zdrojom;
     zapisujú sa pod vlastný strom kapitoly, nie pod nadpisy a v poradí strán jedného zdroja,
  3. najprv strom nadpisov s kritériom každého delenia (CLAUDE.md §2.0), až potom odseky;
     text sa píše LEN z vlastných hesiel z kroku 2, žiadny zdroj nie je pri písaní otvorený;
     kostra podľa mechanizmu, nie podľa poradia ktoréhokoľvek zdroja,
  4. kontrola zhody hotového textu so zdrojmi (strojovo aj ručne – anglické podklady vždy ručne) = bez nálezu
     a kontrola pokrytia: každé heslo z kroku 1 má v texte svoje miesto. Téma, ktorá má domov v inej kapitole,
     tu NEVYPADNE: dostane jadro (2–4 vety alebo chain) a odkaz na SEKCIU domova – nikdy len slovo a odkaz na
     celú kapitolu. Čo sa do knihy nedostalo, sa zapíše s dôvodom.
Potom: skopíruj ako chapters/NN_nazov.md, nahraď N číslom kapitoly, prepíš text.
Pravidlá: CLAUDE.md (§1 hĺbka, §2 logika, §3 prepojenia, §4 legálnosť). Formát: tools/README.md.

- reviewed: meno a dátum toho, kto kapitolu vecne skontroloval („MUDr. X Y · 2027-01-20“); „—“ = zatiaľ nikto.
- ŠTRUKTÚRA (§2.0): pod KAŽDÝM nadpisom najprv aspoň jedna veta úvodu (čo sekcia rieši, podľa čoho sa delí),
  až potom box/tabuľka/obrázok/odrážky/podnadpis; jedno kritérium na úroveň, vetvy sa neprekrývajú a pokrývajú celok.
- PRIORITY (§2.0): hlavná myšlienka sekcie je povedaná prvá, nosné fakty v poradí, v akom z nej vyplývajú,
  doplnky až za nimi. Každá sekcia ## má za úvodným textom > [!JADRO] – hlavnú myšlienku heslovite (≤ 40 slov).
- OKRAJ (§5.3): KLINIKA, POZOR, ZAPAMATAJ a JADRO idú vždy na okraj (bez tabuliek a obrázkov), LAB do 50 slov;
  MECH, MORF a KVANT ostávajú v texte. Nová skratka = riadok v chapters/_skratky.md (build ju vysvetlí na okraji).
- VRSTVY (§1.1): každý dej má štyri vrstvy, ktoré sa naň hodia: [!MECH] Mechanizmus · [!MORF] Čo uvidíš
  (mikroskop, karyogram, gél, rodokmeň) · [!LAB] V laboratóriu (ako sa to dokáže alebo zmeria) · [!KLINIKA].
  Výpočty (pravdepodobnosť, HW, väzba, inbríding, štatistika) = [!KVANT] Príklad: zadanie → postup → výsledok → prečo.
- Povinné: 1 kaskáda, 1 slučka (⟳ + bod zvratu: kontrolný bod bunkového cyklu, p53–MDM2, spätná väzba v regulácii
  génov, selekcia v populácii), 1 rozlišovacia tabuľka, ≥ 3× KLINIKA, súhrn, ≥ 5 otázok, zdroje (≥ 3 na sekciu,
  aspoň jeden z posledných 5 rokov).
- POHĽAD (§2.5): molekula → bunka → dedičnosť → porucha → dôkaz a zásah. Kmeňový mechanizmus z inej kapitoly:
  krátke pripomenutie jadra (1–3 vety alebo chain) + xref domov, nie druhý plný výklad.
- NÁZVY (§1.3): génové symboly podľa HGNC kurzívou (*TP53*), bielkovina rovno (p53); choroba s číslom OMIM len
  v Zdrojoch; zastaraný názov ako [R] „Kedysi… / Dnes…“.
- SCHÉMY (§5.2): vlastné SVG v chapters/fig/ (stavba organely, priebeh deja, kríženie, rodokmeň, karyogram
  ako schéma) – nikdy prekreslenie schémy z učebnice alebo prezentácie. Fotografie (mikroskopické snímky,
  karyotypy) len s voľnou licenciou a TASL – prednostne Wikimedia Commons, NIH/NHGRI, CDC PHIL, PMC OA.
- Build (node tools/build.js) povinné prvky spočíta a chýbajúce ohlási.
- Rozloženie (node tools/rozlozenie.js NN): žiadny bočný posuv ani biela plocha dole – počítač aj mobil.

VÝBAVA (tools/README.md, „Ako sa píše .md“) – pred „hotovo“ prejdi, či kapitola využila všetko, čo sa jej hodí.
Ukážky sú nižšie v šablóne; čo je označené „nepovinné“ a nehodí sa, zmaž – nič nevkladaj nasilu:
  chain          lineárna kaskáda A → B → C (povinná aspoň jedna)
  fork           rozvetvenie: jeden uzol, 2–5 osudov vedľa seba; riadok „Názov | text“
  cols           rovnocenné vetvy delenia vedľa seba; stĺpce oddeľuje riadok „---“, vnútri odsek alebo odrážky
  tabuľka        porovnanie; hlavička stĺpca končiaca {zel} {fial} {ruz} {tyrk} stĺpec podfarbí – pre 2–4 rovnocenné
                 kategórie, ktoré si má čitateľ zapamätať spolu (napr. prokaryoty × eukaryoty, mitóza × meióza)
  [!POZOR]       čo sa pletie – okraj          [!ZAPAMATAJ]   prepojenie na inú látku – okraj
  [!IMPORTANT]   revízia [R] „Kedysi… / Dnes…“ – v texte (nový model, nová nomenklatúra, nové poznanie)
  odkazy         iná kapitola [→ M.K Názov](MM_subor#sec-M-K) · tá istá [→ N.K](#sec-N-K) ·
                 vlastná schéma [→ Obr. N.k](#fig-nazov-suboru) – kotva schémy je názov jej súboru
  <sub> <sup>    Ca<sup>2+</sup>, 10<sup>−6</sup> m, p<sup>2</sup> + 2pq + q<sup>2</sup>; vnorená odrážka = odsadenie o 2 medzery
  obrázok z webu len s voľnou licenciou a TASL v titulku (CLAUDE.md §4.3); dva riadky pod sebou = dvojica

MIMO TOHTO SÚBORU – ku kapitole patrí aj toto; bez toho nie je hotová (CLAUDE.md §0.1, §6):
  chapters/_skratky.md         riadok za každú novú skratku (build ju vysvetlí na okraji)
  assets/glossary/NN-nazov.js  heslá glosára k novým pojmom kapitoly – z vlastných hesiel z kroku 2, vlastnými
                               slovami (formát a postup: assets/glossary/README.md)
  chapters/fig/, assets/images/ nové schémy a obrázky; ZDROJE-OBRAZKOV.md = riadok za každú schému a obrázok
  hub.json                     karta kapitoly: doplniť slug, témy podľa hotového textu (index.html sa generuje)
  príkazy                      node tools/build.js (bez upozornení) · node tools/glossary-audit.js surf (a miss) ·
                               node tools/anki.js · kontrola zhody so zdrojmi (krok 4) = bez nálezu, glosár ručne
  pokrytie osnovy (krok 4)     matica „heslo osnovy → sekcia → slová, ktorými sa to dá overiť“; stav hesla je len
                               plne · pripomenutie (jadro + odkaz na sekciu domova) · mimo (s dôvodom).
                               Po napísaní NOVEJ kapitoly sa prejdú staršie, ktoré na ňu odkazovali ako na celok:
                               odkaz sa spresní na sekciu a overí sa, že pripomenutie na mieste stačí
  doklady (krok 2 a 4)         každý riadok vlastných hesiel z kroku 2 má VLASTNÝ zdroj; čo zo zdroja nie je, je
                               označené ako odvodené alebo ako výpočet. Každé číslo, počet a príklad v texte je
                               v heslách z kroku 2 – čo tam nie je, vzniklo pri písaní a do textu nepatrí
  na konci                     stav v CLAUDE.md §8 · pozrieť kapitolu na šírku počítača aj mobilu · commit
Tento komentár pri písaní zmaž.
-->

## N.1 Východisko a mapa

Načo téma je (čo by bez nej v biológii človeka a na klinike nedávalo zmysel) a kde stojí na osi molekula → bunka →
dedičnosť → porucha → dôkaz a zásah. Čo z predošlých kapitol potrebuje (krátke pripomenutie + xref). Mapa kapitoly:
podľa čoho sa téma delí a na aké hlavné vetvy (pri > 3 vetvách aj vlastná SVG schéma mapy).

> [!JADRO]
> Hlavná myšlienka sekcie heslovite: **pojem** = …; príčina → činiteľ → následok. Najviac 40 slov, nič nové.

Krátke pripomenutie kmeňového mechanizmu z predošlej kapitoly (1–3 vety, vlastnými slovami) a odkaz domov:
[→ M.K Názov sekcie](MM_subor#sec-M-K).

<!-- nepovinné: hlavné vetvy kapitoly vedľa seba, ak sú rovnocenné a krátke (inak tabuľka alebo SVG mapa) -->
```cols
**Vetva A** – čo rieši a čím sa od ostatných líši.

---

**Vetva B** – …
```

## N.2 Mechanizmus

Úvodná veta: čo sekcia vysvetľuje a podľa čoho sa ďalej delí.

> [!JADRO]
> Jadro každej ďalšej sekcie – rovnako za jej úvodným textom (N.3 až N.6).

```chain
molekula alebo štruktúra → činiteľ (enzým, receptor, faktor) → dej v bunke → **merateľný následok (znak, fenotyp)**
```

> [!MECH]
> Kaskáda krok za krokom; každá šípka má činiteľa (CLAUDE.md §2.1). Pri každom kroku „prečo“.

> [!POZOR]
> Čo sa v tejto téme pletie (dva podobné pojmy, dva podobné deje) a podľa čoho sa to rozlíši.

<!-- Vlastná schéma: kotva = názov súboru, v texte [→ Obr. N.1](#fig-nazov). Každý nakreslený útvar má popis alebo legendu
     (čitateľ nesmie hádať, čo je čo) a symbol, ktorý text používa (α, Tm, d), je v schéme vyznačený.
     Hotovú schému porovnaj očami s obrázkami podkladu: aj kresba z faktov môže mať podobné rozloženie (kap. 8). -->
![Obr. N.1 — Titulok. Čo si má čitateľ na schéme všimnúť.](fig/fig-nazov.svg)

## N.3 Čo uvidíš a ako sa to dokáže

Úvodná veta: čo sa z mechanizmu dá vidieť (v mikroskope, v karyograme, na géli, v rodokmeni) a ako sa to v laboratóriu
dokáže alebo zmeria – a prečo práve tak.

> [!MORF]
> Čo vidno – v pevnom poradí (celok → detail) a pri každom znaku **prečo** (jadro sa farbí bázickým farbivom, lebo DNA je kyslá…).
> Položka, ktorá nič nehovorí, sa vynechá.

> [!LAB]
> Krátky údaj: metóda, čo meria, prah alebo norma s jednotkou.

![Obr. N.2 — Titulok. Čo hľadať.](img/subor.jpg "Autor · Wikimedia Commons · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:…")

<!-- nepovinné: riešený príklad (genetika, populačná genetika, štatistika) -->
> [!KVANT]
> **Zadanie:** … **Postup:** 1. … 2. … **Výsledok:** … **Prečo to tak vychádza:** …

## N.4 Slučka a bod zvratu

Úvodná veta: kde sa dej sám riadi alebo poháňa – kontrolný bod, spätná väzba, selekcia.

Kruh sa navzájom poháňa (⟳, Obr. N.x):

![Obr. N.x — Spätná väzba … .](fig/fig-kruh-….svg)

<!-- Schémy vždy ako vlastné SVG v chapters/fig/ (uzly v slučke, ⟳ v strede, bod zvratu vo farbe akcentu-2),
     nikdy ako textový blok ```diagram. -->

**Bod zvratu =** pomenovaný okamih, od ktorého sa kruh točí sám alebo sa zastaví; **čo sa stane, keď zlyhá:** …

## N.5 Klinika

Úvodná veta: kde sa s tým lekár stretne a čo z mechanizmu vysvetľuje príznaky, dedičnosť v rodine, vyšetrenie a liečbu.

> [!KLINIKA]
> Od génu k pacientovi (porucha → príznak) · od nálezu k príčine (čo znamená výsledok vyšetrenia) · čo z toho
> plynie pre poradenstvo, liečbu a prevenciu (CLAUDE.md §2.5).

> [!IMPORTANT]
> **[R] Revízia — názov**
> Kedysi… / Dnes… a prečo sa to zmenilo (nový model, nová nomenklatúra, nové poznanie).

| | Stav A {zel} | Stav B {fial} |
| --- | --- | --- |
| Mechanizmus | … | … |
| Čo uvidíš | … | … |
| Klinika | … | … |

## N.6 Súhrn a rýchle rozlíšenie

Úvodná veta: súhrn sleduje tú istú mapu ako N.1.

| Jednotka | Mechanizmus | Čo uvidíš | Ako sa dokáže | Príklad |
| --- | --- | --- | --- | --- |
| … | … | … | … | … |

## N.7 Otázky na zopakovanie

```quiz
? Otázka typu „prečo“, nie „vymenuj“?
= Odpoveď s mechanizmom a odkazom späť do textu. [→ N.2 Mechanizmus](#sec-N-2)
? Otázka, ktorá spája túto kapitolu s predošlou látkou?
= Odpoveď s odkazom do oboch kapitol.
? Prípad: dieťa s …, v rodine … – aký typ dedičnosti a prečo?
= Úvaha od nálezu späť k mechanizmu.
```

## N.8 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Autor A. a kol.: *Názov*, vydanie, mesto: vydavateľ, rok. ISBN …

**Databázy, odporúčania a prehľady**

- Autor A. et al.: Názov. *Časopis* rok;ročník:strany. [doi:…](https://doi.org/…)
- GeneReviews (NCBI Bookshelf): [Názov](https://www.ncbi.nlm.nih.gov/books/NBK…/)

**Obrázky**

Autor, licencia a odkaz na zdroj sú pri každom obrázku; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
