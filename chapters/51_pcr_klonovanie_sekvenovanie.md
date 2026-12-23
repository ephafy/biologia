---
num: 51
title: PCR, klonovanie a sekvenovanie DNA
part: Molekulové metódy a genetika v medicíne
crumb: PCR, klonovanie, sekvenovanie
eyebrow: Metódy · namnožiť a prečítať
standfirst: Kapitola stojí na konci osi knihy, pri dôkaze a zásahu: hľadaný úsek DNA je vo vzorke v pár molekulách. Kapitolu delí to, čo sa s úsekom robí: namnožiť ho v skúmavke (PCR a jej varianty), namnožiť v živej bunke (klonovanie), alebo prečítať poradie báz (sekvenovanie). Z RNA sa najprv robí cDNA.
deps: [→ 21.3 Predĺžiť: primer, smer 5′→3′ a korektúra](21_replikacia#sec-21-3) · [→ 4.3 Roztaviť a nájsť: denaturácia a hybridizácia](04_nukleove_kyseliny_geny#sec-4-3) · [→ 50.7 Spojiť a preniesť: rekombinantná DNA in vitro](50_hybridizacia_restrikcia#sec-50-7)
next: [→ 52 Fúzia buniek a monoklonálne protilátky](52_fuzia_monoklonalne)
reviewed: —
stupen: A
rozsah_dovod: audit snímok 23. 12.: referenčný gén pri qPCR (GAPDH) a vplyv skladovania vzorky – obsah snímok sa nevynecháva
---

## 51.1 Veľa kópií jedného úseku
<!-- rozsah: 160 -->

Hľadaný gén je vo vzorke v pár molekulách medzi ≈ 3 miliardami párov báz genómu; v takom množstve ho gél ani sekvenátor nezachytia, preto sa úsek najprv namnoží. Kapitolu delí to, čo sa s úsekom robí: v skúmavke ho namnoží termostabilná polymeráza v cykloch teploty (**PCR**, 51.2 a varianty v 51.4), v živej bunke ho namnoží baktéria s vektorom (**klonovanie**, 51.5) a z kópií sa prečíta poradie báz (**sekvenovanie**, 51.6). Polymerázy pracujú s DNA, preto sa z RNA najprv robí **cDNA** (51.3). Ďalšie úkony s DNA zhŕňa [→ 50.1](50_hybridizacia_restrikcia#sec-50-1), zásah do génov pacienta [→ 54.1 génová terapia](54_genova_terapia#sec-54-1) a [→ 55.1 CRISPR](55_crispr#sec-55-1).

> [!JADRO]
> Málo molekúl → treba kópie: **PCR** v skúmavke (cykly teploty, 2ⁿ) · **klonovanie** v bunke (vektor, klon) · **sekvenovanie** číta poradie báz; z RNA najprv **cDNA**.

PCR opakuje v skúmavke to, čo robí replikácia: polymeráza predĺži len hotový 3′ koniec primera, vždy v smere 5′→3′ ([→ 21.3 Predĺžiť](21_replikacia#sec-21-3)). Vlákna však rozpojí teplo, nie helikáza ([→ 4.3 denaturácia](04_nukleove_kyseliny_geny#sec-4-3)).

![Obr. 51.1 — Mapa kapitoly. Tri cesty od málo molekúl k výsledku: kópie v skúmavke, v baktérii a ich čítanie; cDNA spája RNA s oboma cestami množenia.](fig/fig-pcr-mapa.svg)

## 51.2 PCR: replikácia v skúmavke
<!-- rozsah: 520 -->

**Polymerázová reťazová reakcia** (*polymerase chain reaction*, PCR) zmnoží úsek ohraničený dvoma primermi tak, že ho v cykloch opakovane rozpojí a dosyntetizuje. Výklad ide od zložiek cez cyklus po rast a jeho koniec.

> [!JADRO]
> Matrica + 2 primery + dNTP + **Taq** → ≈ 95 °C rozpojí, ≈ 50–65 °C primery sa spárujú, 72 °C predlžovanie → každý cyklus ×2 → plató.

### 51.2.1 Čo zmes potrebuje

Zložky zodpovedajú požiadavkám replikácie a pridáva sa k nim odolnosť voči teplu.

- **Matrica** – DNA vzorky; stačí 1–100 ng.
- **Dva primery** – krátke chemicky syntetizované oligonukleotidy, každý komplementárny k inému vláknu na jednom okraji úseku. Navrhujú sa podľa známej sekvencie okrajov, takže PCR nájde len to, čo vieme hľadať.
- **dNTP** – stavebné kamene so štyrmi bázami.
- **Taq polymeráza** – DNA-polymeráza termofilnej baktérie *Thermus aquaticus*, ktorá vydrží opakované zahriatie.
- **Pufor** s horečnatou soľou (MgCl<sub>2</sub> alebo MgSO<sub>4</sub>).

Princíp vymyslel Kary Mullis roku 1983, zverejnil ho 1985 a roku 1993 zaň dostal Nobelovu cenu za chémiu. Prvú polymerázu zahriatie zničilo a po každom cykle sa pridávala nová; s Taq bežia cykly bez zásahu v **termocykléri**, prístroji, ktorý mení teplotu podľa programu.

> [!POCUT]
> Môžeš počuť, že reakčná zmes má zásadité pH. Pufor Tris-HCl mal v dvoch opísaných protokoloch pH 8,0 a 8,4; všeobecné pravidlo som v medzinárodných prameňoch nenašiel.

### 51.2.2 Cyklus troch teplôt

Každá teplota spustí iný krok, takže poradie teplôt je poradím deja.

1. **Denaturácia, ≈ 94–95 °C:** teplo rozpojí vodíkové väzby medzi bázami a dvojvlákno sa rozostúpi na dve matrice.
2. **Pripojenie primerov, zvyčajne ≈ 50–65 °C:** po ochladení sa primery spárujú so svojimi miestami. Presnú teplotu určuje T<sub>m</sub> primerov ([→ 4.3](04_nukleove_kyseliny_geny#sec-4-3)).
3. **Predlžovanie, 72 °C:** Taq pridáva dNTP na 3′ koniec primera podľa matrice.

Cyklus trvá niekoľko minút a opakuje sa 20–40-krát.

> [!POZOR]
> **Denaturácia nebeží pri 100 °C**, ale pri ≈ 94–95 °C. **Taq** (z *Thermus aquaticus*), nie „tag“ ani „tak“.

### 51.2.3 Produkt sa stáva matricou

Kópie pribúdajú geometricky, lebo každé nové vlákno je v ďalšom cykle matricou (⟳, Obr. 51.2). Z jednej molekuly sú po cykle dve, po n cykloch 2<sup>n</sup>, a tak z nej vzniknú miliardy kópií. Prvé nové vlákna začínajú pri primeri, ale končia až kdesi za úsekom. Keď je v ďalšom cykle matricou takéto vlákno, ktoré samo začína primerom, polymeráza od druhého primera skopíruje len po jeho začiatok. Dlhšie vlákna tak pribúdajú len z pôvodnej matrice, lineárne, úseky od primera po primer geometricky. Po pár cykloch preto prevládne jediný produkt presnej dĺžky, na géli jeden pás ([→ 50.3 elektroforéza](50_hybridizacia_restrikcia#sec-50-3)).

![Obr. 51.2 — Cyklus PCR ⟳. Tri teploty, z ktorých každá spustí jeden krok; nové vlákna sú matricami ďalšieho cyklu. Bod zvratu: plató.](fig/fig-kruh-pcr.svg)

**Bod zvratu = plató.** Po 30–40 cykloch sa zdvojenie spomalí: dochádzajú primery a dNTP, hromadia sa vedľajšie produkty, enzým slabne a produkt súťaží s primermi o matricu. Množstvo na konci reakcie preto prezradí, či úsek vo vzorke bol, nie koľko ho bolo; to sa meria počas exponenciálnej fázy ([→ 51.4.2](#sub-51-4-2)).

> [!KVANT]
> **Zadanie:** Vo vzorke je 10 kópií úseku. Koľko ich bude po 30 cykloch pri dokonalom zdvojení a koľko pri účinnosti 1,9?
> **Postup:** N = N<sub>0</sub> · 2<sup>n</sup> = 10 · 2<sup>30</sup> ≈ 1,1 · 10<sup>10</sup>; pri 1,9 je N = 10 · 1,9<sup>30</sup> ≈ 2,3 · 10<sup>9</sup>.
> **Výsledok:** o desatinu slabšie zdvojenie dá po 30 cykloch takmer 5-krát menej kópií.
> **Prečo:** chyba sa násobí v každom cykle; preto qPCR porovnáva vzorky len pri známej účinnosti.

> [!POCUT]
> Môžeš počuť, že PCR urobí z jednej molekuly miliardy kópií za niekoľko hodín; celkový čas behu som v medzinárodných prameňoch ako údaj nenašiel.

## 51.3 cDNA: gén prepísaný z mRNA
<!-- rozsah: 210 -->

**Komplementárna DNA (cDNA)** je DNA kópia zrelej mRNA; robí sa vždy, keď treba z RNA urobiť DNA – pre PCR, pre klonovanie aj pre výrobu ľudskej bielkoviny v baktérii.

> [!JADRO]
> mRNA → **reverzná transkriptáza** → 1. vlákno → DNA-polymeráza → **cDNA** bez intrónov a bez promótora; baktéria podľa nej bielkovinu vyrobí, podľa génu z genómu nie.

```chain
zrelá **mRNA** s poly(A) chvostom → oligo(dT) ju vychytá z bunky → **reverzná transkriptáza** prepíše RNA do 1. vlákna DNA → **DNA-polymeráza** doplní 2. vlákno → dvojvláknová **cDNA** bez intrónov → **expresný vektor** dodá promótor → baktéria vyrobí ľudskú bielkovinu
```

Reverzná transkriptáza je RNA-závislá DNA-polymeráza, ktorou si retrovírus prepisuje genóm do DNA ([→ 43.2 retrovírus](43_mobilna_dna#sec-43-2)); v skúmavke prepisuje mRNA bunky ([→ 22.4 úpravy mRNA](22_transkripcia#sec-22-4)). Nie je len vírusová: v baktériách ju majú retróny (s nekódujúcou RNA, ktorej časť prepíšu do DNA; bránia pred fágmi) a mobilné intróny skupiny II, v eukaryotoch retrotranspozón LINE ([→ 43.5](43_mobilna_dna#sec-43-5)) a telomeráza ([→ 21.5](21_replikacia#sec-21-5)).

Od génu v genóme sa cDNA líši dvoma vecami, ktoré plynú z úprav mRNA: nemá intróny, lebo sa vystrihli, a nemá promótor, lebo prepis začína až za ním. Bez intrónov je výhoda: baktéria intróny nevystrihuje, kvasinka cudzie zostrihuje neúčinne, a tak by z génu z genómu bielkovinu nevyrobili. Promótor dodá **expresný vektor**, plazmid, podľa ktorého baktéria, kvasinka alebo cicavčia bunka prepíše veľa mRNA. Ľudský inzulín z *Escherichia coli* bol prvou rekombinantnou bielkovinou v liečbe (FDA 1982) a nahradil zvierací ([→ 50.7 lieky](50_hybridizacia_restrikcia#sec-50-7)); prvé gény pre jeho reťazce A a B však roku 1979 syntetizovali chemicky, nie ako cDNA, a klonovali v pBR322.

**Syntéza génu in vitro** má dve cesty: celý gén dá reverzná transkripcia mRNA do cDNA, krátke úseky (primery, sondy) sa syntetizujú chemicky.

## 51.4 Varianty PCR: čo presne sa pýtame
<!-- rozsah: 400 -->

Základnú PCR menia tri nezávislé voľby: z čoho sa začína (DNA, alebo RNA), kedy a ako sa výsledok odčíta (na konci, počas reakcie, v oddieloch) a aké primery sa použijú. Voľby sa kombinujú, napríklad RT-qPCR.

> [!JADRO]
> **RT-PCR** začne od RNA · **qPCR** meria počas reakcie, výsledok Cq · **dPCR** počíta pozitívne oddiely · **ARMS** rozlíši alelu · **multiplex** dokáže viac cieľov naraz.

| Variant | Čo sa mení | Čo sa odčíta | Odpoveď | Príklad |
| --- | --- | --- | --- | --- |
| PCR | – | pás na géli po reakcii | je úsek vo vzorke? | baktéria vo vzorke |
| RT-PCR | najprv reverzná transkripcia | cDNA, potom ako PCR | je tam RNA, je gén prepisovaný? | SARS-CoV-2 |
| qPCR | fluorescencia v každom cykle | Cq | koľko – voči štandardu alebo kontrolnému génu | *BCR::ABL1* pri CML |
| dPCR | zmes v mnohých oddieloch | podiel pozitívnych oddielov | koľko kópií, bez kalibrácie | ctDNA |
| ARMS | 3′ koniec primera na variante | produkt len pri jednej alele | ktorá alela? | genotyp polymorfizmu jedného nukleotidu (SNP) |
| multiplex | viac párov primerov | viac produktov | viac cieľov v jednej skúmavke | dva vírusy |

### 51.4.1 Z RNA: RT-PCR

RT-PCR najprv prepíše RNA reverznou transkriptázou do cDNA (51.3) a tú potom množí; dokáže tak RNA vírus alebo to, či bunka gén prepisuje. Skratka RT znamená reverznú transkripciu, nie „real-time“ – meranie v reálnom čase je qPCR.

### 51.4.2 Koľko: qPCR a digitálna PCR

Kvantifikácia stojí na exponenciálnej fáze: čím viac matrice bolo na začiatku, tým skôr signál prekročí prah.

**qPCR** (kvantitatívna PCR v reálnom čase) sleduje množenie v každom cykle fluorescenciou – farbivom, ktoré sa viaže na každú dvojvláknovú DNA, alebo sondou, ktorá sa spáruje len s hľadanou sekvenciou. Sonda TaqMan nesie fluorescenčnú značku zhasnutú blízkym zhášačom (*quencher*); 5′-nukleázová aktivita Taq ju pri predlžovaní rozštiepi a uvoľnená značka zasvieti, signál je tak viazaný na cieľ. Výsledkom je **Cq** (aj Ct) – cyklus, v ktorom fluorescencia prekročí prah. Vzorka s Cq nižšou o 3 mala pri plnej účinnosti 2<sup>3</sup> = 8-krát viac východiskových kópií (Obr. 51.3). Výsledok je relatívny: porovnáva sa so štandardom alebo s **referenčným (kontrolným) génom**, napríklad *GAPDH* či *ACTB*, udržiavacím génom, ktorý bunka prepisuje stále. Ak je jeho mRNA vo všetkých vzorkách rovnako veľa, ΔCq (Cq cieľa − Cq referencie; ďalej ΔΔCq) vyrovná rôzne množstvo východiskovej RNA. Stálosť referencie sa overuje pre každé tkanivo; nestály gén zmenil výsledok v jednej práci asi desaťnásobne.

Výsledok ovplyvní aj **skladovanie vzorky**: RNA rozkladajú RNázy a rozložená RNA posúva Cq. RNA vírusu chrípky ostala stála pri −80 °C a −20 °C 56 dní, pri 4 °C 21 a pri 25 °C 7 dní, preto sa vzorky mrazia.

![Obr. 51.3 — Krivky qPCR. Tri vzorky s rôznym množstvom matrice prekročia prah v rôznom cykle (Cq); nižšia Cq = viac východiskovej DNA. Hore plató.](fig/fig-qpcr-krivka.svg)

**Digitálna PCR** (dPCR) rozdelí zmes do veľkého počtu oddielov tak, že v každom je 0, 1 alebo pár molekúl. Po cykloch oddiel buď svieti, alebo nie. Pretože niektoré oddiely nesú viac molekúl, absolútny počet kópií sa z podielu pozitívnych dopočíta štatisticky (Poissonovo rozdelenie), bez kalibračnej krivky. Je presnejšia ako qPCR, no zmeria menej cieľov naraz.

### 51.4.3 Ktorá alela a koľko cieľov: voľba primerov

Polymeráza predĺži len primer so spáreným 3′ koncom. Pri **alelovo špecifickej PCR (ARMS)** preto primer končí presne na mieste variantu: na alele s inou bázou ostane 3′ koniec nespárený a produkt nevznikne; ďalšia zámerná nezhoda blízko 3′ konca rozlíšenie zostrí. Takto sa lacno genotypizujú SNP. **Multiplexová PCR** dá do jednej skúmavky viac párov primerov a dokáže naraz viac cieľov, napríklad dva vírusy.

## 51.5 Klonovanie: kópie v živej bunke
<!-- rozsah: 380 -->

Pri klonovaní kopíruje DNA baktéria: vložka spojená s vektorom sa v nej replikuje spolu s ním a pri každom delení prejde do oboch dcérskych buniek.

> [!JADRO]
> Vložka + **vektor** → hostiteľ → **selekcia** → **klon** (bunky z jednej bunky) → veľa kópií alebo bielkovina. Vektor sa volí podľa veľkosti vložky; **knižnica** = súbor klonov.

Klonovanie odpovedá na štyri otázky: čo sa vloží, kam, do koho a ako sa vyberie, čo vzniklo. Vkladá sa izolovaná DNA – úsek genómu, produkt PCR alebo cDNA. Kam: reštrikčný enzým strihá palindrómové miesto vektora aj vložky a nechá lepivé konce (vlastnú DNA baktérie chráni metyláza, [→ 50.2](50_hybridizacia_restrikcia#sec-50-2)), ligáza ich spojí do rekombinantnej DNA ([→ 50.7](50_hybridizacia_restrikcia#sec-50-7)). Do koho: baktéria ju prijme transformáciou (v prírode aj konjugáciou či transdukciou, [→ 43.4](43_mobilna_dna#sec-43-4)), eukaryotická bunka napríklad elektroporáciou alebo pomocou Ca<sup>2+</sup>. Ako vybrať: selekcia antibiotikom ponechá bunky s vektorom a analýza overí, či nesú vložku (rezistencia, farba kolónie, sonda). Vybrané bunky sa nechajú vložku replikovať, prípadne podľa nej tvoriť bielkovinu.

Plazmidový vektor potrebuje tri časti: počiatok replikácie (ori), bez ktorého by sa vložka nemnožila, gén rezistencie na antibiotikum ako **selekčný marker** a miesto na vloženie. Takéto gény nesú v prírode R plazmidy a transpozóny ([→ 43.4](43_mobilna_dna#sec-43-4)); aj klasický pBR322 (4 363 bp), poskladaný z troch prirodzených plazmidov *E. coli*, nesie gény rezistencie na ampicilín a tetracyklín. Vložka v géne pre rezistenciu na tetracyklín ho preruší (inzerčná inaktivácia): bunka s vložkou rastie na ampicilíne, na tetracyklíne nie. Podobne sa rekombinanty rozlíšia farbou kolónií ([→ 50.7](50_hybridizacia_restrikcia#sec-50-7)).

Baktéria s plazmidom sa delí a vytvorí kolóniu; všetky jej bunky pochádzajú z jednej, nesú tú istú vložku a tvoria **klon**. Mnohonásobné skopírovanie úseku sa nazýva **amplifikácia**.

> [!POZOR]
> **Antibiotikum plazmid nezmnoží**, len vyberie bunky, ktoré ho majú (selekcia); kópie robí replikácia. Baktéria sa nedelí mitózou ([→ 1.3](01_bunka#sec-1-3)).

> [!POCUT]
> Môžeš počuť, že klon baktérií dosiahne ≈ 10<sup>9</sup>–10<sup>10</sup> buniek v 1 ml; v medzinárodných prameňoch som to nedoložil.

### 51.5.1 Vektor podľa veľkosti vložky

Vektory sa líšia hlavne tým, koľko cudzej DNA unesú; plazmidy dlhšie vložky prestavujú alebo strácajú.

| Vektor | Hostiteľ | Vložka |
| --- | --- | --- |
| plazmid | baktéria | do ≈ 10 kb |
| fág λ | *E. coli* | ≈ 15–18 kb |
| kozmid (plazmid s miestom *cos* fágu λ) | *E. coli* | do ≈ 44 kb |
| BAC (umelý chromozóm z plazmidu F) | *E. coli* | 300 kb a viac |
| YAC (kvasinkový umelý chromozóm) | kvasinka | ≈ 600, osobitné až 1 400 kb |

Vektorom môže byť aj vírus; vírusové vektory génovej terapie opisuje [→ 54.3](54_genova_terapia#sec-54-3).

### 51.5.2 Knižnica: celý genóm, alebo len prepísané gény

**Knižnica** je súbor klonov, ktorý v ideálnom prípade nesie aspoň raz každú sekvenciu východiskového materiálu; delí sa podľa toho, z čoho vznikla.

- **Genómová knižnica** – DNA sa čiastočne naštiepi reštrikčným enzýmom na kúsky, ktorých veľkosť určí vektor: ≈ 15–44 kb do fága λ alebo kozmidu, stovky kb do BAC alebo YAC. Nesie gény, intróny aj nekódujúcu DNA a je rovnaká z ktorejkoľvek bunky.
- **cDNA knižnica** – z mRNA jedného tkaniva, typu bunky alebo štádia vývinu; nesie len prepisované gény, preto je pre pečeň iná ako pre mozog.

Hľadaný klon sa v knižnici nájde sondou ([→ 50.4 sonda](50_hybridizacia_restrikcia#sec-50-4)).

## 51.6 Sekvenovanie: prečítať poradie báz
<!-- rozsah: 420 -->

Sekvenovanie určí poradie nukleotidov; metódy sa líšia tým, koľko molekúl čítajú naraz a aké dlhé úseky: Sanger jeden úsek do ≈ 1 000 báz, sekvenovanie novej generácie milióny krátkych naraz, dlhé čítania jednotlivé molekuly s desiatkami kb.

> [!JADRO]
> **Sanger**: ddNTP bez 3′-OH zastaví reťazec → fragmenty podľa dĺžky → farba = báza. **NGS**: milióny klastrov paralelne → panel, exóm (≈ 1–2 %), genóm.

### 51.6.1 Sanger: reťazec zastavený na známej báze

Sangerova metóda využíva, že polymeráza potrebuje na pripojenie ďalšieho nukleotidu 3′-OH skupinu.

> [!MECH]
> Na matricu sa pripojí primer a polymeráza predlžuje nové vlákno z dNTP. V zmesi je aj menší podiel **dideoxynukleotidov (ddNTP)**, analógov dNTP bez 3′-OH. Keď polymeráza zabuduje ddNTP, ďalší nukleotid sa nemá na čo naviazať a reťazec skončí. Kde sa to stane, je náhoda, a tak vznikne súbor fragmentov každej dĺžky, z ktorých každý končí známou bázou. Každý zo štyroch ddNTP nesie inú fluorescenčnú farbu, stačí preto jedna skúmavka. Kapilárna elektroforéza fragmenty zoradí podľa dĺžky a detektor číta farby od najkratšieho – to je poradie báz nového vlákna, komplementárneho k matrici (Obr. 51.4).

![Obr. 51.4 — Sangerovo sekvenovanie. ddNTP ukončí reťazec na náhodnom mieste; fragmenty zoradené podľa dĺžky dajú poradie báz nového vlákna.](fig/fig-sanger.svg)

Metódu zverejnil Frederick Sanger roku 1977 súčasne s chemickou metódou Maxama a Gilberta (Sanger a Gilbert: Nobelova cena 1980). Fluorescenčné ddNTP (1986) umožnili automatizáciu a čítanie sa predĺžilo zo 100–300 báz na ≈ 1 000 bp v reakcii.

> [!POZOR]
> **ddNTP nie sú antagonisti dNTP**, ale ich štruktúrne analógy: polymeráza ich zabuduje rovnako, len za nimi už nepokračuje.

### 51.6.2 Novej generácie: milióny čítaní naraz

**Sekvenovanie novej generácie** (NGS) číta naraz milióny rôznych molekúl. Pri platforme Illumina sa každý kúsok DNA na povrchu namnoží (mostíková amplifikácia) na klaster ≈ 1 000 rovnakých kópií. V každom cykle polymeráza vo všetkých klastroch paralelne pridá jeden nukleotid s reverzibilným terminátorom a farbou podľa bázy; kamera farbu zaznamená, terminátor sa odštiepi a cyklus sa opakuje. **Dlhé čítania** (PacBio, Oxford Nanopore – báza sa číta pri prechode molekuly pórom) čítajú desiatky kb naraz a zachytia štruktúrne varianty aj opakovania, ktoré krátke čítania na referenčný genóm jednoznačne nepriložia. Pri **pokrytí** 30× sa každé miesto prečíta priemerne 30-krát; preto NGS zachytí lepšie ako Sanger aj variant, ktorý nesie len menšina molekúl.

> [!IMPORTANT]
> **[R] Revízia — kedy bol ľudský genóm celý**
> Kedysi sa sekvencia Projektu ľudského genómu (1990–2003) brala ako hotový genóm. Dnes vieme, že v nej chýbalo ≈ 8 % – centroméry a krátke ramená akrocentrických chromozómov. Bez medzier ich doplnil až T2T-CHM13 (2022; 3,055 mld. bp, všetky chromozómy okrem Y).

### 51.6.3 Koľko genómu čítať: panel, exóm, genóm

Klinické sekvenovanie sa delí podľa toho, akú časť genómu číta.

- **Panel** – vybrané gény jednej skupiny chorôb.
- **Exóm** – všetky exóny, ≈ 1–2 % genómu; varianty v intrónoch a regulačných oblastiach minie.
- **Genóm** – celá DNA vrátane nekódujúcej.

Celogenómové asociačné štúdie (GWAS) porovnávajú varianty chorých a zdravých ([→ 20.9](20_variabilita_statistika#sec-20-9)).

> [!KLINIKA]
> **Dieťa bez diagnózy.** V metaanalýze detí s podozrením na genetickú chorobu našlo príčinu sekvenovanie genómu u 41 %, exómu u 36 % a mikročip ([→ 50.6](50_hybridizacia_restrikcia#sec-50-6)) u 10 %; v iných súboroch 18–42 %. Pri negatívnom paneli preto nasleduje exóm alebo genóm.

## 51.7 Klinika: od vzorky k výsledku
<!-- rozsah: 230 -->

Lekár sa s metódami kapitoly stretne ako s odpoveďou na štyri otázky: je to tam, koľko, ktorý variant a čia je vzorka.

> [!JADRO]
> Je tam? → PCR, RT-PCR · Koľko? → qPCR, dPCR · Ktorý variant? → ARMS, Sanger, NGS · Kto? → STR. Citlivosť na pár molekúl = aj riziko kontaminácie.

```fork
Je tam? | vírusy (HPV, HIV, HSV, CMV, SARS-CoV-2) a baktérie; rýchly výsledok ušetrí zbytočné antibiotiká
Koľko? | vírusová záťaž, zvyšková leukémia (*BCR::ABL1*), cirkulujúca nádorová DNA (ctDNA)
Ktorý variant? | bodová mutácia génu či onkogénu, fúzny gén nádoru, nosič recesívnej choroby (heterozygot), plod pri prenatálnej diagnostike ([→ 53.5](53_metody_prenatalna_dg#sec-53-5)), pohlavie embrya podľa *SRY* pri chorobe viazanej na X
Kto? | odtlačok DNA zo STR ([→ 50.5](50_hybridizacia_restrikcia#sec-50-5)): forenzika, rodičovstvo, príbuznosť, frekvencie alel v populácii, prehistorická DNA z kostí
```

Vo výskume dá PCR kópie na reštrikčnú analýzu, sekvenovanie a klonovanie a cielene mení sekvenciu (mutagenéza in vitro). Množí aj prehistorickú DNA z archeologických kostí, hoci je rozlámaná a poškodená, a pomáha overiť rodokmene.

> [!KLINIKA]
> **Zvyšková leukémia.** Pri CML s fúziou *BCR::ABL1* ([→ 40.5 fúzny gén](40_chromozomove_aberacie#sec-40-5)) sa liečba sleduje kvantitatívnou PCR: zachytí jednu leukemickú bunku zo 100 000 (10<sup>−5</sup>), pri fúznych transkriptoch až ≈ 10<sup>−6</sup>. Stúpajúca hladina ohlási relaps.

> [!KLINIKA]
> **Covid-19.** Hlavnou diagnostickou metódou bola RT-PCR z horných dýchacích ciest; nízka Cq znamená veľa vírusovej RNA. Ak je RNA veľmi málo, negatívny výsledok infekciu spoľahlivo nevylúči – pár molekúl sa do reakcie náhodne nemusí dostať.

> [!POZOR]
> **Falošne pozitívna PCR.** Citlivosť, ktorá zachytí pár molekúl, zachytí aj kontamináciu – stopu z predošlej reakcie. PCR sa preto pripravuje v oddelenom priestore a s produktom sa pracuje inde.

## 51.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 80 -->

Súhrn sleduje mapu z 51.1: kde kópie vznikajú, čo rozhoduje o výsledku a kde ho lekár použije.

| | PCR {zel} | Klonovanie {fial} | Sanger {ruz} | NGS {tyrk} |
| --- | --- | --- | --- | --- |
| Kópie robí | Taq v skúmavke | baktéria | polymeráza v skúmavke | klastre na povrchu |
| Rozhoduje | primery, teploty | vektor, selekcia | ddNTP | paralelné čítanie |
| Výsledok | úsek medzi primermi | klon, bielkovina | do ≈ 1 000 báz | panel, exóm, genóm |
| Klinika | infekcia, MRD (zvyšková choroba) | inzulín | overenie variantu | dieťa bez diagnózy |

## 51.9 Otázky na zopakovanie

```quiz
? Prečo PCR potrebuje polymerázu z termofilnej baktérie, hoci bunka si vystačí s obyčajnou?
= Pri PCR rozpája vlákna teplo ≈ 94–95 °C v každom cykle, nie helikáza; bežná polymeráza by sa zničila a musela by sa dopĺňať. Taq z *Thermus aquaticus* zahriatie vydrží, cykly bežia bez zásahu. [→ 51.2.2](#sub-51-2-2)
? Prečo PCR aj replikácia potrebujú primer, a čo z toho plynie pre to, čo PCR dokáže nájsť?
= DNA-polymeráza vie len predĺžiť existujúci 3′ koniec v smere 5′→3′ ([→ 21.3](21_replikacia#sec-21-3)). Primery sa navrhujú podľa známej sekvencie okrajov úseku, takže PCR nájde len to, čo vieme hľadať. [→ 51.2.1](#sub-51-2-1)
? Prečo po 30 cykloch tvorí väčšinu produktu úsek presne od primera po primer?
= Nové vlákna sú matricami ďalšieho cyklu; vlákna syntetizované podľa nich končia pri druhom primeri, a tie pribúdajú geometricky, kým dlhšie len lineárne. [→ 51.2.3](#sub-51-2-3)
@ fig-kruh-pcr
? Prečo sa ľudská bielkovina v baktérii vyrába podľa cDNA, a nie podľa génu z genómu?
= Gén z genómu má intróny a baktéria ich nevystrihne; cDNA vznikla zo zrelej mRNA a intróny nemá ([→ 22.4](22_transkripcia#sec-22-4)). Promótor jej dodá expresný vektor. [→ 51.3](#sec-51-3)
? Vzorka A dosiahne prah v 22. cykle, vzorka B v 25. cykle. Ktorá mala viac matrice a koľkokrát?
= A, lebo signál prekročila skôr; pri plnej účinnosti 2<sup>3</sup> = 8-krát viac. Platí to len v exponenciálnej fáze, v plató sa množstvá vyrovnajú. [→ 51.4.2](#sub-51-4-2)
@ fig-qpcr-krivka
? Prečo ddNTP zastaví rast reťazca, a prečo potom vzniknú fragmenty všetkých dĺžok?
= Chýba mu 3′-OH, na ktorý by sa pripojil ďalší nukleotid. ddNTP je v zmesi menej ako dNTP, zabuduje sa na náhodnom mieste, a tak každá dĺžka končí známou bázou. [→ 51.6.1](#sub-51-6-1)
@ fig-sanger
? Prípad: dvojročné dieťa s oneskoreným vývinom, panel génov aj mikročip sú negatívne. Čo ďalej a prečo môže príčinu minúť aj exóm?
= Exóm alebo genóm. Exóm číta len exóny (≈ 1–2 % genómu), variant v intróne alebo regulačnej oblasti zachytí len genóm. [→ 51.6.3](#sub-51-6-3)
? Prípad: pacient s CML je po roku liečby v remisii, krvný obraz aj karyotyp drene sú v norme. Prečo sa ďalej sleduje kvantitatívna PCR *BCR::ABL1*?
= Fúzny gén ([→ 40.5](40_chromozomove_aberacie#sec-40-5)) je znakom leukemických buniek; kvantitatívna PCR zachytí jednu bunku zo 100 000 a stúpajúca hladina ohlási relaps. [→ 51.7](#sec-51-7)
```

## 51.10 Zdroje

**Učebnice (kontrola faktov)**

- Alberts B. a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002 – Isolating, Cloning, and Sequencing DNA. [NCBI Bookshelf NBK26837](https://www.ncbi.nlm.nih.gov/books/NBK26837/)
- Brown T. A.: *Genomes*, 2. vyd., Oxford: Wiley-Liss, 2002 – kap. 4. [NCBI Bookshelf NBK21129](https://www.ncbi.nlm.nih.gov/books/NBK21129/)
- Cooper G. M.: *The Cell: A Molecular Approach*, 2. vyd., Sunderland: Sinauer Associates, 2000 – Vectors for Recombinant DNA. [NCBI Bookshelf NBK9950](https://www.ncbi.nlm.nih.gov/books/NBK9950/)
- Anaya J.-M. a kol. (ed.): *Autoimmunity: From Bench to Bedside*, Bogotá: El Rosario University Press, 2013 – Cell-based DNA cloning; Fundamentals of sequencing platforms. [NBK459462](https://www.ncbi.nlm.nih.gov/books/NBK459462/), [NBK459463](https://www.ncbi.nlm.nih.gov/books/NBK459463/)
- Langerak A. W. (ed.): *Immunogenetics: Methods and Protocols*, 2022. [NBK586968](https://www.ncbi.nlm.nih.gov/books/NBK586968/)

**Databázy, odporúčania a prehľady**

- StatPearls: Polymerase Chain Reaction (PCR), 2025. [NBK589663](https://www.ncbi.nlm.nih.gov/books/NBK589663/)
- StatPearls: Alpha Thalassemia. [NBK587402](https://www.ncbi.nlm.nih.gov/books/NBK587402/)
- *The EBMT Handbook*, 2024 – Minimal residual disease. [NBK608284](https://www.ncbi.nlm.nih.gov/books/NBK608284/)
- MedlinePlus Genetics: [What are whole exome sequencing and whole genome sequencing?](https://medlineplus.gov/genetics/understanding/testing/sequencing/)
- NHGRI: [DNA Sequencing Fact Sheet](https://www.genome.gov/about-genomics/fact-sheets/DNA-Sequencing-Fact-Sheet); [The Human Genome Project](https://www.genome.gov/human-genome-project); [Talking Glossary – Exome](https://www.genome.gov/genetics-glossary/Exome)
- *The NCBI Handbook*, 2. vyd., 2013 – Glossary. [NBK470040](https://www.ncbi.nlm.nih.gov/books/NBK470040/)
- Nobelova nadácia: [Kary B. Mullis – Facts](https://www.nobelprize.org/prizes/chemistry/1993/mullis/facts/) a Nobel Lecture; [The Nobel Prize in Chemistry 1980](https://www.nobelprize.org/prizes/chemistry/1980/summary/)
- PCR – protokoly a história (abstrakty): Yoshihara a kol. 2026, PMID 42391893; Zakirova a kol. 2026, PMID 41582924; Singh a kol. 2025, PMID 40699945; Abid a kol. 2021, PMID 33388295; Indrajaya 2011, PMID 21979279; Weng, Liu 2022, PMID 35234400; Khadka, Gyawali 2020, PMID 34158442; Tamaki 1997, PMID 9436361
- Referenčný gén a skladovanie vzorky (abstrakty): Jóźwik M a kol. 2025, PMID 40943534; Nogueira JD a kol. 2026, PMID 42909732; Oubaqui FE a kol. 2026, PMID 42801429; Ilina A a kol., bioRxiv 2026 (preprint), doi:10.64898/2026.10.07.756185; Birerdinc A a kol. 2012, PMID 22642115; Stern-Straeter J a kol. 2009, PMID 19573231; Fleige S a kol. 2006, PMID 16900335; Granados A a kol. 2017, PMID 28572040; Katayama ES a kol. 2025, PMID 40926836; Fabre AL a kol. 2014, PMID 23860045.
- qPCR, dPCR, ARMS, multiplex (abstrakty): Kutyavin 2010, PMID 19969535; Han, Lewis 2024, PMID 38775465; Algarra-Tavera a kol. 2026, PMID 42938247; Trouchet a kol. 2025, PMID 40686367; Yang a kol. 2023, PMID 36511172; Jet a kol. 2025, PMID 40644347; Guo a kol. 2025, PMID 40421167; Alqosaibi a kol. 2026, PMID 42142182; Mas-Carrió a kol. 2025, PMID 40124602; West a kol. 2026, PMID 41538379; Huang a kol. 2025, PMID 40720899; Demuth a kol. 2022, PMID 35476400; Scobie a kol. 1996, PMID 16696104
- Klinika (abstrakty): Arevalo-Rodriguez a kol.: *Cochrane Database Syst Rev* 2024, PMID 39400904; Saisaard, Owattanapanich: *Clin Chem Lab Med* 2025, PMID 39167824; Suver Stević a kol. 2026, PMID 42510079; Limón a kol.: *Leukemia* 1995, PMID 7723401; Ghossein, Bhattacharya 2000, PMID 10959054; Horodyska a kol. 2026, PMID 42794612; Gristina a kol. 2026, PMID 43106883; Gumusoglu-Acar a kol. 2026, PMID 42534128; Ma a kol. 2026, PMID 42791745; Zuniga a kol. 2026, PMID 42510849; Gallardo a kol. 2026, PMID 42021994; Imran a kol. 2026, PMID 42877865; Ibrahim a kol. 2026, PMID 43160895
- Rekombinantný inzulín a expresia (abstrakty): Goeddel a kol.: *PNAS* 1979, PMID 85300; Lin a kol. 2021, PMID 34387324; İncir, Kaplan: *Biotechnol Appl Biochem* 2025, PMID 39245907; Alves a kol. 2017, PMID 28478279; Evens 2016, PMID 26475480
- Reverzná transkripcia mimo retrovírusov (abstrakty): Wang a kol.: *Nat Microbiol* 2022, PMID 35982312; Nakamura a kol.: *PLoS Biol* 2025, PMID 41129495; White, Lambowitz: *PLoS Genet* 2012, PMID 22359518; Lambowitz, Belfort: *Microbiol Spectr* 2015, PMID 26104554
- Gény rezistencie na mobilných elementoch (abstrakty): Hossain a kol.: *Antibiotics* 2026, PMID 42041381; Wen a kol.: *Adv Sci* 2026, PMID 43128209
- Sekvenovanie (abstrakty): Ramírez Rojas a kol. 2024, PMID 38295293; Hu a kol. 2021, PMID 33745759; Geiger a kol. 2026, PMID 42541630; Eveleigh a kol. 2026, PMID 41952156; Nurk a kol.: *Science* 2022, PMID 35357919; Zheng a kol. 2026, PMID 42845716; Kudipudi a kol. 2026, PMID 42573472; van Delft a kol. 2025, PMID 41727309
- Exóm a genóm v diagnostike (abstrakty): Perenthaler a kol.: *Front Cell Neurosci* 2019, PMID 31417368; Clark a kol.: *NPJ Genom Med* 2018, PMID 30002876; Theodosiou a kol. 2026, PMID 42650056; Li a kol. 2026, PMID 42160220; Rojas-Restrepo a kol. 2021, PMID 34975878
- GWAS: Marees A. T. a kol.: *Int J Methods Psychiatr Res* 2018;27:e1608

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
