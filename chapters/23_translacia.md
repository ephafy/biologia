---
num: 23
title: Genetický kód, tRNA a translácia
part: Tok genetickej informácie
crumb: Translácia
eyebrow: Tok genetickej informácie · preklad mRNA
standfirst: Kapitola je na osi knihy (molekula → bunka → dedičnosť → porucha → dôkaz a zásah) pri molekule: ako sa poradie kodónov mRNA zmení na poradie aminokyselín. Ide po miestach, kde sa prevod môže pomýliť – slovník kódu, nabitie tRNA syntetázou, párovanie na ribozóme v troch fázach – a končí rozdielmi ribozómov, ktoré využijú lieky a jedy.
deps: [→ 22.4 Úpravy mRNA](22_transkripcia#sec-22-4) · [→ 8.4 Ribozóm](08_er_ribozomy#sec-8-4) · [→ 4.4 RNA](04_nukleove_kyseliny_geny#sec-4-4)
next: [→ 24 Epigenetika: metylácia DNA, históny a imprinting](24_epigenetika)
reviewed: —
stupen: B
rozsah_dovod: pokrytie podkladu – po audite úplnosti pribudli posttranslačné úpravy, názvoslovie vlákien a dĺžka kódujúceho úseku
---

## 23.1 Dva adaptéry a ribozóm

<!-- rozsah: 150 -->

**Translácia** (angl. *translation*) prekladá poradie kodónov v mRNA do poradia aminokyselín v bielkovine (kodón = trojica báz); mRNA prichádza prepísaná a upravená ([→ 22.4 Úpravy mRNA](22_transkripcia#sec-22-4)). F. Crick v roku 1958 predpovedal medzi kodónom a aminokyselinou prostredníka z RNA, ktorý kodón spozná párovaním báz – **adaptér**. Adaptéry sú dva a pracujú za sebou: **aminoacyl-tRNA-syntetáza** spojí aminokyselinu so správnou tRNA a tRNA nájde kodón na ribozóme **antikodónom**, komplementárnou trojicou báz ([→ 4.4](04_nukleove_kyseliny_geny#sec-4-4); ribozóm [→ 8.4](08_er_ribozomy#sec-8-4)). Pridávajú sa bielkovinové faktory a energia z ATP a GTP.

> [!JADRO]
> **Translácia** = kodóny mRNA → aminokyseliny. Dva adaptéry za sebou: syntetáza (aminokyselina → tRNA), tRNA (antikodón → kodón). Miesto: ribozóm; energia: ATP a GTP.

![Obr. 23.1 — Mapa kapitoly. Kód a syntetáza určia, čo ribozóm spojí; lieky a jedy zasiahnu ribozóm.](fig/fig-translacia-mapa.svg)

## 23.2 Kód: slovník trojíc

<!-- rozsah: 425 -->

**Genetický kód** (angl. *genetic code*) určuje, ktorú aminokyselinu znamená ktorý **kodón**. Jeho vlastnosti sa delia podľa toho, z čoho plynú: z dĺžky slova, zo spôsobu čítania a z rozsahu platnosti.

> [!JADRO]
> 3 bázy → 64 kodónov: 61 pre aminokyseliny, 3 stop → kód **degenerovaný**, kodóny sa líšia najmä 3. bázou. Čítanie od AUG v jednom rámci 5′→3′. Platí takmer všade.

### 23.2.1 Dĺžka slova: tri bázy

Dvojice zo štyroch báz dajú 16 slov, na 20 aminokyselín málo; trojice dajú 64. Z nich 61 kóduje aminokyseliny a tri sú **stop kodóny** (UAA, UAG, UGA). Kód je preto **degenerovaný** (nadbytočný): aminokyselinu určuje spravidla viac kodónov a líšia sa najmä treťou bázou ([Obr. 23.2](#fig-kod-koleso)). Po jednom kodóne majú len metionín a tryptofán.

> [!LAB]
> **Rozlúštenie.** M. Nirenberg a H. Matthaei (1961) pridali do bezbunkového extraktu RNA zo samých uracilov a vznikol reťazec fenylalanínov: UUU = Phe.

> [!POZOR]
> **Degenerovaný neznamená nejednoznačný.** Alanín má štyri kodóny, kodón GCU však znamená len alanín.

![Obr. 23.2 — Kód ako koleso. Čítaj od stredu von: prvá, druhá a tretia báza kodónu, na okraji aminokyselina. Kodóny jednej aminokyseliny ležia vedľa seba a líšia sa treťou bázou.](fig/fig-kod-koleso.svg)

### 23.2.2 Čítanie: jeden rámec od AUG

Ribozóm číta mRNA od 5′ ku 3′ koncu po trojiciach tesne za sebou, bez prekrytia a bez medzier. Kde trojice začínajú, určí štart **AUG** (metionín); od neho ide **čítací rámec** po prvý stop kodón. Rámce sú tri, bielkovinu dáva spravidla jeden. Vloženie alebo strata jednej bázy rámec posunie a zmení všetky ďalšie kodóny ([→ 35.3.2](35_genove_mutacie#sub-35-3-2)). Z dĺžky bielkoviny sa odhadne kódujúci úsek génu: n aminokyselín = 3n + 3 nukleotidov vrátane stop kodónu ([→ 22.1](22_transkripcia#sec-22-1)).

> [!KVANT]
> **Zadanie:** templátové vlákno DNA 3′-TAC ACC TTT GTA ATC-5′. Aká je mRNA, peptid a antikodóny? Koľko rôznych mRNA aj so stop kodónom dá ten istý peptid?
> **Postup:** 1. Templátové (nekódujúce) vlákno slúži ako predloha, kódujúce (angl. *coding strand*) má poradie ako mRNA. mRNA je komplementárna k templátu a antiparalelná: 5′-AUG UGG AAA CAU UAG-3′, teda kódujúce vlákno s U namiesto T. Vlákno najprv prepíš v smere 5′→3′; ak orientácia nie je označená, hľadaj AUG v oboch smeroch. 2. Od AUG po trojiciach: Met, Trp, Lys, His a stop. 3. Antikodóny 5′→3′: CAU, CCA, UUU, AUG. 4. Spätne: Met a Trp majú po jednom kodóne, Lys a His po dvoch → 1 · 1 · 2 · 2 = 4; stop je UAA, UAG alebo UGA → 4 · 3 = 12.
> **Výsledok:** peptid Met-Trp-Lys-His kódujú štyri mRNA (kombinácie kodónov); s rôznym stop kodónom je ich 12.
> **Prečo:** kód je degenerovaný; z DNA sa peptid odvodí jednoznačne, z peptidu DNA nie.

### 23.2.3 Platnosť: takmer všade rovnaký

Baktérie aj človek čítajú ten istý kód; malé odchýlky sú hlavne v mitochondriách. V ľudských znamená UGA tryptofán a AUA metionín ([→ 11.3](11_mitochondrie#sec-11-3)).

> [!IMPORTANT]
> **[R] Revízia — AGA a AGG v mitochondriách**
> Kedysi: v mitochondriách stavovcov sú AGA a AGG ďalšie stop kodóny. V roku 2010 vznikla hypotéza, že ribozóm sa pred nimi posunie o bázu späť a skončí na bežnom UAG. Podľa novších prác ich v ľudských mitochondriách ako stop rozpozná uvoľňovací faktor mtRF1 (končia na nich dva gény mitochondriálnej DNA), kým UAA a UAG číta mtRF1a; podrobnosti mechanizmu sa ešte spresňujú.

## 23.3 tRNA: vznik, nabitie, čítanie

<!-- rozsah: 300 -->

Ribozóm kontroluje párovanie kodónu s antikodónom; akú aminokyselinu tRNA nesie, rozhodla už syntetáza. Sekcia preto ide v poradí života tRNA: dozretie, nabitie a čítanie kodónu.

> [!JADRO]
> pre-tRNA → strihanie koncov, CCA, úprava báz → **syntetáza** s ATP nabije tRNA a chybu opraví → antikodón páruje s kodónom, 3. báza voľnejšie (**wobble**).

### 23.3.1 Dozrievanie: z pre-tRNA zrelá tRNA

Stavbu tRNA – ďatelinový list, v priestore tvar L, akceptorový koniec CCA a antikodón na opačnom konci – opisuje [→ 4.4](04_nukleove_kyseliny_geny#sec-4-4). V jadre ju RNA-polymeráza III ([→ 22.2](22_transkripcia#sec-22-2)) prepíše ako dlhší **prekurzor (pre-tRNA)**. Ribozým **RNáza P** odstrihne 5′ predĺženie, **RNáza Z** 3′ predĺženie, CCA pripojí enzým tam, kde ho gén nekóduje, a niektoré pre-tRNA stratia zostrihom intrón. Upraví sa asi každá desiata báza; vzniká napríklad pseudouridín, dihydrouridín a inozín.

> [!POZOR]
> **Jedna tRNA nie je jeden gén.** Ľudský genóm má vyše 500 génov tRNA, mnohé vo viacerých kópiách; asi polovica je tichá alebo málo činná.

### 23.3.2 Nabitie: syntetáza

Syntetáz je spravidla 20, po jednej na aminokyselinu, a nesú jej meno (histidyl-tRNA-syntetáza). Nabíjajú v dvoch krokoch:

```chain
aminokyselina + ATP → syntetáza ju aktivuje: aminoacyl-AMP → tá istá syntetáza ju prenesie na 3′ adenozín konca CCA, AMP odíde → **aminoacyl-tRNA (nabitá tRNA)**
```

Chybu syntetáza opraví (editácia): nesprávny aminoacyl-AMP rozloží alebo nesprávnu aminokyselinu odštiepi z už nabitej tRNA. Tak odlíši aj izoleucín od valínu, ktoré sa líšia jedinou metylovou skupinou; pomýli sa asi raz na 40 000 spojení.

### 23.3.3 Čítanie kodónu: wobble

Antikodón páruje s kodónom antiparalelne: prvá (5′) báza antikodónu páruje s treťou bázou kodónu. Prvé dve bázy kodónu párujú prísne, tretia voľnejšie – **wobble** (F. Crick, 1966): G antikodónu páruje s C aj U, inozín s U, C aj A. Jedna tRNA tak prečíta viac kodónov. V mitochondriách je párovanie ešte voľnejšie a jedna tRNA prečíta až štyri kodóny; preto mitochondrii človeka stačí 22 druhov tRNA ([→ 11.3](11_mitochondrie#sec-11-3)).

> [!KLINIKA]
> **Protilátky proti syntetáze.** Anti-Jo-1 (proti histidyl-tRNA-syntetáze) a príbuzné protilátky ukazujú na **antisyntetázový syndróm**: myozitída, intersticiálna choroba pľúc, artritída. Varianty génu *GARS1* (glycyl-tRNA-syntetáza) spôsobujú autozómovo dominantnú neuropatiu **Charcot-Marie-Tooth typu 2D**.

> [!POCUT]
> **Môžeš počuť** aj o ribotymidíne (5-metyluridíne) a metylovaných purínoch v tRNA; doklad sme nenašli.

## 23.4 Ribozóm: začať, predĺžiť, skončiť

<!-- rozsah: 420 -->

Ribozóm spája aminokyseliny v poradí kodónov. Podľa času sa práca delí na tri fázy: iniciácia nastaví rámec na štart, elongácia opakuje jeden cyklus pre každý kodón, terminácia skončí na stop kodóne. Podjednotky, miesta A, P, E a polyzómy opisuje [→ 8.4](08_er_ribozomy#sec-8-4).

> [!JADRO]
> Iniciácia: malá podjednotka + iniciátorová tRNA nájde AUG. Elongácia: dekódovanie → peptidová väzba (rRNA) → posun, GTP. Terminácia: stop → uvoľňovací faktor. Reťazec rastie od N- k C-koncu.

### 23.4.1 Iniciácia: nájsť štart

Prvá, **iniciátorová tRNA** nesie metionín (v baktérii **formylmetionín**) a sadne do miesta P. Štart sa hľadá dvoma spôsobmi. V baktérii pár báz pred AUG leží **Shineova-Dalgarnova sekvencia**; páruje s 3′ koncom 16S rRNA, preto ribozóm začne aj vnútri polycistrónovej mRNA ([→ 22.5](22_transkripcia#sec-22-5)). Faktor IF3 drží malú podjednotku oddelenú od veľkej a pomáha vybrať štart, IF2 s GTP privedie iniciátorovú tRNA. V eukaryote nesie malá podjednotka faktor eIF2 s GTP a Met-tRNA; cez eIF4E a eIF4G sa naviaže na **čiapočku**, posúva sa ku 3′ koncu a začne na prvom AUG. Okolie AUG (Kozakova sekvencia, 5′-ACCAUGG-3′) určuje, ako ochotne ho malá podjednotka prijme; poly(A) chvost s PABP iniciáciu podporí. Nakoniec sa pripojí veľká podjednotka.

> [!POCUT]
> **Môžeš počuť** o troch bakteriálnych faktoroch IF1, IF2 a IF3; úlohu IF1 sme nedoložili.

### 23.4.2 Elongácia: cyklus na každý kodón

Každý kodón prejde tým istým cyklom ([Obr. 23.3](#fig-kruh-elongacia)). Elongačný faktor s GTP (EF-Tu v baktérii, eEF1A v eukaryote) privedie aminoacyl-tRNA do miesta A. rRNA veľkej podjednotky – ribozóm je **ribozým** – prenesie rastúci reťazec z tRNA v mieste P na aminoskupinu novej aminokyseliny (**peptidyltransferáza**). Faktor EF-G (eEF2) s GTP potom posunie ribozóm o kodón: prázdna tRNA prejde do E, tRNA s reťazcom do P. Reťazec tak rastie od N- k C-koncu. Na jednu peptidovú väzbu sa spotrebujú aspoň štyri makroergické väzby: dve z ATP pri nabití, dve z GTP na ribozóme. Baktéria pridá asi 20 aminokyselín za sekundu, kultivované ľudské bunky asi 13–18 a tkanivá myši asi 4–7.

![Obr. 23.3 — Elongácia ako slučka ⟳: dekódovanie, peptidová väzba a posun sa opakujú pre každý kodón. Bod zvratu je rozloženie GTP pri správnom párovaní; stop kodón cyklus ukončí.](fig/fig-kruh-elongacia.svg)

**Bod zvratu =** rozloženie GTP na elongačnom faktore: nastane len pri správnom párovaní, nesprávna tRNA dovtedy z miesta A odíde. Ribozóm sa tak pomýli asi raz na 10 000 aminokyselín. **Keď zlyhá** (aminoglykozid v dekódovacom mieste), ribozóm prijme aj nesprávne tRNA.

### 23.4.3 Terminácia: stop kodón

Pre stop kodón tRNA nie je. Do miesta A sa namiesto nej naviaže **uvoľňovací faktor**, bielkovina tvarom podobná tRNA, a reťazec sa od poslednej tRNA odpojí vodou. Baktéria má dva také faktory – RF1 číta UAA a UAG, RF2 UAA a UGA –, eukaryot jeden, eRF1, na všetky tri. Podjednotky sa oddelia a použijú sa na ďalší preklad; mRNA číta ďalší ribozóm alebo sa rozloží. Uvoľnený reťazec ešte nie je hotová bielkovina: zloží sa ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)) a často sa upraví – odstráni sa N-koncový metionín (z formylmetionínu najprv deformyláza odštiepi formylovú skupinu), proteolytické strihanie odstráni úseky z jedného alebo oboch koncov a na aminokyseliny sa pripoja chemické skupiny (fosforylácia, glykozylácia). Ak reťazec nesie signálnu sekvenciu, už počas prekladu ho SRP nasmeruje do ER ([→ 8.5](08_er_ribozomy#sec-8-5)).

## 23.5 Rozdiely ribozómov: lieky a jedy

<!-- rozsah: 280 -->

Baktéria a eukaryot sa líšia už pri prepise (promótor, [→ 22.2](22_transkripcia#sec-22-2)) a znova pri preklade: ribozóm 70S sa od cytosolového 80S líši rRNA aj faktormi; mitochondriálny sa podobá bakteriálnemu. Na tomto rozdiele stojí výber antibiotík aj ich nežiaduce účinky.

> [!JADRO]
> Baktéria: 70S, formylmetionín, Shine-Dalgarno, preklad už počas prepisu. Eukaryot: 80S, metionín, čiapočka a skenovanie. Mitochondria ≈ baktéria → antibiotikum ju môže zasiahnuť.

| Znak | Baktéria {zel} | Cytosol eukaryota {fial} |
| --- | --- | --- |
| Ribozóm | 70S (30S + 50S) | 80S (40S + 60S), [→ 8.4](08_er_ribozomy#sec-8-4) |
| Prvá aminokyselina | formylmetionín | metionín |
| Štart | Shine-Dalgarno, aj vnútri mRNA | čiapočka, prvé AUG |
| mRNA | polycistrónová, preklad počas prepisu ([→ 22.5](22_transkripcia#sec-22-5)) | monocistrónová |
| Faktory | IF, EF-Tu, EF-G, RF1 a RF2 | aspoň 10 eIF, eEF1A, eEF2, eRF1 |
| Podobá sa mu | mitochondriálny 55S | — |

| Krok | Látka | Cieľ a účinok |
| --- | --- | --- |
| iniciácia | linezolid | 23S rRNA; nevznikne funkčný komplex 70S; aj mitochondrie |
| dekódovanie | aminoglykozidy (streptomycín, gentamicín) | 16S rRNA; chybné čítanie |
| dekódovanie | tetracyklíny (doxycyklín) | 30S; aminoacyl-tRNA nevstúpi do miesta A |
| peptidová väzba | chloramfenikol | peptidyltransferáza; aj mitochondrie |
| výstup reťazca | makrolidy (erytromycín) | 23S rRNA; reťazec neprejde ribozómom |
| posun | toxín záškrtu | ADP-ribozyluje eEF2 ľudskej bunky |

> [!KLINIKA]
> **Hluchota po jednej dávke.** Variant m.1555A>G spodobní mitochondriálnu 12S rRNA (*MT-RNR1*) bakteriálnej, preto ju aminoglykozid viaže a poškodí vláskové bunky ucha; nosič sa mu vyhne, testujú sa príbuzní po matke ([→ 11.2](11_mitochondrie#sec-11-2)).

> [!KLINIKA]
> **Predčasný stop kodón** stojí za asi 11–12 % ľudských genetických chorôb, napríklad pri Duchennovej svalovej dystrofii. Aminoglykozidy uvoľnia dekódovanie a ribozóm stop občas prečíta (len experimentálne, sú toxické pre ucho a obličky). Ataluren mal pri tejto dystrofii podmienečnú registráciu v EÚ, neskôr ju Európska komisia stiahla; FDA ho neschválila.

> [!POZOR]
> **Nie každé antibiotikum brzdí ribozóm.** Penicilín bráni prepájaniu peptidoglykánu steny, rifampicín zastaví RNA-polymerázu baktérie ([→ 22.3](22_transkripcia#sec-22-3)).

Linezolid brzdí aj mitochondrie, preto pri dlhšej liečbe hrozí útlm kostnej drene.

## 23.6 Súhrn a rýchle rozlíšenie

<!-- rozsah: 65 -->

Krok, jeho strážca a čo ho pokazí.

| Krok | Kto | Kontroluje | Pokazí |
| --- | --- | --- | --- |
| kód | — | kodón → aminokyselina | posun rámca, predčasný stop |
| nabitie | syntetáza, ATP | správnu aminokyselinu | anti-Jo-1, *GARS1* |
| dekódovanie | EF-Tu/eEF1A, GTP | antikodón ku kodónu | aminoglykozidy |
| väzba | rRNA veľkej podjednotky | — | chloramfenikol |
| posun | EF-G/eEF2, GTP | o jeden kodón | toxín záškrtu |
| koniec | uvoľňovací faktor | stop kodón | predčasný stop |

## 23.7 Otázky na zopakovanie

```quiz
? Prečo kodón nemôže mať dve bázy a prečo má jedna aminokyselina viac kodónov?
= Dvojice zo štyroch báz dajú len 16 slov, aminokyselín je 20. Trojice dajú 64, teda viac, než treba: 61 kodónov sa rozdelí medzi 20 aminokyselín a kód je degenerovaný. [→ 23.2](#sec-23-2)
? Syntetáza omylom pripojí valín na tRNA pre izoleucín. Prečo to ribozóm nezachytí?
= Ribozóm kontroluje len párovanie antikodónu s kodónom, nie aminokyselinu. Chybu musí opraviť syntetáza sama (editácia): chybný aminoacyl-AMP rozloží alebo nesprávnu aminokyselinu odštiepi z už nabitej tRNA. [→ 23.3](#sec-23-3)
? Prečo človeku stačí v mitochondriách 22 druhov tRNA na všetky kodóny?
= Tretia báza kodónu páruje voľnejšie (wobble), v mitochondriách ešte voľnejšie; jedna tRNA tak prečíta viac kodónov tej istej aminokyseliny, v mitochondriách až štyri. [→ 23.3](#sec-23-3)
? Prečo sa nesprávna tRNA v mieste A spravidla neudrží?
= Elongačný faktor rozloží GTP až pri správnom párovaní antikodónu s kodónom; dovtedy tRNA ľahko odíde. Aminoglykozid toto rozlišovanie oslabí. [→ 23.4](#sec-23-4)
@ fig-kruh-elongacia
? Prečo baktéria začne preklad aj uprostred mRNA, ale bunka človeka spravidla na prvom AUG? Spoj s operónom.
= Bakteriálna Shine-Dalgarnova sekvencia páruje s 16S rRNA pred každým génom polycistrónovej mRNA z operónu. Eukaryotická malá podjednotka sadne na čiapočku a skenuje k prvému AUG. [→ 23.4](#sec-23-4) · [→ 22.5](22_transkripcia#sec-22-5)
? Prípad: 20-ročnej žene s ťažkou infekciou podali gentamicín a o týždeň obojstranne ohluchla. Rovnako sa to stalo jej bratovi. Čo hľadať a čo poradiť rodine?
= Mitochondriálny variant m.1555A>G v 12S rRNA (*MT-RNR1*): rRNA sa podobá bakteriálnej a viaže aminoglykozid. Dedí sa po matke, preto testovať príbuzných po matke a nosičom aminoglykozidy nepodávať. [→ 23.5](#sec-23-5) · [→ 11.2](11_mitochondrie#sec-11-2)
```

## 23.8 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002 – [From RNA to Protein](https://www.ncbi.nlm.nih.gov/books/NBK26829/), [The Genetic Systems of Mitochondria and Plastids](https://www.ncbi.nlm.nih.gov/books/NBK26924/). NCBI Bookshelf.
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd., Sunderland: Sinauer, 2000 – [Translation of mRNA](https://www.ncbi.nlm.nih.gov/books/NBK9849/), [Processing of Ribosomal and Transfer RNAs](https://www.ncbi.nlm.nih.gov/books/NBK9864/). NCBI Bookshelf.
- Brown TA: *Genomes*, 2. vyd., Oxford: Wiley-Liss, 2002 – [Synthesis and Processing of the Proteome](https://www.ncbi.nlm.nih.gov/books/NBK21111/). NCBI Bookshelf.
- Translation Phases in Eukaryotes. In: *Ribosome Biogenesis: Methods and Protocols*, 2022 – [kap. 13](https://www.ncbi.nlm.nih.gov/books/NBK586875/). NCBI Bookshelf.
- Mattick J, Amaral P: *RNA, the Epicenter of Genetic Information*, 2022 – [The ‘Genetic Code'](https://www.ncbi.nlm.nih.gov/books/NBK595937/). NCBI Bookshelf.
- National Research Council: *Catalyzing Inquiry at the Interface of Computing and Biology*, 2005 – [kap. 1](https://www.ncbi.nlm.nih.gov/books/NBK25457/). NCBI Bookshelf.
- Baron S (ed.): *Medical Microbiology*, 4. vyd., 1996 – [Genetic Information in Microbes](https://www.ncbi.nlm.nih.gov/books/NBK7908/). NCBI Bookshelf.
- *Nursing Pharmacology*, 2. vyd., 2023 – [Antimicrobials](https://www.ncbi.nlm.nih.gov/books/NBK594998/). NCBI Bookshelf.

**Databázy, odporúčania a prehľady**

- NCBI Taxonomy: [The Genetic Codes](https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi) – štandardný kód a mitochondriálny kód stavovcov.
- Madame Curie Bioscience Database: [Molecular Biology of the OXPHOS System](https://www.ncbi.nlm.nih.gov/books/NBK6292/); [Therapies of Nonsense-Associated Diseases](https://www.ncbi.nlm.nih.gov/books/NBK6183/). NCBI Bookshelf.
- GeneReviews (NCBI Bookshelf): [Nonsyndromic Hearing Loss and Deafness, Mitochondrial](https://www.ncbi.nlm.nih.gov/books/NBK1422/); [GARS1-Associated Axonal Neuropathy](https://www.ncbi.nlm.nih.gov/books/NBK1242/).
- StatPearls (NCBI Bookshelf): [Biochemistry, Protein Synthesis](https://www.ncbi.nlm.nih.gov/books/NBK545161/), 2023; [Streptomycin](https://www.ncbi.nlm.nih.gov/books/NBK555886/); [Gentamicin](https://www.ncbi.nlm.nih.gov/books/NBK606087/), 2024; [Aminoglycosides (mycobacteria)](https://www.ncbi.nlm.nih.gov/books/NBK557666/); [Doxycycline](https://www.ncbi.nlm.nih.gov/books/NBK555888/), 2025; [Minocycline](https://www.ncbi.nlm.nih.gov/books/NBK554519/), 2023; [Azithromycin](https://www.ncbi.nlm.nih.gov/books/NBK557766/), 2024; [Macrolides](https://www.ncbi.nlm.nih.gov/books/NBK547678/); [Erythromycin](https://www.ncbi.nlm.nih.gov/books/NBK532249/); [Linezolid](https://www.ncbi.nlm.nih.gov/books/NBK539793/), 2024; [Acute Pharyngitis](https://www.ncbi.nlm.nih.gov/books/NBK559007/), 2024; [Penicillin](https://www.ncbi.nlm.nih.gov/books/NBK554560/).
- Pederson T: *FASEB J* 2026;40:e71529 (len abstrakt). [PMID 41685970](https://pubmed.ncbi.nlm.nih.gov/41685970/) · Hong SH: *Methods Protoc* 2019;2:E80 (len abstrakt). [PMID 31597405](https://pubmed.ncbi.nlm.nih.gov/31597405/)
- van der Gulik PTS: *J Mol Biol* 2025;437:169187 (len abstrakt). [PMID 40383699](https://pubmed.ncbi.nlm.nih.gov/40383699/) · Ramirez-Moya J a kol.: *J Mol Biol* 2025;437:169414 (len abstrakt). [PMID 40907939](https://pubmed.ncbi.nlm.nih.gov/40907939/)
- Torres AG: *Bioinform Biol Insights* 2019;13 (len abstrakt). [PMID 31447549](https://pubmed.ncbi.nlm.nih.gov/31447549/) · Gao L a kol.: *Nat Cell Biol* 2024;26:100 (len abstrakt). [PMID 38191669](https://pubmed.ncbi.nlm.nih.gov/38191669/)
- Hartmann RK a kol.: *Prog Mol Biol Transl Sci* 2009 (len abstrakt). [PMID 19215776](https://pubmed.ncbi.nlm.nih.gov/19215776/) · Brzezniak LK a kol.: *RNA Biol* 2011 (len abstrakt). [PMID 21593607](https://pubmed.ncbi.nlm.nih.gov/21593607/)
- Lightowlers RN, Chrzanowska-Lightowlers ZM: *RNA Biol* 2010;7:282 (len abstrakt). [PMID 20458175](https://pubmed.ncbi.nlm.nih.gov/20458175/) · Koripella RK a kol.: *Nat Commun* 2021 (len abstrakt). [PMID 34127662](https://pubmed.ncbi.nlm.nih.gov/34127662/) · Tucker EJ a kol.: *Cell Metab* 2011 (len abstrakt). [PMID 21907147](https://pubmed.ncbi.nlm.nih.gov/21907147/)
- Horiuchi a kol.: *Clin Case Rep* 2024;12:e8990 (len abstrakt). [PMID 38831985](https://pubmed.ncbi.nlm.nih.gov/38831985/) · Györfi a kol.: *Pract Neurol* 2026;26:362 (len abstrakt). [PMID 41219116](https://pubmed.ncbi.nlm.nih.gov/41219116/) · Varvara a kol.: *J Neurogenet* 2024;38:184 (len abstrakt). [PMID 39599995](https://pubmed.ncbi.nlm.nih.gov/39599995/)
- d'Aquino AE, Kim DS, Jewett MC: *Annu Rev Chem Biomol Eng* 2018 (len abstrakt). [PMID 29589973](https://pubmed.ncbi.nlm.nih.gov/29589973/) · Pichon X a kol.: *J Cell Biol* 2016 (len abstrakt). [PMID 27597760](https://pubmed.ncbi.nlm.nih.gov/27597760/) · Gerashchenko MV a kol.: *Nucleic Acids Res* 2021 (len abstrakt). [PMID 33264395](https://pubmed.ncbi.nlm.nih.gov/33264395/)
- Shin a kol.: *Nucleic Acids Res* 2023 (len abstrakt). [PMID 37246715](https://pubmed.ncbi.nlm.nih.gov/37246715/) · Gholami a kol.: *J Chem Inf Model* 2023 (len abstrakt). [PMID 36802593](https://pubmed.ncbi.nlm.nih.gov/36802593/)
- Hu D a kol.: *Immunopharmacol Immunotoxicol* 2016 (len abstrakt). [PMID 27788606](https://pubmed.ncbi.nlm.nih.gov/27788606/) · Bibel B a kol.: *Nucleic Acids Res* 2025 (len abstrakt). [PMID 39907106](https://pubmed.ncbi.nlm.nih.gov/39907106/) · Yang W a kol.: *J Antibiot* 2025 (len abstrakt). [PMID 39420155](https://pubmed.ncbi.nlm.nih.gov/39420155/)
- Shi J a kol.: *Biomedicines* 2026 (len abstrakt). [PMID 43087864](https://pubmed.ncbi.nlm.nih.gov/43087864/) · Wang a kol.: *Mol Ther Nucleic Acids* 2017 (len abstrakt). [PMID 28624217](https://pubmed.ncbi.nlm.nih.gov/28624217/) · Teodorowicz, Mühlemann: *J Mol Biol* 2026 (len abstrakt). [PMID 41887363](https://pubmed.ncbi.nlm.nih.gov/41887363/)
- Khaidarov S a kol.: *Genes* 2026 (len abstrakt). [PMID 42510866](https://pubmed.ncbi.nlm.nih.gov/42510866/) · Bello L a kol.: *Drugs R D* 2025 (len abstrakt). [PMID 40434600](https://pubmed.ncbi.nlm.nih.gov/40434600/)
- Temperley a kol.: *Science* 2010;327:301 (len abstrakt). [PMID 20075246](https://pubmed.ncbi.nlm.nih.gov/20075246/) · Nadler a kol.: *Nat Commun* 2022;13:6406 (len abstrakt). [PMID 36302763](https://pubmed.ncbi.nlm.nih.gov/36302763/) · Krüger a kol.: *Nat Commun* 2023;14:30 (len abstrakt). [PMID 36596788](https://pubmed.ncbi.nlm.nih.gov/36596788/)
- Wakigawa a kol.: *Nat Commun* 2026;17:6128 (len abstrakt). [PMID 42481489](https://pubmed.ncbi.nlm.nih.gov/42481489/) · Uday a kol.: *Proteins* 2025;93:279 (len abstrakt). [PMID 38148682](https://pubmed.ncbi.nlm.nih.gov/38148682/)
- Yuan a kol.: *Curr Issues Mol Biol* 2026;48:396 (len abstrakt). [PMID 42042056](https://pubmed.ncbi.nlm.nih.gov/42042056/) · Porter a kol.: *Nucleic Acids Res* 2026;54:gkag082 (len abstrakt). [PMID 41641696](https://pubmed.ncbi.nlm.nih.gov/41641696/)

**Obrázky**

Všetky schémy sú vlastné, kreslené z faktov tejto kapitoly; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
