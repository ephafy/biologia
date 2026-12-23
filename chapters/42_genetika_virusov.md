---
num: 42
title: Genetika vírusov
part: Genetika vírusov a baktérií
crumb: Genetika vírusov
eyebrow: Genetika vírusov a baktérií · vírusy
standfirst: Vírus je genóm v bielkovinovom obale, ktorý sa množí len v cudzej bunke. Kapitola ide po jeho ceste – z čoho je virión a aký nesie genóm, ako ho bunka namnoží, čo sa pritom stane s bunkou a ako sa genóm vírusu mení mutáciou, rekombináciou a reasortmentom. Na osi knihy stojí pri molekule a bunke a vedie k poruche a zásahu: tropizmus, latencia, únik pred imunitou a rezistencia na lieky.
deps: [→ 10.3 Endozóm: náklad triedi kyslosť](10_endocytoza_lyzozomy#sec-10-3) · [→ 21.3 Predĺžiť: primer, smer 5′→3′ a korektúra](21_replikacia#sec-21-3) · [→ 23.4 Ribozóm: začať, predĺžiť, skončiť](23_translacia#sec-23-4)
next: [→ 43 Provírus, lyzogénia a prenos génov u baktérií](43_mobilna_dna)
reviewed: —
stupen: B
rozsah_dovod: pokrytie podkladu – stavba viriónu s tabuľkou symetrií, sedem tried genómu a promótory, domov reprodukčného cyklu (štyri cesty vstupu, vnímavosť a permisivita), päť osudov bunky s lytickým a cytopatickým efektom, mutácie, rekombinácia a reasortment; nepotvrdené heslá ako Môžeš počuť; audit snímok 23. 12. (koronavírus, neuraminidáza, stavba fága T4, gény R17 a HSV-1)
---

## 42.1 Vírus: informácia, ktorá potrebuje bunku
<!-- rozsah: 120 -->

Vírus je malý **obligátny vnútrobunkový parazit**: genóm z DNA alebo z RNA v obale z bielkovín, ktoré si sám kóduje; prepis, preklad a energiu mu dá až hostiteľská bunka. Mimo bunky existuje ako **virión**, častica, ktorá prenesie genóm do ďalšej bunky. Vírusy nakazia živočíchy, rastliny, huby (**mykovírusy**) aj baktérie (**bakteriofágy**); čeľaď býva viazaná na jednu skupinu hostiteľov. Kapitola ide po ceste vírusu: virión a genóm → cyklus v bunke → osud bunky → zmena genómu v populácii ([→ Obr. 42.1](#fig-virus-mapa)).

> [!JADRO]
> **Vírus** = genóm + bielkovinový obal, bez vlastného metabolizmu. **Virión** prenáša genóm, bunka ho namnoží.

![Obr. 42.1 — Mapa kapitoly. Virión a jeho genóm určujú cyklus v bunke; z cyklu plynie osud bunky aj zmena genómu vírusu v populácii.](fig/fig-virus-mapa.svg)

> [!POCUT]
> Môžeš počuť delenie podľa hostiteľa na **fytotropné** (rastlinné) a **zootropné** (živočíšne) vírusy. Skupiny hostiteľov sú doložené, tieto dva názvy sme v prameňoch nenašli.

## 42.2 Virión: genóm, kapsida, obal
<!-- rozsah: 270 -->

Virión má vrstvy od stredu von a každá má inú úlohu: genóm nesie informáciu, kapsida ho chráni a pripája na bunku, obal (ak je) splynie s membránou.

> [!JADRO]
> Genóm + **kapsida** z kapsomér = **nukleokapsida**; symetria helikálna alebo ikosaedrická. **Obal** = membrána hostiteľa + vírusové glykoproteíny (hostiteľ, antigény).

**Kapsida** z **kapsomér** (tie z **protomérov**) tvorí s genómom **nukleokapsidu**; delí sa podľa toho, ako sa podjednotky usporiadajú (symetria):

| Symetria | Usporiadanie | Príklady (obalený: áno/nie) |
| --- | --- | --- |
| **helikálna** | špirála okolo nukleovej kyseliny | vírus tabakovej mozaiky (nie), paramyxovírusy (áno) |
| **ikosaedrická** | mnohosten: 20 trojuholníkových stien, 12 vrcholov | papilomavírus – 72 kapsomér (nie); herpesvírus – 162 kapsomér (áno) |
| kombinovaná | ikosaedrická hlavička, chvost helikálnej symetrie | fágy s chvostom, napr. T4 (nie) |

Kapsida chráni genóm pred nukleázami a viaže virión na receptor. Tvorí ju veľa kópií niekoľkých bielkovín, preto stačí málo génov (kvartérna štruktúra, [→ 3.2](03_bielkoviny_glycidy#sec-3-2)).

> [!MECH]
> **Skladanie kapsidy.** *Samovoľné:* vírus tabakovej mozaiky sa poskladá z oddelenej bielkoviny a RNA; dĺžku tyčinky určí RNA. *Asistované:* hlavička niektorých fágov rastie na dočasnom lešení z inej bielkoviny, ktoré v hotovej častici chýba – rozložená sa preto sama nezloží.

**Obal** je lipidová dvojvrstva z membrány hostiteľskej bunky, ktorou virión pučal. Vírusové **glykoproteíny** v ňom (peploméry) určujú, ktoré bunky vírus nakazí, a sú hlavnými antigénmi, proti ktorým vznikajú protilátky. Pod obalom býva vrstva **matrixovej bielkoviny** (M1 chrípky, VP40 eboly), ktorá sa viaže na vnútornú stranu membrány a obal tvaruje.

**Koronavírus** je obalený vírus s (+) RNA ≈ 30 kb, najdlhším genómom RNA vírusov. Hroty S (angl. *spike*) trčia z obalu ako koruna a viažu receptor – pri SARS-CoV-2 **ACE2**. V obale sedia M, najhojnejšia bielkovina, a E; N balí RNA do helikálnej nukleokapsidy a pri pučaní sa naviaže na M ([→ 42.4.3](#sub-42-4-3)).

> [!MORF]
> V elektrónovom mikroskope po negatívnom farbení vidno kapsoméry. Veľkosť siaha od 17 nm (cirkovírus) cez 80–120 nm (chrípka, guľatá aj vláknitá) po ≈ 500 nm (kapsida mimivírusu).

![Obr. 42.2 — Adenovírus pod elektrónovým mikroskopom po negatívnom farbení. Ikosaedrické virióny; na členitom povrchu vidno kapsoméry.](img/adenovirus-tem.jpg "CDC/Dr. G. William Gary, Jr. · Wikimedia Commons (CDC PHIL 237) · public domain | https://commons.wikimedia.org/wiki/File:Adenovirus_transmission_electron_micrograph_B82-0142_lores.jpg")

Kombinovanú symetriu má **bakteriofág T4** (hostiteľ *E. coli*); každá časť slúži inému kroku infekcie:

- hlavička – predĺžený ikosaéder ≈ 120 × 86 nm s dvojvláknovou DNA ≈ 170 kb;
- krčok s límcom a fúzikmi, ktoré pri zostavení pridržia dlhé vlákna;
- chvost – dutá trubica v **kontraktilnej pošve**;
- šesťboká **bazálna doštička** s ihlou a s dlhými a krátkymi **chvostovými vláknami**: dlhé rozpoznajú baktériu, krátke ju ukotvia ([→ 42.4.1](#sub-42-4-1)).

## 42.3 Genóm: štyri kritériá a sedem tried
<!-- rozsah: 300 -->

Genóm vírusu sa opisuje štyrmi nezávislými kritériami: nukleová kyselina (DNA, RNA), vlákna (ss, ds), tvar (lineárny, kruhový) a celistvosť (jedna molekula alebo **segmenty**). Jednovláknová RNA má aj polaritu: **(+) RNA** slúži hneď ako mRNA, preto je izolovaná RNA z viriónu infekčná; **(−) RNA** je k mRNA komplementárna, bunka ju prepísať nevie a virión nesie vlastnú transkriptázu. Kruhovú jednovláknovú RNA majú vírus hepatitídy D (kopíruje ju RNA-polymeráza II bunky) a viroidy rastlín, ktoré nekódujú bielkovinu.

> [!JADRO]
> DNA/RNA · ss/ds · lineárny/kruhový · celý/segmenty. **Baltimore**: sedem tried podľa cesty k mRNA. Málo génov: **ranné** regulačné, **neskoré** štruktúrne.

**Baltimorova klasifikácia** (D. Baltimore, Nobelova cena 1975) sa pýta, ako vírus získa mRNA; z odpovede plynie, aký enzým musí niesť a kde sa môže množiť.

| Trieda | Genóm | Cesta k mRNA | Príklady (obalený: áno/nie) |
| --- | --- | --- | --- |
| I | dsDNA | enzýmy bunky v jadre (poxvírusy vlastné, v cytoplazme) | herpesvírusy (áno); adenovírus, papilomavírus, SV40 (nie) |
| II | ssDNA | enzýmy bunky | parvovírus B19 (nie) |
| III | dsRNA, segmenty | polymeráza z viriónu | rotavírus, reovírus (nie) |
| IV | ssRNA(+) | genóm je mRNA | poliovírus, vírus hepatitídy A (nie); koronavírusy (áno) |
| V | ssRNA(−) | transkriptáza z viriónu | chrípka, besnota, ebola (áno) |
| VI | ssRNA(+) | reverzná transkripcia → provírus | HIV (áno) |
| VII | čiastočne dvojvláknová DNA | RNA → reverzne DNA | vírus hepatitídy B (áno) |

Počet génov (cistrónov) rastie s genómom: RNA fág R17 má tri – maturačnú bielkovinu, ktorá viaže pilus baktérie (adsorpcia), plášťovú bielkovinu a replikázu; herpesvírus HSV-1 má na dvojvláknovej DNA ≈ 152 kb viac ako 80 génov. Kruhová DNA polyómavírusov a papilomavírusov (≈ 5–8 kb) dá 2–3 štruktúrne a 5–6 neštruktúrnych bielkovín. Kedy sa gén prepíše, určujú regulačné úseky genómu – **promótory**. Gény sa preto delia podľa času: **ranné** kódujú regulačné bielkoviny a enzýmy replikácie (papilomavírus E1–E7), **neskoré** štruktúrne (L1, L2). Polyómavírusy majú promótory ranných a neskorých génov na opačných vláknach DNA. Pikornavírus má jediný čítací rámec: polyproteín s ≈ 2000 aminokyselinami rozstrihajú vírusové proteázy. Adenovírusová DNA má na oboch koncoch kovalentne naviazanú koncovú bielkovinu.

> [!POZOR]
> Meno nehovorí o genóme: vírus hepatitídy A je RNA pikornavírus, vírus hepatitídy B obalený DNA hepadnavírus.

## 42.4 Reprodukčný cyklus: od receptora po nové virióny
<!-- rozsah: 610 -->

Cyklus sa delí podľa toho, čo sa deje s genómom: dostane sa do bunky (adsorpcia, prienik, obnaženie), namnoží sa (reprodukcia), zabalí sa (morfogenéza) a odíde (uvoľnenie).

> [!JADRO]
> Receptor rozhodne, či cyklus začne. Bunka dá ribozómy, vírus riadi. Obal rozhodne o výstupe: lýza, alebo pučanie.

```chain
antireceptor (bielkovina viriónu) → **receptor** → **prienik**: fúzia, endocytóza alebo pór → **obnaženie** → **ranné** bielkoviny → **replikácia** genómu → **neskoré** bielkoviny → **zostavenie** → **uvoľnenie**: lýza alebo pučanie
```

### 42.4.1 Vstup: receptor rozhodne, ktoré bunky

**Receptor** je molekula na povrchu bunky, ktorú vírus využije na prichytenie. Vírus sa naň pripojí bielkovinou povrchu, **antireceptorom**; pripojenie nepotrebuje energiu, prienik áno. Bunka bez receptora sa nenakazí, preto receptory určujú **tropizmus** – ktoré bunky vírus napadne (poliovírus ničí nervové bunky, ktoré nesú receptor CD155). Do cytoplazmy vedú štyri cesty:

- **fúzia s plazmatickou membránou** – HIV sa viaže na CD4 a koreceptor CCR5 alebo CXCR4 a jeho obal splynie s membránou;
- **endocytóza a fúzia v endozóme** – hemaglutinín chrípky viaže kyselinu sialovú, kyslé pH endozómu ho prestaví a obal splynie s membránou endozómu ([→ 10.3](10_endocytoza_lyzozomy#sec-10-3)); kanál M2 vpustí protóny aj do viriónu, segmenty RNA s nukleoproteínom sa uvoľnia a putujú do jadra;
- **pór** – bielkovina VP4 neobaleného poliovírusu vytvorí v membráne pór, ktorým RNA prejde do cytoplazmy;
- **chvost fága** – po ukotvení doštičky sa kontraktilná pošva zmrští, ihla s lyzozýmom prerazí stenu a DNA prejde trubicou do bunky ([→ 42.2](#sec-42-2)).

**Obnaženie** (odpláštenie) uvoľní genóm z kapsidy; mnohé neobalené vírusy po endocytóze endozóm narušia. Adenovírus a herpesvírus vypustia DNA pri jadrovom póre priamo do jadra; papilomavírus až v mitóze, keď sa rozpadne jadrový obal a bielkovina L2 pripúta jeho DNA k chromozómom.

Bunka s receptorom je **vnímavá**; bunka, v ktorej vznikne infekčné potomstvo, je **permisívna**.

> [!LAB]
> **Receptor sa dá dodať.** Bunky bez receptora CD163 prasací vírus PRRSV nenakazí; po vložení génu receptora sa nakazia. Receptor rozhoduje o vstupe, nie o množení.

> [!KLINIKA]
> **Receptor ako cieľ lieku.** HIV s koreceptorom CCR5 prevláda na začiatku infekcie, s CXCR4 často neskôr. Maraviroc blokuje väzbu na CCR5; test tropizmu zistí, ktorý koreceptor vírus pacienta používa.

### 42.4.2 Syntéza: bunka prekladá, vírus riadi

Ďalší osud genómu určuje jeho trieda, no bielkoviny vírusu vždy syntetizujú ribozómy bunky ([→ 23.4](23_translacia#sec-23-4)). DNA vírusy (papova-, adeno-, herpesvírusy) sa prepisujú a replikujú v jadre enzýmami bunky, poxvírusy v cytoplazme vlastnými. RNA vírusy (okrem retrovírusov) používajú vlastnú RNA-polymerázu závislú od RNA. Chrípka ňou prepisuje segmenty v jadre, preto mRNA segmentov M a NS zostrihá aparát bunky ([→ 22.4.3](22_transkripcia#sub-22-4-3)) – jeden segment dá dve bielkoviny (M1, M2). Retrovírus prepíše RNA reverznou transkriptázou do DNA, tá sa vloží do chromozómu ako provírus ([→ 43.2](43_mobilna_dna#sec-43-2)) a jeho transkripciu robí bunka. Poradie prepisu riadia promótory: **ranné** gény sa prepíšu hneď a ich bielkoviny namnožia genóm, **neskoré** štruktúrne až potom (neskorý promótor SV40 tlmia represory, ktoré množiace sa genómy vyviažu) – kapsidy vznikajú, keď je čo baliť. Glykoproteíny obalu majú signálnu sekvenciu, vložia sa do membrány drsného ER ([→ 8.5](08_er_ribozomy#sec-8-5)) a glykozylujú ich enzýmy bunky.

> [!POZOR]
> „RNA vírusy sa množia v cytoplazme“ platí len väčšinou: chrípka replikuje genóm v jadre a retrovírus vkladá svoju DNA do chromozómu. Poxvírusy sú naopak DNA vírusy v cytoplazme.

### 42.4.3 Zostavenie a výstup: rozhoduje obal

Genóm do novej kapsidy balia vždy bielkoviny vírusu. Neobalené vírusy sa zostavia vo vnútri a von sa dostanú **lýzou** bunky. Obalené spoja posledný krok zostavenia s **pučaním**: nukleokapsida sa obalí úsekom membrány s vírusovými glykoproteínmi (chrípka na plazmatickej membráne; herpesvírus pučí cez vnútornú jadrovú membránu, splynie s vonkajšou a konečný obal získa v cytoplazme pri *trans* sieti Golgiho komplexu; porovnaj [→ 9.2](09_golgi_exocytoza#sec-9-2)).

Chrípka sa po pučaní musí odlepiť: hemaglutinín by nové virióny pútal ku kyseline sialovej bunky aj susedných obalov. **Neuraminidáza** (NA) zvyšky kyseliny sialovej odštiepi, a tak virióny uvoľní – HA ju viaže pri vstupe ([→ 42.4.1](#sub-42-4-1)), NA ju odstraňuje pri výstupe.

> [!KLINIKA]
> **Liek proti odchodu viriónov.** **Oseltamivir** a zanamivir zablokujú NA; nové virióny ostanú na bunke a infekcia sa nešíri. Pôsobia na chrípku A aj B.

Celý cyklus v cytoplazme ukazuje **koronavírus**: proteáza bunky naštiepi hrot S naviazaný na ACE2 (na povrchu bunky alebo v endozóme) a obal splynie s membránou. Enzýmy replikácie, preložené priamo z (+) RNA, si z membrán ER postavia dvojmembránové vezikuly; v nich vznikajú kópie genómu aj kratšie **subgenómové** mRNA pre štruktúrne bielkoviny. Virión pučí do medziúseku ER–Golgi a von ho vynesie vezikula **exocytózou** ([→ 9.5](09_golgi_exocytoza#sec-9-5)).

```chain
S + **ACE2** → štiepenie S, splynutie → (+) RNA = mRNA → polyproteíny → replikácia v dvojmembránových vezikulách z ER → subgenómové mRNA → S, M, E, N → **pučanie** do medziúseku ER–Golgi → **exocytóza**
```

> [!IMPORTANT]
> **[R] Výstup koronavírusu.** Kreslil sa ako sekrečná cesta cez Golgiho komplex; podľa novších prác β-koronavírusy (aj SARS-CoV-2) odchádzajú lyzozómami a ich exocytózou.

Vírusové bielkoviny sa môžu hromadiť v **inklúziách** – pri besnote ako **Negriho telieska** v cytoplazme neurónov. Cyklus trvá 8 h (pikornavírusy) až viac ako 72 h (niektoré herpesvírusy) a jedna bunka uvoľní od niekoľkých tisícov (poxvírusy) po viac ako 100 000 častíc (poliovírus); každá môže začať nový cyklus ([→ Obr. 42.3](#fig-kruh-virus)).

![Obr. 42.3 — Cyklus, ktorý sa sám zosilňuje (⟳). Každý nový virión začne ďalšie kolo; bod zvratu je väzba na receptor, latencia je bočná vetva, z ktorej sa kruh môže znova roztočiť.](fig/fig-kruh-virus.svg)

**Bod zvratu =** väzba na receptor: bez nej sa kruh nezačne; ak prebehne, každé kolo znásobí počet nakazených buniek.

> [!POCUT]
> Môžeš počuť o polarizovanej exocytóze obalených vírusov po cytoskelete; v prameňoch sme to nenašli.

## 42.5 Vírus a bunka: päť osudov
<!-- rozsah: 290 -->

Osudy infikovanej bunky sa delia podľa troch otázok: tvorí vírus potomstvo, prežije bunka a čo robí genóm vírusu (mlčí, vloží sa, bunku premení)?

> [!JADRO]
> **Lytická**: potomstvo, smrť bunky. **Perzistentná**: potomstvo, bunka žije. **Latentná**: genóm mlčí. **Integrovaná**: genóm v chromozóme. **Transformujúca**: bunka prežije a delí sa.

```fork
Lytická | najčastejšia: vírus odčerpá energiu a vypne syntézy bunky → bunka zanikne (herpesvírusy)
Perzistentná | potomstvo vychádza stále, bunka žije (paramyxo-, retrovírusy; z DNA vírusov vírus hepatitídy B)
Latentná | genóm ostáva v bunke roky bez potomstva, potom sa môže reaktivovať (herpesvírusy)
Integrovaná | vírusová DNA sa vloží do chromozómu ako provírus alebo profág (starší názov **virogénia**, [→ 43.2](43_mobilna_dna#sec-43-2))
Transformujúca | abortívne infikovaná bunka prežije a môže sa stať zhubnou ([→ 45.1](45_onkogenne_virusy#sec-45-1))
```

Množivý cyklus s potomstvom sa volá aj **lytický cyklus**; jeho **lytický efekt** je zánik bunky, ktorá stratí metabolizmus aj štruktúru. Temperovaný fág sa podobne rozhoduje medzi lytickým cyklom a **lyzogéniou**, pri ktorej jeho DNA ostane v chromozóme ako profág, kým ju poškodenie DNA neprepne do lýzy ([→ 43.3](43_mobilna_dna#sec-43-3)).

> [!MORF]
> **Cytopatický efekt** (CPE) je viditeľná zmena buniek v kultúre: zaguľatia sa, strácajú kontakty, zhlukujú sa a splývajú do syncýtií. Nemusí znamenať zánik – abortívne infikovanú bunku vírus môže len poškodiť.

> [!KLINIKA]
> **Vírus, ktorý sa vracia.** HSV-1 nakazí epitel, latentne prežíva v neurónoch a reaktivuje sa; stres to uľahčuje, okrem iného cez glukokortikoidový receptor.

> [!IMPORTANT]
> **[R] „Pomalé vírusy“ scrapie a kuru**
> Kedysi sa radili medzi pomalé vírusové infekcie bez imunitnej odpovede. Dnes sú to priónové choroby: pôvodcom je bielkovina PrP v chybnom tvare, bez nukleovej kyseliny ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)). Perzistentnú infekciu mozgu vírusom ukazuje SSPE, smrteľná neurodegeneratívna choroba pri pretrvávaní vírusu osýpok.

> [!POCUT]
> Môžeš počuť o úplnej obnove bunky po odchode vírusu (*restitutio ad integrum*) a o autoimunite pri pomalých vírusoch; v prameňoch sme to nenašli.

## 42.6 Mutácia: chyba pri kopírovaní genómu
<!-- rozsah: 250 -->

Koľko nových variantov vznikne, rozhoduje vernosť polymerázy; ktoré z nich pretrvajú, rozhoduje selekcia.

> [!JADRO]
> Bez **korektúry** → veľa mutácií → **kvázidruh** → selekcia imunitou alebo liekom → drift, rezistencia. **Atenuácia** = nižšia patogénnosť, zachovaná antigénnosť.

DNA vírusy kopíruje polymeráza s korektúrou ([→ 21.3](21_replikacia#sec-21-3)): 10⁻⁸–10⁻⁶ substitúcií na nukleotid na jednu infekciu bunky. RNA polymerázy korektúru nemajú a RNA vírusy robia 10⁻⁶–10⁻⁴; výnimkou sú koronavírusy s exoribonukleázou ExoN. Potomstvo RNA vírusu preto nie je klon, ale **kvázidruh** – mrak príbuzných mutantov. Pretrvajú mutácie, ktoré neochromia vstup, replikáciu ani zostavenie; menia **antigénnosť** (nový sérotyp), **patogénnosť** a okruh hostiteľov. Hostiteľa zmenil HIV-1: vznikol prenosom vírusu šimpanzov na človeka.

> [!POZOR]
> „Vírusy nemajú reparáciu“ platí pre RNA vírusy; DNA vírusy korektúru majú.

**Atenuácia** dá mutant s nižšou patogénnosťou pri zachovanej antigénnosti – vyvolá imunitu bez choroby, preto je základom živej vakcíny. Patrí sem **teplotne citlivý** mutant: ts mutant myšieho koronavírusu syntetizuje RNA pri 33 °C, nie pri 39,5 °C ([→ 35.5.1](35_genove_mutacie#sub-35-5-1)). Živá chrípková vakcína vychádza z donorského vírusu prispôsobeného chladu, ktorý dostane hemaglutinín (HA) a neuraminidázu (NA) aktuálnych kmeňov.

> [!KLINIKA]
> **Nová vakcína každý rok.** **Antigénny drift** – drobné mutácie HA a NA chrípky A aj B – vyberá imunita populácie; WHO preto odporúča zloženie vakcíny dvakrát ročne.

> [!KLINIKA]
> **Rezistencia HIV** je zmena genómu vírusu, ktorá zníži účinok lieku. Mutácie sa nájdu aj v menšinových variantoch kvázidruhu; pri potlačenej vírusovej záťaži vzniká rezistencia menej často.

> [!POCUT]
> Môžeš počuť, že mutácia mení aj epidemiologické ukazovatele, morfológiu a klinický obraz; doložené sú antigénnosť, virulencia a hostitelia.

## 42.7 Rekombinácia a reasortment: dva genómy v jednej bunke
<!-- rozsah: 250 -->

Novú kombináciu génov dá koinfekcia jednej bunky dvoma príbuznými vírusmi alebo kmeňmi; deje sa delia podľa toho, či sa vymení úsek jednej molekuly (**rekombinácia**), alebo celý segment (**reasortment**). Dôsledky sú ako pri mutácii: nové povrchové bielkoviny, iná virulencia, noví hostitelia.

> [!JADRO]
> Koinfekcia → **rekombinácia** (úsek) alebo **reasortment** (segment). Reasortment chrípky A → **antigénny shift** → nový podtyp → pandémia.

Úsek sa vymení dvoma mechanizmami:

- **zlom a spojenie** – DNA vírusy (herpesvírusy); bližšie gény sa rozdelia zriedkavejšie, podobne ako pri väzbe génov ([→ 29.3](29_vazba_genov#sec-29-3));
- **výmena templátu** – polymeráza RNA vírusu prejde s rastúcim vláknom na RNA druhého vírusu; reverzná transkriptáza retrovírusov tak preskakuje medzi dvoma zabalenými RNA.

Ak sa spoja zhodné úseky, rekombinácia je **homologická** ([→ 36.5.3](36_reparacia#sub-36-5-3)); **nehomologická** spojí aj nezhodné úseky, takže sa jeden úsek môže skopírovať dvakrát (**duplikácia**) alebo vypadnúť (**delécia**). Inú výmenu sprostredkuje fág, keď prenesie DNA jednej baktérie do druhej – **transdukcia** ([→ 43.4](43_mobilna_dna#sec-43-4)).

**Reasortment** vyžaduje segmentovaný genóm (rotavírus 11 segmentov, chrípka 8: PB2, PB1 a PA – podjednotky polymerázy, HA, nukleoproteín NP, NA, M a NS). Ak sa v bunke stretne ľudský a zvierací kmeň chrípky A, potomok môže nakaziť človeka a niesť HA alebo NA zo zvieraťa ([→ Obr. 42.4](#fig-chripka-reasortment)); proti takému **antigénnemu shiftu** väčšina ľudí imunitu nemá. Pandémie: 1918 H1N1 (vtáčí pôvod sa len predpokladá), 1957 H2N2 a 1968 H3N2 (segmenty ľudského a vtáčieho vírusu), 2009 H1N1 (severoamerický prasací trojitý reasortant so segmentmi NA a M z euroázijského prasacieho vírusu).

![Obr. 42.4 — Reasortment chrípky A. Dva kmene v jednej bunke; potomok nesie HA a NA z vtáčieho kmeňa a ostatné segmenty z ľudského – nový podtyp.](fig/fig-chripka-reasortment.svg)

> [!POZOR]
> Staršie učebnice volajú výmenu segmentov „rekombinácia nezávislým rozdeľovaním“. Dnes **reasortment** = celé segmenty, **rekombinácia** = úseky jednej molekuly.

> [!POCUT]
> Môžeš počuť o **nereplikatívnej rekombinácii** (spojení RNA bez vírusovej polymerázy); dokladá ju jeden prehľad o pestivírusoch.

## 42.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 100 -->

Súhrn ide po ceste mapy: od genómu cez bunku k populácii vírusov.

| Ak vidíš… | Ide o… | Prečo |
| --- | --- | --- |
| RNA z viriónu je sama infekčná | (+) RNA | genóm slúži ako mRNA |
| bunka bez receptora po zavedení genómu vírus tvorí | nevnímavá, ale permisívna | receptor rozhoduje len o vstupe |
| bunky v kultúre sa zaguľatia a splývajú | cytopatický efekt (CPE) | vírus bunku poškodí, často zničí |
| vírus sa vracia po rokoch pokoja | latencia | genóm mlčí, reaktivácia |
| pomalá zmena HA, epidémie každý rok | mutácia (drift) | polymeráza bez korektúry, selekcia imunitou |
| nový podtyp chrípky A, pandémia | reasortment (shift) | vymenil sa celý segment HA |

## 42.9 Otázky na zopakovanie

```quiz
? Prečo je izolovaná RNA poliovírusu infekčná, kým izolovaná RNA vírusu chrípky nie?
= Poliovírus má (+) RNA, ktorú ribozómy bunky hneď prekladajú ako mRNA. Chrípka má (−) RNA; bunka nemá enzým, ktorý by ju prepísal, a transkriptázu prináša až virión. [→ 42.3](#sec-42-3)
? Prečo sa vírus tabakovej mozaiky poskladá z bielkoviny a RNA sám, kým rozložená hlavička niektorých fágov nie?
= Tyčinka vírusu tabakovej mozaiky vzniká samovoľne z väzieb medzi podjednotkami a RNA určí jej dĺžku. Hlavička fága rastie na dočasnom lešení z inej bielkoviny, ktoré v hotovej častici chýba – bez neho sa nezloží. [→ 42.2](#sec-42-2)
? Prečo môže liek, ktorý zablokuje jednu bielkovinu na povrchu bunky, zastaviť celý cyklus HIV – a prečo nie u každého pacienta?
= Väzba na receptor je bod zvratu: bez nej sa kruh nezačne. Maraviroc blokuje koreceptor CCR5; vírus, ktorý používa CXCR4 (častejšie v neskorom štádiu), vstúpi inou cestou – preto sa robí test tropizmu. [→ 42.4](#sec-42-4)
@ fig-kruh-virus
? Prečo RNA vírus mutuje rýchlejšie ako DNA vírus? Čo to má spoločné s replikáciou DNA v ľudskej bunke?
= DNA polymerázy bunky aj DNA vírusov majú korektúru 3′→5′, ktorá chybne zaradený nukleotid odstráni; RNA polymerázy RNA vírusov ju väčšinou nemajú (výnimka: ExoN koronavírusov). [→ 42.6](#sec-42-6), [→ 21.3](21_replikacia#sec-21-3)
? Prečo antigénny drift chrípky nie je to isté ako genetický drift v populačnej genetike?
= Genetický drift je náhodné kolísanie frekvencie alely v malej populácii. Antigénny drift je selekcia: imunita populácie zvýhodní mutanty so zmeneným HA a NA, ktoré protilátky nerozpoznajú. [→ 42.6](#sec-42-6), [→ 32.6](32_populacna_genetika#sec-32-6)
? Prípad: 38-ročná zdravotná sestra sa dala vlani zaočkovať proti chrípke a tento rok chrípkou ochorela. Ako je to možné a čo by znamenalo, keby išlo o nový podtyp chrípky A?
= Driftom sa HA a NA mení každú sezónu, preto sa zloženie vakcíny posudzuje každý rok a vlaňajšia vakcína nemusí chrániť; ani aktuálna nechráni úplne, najmä keď sa kmeň v sezóne od vakcíny líši (antigénna nezhoda). Nový podtyp by vznikol reasortmentom (shift) – imunitu proti nemu nemá takmer nikto, hrozí pandémia. [→ 42.6](#sec-42-6), [→ 42.7](#sec-42-7)
@ fig-chripka-reasortment
? Prečo oseltamivir nezabráni chrípke vstúpiť do bunky, a predsa skracuje infekciu?
= Vstup sprostredkuje hemaglutinín, nie neuraminidáza. NA je potrebná až pri odchode: odštiepi kyselinu sialovú, ku ktorej by hemaglutinín nové virióny pripútal. Zablokovaná NA nechá virióny na bunke, preto sa infekcia nešíri na ďalšie bunky. [→ 42.4.3](#sub-42-4-3)
? Prečo koronavírus nepotrebuje vo virióne vlastnú polymerázu, kým chrípka áno? Kde v bunke sa jeho nové virióny obalia?
= Koronavírus má (+) RNA, ktorú ribozómy hneď preložia, a enzýmy replikácie si tak vyrobí sám v cytoplazme. Chrípka má (−) RNA, ktorú bunka prepísať nevie. Koronavírus pučí do medziúseku medzi ER a Golgiho komplexom a von ho vynesie exocytóza. [→ 42.3](#sec-42-3), [→ 42.4.3](#sub-42-4-3), [→ 9.5](09_golgi_exocytoza#sec-9-5)
```

## 42.10 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Baron S. (ed.): *Medical Microbiology*, 4. vyd., Galveston: UTMB, 1996 – kap. 41 Structure and Classification of Viruses ([NBK8174](https://www.ncbi.nlm.nih.gov/books/NBK8174/)), 42 Multiplication ([NBK8181](https://www.ncbi.nlm.nih.gov/books/NBK8181/)), 43 Viral Genetics ([NBK8439](https://www.ncbi.nlm.nih.gov/books/NBK8439/)), 45 Viral Pathogenesis ([NBK8149](https://www.ncbi.nlm.nih.gov/books/NBK8149/)), 50 Immune Defenses ([NBK8423](https://www.ncbi.nlm.nih.gov/books/NBK8423/)), 58 Orthomyxoviruses ([NBK8611](https://www.ncbi.nlm.nih.gov/books/NBK8611/)), 60 Coronaviruses ([NBK7782](https://www.ncbi.nlm.nih.gov/books/NBK7782/)), 61 Rhabdoviruses ([NBK8618](https://www.ncbi.nlm.nih.gov/books/NBK8618/)), 68 Herpesviruses ([NBK8157](https://www.ncbi.nlm.nih.gov/books/NBK8157/))
- Varki A. a kol. (ed.): *Essentials of Glycobiology*, 4. vyd., Cold Spring Harbor Laboratory Press, 2022 – kap. 42 Bacterial and Viral Infections ([NBK579946](https://www.ncbi.nlm.nih.gov/books/NBK579946/))
- Alberts B. a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002 – kap. 3 ([NBK26830](https://www.ncbi.nlm.nih.gov/books/NBK26830/)), kap. 25 ([NBK26833](https://www.ncbi.nlm.nih.gov/books/NBK26833/), [NBK26917](https://www.ncbi.nlm.nih.gov/books/NBK26917/))

**Databázy, odporúčania a prehľady**

- ViralZone (SIB Swiss Institute of Bioinformatics): [Baltimore classification](https://viralzone.expasy.org/254), [Adenoviridae](https://viralzone.expasy.org/4), [Papillomaviridae](https://viralzone.expasy.org/5), [Influenza A](https://viralzone.expasy.org/6), [Hepadnaviridae](https://viralzone.expasy.org/9), [Ebolavirus](https://viralzone.expasy.org/23), [HTLV-1](https://viralzone.expasy.org/60)
- ICTV: [About – classification](https://ictv.global/about) · Nobel Prize: [The Nobel Prize in Physiology or Medicine 1975](https://www.nobelprize.org/prizes/medicine/1975/summary/)
- StatPearls (NCBI Bookshelf): [Features, Evaluation, and Treatment of Coronavirus (COVID-19)](https://www.ncbi.nlm.nih.gov/books/NBK554776/), [HIV](https://www.ncbi.nlm.nih.gov/books/NBK534860/), [Avian Influenza](https://www.ncbi.nlm.nih.gov/books/NBK553072/), [Herpes Simplex Type 1](https://www.ncbi.nlm.nih.gov/books/NBK482197/)
- Varmus H.: *Discovering the src Progenitor* (NCBI Bookshelf) – virogén ako historický pojem: [NBK190611](https://www.ncbi.nlm.nih.gov/books/NBK190611/)
- *Clinical practice guidelines for influenza* (NCBI Bookshelf, 2024) – inhibítory neuraminidázy: [NBK607905](https://www.ncbi.nlm.nih.gov/books/NBK607905/)
- NYSDOH AIDS Institute: [HIV Resistance Assays – Coreceptor Tropism Assay](https://www.ncbi.nlm.nih.gov/books/NBK558864/)
- CDC: [How Flu Viruses Change](https://www.cdc.gov/flu/php/viruses/change.html) · WHO: [Influenza (seasonal)](https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)), [HIV drug resistance](https://www.who.int/news-room/fact-sheets/detail/hiv-drug-resistance)
- Prehľady (abstrakty): Domingo E. a kol.: *RNA* 2025;31:429 (PMID 39689947); Delviks-Frankenberry K. a kol.: *Viruses* 2011;3:1650 (PMID 21994801); Becher P., Tautz N.: *RNA Biol* 2011 (PMID 21358277); Warncke S. R., Knudsen C. R.: *APMIS* 2022;130:284 (PMID 34939239); Cardone G. a kol.: *Adv Exp Med Biol* 2012;726:423 (PMID 22297525); Seipelt J. a kol.: *Virus Res* 1999;62:159 (PMID 10507325); Musier-Forsyth K. a kol.: *Curr Opin Struct Biol* 2024;88:102896 (PMID 39146887); Kalafati E. a kol.: *Mol Med Rep* 2022;25:207 (PMID 35506451); Outeiro T. F., Vieira T. C. R. G.: *Prion* 2024;18:68 (PMID 38651736); Reith W., Yilmaz U.: *Radiologie* 2026;66:278 (PMID 41801336)
- Články (abstrakty): Sanjuán R. a kol.: *J Virol* 2010;84:9733 (PMID 20660197); He L. a kol.: *J Virol* 2026;100:e0080926 (PMID 42524883); Hernandez P. C., Moeller N. H., Aihara H.: *J Virol* 2026;100:e0079826 (PMID 42489459); Martínez-González B. a kol.: *PNAS* 2025;122:e2515706122 (PMID 40991435); Obasa A. E. a kol.: *BMC Infect Dis* 2021;21:214 (PMID 33632139); Sun Y. a kol.: *J Virol* 2020;94:e01817-19 (PMID 32161172); Espínola E. E.: *Open Virol J* 2012;6:59 (PMID 22582106); Wendel I. a kol.: *J Virol* 2015;89:4170 (PMID 25631088); Wang a kol.: *Viruses* 2020;12:266 (PMID 32121117); Urbaniak K., Markowska-Daniel I.: *Acta Biochim Pol* 2014;61:427 (PMID 25180223); Hill K. R. a kol.: *J Virol* 1997;71:2693 (PMID 9060622); Panchapakesan A. a kol.: *J Virol* 2026;100:e0052626 (PMID 42240310); Srinivasakumar N.: *PeerJ* 2013;1:e84 (PMID 23761857); Baker S. C., Gao H., Baric R. S.: *Adv Exp Med Biol* 1993;342:215 (PMID 8209733); Elsayed A. M. a kol.: *JCI Insight* 2026;11:e211966 (PMID 43152374); Zhong Q. a kol.: *Vaccines* 2025;13:596 (PMID 40573927); Strauss M. a kol.: *J Virol* 2015;89:4143 (PMID 25631086); Kelly J. T. a kol.: *J Virol* 2022;96:e0008222 (PMID 35293769); Siddiqui M. S. I. a kol.: *Arch Microbiol* 2022;204:625 (PMID 36112247); Harrison K. S. a kol.: *Pathogens* 2026;15:1174 (PMID 43093079); El-Mayet F. S. a kol.: *J Virol* 2026 (PMID 43222283); Shirogane Y., Yanagi Y.: *Brain* 2026 (PMID 43130366); Chandan R. H. a kol.: *Indian J Pathol Microbiol* 2026;69:673 (PMID 43146692); Gatdula J. R. P. a kol.: *Neurobiol Dis* 2026;227:107506 (PMID 42372977); Rajesh C. a kol.: *Indian J Transplant* 2023;17:139 (PMID 38689694); Zhi N. a kol.: *Virology* 2004;318:142 (PMID 14972543); Aquino I. L. M. a kol.: *Exp Biol Med* 2023;248:2045 (PMID 37955170); Gallea J. I. a kol.: *Adv Mater* 2025;37:e2403365 (PMID 39821930); Morissette G., Flamand L.: *J Virol* 2010;84:12100 (PMID 20844040); Uma M. a kol.: *Acta Virol* 2018;62:68 (PMID 29521105); Hernández-Guzmán J. a kol.: *J Virol* 2024;98:e0167723 (PMID 38240590); Kauppinen A. a kol.: *Vet J* 2026;321:106981 (PMID 43085527); Buigues J. a kol.: bioRxiv 2024, preprint (doi 10.1101/2024.08.02.606351); Klupp B. G. a kol.: *J Virol* 2001;75:8927 (PMID 11533156); Barnes J., Wilson D. W.: *J Virol* 2019;93:e00392-19 (PMID 30996099); Rizzato M. a kol.: *Nat Commun* 2023;14:355 (PMID 36683055); DiGiuseppe S. a kol.: *PNAS* 2016;113:6289 (PMID 27190090); Guidotti L. G., Chisari F. V.: *Annu Rev Pathol* 2006;1:23 (PMID 18039107); Zhang B.-H. a kol.: *J Virol* 2025;99:e0129525 (PMID 41196060); Rossmann M. G. a kol.: *Curr Opin Struct Biol* 2004;14:171 (PMID 15093831); Furukawa H. a kol.: *J Bacteriol* 1979;140:1071 (PMID 391797); Ajuh E. T. a kol.: *J Virol* 2018;92:e02231-17 (PMID 29343574); Farrell M. L., Mertz J. E.: *J Virol* 2002;76:6762 (PMID 12050389); Taguchi A. a kol.: *Sci Rep* 2020;10:17991 (PMID 33093512); Kim J. Y. a kol.: *J Virol* 2024;98:e0177623 (PMID 38197630); Buschle A. a kol.: *Nucleic Acids Res* 2021;49:3217 (PMID 33675667); Wang X. a kol.: *J Virol Methods* 2013;193:383 (PMID 23835031); Li H. a kol.: *Int J Clin Exp Med* 2015;8:15373 (PMID 26629026); Baldino A. M. a kol.: *J Virol* 2025;99:e0154825 (PMID 41329000); Kulsuptrakul J. a kol.: *eLife* 2023;12:e84108 (PMID 37417868); Lakdawala S. S. a kol.: *PLoS Pathog* 2011;7:e1002443 (PMID 22241979); Sun Y. a kol.: *Vet Microbiol* 2016;183:85 (PMID 26790939); Gupta R. K. a kol.: *Front Immunol* 2026;17:1816148 (PMID 42245671); Ashraf a kol. 2026 (PMID 42055967); Chrzastek K. a kol.: *Avian Dis* 2022;66:479 (PMID 36715482); Peng Z. a kol.: *Front Vet Sci* 2023;10:1137967 (PMID 37065255); Pheasant K. a kol.: bioRxiv 2022, preprint (doi 10.1101/2022.11.02.514834)
- Doplnené pri audite (abstrakty): Mohan J., Wollert T.: *Fac Rev* 2021;10:17 (PMID 33718934); Subissi L. a kol.: *PNAS* 2014;111:E3900 (PMID 25197083); Malik Y. A.: *Malays J Pathol* 2020;42:3 (PMID 32342926); Han Y. a kol.: *J Virol* 2024;98:e0103624 (PMID 39412257); Dolskiy A. A. a kol.: *Mol Biol* 2022;56:463 (PMID 35693978); Acuña J. A. a kol.: *PLoS Pathog* 2026;22:e1014417 (PMID 42490662); Rea-Moreno M. a kol.: *Nat Commun* 2026;17:5102 (PMID 41963354); Yadav R. a kol.: *Cells* 2021;10:821 (PMID 33917481); Gorkhali R. a kol.: *Bioinform Biol Insights* 2021;15:11779322211025876 (PMID 34220199); Williams J. M. a kol.: *J Cell Biol* 2023;222:e202203060 (PMID 37093123); Song K. a kol.: *J Med Virol* 2024;96:e70020 (PMID 39470032); Frazier M. N. a kol.: *Nucleic Acids Res* 2022;50:8290 (PMID 35801916); Liang R. a kol.: *J Virol* 2025;99:e0216424 (PMID 39840971); Stertz S. a kol.: *Virology* 2007;361:304 (PMID 17210170); Ghosh S. a kol.: *Cell* 2020;183:1520 (PMID 33157038); Bongiovanni A. a kol.: *FASEB Bioadv* 2021;3:192 (PMID 33733058); Huang X. a kol.: *Nat Commun* 2017;8:14751 (PMID 28323816); Esparza M. a kol.: *PLoS Pathog* 2020;16:e1008407 (PMID 32240278); Kordyukova L. V. a kol.: *J Biomol Struct Dyn* 2019;37:671 (PMID 29388479); Cioffi M. D. a kol.: *J Phys Chem B* 2024;128:11335 (PMID 39326870); Yap M. L., Rossmann M. G.: *Future Microbiol* 2014;9:1319 (PMID 25517898); Yap M. L. a kol.: *J Struct Biol* 2014;187:95 (PMID 24998893); Kostyuchenko V. A. a kol.: *Nat Struct Mol Biol* 2005;12:810 (PMID 16116440); Wenzel S. a kol.: *Viruses* 2024;16:487 (PMID 38675830); Fokine A. a kol.: *J Mol Biol* 2013;425:1731 (PMID 23434847); Letarov A. a kol.: *J Bacteriol* 2005;187:1055 (PMID 15659683); Rao V. B.: *EcoSal Plus* 2025;13:eesp00042025 (PMID 41031824); Truden J. L., Franklin R. M.: *J Virol* 1972;9:75 (PMID 4550780); Inokuchi Y. a kol.: *J Biochem* 1986;99:1169 (PMID 3711059); Olsthoorn R. C. a kol.: *Virology* 1995;206:611 (PMID 7831817); Masirevic S. a kol.: *Sci Rep* 2025;15:35133 (PMID 41062611); Paine A. W. a kol.: *J Mol Biol* 2025;437:169316 (PMID 40614858); Weber P. C. a kol.: *Science* 1987;236:576 (PMID 3033824); Marconi P. a kol.: *Methods Mol Biol* 2015;1254:269 (PMID 25431072); Gustavsson E. a kol.: *Nucleic Acids Res* 2024;52:7292 (PMID 38806233); Stephenson-Tsoris S., Casey J. L.: *J Virol* 2022;96:e0201721 (PMID 34878890); Asselah T. a kol.: *Liver Int* 2020;40 Suppl 1:54 (PMID 32077603); Lee B. D., Koonin E. V.: *Life* 2022;12:103 (PMID 35054497); Flores R. a kol.: *Virus Evol* 2022;8:veab107 (PMID 35223083); Bongomin F. a kol.: *Npj Fungal Sci* 2026;1:10 (PMID 43213820); Li Z., Xu C.: *Physiol Plant* 2026;178:e71043 (PMID 42536052); Boudko S. P. a kol.: *J Mol Biol* 2004;339:927 (PMID 15165860); Grgić H. a kol.: *PLoS One* 2015;10:e0127840 (PMID 26030614); Lee E. a kol.: *J Virol Methods* 2016;228:114 (PMID 26655588); Thompson D. a kol.: *J Virol* 2023;97:e0038823 (PMID 37540019); Hong M.: *Acc Chem Res* 2025;58:847 (PMID 40019485)

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
