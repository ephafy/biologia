---
num: 24
title: Epigenetika: metylácia DNA, históny a imprinting
part: Tok genetickej informácie
crumb: Epigenetika
eyebrow: Tok genetickej informácie · pamäť génov
standfirst: Kapitola prejde celú os molekula → bunka → dedičnosť → porucha → dôkaz a zásah: chemická značka na DNA alebo históne určí, ktoré gény bunka číta, a bunka ju odovzdá potomstvu. Delí sa podľa toho, čo sa so značkou deje – zapíše sa na cytozín alebo na histón, zmaže sa a nastaví nanovo, nesie pôvod od rodiča –, potom podľa poruchy v nádore a nakoniec podľa toho, ako sa značka zmeria a zvráti.
deps: [→ 13.4 Nukleozóm drží náboj](13_chromatin_chromozom#sec-13-4) · [→ 13.6 Otvorený a zatvorený chromatín](13_chromatin_chromozom#sec-13-6) · [→ 21.4 Vidlica](21_replikacia#sec-21-4) · [→ 22.6 Eukaryot: kombinácia faktorov](22_transkripcia#sec-22-6)
next: [→ 25 Nekódujúce RNA a RNA interferencia](25_nekodujuce_rna)
reviewed: —
stupen: A
rozsah_dovod: pokrytie podkladu – po audite úplnosti pribudli tabuľky génov metylovaných v nádoroch, metód podľa princípu a epigenetických liekov, histónový kód, ubikvitinácia a fosforylácia; audit snímok 23. 12.: Rettov syndróm (MeCP2), domény a spolupráca DNMT, oprava miesta de novo metylácie (epiblast), DNMT1o, SMUG1, SUMO, nerovnováha aparátu v nádore, ďalšie markery a metódy (bez bisulfitu, jedna bunka, re-ChIP)
---

## 24.1 Pamäť nad sekvenciou
<!-- rozsah: 165 -->

Hepatocyt a neurón nesú tú istú DNA, no každý prepisuje iné gény ([→ 22.6](22_transkripcia#sec-22-6)) a po delení ostane tým, čím bol. Výber génov teda bunka odovzdáva spolu s DNA; hovorí sa tomu **bunková pamäť**. Čo bunka pri delení dedí mimo samotnej sekvencie, je **epigenetická informácia**. Slovo použil C. H. Waddington v roku 1942 pre vývinové deje od genotypu k fenotypu; dnešný význam je užší.

> [!JADRO]
> **Epigenetická značka** = chemická úprava DNA alebo histónu bez zmeny sekvencie → mení, ktoré gény sa čítajú → pri mitóze sa dedí, pred ďalšou generáciou sa väčšinou zmaže, dá sa zvrátiť.

Pamäť nesú metylácia DNA, úpravy histónov, nekódujúce RNA ([→ 25.1](25_nekodujuce_rna#sec-25-1)) a remodelácia nukleozómov ([→ 13.6](13_chromatin_chromozom#sec-13-6)). Sedí priamo v chromatíne pri géne, ktorý ovláda, mení sa s prostredím a stravou a v každom tkanive je iná: časť cytozínov pred guanínom je metylovaná len v niektorých tkanivách ([→ 24.2](#sec-24-2)). Na potomka prejde len výnimočne, lebo gaméty väčšinu značiek zmažú. Kapitola ide za značkou od zápisu po liek ([Obr. 24.1](#fig-epigenetika-mapa)).

![Obr. 24.1 — Mapa kapitoly: zapísať, zmazať, zdediť od rodiča; porucha v nádore, dôkaz a zásah.](fig/fig-epigenetika-mapa.svg)

## 24.2 Metyl na cytozíne: zapísať a skopírovať
<!-- rozsah: 450 -->

Sekcia ide od reakcie k miestam v genóme; enzýmy delí podľa toho, či vzor zakladajú, alebo len kopírujú.

> [!JADRO]
> **DNMT** prenesie metyl zo **SAM** na cytozín v **CpG** → **5-metylcytozín**. **DNMT3A/3B** zapíšu nový vzor, **DNMT1** s **UHRF1** ho po replikácii skopíruje. Metylovaný ostrov promótora → gén mlčí.

**Reakcia.** DNA-metyltransferáza (DNMT) prenesie metylovú skupinu zo S-adenozylmetionínu (SAM) na uhlík 5 pyrimidínového kruhu cytozínu a vznikne **5-metylcytozín** (5mC). Enzým sa pri tom dočasne kovalentne naviaže na cytozín, čo využijú lieky ([→ 24.7](#sec-24-7)). Zo SAM ostane S-adenozylhomocysteín (SAH), ktorý so SAM o enzým súťaží; pri hyperhomocysteinémii SAH stúpa a SAM klesá.

**Kde metyl sedí.** U cicavcov prevažne na **CpG**, cytozíne pred guanínom („p“ je fosfát medzi nimi). Protiľahlé vlákno má tiež CG, preto sa metylujú oba cytozíny súmerne. Metylovaných je asi 70 % CpG, najviac v centromérach, telomérach, na neaktívnom X ([→ 30.3 Dávka](30_dedicnost_pohlavie#sec-30-3)) a v opakovaniach; tak mlčia aj transpozóny, napríklad LINE-1, ktoré tvoria asi 17 % genómu ([→ 4.5](04_nukleove_kyseliny_geny#sec-4-5)). CpG je v genóme menej, než by dala náhoda: 5mC sa samovoľne deaminuje na tymín, ktorý oprava ako bežnú bázu nemusí rozpoznať, a zámena sa ustáli.

Výnimkou sú **CpG ostrovy**, úseky husté na CpG dlhé zvyčajne stovky nukleotidov, ktoré pri promótoroch zvyčajne ostávajú bez metylu. Má ich viac než polovica ľudských promótorov, hlavne génov potrebných v každej bunke (angl. *housekeeping*); tkanivovo špecifické gény ich mávajú zriedka. Niektoré ostrovy ležia mimo známych promótorov a samy spúšťajú prepis. Okraje ostrovov (angl. *shores*) majú metylu málo a v nádoroch sa menia najviac. Metylácia ostrova promótora gén zvyčajne umlčí: metyl prečíta bielkovina viažuca metylované CpG, napríklad **MeCP2**, a privolá komplex s HDAC ([→ 24.3](#sec-24-3)), ktorý chromatín zatvorí.

**Zapísať nanovo.** **DNMT3A** a **DNMT3B** zakladajú vzor tam, kde nebol: v zárodočných bunkách a v embryu po vymazaní ([→ 24.4](#sec-24-4)). Kam sadnú, určujú regulačné domény na N-konci, metyl prenesie katalytická doména na C-konci. Doména **ADD** sa viaže len na nemodifikovaný chvost H3 (bez metylu na lyzíne 4) ([→ 24.3](#sec-24-3)), preto promótor s H3K4me3 obídu; doména **PWWP** na H3K36me2/3, preto je metylované aj telo prepisovaného génu. **DNMT3L** sám metyl nepridá, no s DNMT3A v zárodočných bunkách, najmä v oocyte, smeruje metyláciu do prepisovaných úsekov.

**Skopírovať.** Po replikácii ([→ 21.4](21_replikacia#sec-21-4)) nesie metyl len staré vlákno: CpG je **hemimetylované**. **UHRF1** rozpozná hemimetylovanú DNA a pripojí ubikvitín na H3K18 a H3K23, ktorý privolá **DNMT1**; UHRF1 ju drží pri replikačnom aparáte, takže DNMT1 doplní metyl na nové vlákno ešte v S fáze. Je to slučka (⟳, [Obr. 24.2](#fig-kruh-udrziavanie)).

![Obr. 24.2 — Udržiavacia metylácia ako slučka: replikácia vytvorí hemimetylované CpG, UHRF1 a DNMT1 vrátia metyl na nové vlákno. Bod zvratu je hemimetylované miesto za vidlicou.](fig/fig-kruh-udrziavanie.svg)

**Bod zvratu =** hemimetylované CpG za vidlicou. S UHRF1 a DNMT1 sa vzor obnoví; bez nich alebo s liekom, ktorý DNMT1 zachytí, ostane nové vlákno holé a každé delenie podiel metylu zriedi na polovicu. Myš bez DNMT1 alebo UHRF1 neprežije vývin: metyl z genómu takmer zmizne a bez DNMT1 sa prebudia retrovírusom podobné prvky IAP.

Delba práce nie je ostrá: v opakovaniach metyl dopĺňajú aj DNMT3A a DNMT3B a DNMT1 s UHRF1 vie metylovať nanovo, hlavne retrotranspozóny.

> [!KLINIKA]
> **Rettov syndróm: porucha čítača metylu.** Dievča sa 6–18 mesiacov vyvíja zdanlivo normálne, potom stráca reč a účelné používanie rúk. Príčinou je heterozygotný, takmer vždy nový variant *MECP2* na X; náhodná inaktivácia X ([→ 30.3](30_dedicnost_pohlavie#sec-30-3)) urobí z mozgu mozaiku buniek s MeCP2 a bez neho (XD, [→ 30.5.2](30_dedicnost_pohlavie#sub-30-5-2)).

> [!POCUT]
> **Môžeš počuť** o izoformách DNMT3A1/3A2 a DNMT3B1/3B2 a cielení DNMT3B do pericentromerického heterochromatínu.

## 24.3 Značky na chvostoch histónov
<!-- rozsah: 460 -->

Chvosty histónov trčia z nukleozómu ([→ 13.4](13_chromatin_chromozom#sec-13-4)) a enzýmy na ich lyzín, arginín, serín či treonín pripájajú malé skupiny; opísaných je vyše 150 úprav. Značka sa zapisuje ako histón, písmeno aminokyseliny, jej poloha a úprava: H3K4me3 sú tri metyly na lyzíne 4 histónu H3. Delia sa podľa pripojenej skupiny; od nej závisí, či chvost zmení náboj, a tým väzbu s DNA, alebo len vytvorí miesto pre ďalšiu bielkovinu.

> [!JADRO]
> **Zapisovač** pridá, **čítač** rozpozná, **mazač** odstráni. **Acetylácia** zruší kladný náboj lyzínu → chromatín sa otvorí. **Metylácia** náboj nemení, rozhodne čítač: H3K4me3 = prepis, H3K9me3 a H3K27me3 = ticho.

Skupiny pre zapisovače dodáva metabolizmus: acetyl-CoA, SAM, ATP a pri sirtuínoch NAD⁺.

**Acetylácia lyzínu** je najlepšie preskúmaná a mení sa za minúty. Histónacetyltransferáza (HAT) prenesie acetyl z acetyl-CoA na lyzín, zruší jeho kladný náboj a chvost drží zápornú DNA slabšie; acetyl-lyzín navyše rozpozná **bromodoména** čítačov. HAT **typu A** sú jadrové (napríklad CBP a p300), **typu B** cytoplazmatické a acetylujú čerstvo vyrobené históny. Históndeacetylázy (HDAC) tvoria triedy I, IIa, IIb a IV závislé od zinku a triedu III, **sirtuíny**, závislú od NAD⁺. Deacetylácia chromatín zatvorí. Sirtuíny odoberajú aj H4K16ac, znak voľného chromatínu, a H3K56ac.

**Metylácia** nesie na lyzíne jeden až tri metyly, na arginíne jeden alebo dva (súmerne či nesúmerne). Píšu ju lyzínové metyltransferázy (KMT, často so **SET doménou**) a arginínové (PRMT), metyl dáva SAM. Mazače sú dvojaké: **LSD1** s FAD zoberie jeden alebo dva metyly z H3K4 či H3K9, demetylázy s doménou **JmjC** potrebujú Fe²⁺ a α-ketoglutarát ako TET ([→ 24.4](#sec-24-4)). Význam značky dáva miesto:

| | Gén sa číta {zel} | Gén mlčí {fial} |
| --- | --- | --- |
| Promótor | H3K4me3 okolo začiatku prepisu (SET, Trithorax) | H3K27me3 od **PRC2** (EZH1 alebo EZH2) – fakultatívny heterochromatín |
| Ďalej po géne | H3K36me3 v tele (SETD2), H3K79me na 5′ konci (Dot1) | — |
| Opakovania pri centromére | — | H3K9me3 → HP1 → H4K20me3 |

Pri génoch vývinových transkripčných faktorov sedí H3K4me3 aj H3K27me3 naraz: **bivalentný** chromatín čaká medzi zapnutím a vypnutím.

**Fosforylácia** pridá záporný náboj na serín alebo treonín. Kináza **aurora B** fosforyluje H3S10 v mitóze ([→ 16.7](16_bunkovy_cyklus_mitoza#sec-16-7)); spolu s acetylom na K14 ho čítajú bielkoviny 14-3-3. Čítanie značiek v kombinácii sa volá **histónový kód**; kombinácií na jednom chvoste je veľmi veľa. **γH2AX**, variant H2AX fosforylovaný na seríne 139, vznikne hneď pri dvojvláknovom zlome a je potrebný na opravu. Fosfát na H3S10 navyše bráni metylácii susedného H3K9; pri apoptóze ([→ 46.2](46_apoptoza_nekroza#sec-46-2)) kináza Mst1 fosforyluje H2BS14 a chromatín sa zhustí.

**Ubikvitinácia**: ubikvitín aktivuje enzým E1, prevezme konjugačný E2 a na lyzín pripojí ligáza E3, ktorá vyberá cieľ ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)). Reťazec ubikvitínov (polyubikvitinácia) posiela bielkovinu do proteazómu; histón dostane zvyčajne jediný (monoubikvitinácia), ktorý ho nerozloží, len zmení väzby: H2AK119ub od PRC1 drží spolu s H3K27me3 Polycomb ticho a odstraňujú ho deubikvitinázy. **Sumoylácia** pripojí rovnakou kaskádou bielkovinu **SUMO** príbuznú ubikvitínu; transkripčnému faktoru mení aktivitu a umiestnenie, na históne privolá HDAC a HP1. **ADP-ribozylácia**: PARP1 a PARP2 skladajú z NAD⁺ reťazce poly(ADP-ribózy); PARP1 sa pri poškodení DNA silno aktivuje a inhibítory PARP sa používajú pri nádoroch s nefunkčným *BRCA*. **Citrulinácia**: PADI4 zmení arginín H3 na citrulín bez kladného náboja a chromatín sa otvorí.

**Prolín.** U kvasiniek mení izomerizácia prolínu chvosta H3 (Fpr4, *cis* na *trans*) metyláciu H3K36 (Set2); ktorý prolín rozhoduje, je sporné.

**Spolupráca s DNA.** Metylácia H3K9 privolá metyláciu DNA a metylované CpG uľahčia H3K9me; metylovaný ostrov nepustí Polycomb.

> [!POCUT]
> **Môžeš počuť** fosforyláciu tyrozínu a H3S28, mono-ADP-ribozyláciu, PADI2 a citrulináciu p53, PADI4 a JMJD6 ako demetylázy arginínu, DOT1L bez SET domény, bivalenciu ako podmienku pluripotencie a podporu H3K4me fosfátom na H3S10.

## 24.4 Zmazať a nastaviť nanovo
<!-- rozsah: 330 -->

Metylácia DNA sa počas vývinu jedinca dva razy zmaže takmer v celom genóme a zapíše nanovo. Cesty zmazania sa delia podľa toho, či metyl odstráni enzým (aktívna demetylácia), alebo sa len prestane kopírovať (pasívna).

> [!JADRO]
> **Pasívna**: DNMT1 chýba → delenie 5mC zriedi. **Aktívna**: **TET** oxiduje 5mC → **TDG** vyreže → oprava vráti cytozín. Dve vlny: **primordiálne pohlavné bunky** (zmažú aj imprinty) a **zygota** (imprinty prežijú).

**Pasívna demetylácia** je bod zvratu z Obr. 24.2: DNMT1 za vidlicou chýba alebo je zablokovaná. **Aktívnu** vedú dioxygenázy **TET** (TET1–3), ktoré s Fe²⁺, α-ketoglutarátom a kyslíkom postupne oxidujú metyl:

```chain
5mC → TET → 5-hydroxymetylcytozín (5hmC) → TET → 5-formylcytozín (5fC) → TET → 5-karboxylcytozín (5caC) → glykozyláza TDG vyreže bázu → bázová excízna oprava → **cytozín bez metylu**
```

Druhá, u cicavcov sporná cesta začína deamináciou: AID/APOBEC zmenia 5mC na tymín a 5hmC na 5-hydroxymetyluracil; prvý vyreže TDG, druhý hlavne SMUG1 a medzeru doplní bázová excízna oprava. Dokázala sa aj priama dekarboxylácia 5caC na cytozín, jej enzým však nie je známy. Oxidované formy sa môžu strácať aj riedením pri delení, v T-lymfocytoch hlavne tak; mechanizmus nie je ustálený.

**Vlna v zárodočnej línii.** **Primordiálne pohlavné bunky** ([→ 18.6](18_meioza_gametogeneza#sec-18-6)) vznikajú z epiblastu a u človeka v 5.–7. týždni stratia metyl na základnú úroveň. Zmažú sa somatické značky aj imprinty a neaktívny X sa znova zapne; vznikne totipotentný epigenóm. Bunky pritom potlačia DNMT3A, DNMT3B aj UHRF1, takže metyl nemá kto zapísať ani skopírovať; či imprinty miznú hlavne týmto riedením pri rýchlom delení, alebo aj aktívne, je sporné. Potom sa vzor zapíše podľa pohlavia jedinca. Niektoré úseky, aj pri génoch metabolických a neurologických chorôb, demetylácii unikajú; tak by značka mohla prejsť na potomka.

**Vlna po oplodnení.** V zygote TET3 oxiduje 5mC genómu spermie na 5hmC, takže prvojadrá ([→ 18.9](18_meioza_gametogeneza#sec-18-9)) sa líšia značkou. Materský genóm chráni pred TET3 hlavne materský faktor STELLA, preto metyl stráca prevažne pri štiepení. Metyl sa pri štiepení kopíruje zle aj preto, že oocytová izoforma **DNMT1o** ostáva v cytoplazme a do jadra vstúpi len prechodne v štádiu ôsmich buniek. Minimum metylu má blastocysta; nový vzor zapíšu DNMT3A a DNMT3B až pri implantácii v epiblaste (u myši za dva dni). Imprinty vlnu prežijú ([→ 24.5](#sec-24-5)).

> [!IMPORTANT]
> **[R] Revízia — otec aktívne, matka pasívne**
> Kedysi: genóm spermie sa v zygote demetyluje aktívne, materský len pasívne pri štiepení. Dnes: oba genómy strácajú metyl v zygote aktívne aj pasívne ešte pred prvým delením; delenie na otca a matku je zjednodušenie.

## 24.5 Imprinting: značka rodiča pôvodu
<!-- rozsah: 420 -->

Pri väčšine génov sa čítajú obe kópie. Pri **imprintovaných** génoch sa číta len kópia od jedného rodiča, lebo druhú umlčala metylácia zapísaná už v jeho gaméte: **genómový imprinting**. U myši je známych asi 150 takých génov, u človeka desiatky až stovky kandidátov.

> [!JADRO]
> **Imprint** = metylácia **ICR** zapísaná v gaméte jedného rodiča → prežije zygotu (ZFP57, DNMT1) → zmaže sa v pohlavných bunkách potomka. Chýba čítaná kópia → Praderov–Williho, Angelmanov, Beckwithov–Wiedemannov či Silverov–Russellov syndróm.

Imprintované gény ležia v zhlukoch s aspoň jedným materským a jedným otcovským génom. Zhluk riadi **kontrolná oblasť imprintu** (ICR), metylovaná len na alele jedného rodiča; z 25 dobre preskúmaných takých oblastí nesie 22 metyl od matky (vo väčšom zozname kandidátov je pomer vyrovnanejší).

```chain
zápis v gaméte (v oocyte DNMT3A s DNMT3L) → zygota: **ZFP57** sedne na metylované TGCCGC a cez KAP1 privolá DNMT1 → **imprint prežije demetyláciu** → DNMT1 ho kopíruje v každom delení → v pohlavných bunkách potomka zmazanie a zápis podľa jeho pohlavia
```

**Príklad: *H19* a *IGF2* na 11p15.5** ([Obr. 24.3](#fig-imprint-h19)). Materská ICR (IC1) je bez metylu a viaže CTCF ([→ 22.6](22_transkripcia#sec-22-6)), ktorý ako izolátor oddelí zosilňovače od *IGF2*, a tie preto zapnú *H19*. Na otcovskej alele je ICR metylovaná, CTCF nesadne a zosilňovače zapnú *IGF2*. Susedná IC2 riadi gény *CDKN1C*, *KCNQ1OT1* a *KCNQ1*.

![Obr. 24.3 — Imprinting H19 a IGF2: na materskej alele CTCF na nemetylovanej ICR oddelí zosilňovače od IGF2, na otcovskej metylovaná ICR CTCF nepustí a zosilňovače zapnú IGF2.](fig/fig-imprint-h19.svg)

> [!KLINIKA]
> **Rast na 11p15.5.** **Beckwithov–Wiedemannov syndróm**: makrozómia, makroglosia, omfalokéla, asymetrické zväčšenie tela, hypoglykémia novorodenca, embryonálne nádory (Wilmsov, hepatoblastóm). Príčina: strata metylu na materskej IC2 (*CDKN1C* stíchne) 50 %, otcovská dizómia 11p15.5 20 %, zisk metylu na materskej IC1 5 %. **Silverov–Russellov syndróm** je zrkadlo: rast obmedzený už v maternici, asymetria; IC1 hypometylovaná u 35–67 %, materská dizómia 7 u 7–10 %. Lieči sa rastovým hormónom.

**Praderov–Williho** a **Angelmanov syndróm** vznikajú v tom istom úseku 15q11.2–q13, no z opačnej strany ([Obr. 24.4](#fig-imprint-15q)). Z otcovskej kópie sa čítajú *SNURF-SNRPN*, *MKRN3*, *MAGEL2*, *NDN*, *NPAP1* a zhluk *SNORD116*; v neurónoch mozgu a miechy sa *UBE3A* číta len z materskej. Rovnakú stratu spôsobí delécia, **uniparentálna dizómia** (obe kópie od jedného rodiča, [→ 41.3.3](41_aneuploidie#sub-41-3-3)) aj porucha centra imprintu.

![Obr. 24.4 — Úsek 15q11.2–q13: otcovská kópia číta SNRPN a ďalšie gény, materská UBE3A v neurónoch. Strata otcovskej kópie vedie k Praderovmu–Williho syndrómu, strata materskej k Angelmanovmu.](fig/fig-imprint-15q.svg)

| | Praderov–Williho syndróm {zel} | Angelmanov syndróm {fial} |
| --- | --- | --- |
| Chýba | otcovské gény | materský *UBE3A* v neurónoch |
| Delécia | otcovská, 60–70 % | materská, 65–75 % |
| Dizómia 15 | materská, asi 30–40 % | otcovská, 3–7 % |
| Porucha imprintu | 2–4 %, delécia centra pod 0,5 % | asi 3 % |
| Variant *UBE3A* | — | asi 11 % |
| Prejav | ťažká hypotónia a zlé pitie dojčaťa, potom prejedanie, obezita, hypogonadizmus | ťažké oneskorenie vývinu, takmer bez reči, ataxia, časté smiatie, mikrocefália, kŕče |

> [!KLINIKA]
> **Od nálezu k príčine.** Metylačný test 15q11.2–q13 potvrdí Praderov–Williho syndróm a zachytí asi 80 % Angelmanovho. Samotný metylačný test (MSP) nerozlíši deléciu, dizómiu a poruchu imprintu; MS-MLPA deléciu zachytí a určí jej typ, dizómiu od poruchy imprintu rozlíši až analýza polymorfizmov. Od mechanizmu závisí riziko pre súrodenca: väčšinou pod 1 %, niekedy až 50 %. Samotný nález delécie (FISH, čip) nezachytí dizómiu ani poruchu imprintu, takže diagnózu nevylúči. Hyperfágiu mierni diazoxid-cholín.

## 24.6 Nádor: priveľa a primálo metylu
<!-- rozsah: 295 -->

V nádorovej bunke sa metylácia pokazí oboma smermi naraz: genóm ako celok metyl stráca, CpG ostrovy vybraných promótorov ho pridávajú. Zmeny sa delia podľa zásahu: jeden gén, celý genóm, aparát značiek.

> [!JADRO]
> **Hypermetylácia** ostrova promótora → supresor mlčí bez mutácie. **Globálna hypometylácia** → nestabilné chromozómy, prebudené transpozóny. Asi polovica novoobjavených nádorových génov kóduje **epigenetický aparát**.

**Umlčanie supresora.** Pri hypermetylácii ostrova promótora nesadnú transkripčné faktory a gén sa neprepisuje. Supresorový gén ([→ 44.4](44_onkogeny_supresory#sec-44-4)) tak vypadne bez mutácie: umlčanie zastúpi mutáciu alebo stratu alely ako jeden z dvoch zásahov. V nádoroch hrubého čreva s mnohými metylovanými ostrovmi (fenotyp CIMP) býva umlčaný *MLH1*: chýba oprava chybného párovania (MMR) a vzniká mikrosatelitová nestabilita. Tabuľka triedi supresory s doloženou hypermetyláciou podľa úlohy génu.

| Úloha génu | Gény | Nádor s doloženou hypermetyláciou | Význam pre lekára |
| --- | --- | --- | --- |
| Oprava DNA | *MLH1*, *MGMT*, *BRCA1* | hrubé črevo (*MLH1*, *MGMT*), prsník (*BRCA1*, *MGMT*), hlava a krk (*MGMT*) | metylovaný *MGMT* predpovedá odpoveď na alkylačný liek ([→ 24.7](#sec-24-7)) |
| Brzda bunkového cyklu | *CDKN2A* (p16) | prsník, hlava a krk | prognóza |
| Bunková adhézia | *CDH1* (E-kadherín), *CDH13* (kadherín 13) | prsník (*CDH1*, *CDH13*), hrubé črevo (*CDH13*) | prognóza (*CDH1*) |
| Signalizácia a apoptóza | *APC*, *PTEN*, *DAPK*, *RASSF1A* | hrubé črevo (*APC*), prsník (*PTEN*, *RASSF1A*), hlava a krk (*DAPK*, *RASSF1A*) | prognóza (*PTEN*, *DAPK*) |
| Detoxikácia | *GSTP1* | prostata, prsník | v prostate najstálejšie doložená zmena; samostatný diagnostický test z nej nevznikol |
| Odpoveď na estrogén | *ESR1* (receptor estrogénu α) | prsník | prognóza |

Hypermetylovaná DNA nádoru je tak aj biomarker: časť sa dá zachytiť v sére (*CDKN2A*, *DAPK*, *RASSF1A*) a pri trojito negatívnom karcinóme prsníka predpovedá hypermetylácia *BRCA1*, *CDH1*, *CDKN2A*, *ESR1*, *GSTP1*, *MGMT* a *PTEN* horšie prežitie.

> [!KLINIKA]
> **Sporadický nádor, či Lynchov syndróm?** Keď v nádore chýba bielkovina MLH1, vyšetrí sa metylácia jeho promótora. Metylovaný promótor svedčí pre sporadické umlčanie; nemetylovaný vedie k hľadaniu zárodočnej mutácie génov MMR (**Lynchov syndróm**), ktorá sa týka aj príbuzných.

**Uvoľnený genóm.** Globálna hypometylácia robí chromozómy nestabilnými a prebúdza transpozóny ako LINE-1. Strata metylu na promótore zapne gén, ktorý mal mlčať; doložené je to pri jednotlivých protoonkogénoch, nie ako pravidlo, a pri génoch imunitných kontrolných bodov: nemetylovaný promótor *CTLA4* sprevádza vyššia expresia a pri karcinóme obličky či hlavy a krku lepšia odpoveď na ich inhibítory.

**Pokazený aparát.** Supresor stíchne aj pri nerovnováhe zapisovačov a mazačov: HDAC sa naviaže, kam nepatrí, HAT oslabne, zmení sa množstvo metyltransferáz (KMT) či demetyláz (KDM) lyzínu. Nádory majú zmenené rozloženie H3K27ac na zosilňovačoch a H3K27me na promótoroch a mnohé už skoro stratia H4K16ac a H4K20me3; celkové hladiny značiek pri karcinóme prostaty predpovedali recidívu. Asi polovica novoobjavených génov opakovane mutovaných v nádoroch kóduje zapisovače, mazače, čítače či remodelačné komplexy. Zmeny, ktoré nádor poháňajú, sa volajú **epigenetické drivery** (angl. *epidrivers*), sprievodné sú „pasažieri“. Hladiny DNMT a TET menia aj miRNA ([→ 25.5](25_nekodujuce_rna#sec-25-5)).

> [!KLINIKA]
> **Odolnosť a karcinogény.** Epigenetické zmeny sa podieľajú aj na odolnosti nádoru voči chemoterapii: pomáhajú bunke uniknúť apoptóze, opraviť poškodenú DNA a udržať nádorové kmeňové bunky. Niektoré karcinogény menia len epigenetické značky a DNA nepoškodzujú (negenotoxické); krátkodobé testy mutagenity ich preto nezachytia.

Epigenetiku skúmajú aj pri ateroskleróze, epilepsii a pri autoimunitných, neurodegeneratívnych a duševných chorobách; uvoľnený chromatín jedného génu vysvetľuje **facioskapulohumerálnu dystrofiu** ([→ 13.6](13_chromatin_chromozom#sec-13-6)).

## 24.7 Dôkaz a zásah: zmerať a zvrátiť
<!-- rozsah: 460 -->

Epigenetickú zmenu od mutácie odlišuje, že sa dá liekom zvrátiť; dá sa aj zmerať ako ukazovateľ choroby. Metódy sa delia podľa toho, čo sa s DNA stane pred čítaním (bisulfit, štiepenie enzýmom, záchyt, imunoprecipitácia, žiadna úprava), lieky podľa enzýmu, ktorý brzdia.

> [!JADRO]
> **Bisulfit** zmení nemetylovaný C na U, 5mC nechá → metylácia = rozdiel C/T v sekvencii. Históny: **ChIP**. Lieky: **azacitidín**, **decitabín** (DNMT1), **inhibítory HDAC**, **tazemetostat** (EZH2).

### 24.7.1 Zmerať

Väčšina metód stojí na **bisulfitovej konverzii**: hydrogénsiričitan deaminuje nemetylovaný cytozín na uracil, ktorý PCR ([→ 51.2](51_pcr_klonovanie_sekvenovanie#sec-51-2)) prečíta ako tymín; 5mC ostane cytozínom. Rozdiel metylácie sa tak stane rozdielom sekvencie. Bisulfit však DNA štiepi a časť jej stratí, čo vadí hlavne pri malom množstve, napríklad pri voľnej DNA z plazmy (tekutá biopsia). Šetrnejšia enzymatická konverzia vystačí s 50–100 ng DNA.

| Čo sa s DNA stane pred čítaním | Metóda | Čo výsledok povie | Použitie |
| --- | --- | --- | --- |
| bisulfit → PCR jedného úseku | **MSP** (PCR špecifická pre metyláciu): jeden pár primerov na metylovanú, druhý na nemetylovanú verziu | áno alebo nie na géli; býva falošne pozitívna aj negatívna | rýchly dôkaz úseku |
| | **qMS-PCR** | to isté kvantitatívne | podiel metylácie |
| | **MS-HRM** | podiel metylácie z krivky topenia produktu | lacný skríning |
| | **Pyrosekvenovanie**: zabudovaný nukleotid uvoľní pyrofosfát, sulfuryláza z neho urobí ATP a luciferáza svetlo | podiel metylácie pri každom CpG zvlášť | *MGMT* |
| | **MS-ddPCR** | spočíta metylované molekuly v tisícoch kvapôčok | málo DNA, mozaika; nádorová DNA v krvi (ctDNA), *MGMT* |
| bisulfit → celý genóm | **WGBS** (bisulfitové sekvenovanie celého genómu); **RRBS** (štiepenie enzýmom MspI obohatí CpG ostrovy); čipy **Infinium 450K/EPIC** s vopred vybranými CpG; z jednej bunky **scBS-seq**, **scRRBS** | metylácia po bázach, aj rozdiely medzi bunkami | výskum |
| | **TAB-seq**, **oxBS-seq** | oddelia 5hmC od 5mC | výskum |
| štiepenie enzýmom citlivým na metyl, bez bisulfitu | **MS-MLPA**: enzým HhaI, až 55 úsekov z asi 50 ng DNA | metylácia aj počet kópií naraz | Praderov–Williho a Angelmanov syndróm vrátane typu delécie |
| | **MRE-seq**, **CHARM** | nemetylované CpG v celom genóme | výskum |
| záchyt metylovanej DNA | **MeDIP** (protilátka proti 5mC), **MBD-seq** (bielkovina viažuca metylované CpG) | metylované oblasti, nie jednotlivé bázy | výskum |
| imunoprecipitácia chromatínu | **ChIP**: protilátka proti značke vytiahne chromatín, DNA sa určí qPCR, čipom (ChIP-chip) alebo sekvenovaním (ChIP-seq) | kde v genóme značka histónu sedí; dve značky na úseku nemusia sedieť na jednom nukleozóme – to overí **re-ChIP**, dve imunoprecipitácie po sebe | značky histónov; potrebuje milióny buniek |
| bez konverzie | **sekvenovanie tretej generácie**: nanopór, SMRT | 5mC priamo pri čítaní natívnej molekuly | výskum |
| priame meranie bielkovín | **Hmotnostná spektrometria**, **ELISA**, Western blot, imunohistochémia | celkové množstvo upravených histónov | — |

Samotná MLPA zisťuje počet kópií úsekov: pri uveálnom melanóme monozómia 3 a amplifikácia 8q predpovedajú kratšie prežívanie bez relapsu.

Markery v praxi sa líšia orgánom a vzorkou.

| Orgán | Vzorka | Metylovaný gén | Na čo |
| --- | --- | --- | --- |
| hrubé črevo | plazma | *SEPT9*; *AKR1B1* | skríning (*AKR1B1* sa overuje) |
| hrubé črevo | stolica | *NDRG4* a *BMP3*; *SDC2* | skríning; *SDC2* zachytí asi 70 % pokročilých neoplázií |
| pľúca (nemalobunkový karcinóm) | nádorové tkanivo | *SHOX2*, *PITX2* | predpoveď prežitia |
| pľúca | plazma, moč, spútum | *CDO1*, *TAC1*, *SOX17*, *HOXA9* | včasný záchyt, overuje sa |
| prsník, prostata | nádor | *PITX2* | prsník: odpoveď na antracyklíny; prostata: riziko recidívy po operácii |

> [!KLINIKA]
> **Metylácia ako výsledok.** Metylovaný promótor *MGMT* v glioblastóme znamená, že nádor nevie opraviť poškodenie alkylačným liekom, a predpovedá lepšiu odpoveď naň. Krvný test *SEPT9* (FDA) je určený dospelým od 50 rokov, ktorí neabsolvujú odporúčaný skríning kolorektálneho karcinómu.

### 24.7.2 Zvrátiť

Lieky sa delia podľa enzýmu, ktorý brzdia; schválené boli hlavne pri nádoroch krvi.

| Cieľ | Liek | Ako pôsobí | Stav |
| --- | --- | --- | --- |
| DNMT, nukleozidové inhibítory | **azacitidín**, **decitabín** (analógy cytidínu) | pri replikácii sa zabudujú do DNA, DNMT1 sa na ne kovalentne naviaže a rozloží sa; vzor sa ďalej nekopíruje a umlčané gény sa znova čítajú | schválené 2004 a 2006 pri myelodysplázii, decitabín v EÚ aj pri akútnej myeloidnej leukémii |
| DNMT, nenukleozidové inhibítory | RG108, prokaínamid, hydralazín | viažu enzým priamo, do DNA sa nezabudujú | experimentálne; prokaínamid a hydralazín môžu vyvolať lupus – umlčané gény sa v T-lymfocytoch CD4⁺ znova čítajú |
| HDAC | **vorinostat**, **romidepsín**, **belinostat**, **panobinostat**; butyrát, trichostatín A | hyperacetylácia → diferenciácia, zástava rastu a apoptóza nádorovej bunky | vorinostat (2006) a romidepsín (2009) pri kožnom T-lymfóme, romidepsín (2011) a belinostat pri periférnom T-lymfóme, panobinostat (2015) v kombinácii pri mnohopočetnom myelóme; butyrát a trichostatín A výskum |
| HAT | garcinol, kyselina anakardová | prírodné inhibítory acetylácie | výskum |
| EZH2 | **tazemetostat** | brzdí zápis H3K27me3 | 2020: epiteloidný sarkóm, folikulárny lymfóm s mutáciou *EZH2* |
| DOT1L, G9a | pinometostat (DOT1L) | brzdí metyláciu H3K79 | klinická odpoveď skromná |
| demetylázy | deriváty tranylcypromínu (LSD1); GSK-J4, z ktorého vzniká GSK-J1 (KDM6) | LSD1 zoberie metyl z H3K4me1/2 a H3K9me1/2, KDM6 z H3K27me3 | skúmajú sa |

Rozhoduje aj dávka: decitabín sa podáva v nízkej dávke; pri vyšších dávkach jeho i nenukleozidových inhibítorov môže metylácia paradoxne stúpnuť. Lieky cez miRNA patria do [→ 25.7](25_nekodujuce_rna#sec-25-7).

> [!POCUT]
> **Môžeš počuť** aj to, čo sme nepotvrdili: smer zmien jednotlivých histónových značiek podľa orgánu nádoru a gény *HOXA5*, *TWIST* a *BCL2* v nádoroch; retrotranspozóny, ktoré unikajú preprogramovaniu, a presné načasovanie vĺn demetylácie; koľko DNA bisulfit rozloží a ako úplne premení cytozín; princíp qMS-PCR a pokrytie CpG ostrovov pri RRBS; inhibítory DNMT zebularín, psammaplín a EGCG, cytotoxicitu vysokej dávky a riziko celkovej hypometylácie; kurkumín ako inhibítor HAT a inhibítory LSD1 ORY-1001 a GSK2879552.

## 24.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 90 -->

Súhrn ide po mape z 24.1.

| Značka | Zapíše | Zmaže | Účinok | Dôkaz |
| --- | --- | --- | --- | --- |
| 5mC v CpG | DNMT3A/3B; kopíruje DNMT1 s UHRF1 | riedenie delením; TET → TDG | gén a transpozón mlčí | bisulfit |
| acetyl na lyzíne | HAT | HDAC, sirtuíny | chromatín sa otvorí | ChIP |
| metyl na lyzíne | KMT (SET), PRC2 | LSD1, JmjC | H3K4me3 prepis; H3K9me3, H3K27me3 ticho | ChIP |
| imprint | gaméta jedného rodiča | pohlavné bunky potomka | číta sa jedna kópia | metylačný test |
| nádor | hypermetylácia ostrova, hypometylácia | azacitidín, decitabín | supresor mlčí | MSP |

## 24.9 Otázky na zopakovanie

```quiz
? Prečo sa vzor metylácie pri delení zachová, hoci DNMT1 nový vzor nezakladá?
= Replikácia nechá metyl na starom vlákne. UHRF1 rozpozná hemimetylované CpG a DNMT1 doplní metyl naproti; kopíruje sa len to, čo už bolo. [→ 24.2](#sec-24-2) @ fig-kruh-udrziavanie
? Prečo azacitidín zníži metyláciu až po niekoľkých deleniach, nie hneď?
= Pôsobí pasívne: zabuduje sa pri replikácii a zachytí DNMT1, takže nové vlákna ostanú bez metylu a každé delenie podiel zriedi. [→ 24.7](#sec-24-7)
? Prečo acetylácia chromatín otvorí, kým metylácia lyzínu gén zapne aj vypne?
= Acetyl zruší kladný náboj lyzínu, ktorý drží zápornú DNA ([→ 13.4](13_chromatin_chromozom#sec-13-4)). Metyl náboj nemení; o účinku rozhodne čítač, ktorý sa na dané miesto naviaže. [→ 24.3](#sec-24-3)
? Prečo imprint prežije demetyláciu v zygote, ale nie v primordiálnych pohlavných bunkách?
= V zygote ho chráni ZFP57 s KAP1, ktoré privolajú DNMT1. V pohlavných bunkách sa zmaže všetko, aby potomok zapísal vzor podľa vlastného pohlavia. [→ 24.4](#sec-24-4)
? Prípad: dojča je ochabnuté a zle pije, metylačný test 15q11.2–q13 ukáže len materský vzor. O aký syndróm ide a prečo test nestačí na poradenstvo rodine?
= Praderov–Williho syndróm: chýbajú čítané otcovské gény. Samotný metylačný test (MSP) nerozlíši deléciu, materskú dizómiu a poruchu imprintu, a riziko pre súrodenca sa medzi nimi líši od menej ako 1 % po 50 %. [→ 24.5](#sec-24-5) @ fig-imprint-15q
? Prečo môže metylácia zastúpiť mutáciu ako jeden z dvoch zásahov do supresorového génu?
= Na metylovaný ostrov promótora nesadnú transkripčné faktory, gén sa neprepisuje a bielkovina chýba ako pri mutácii. Typickým supresorom je Rb ([→ 17.3](17_regulacia_cyklu#sec-17-3)), dva zásahy vysvetľuje [→ 44.5](44_onkogeny_supresory#sec-44-5). [→ 24.6](#sec-24-6)
? Prípad: v karcinóme hrubého čreva chýba MLH1. Prečo sa ďalej vyšetruje metylácia jeho promótora?
= Metylovaný promótor svedčí pre sporadické umlčanie; nemetylovaný vedie k hľadaniu zárodočnej mutácie (Lynchov syndróm), ktorá sa týka aj príbuzných. [→ 24.6](#sec-24-6)
? Prečo tabuľka v 24.6 radí *MLH1*, *MGMT* a *BRCA1* do jednej skupiny a čo z toho plynie pre liečbu glioblastómu?
= Všetky tri kódujú bielkoviny opravy DNA. Nádor s metylovaným *MGMT* nevie opraviť poškodenie alkylačným liekom, a preto naň odpovedá lepšie. [→ 24.6](#sec-24-6)
? Prečo je CpG v genóme zriedkavejšie, než by zodpovedalo náhode?
= 5mC sa deaminuje na tymín, bežnú bázu DNA; oprava ho nemusí rozpoznať a zámena sa ustáli. [→ 24.2](#sec-24-2)
```

## 24.10 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Paro R, Grossniklaus U, Santoro R, Wutz A: *Introduction to Epigenetics*. Cham: Springer, 2021 (CC BY). Kap. 1 – [Chromatin Basics and DNA Methylation](https://www.ncbi.nlm.nih.gov/books/NBK585710/); kap. 3 – [Cellular Memory](https://www.ncbi.nlm.nih.gov/books/NBK585716/); kap. 5 – [Genomic Imprinting](https://www.ncbi.nlm.nih.gov/books/NBK585708/); kap. 7 – [Epigenetic Reprogramming](https://www.ncbi.nlm.nih.gov/books/NBK585715/); kap. 8 – [Epigenetics and Cancer](https://www.ncbi.nlm.nih.gov/books/NBK585717/); kap. 9 – [Epigenetics and Metabolism](https://www.ncbi.nlm.nih.gov/books/NBK585707/)
- Noebels JL a kol. (ed.): *Jasper's Basic Mechanisms of the Epilepsies*, 5. vyd. Oxford University Press, 2024. [On the Epigenetic Origin of Epilepsy](https://www.ncbi.nlm.nih.gov/books/NBK609901/)
- von Eckardstein A, Binder CJ (ed.): *Prevention and Treatment of Atherosclerosis*. Cham: Springer, 2021. Kap. 2 – [Epigenetics](https://www.ncbi.nlm.nih.gov/books/NBK584296/)
- Mattick J, Amaral P: *RNA, the Epicenter of Genetic Information*. CRC Press, 2022. Kap. 14 – [The Epigenome](https://www.ncbi.nlm.nih.gov/books/NBK595933/); kap. 12 – [RNA a chromatín](https://www.ncbi.nlm.nih.gov/books/NBK595927/)
- Alberts B a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science, 2002. [Chromosomal DNA and Its Packaging](https://www.ncbi.nlm.nih.gov/books/NBK26834/)
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. Sunderland: Sinauer, 2000. [Protein Degradation](https://www.ncbi.nlm.nih.gov/books/NBK9957/)

**Databázy, odporúčania a prehľady**

- IARC: *World Cancer Report* 2020, kap. 3.8 – [Epigenetics](https://www.ncbi.nlm.nih.gov/books/NBK606496/); NTP: [Handbook for Report on Carcinogens Evaluations](https://www.ncbi.nlm.nih.gov/books/NBK616458/), 2025
- GeneReviews (NCBI Bookshelf): [MECP2 Disorders](https://www.ncbi.nlm.nih.gov/books/NBK1497/); [Prader-Willi Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1330/); [Angelman Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1144/); [Beckwith-Wiedemann Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1394/); [Silver-Russell Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1324/)
- MedlinePlus Genetics: [Rett syndrome](https://medlineplus.gov/genetics/condition/rett-syndrome/); [MECP2 gene](https://medlineplus.gov/genetics/gene/mecp2/); [UBE3A gene](https://medlineplus.gov/genetics/gene/ube3a/); [BRCA1](https://medlineplus.gov/genetics/gene/brca1/); [MLH1](https://medlineplus.gov/genetics/gene/mlh1/); [CDKN2A](https://medlineplus.gov/genetics/gene/cdkn2a/); [CDH1](https://medlineplus.gov/genetics/gene/cdh1/)
- LiverTox (NCBI): [Decitabine](https://www.ncbi.nlm.nih.gov/books/NBK548668/); [Vorinostat](https://www.ncbi.nlm.nih.gov/books/NBK548004/); [Romidepsin](https://www.ncbi.nlm.nih.gov/books/NBK548380/); [Panobinostat](https://www.ncbi.nlm.nih.gov/books/NBK548331/); [Tazemetostat](https://www.ncbi.nlm.nih.gov/books/NBK594408/); Medical Genetics Summaries: [Belinostat](https://www.ncbi.nlm.nih.gov/books/NBK593302/)
- Metylácia DNA a CpG ostrovy (abstrakty): Steinhaus R a kol. *Nucleic Acids Res* 2020 (PMID 32338759); Koerner MV a kol. *Epigenomes* 2019 (PMID 31354981); Edgar R a kol. *Epigenetics Chromatin* 2014 (PMID 25493099); Brovkina MV a kol. *BMC Biol* 2023 (PMID 37612705); Illingworth R a kol. *PLoS Biol* 2008 (PMID 18232738); Szilák L a kol. *Eur J Biochem* 1992 (PMID 1396713); Bhattacharya SK, Dubey AK. *J Biol Chem* 1999 (PMID 10329670); Jiang Y a kol. *Acta Biochim Biophys Sin* 2007 (PMID 17805460); Baba a kol. *Cancer Sci* 2024 (PMID 38013627); Li a kol. *Asian J Androl* 2026 (PMID 43036172); González-Recio O a kol. 2015 (PMID 26442117); Xavier MJ a kol. *Hum Reprod Update* 2019 (PMID 31374565); Zhang a kol. *BBA* 2017 (PMID 28501566); Parnell LD a kol. *Curr Opin Lipidol* 2018 (PMID 29135687)
- DNMT (abstrakty): Veland N a kol. *Nucleic Acids Res* 2019 (PMID 30321403); Kubo N a kol. *Nat Commun* 2024 (PMID 38627502); Zeng Y a kol. *Genes Dev* 2020 (PMID 33004415); Yan a kol. *Nat Struct Mol Biol* 2026 (PMID 41174279); Matoushaya a kol. *Development* 2026 (PMID 42929458)
- Demetylácia a preprogramovanie (abstrakty): Guo F a kol. *Cell Stem Cell* 2014 (PMID 25220291); Ma a kol. *Genet Mol Res* 2014 (PMID 25366752); Tang WW a kol. *Cell* 2015 (PMID 26046444); Kagiwada S a kol. *EMBO J* 2013 (PMID 23241950); Kawasaki Y a kol. *Sci Rep* 2014 (PMID 24413819); Hackett JA a kol. *Science* 2013 (PMID 23223451); Suzuki T a kol. *Int Immunol* 2025 (PMID 39921704); Schnable a kol. *Nat Commun* 2024 (PMID 39455577); Zhang a kol. *Signal Transduct Target Ther* 2023 (PMID 37563110); Onodera A a kol. *Genome Biol* 2021 (PMID 34158086); Feng a kol. *Chem Sci* 2021 (PMID 34567494); Montgomery T a kol. *Front Cell Dev Biol* 2024 (PMID 39149518); Guz J a kol. *Postepy Hig Med Dosw* 2012 (PMID 22706113); Wyatt MD. *Adv Cancer Res* 2013 (PMID 23870509)
- Históny (abstrakty): Kee HJ a kol. *Biochem Pharmacol* 2022 (PMID 35640713); Yoon, Oon. *Anticancer Agents Med Chem* 2016 (PMID 26961318); Bosch-Presegué L, Vaquero A. *FEBS J* 2015 (PMID 25223884); Kumar a kol. *J Cell Physiol* 2024 (PMID 38284481); Wu a kol. *Sci Adv* 2024 (PMID 39630902); Sattarifard a kol. *Int J Mol Sci* 2026 (PMID 42589252); Jain K a kol. *J Biol Chem* 2021 (PMID 33187982); Yu a kol. *Arch Toxicol* 2021 (PMID 33818655); Tang J a kol. *J Vis Exp* 2010 (PMID 20613712); Mah LJ a kol. *Epigenetics* 2010 (PMID 20150765); Alavian, Hajimohammadi. *Cell Mol Neurobiol* 2026 (PMID 43056030); Zhang a kol. *Adv Sci* 2026 (PMID 42921915); Tong J a kol. *Nucl Med Biol* 2026 (PMID 42933287)
- Imprinting (abstrakty): Monteagudo-Sánchez A a kol. *Nucleic Acids Res* 2020 (PMID 33053156); Kaut O a kol. *Neurol Res* 2017 (PMID 28081695); Noguer-Dance M a kol. *Hum Mol Genet* 2010 (PMID 20610438); Liao a kol. *Sci Adv* 2023 (PMID 37672574); Freschi A a kol. *Hum Mol Genet* 2021 (PMID 34132339); Jirtle RL. *Essays Biochem* 2025 (PMID 40613785); Jima DD a kol. *Epigenetics* 2022 (PMID 35786392)
- Nádor, metódy a lieky (abstrakty): Ward R a kol. bioRxiv 2026, preprint ([doi:10.64898/2026.04.09.717165](https://doi.org/10.64898/2026.04.09.717165)); Mremi A a kol. *Ecancermedicalscience* 2026 (PMID 42909324); Skarin N a kol. *J Neurooncol* 2026 (PMID 42159893); Oladapo OB, Moussa MR. *Genes* 2025 (PMID 40565513); Kmeid M a kol. *Appl Immunohistochem Mol Morphol* 2023 (PMID 36867734); Cheong JJ. *Methods Mol Biol* 2026 (PMID 41051665); Yang B a kol. *Oncol Lett* 2022 (PMID 34820010); Huang Z a kol. *Methods Mol Biol* 2021 (PMID 32822042); Peng J a kol. *Sci China Life Sci* 2016 (PMID 26825949); Meyer D a kol. *Bioinformatics* 2026 (PMID 41570063); Loureiro de Araújo L a kol. *Expert Rev Mol Diagn* 2026 (PMID 42171599); Susami K a kol. *Sci Rep* 2022 (PMID 35821505); Zhu D a kol. *New Phytol* 2024 (PMID 39279041); Penteado AB a kol. *Eur J Med Chem* 2026 (PMID 42546588); Huang S a kol. *Biogerontology* 2025 (PMID 40278906); Coiffier B a kol. *J Clin Oncol* 2012 (PMID 22271479); Orleni M, Beumer JH. *Cancer Chemother Pharmacol* 2024 (PMID 38520556); Mohanad M a kol. *Sci Rep* 2025 (PMID 40011499); Kundu S a kol. *Biochem Pharmacol* 2025 (PMID 40925466); Chindea T a kol. *Biomedicines* 2026 (PMID 41751166); Joo JE a kol. *Clin Epigenetics* 2023 (PMID 37270516); Hellquist H a kol. *Virchows Arch* 2026 (PMID 42053816); Kumari S a kol. *Pathol Res Pract* 2023 (PMID 37150134); Joo JL a kol. *Mol Biol Rep* 2026 (PMID 42905185); Jiang L a kol. *Front Cell Dev Biol* 2026 (PMID 42052571); Kanode R a kol. *Toxicol Mech Methods* 2017 (PMID 28325086); Moelans CB a kol. *Methods Mol Biol* 2018 (PMID 29224162); Xing X a kol. *Methods Mol Biol* 2018 (PMID 29224147); Royo JL, Galán JJ. *Methods Mol Biol* 2009 (PMID 19768590); Asgharzadeh A a kol. *J Blood Med* 2026 (PMID 42666991); Iannuccelli N a kol. *FEBS Open Bio* 2025 (PMID 40808238); Emantoko Dwi Putra S a kol. *Clin Chim Acta* 2024 (PMID 38490340); Radu R a kol. *Int J Mol Sci* 2026 (PMID 41596752); Dietrich D a kol. *Diagn Mol Pathol* 2012 (PMID 22555092); Seo J a kol. *BMC Gastroenterol* 2026 (PMID 43145340); Shirley M. *Mol Diagn Ther* 2020 (PMID 32557236); Shih CC a kol. *PLoS One* 2016 (PMID 26918767); Richardson B. *Cells* 2019 (PMID 30764520); Luo W a kol. *Biomed Pharmacother* 2026 (PMID 41916135); Russo S a kol. *Mol Ther Oncol* 2024 (PMID 38596301); Gupta DG a kol. *Cells* 2026 (PMID 42587807); Sheikh KA a kol. *Eur J Med Chem* 2025 (PMID 40812066); Damara A a kol. *Cell Commun Signal* 2026 (PMID 42732058); Tomasiak P a kol. *Molecules* 2023 (PMID 37513165); Dresel FC a kol. *Int J Cell Biol* 2026 (PMID 42662266); Feng D a kol. *Curr Mol Med* 2012 (PMID 22229477); Attenni B a kol. *Bioorg Med Chem Lett* 2009 (PMID 19410459); Xiang a kol. *Discov Oncol* 2024 (PMID 39611998); Balkrishna a kol. *Med Oncol* 2025 (PMID 40730932); do Canto a kol. *Mol Oncol* 2026 (PMID 41239188); Lauridsen a kol. *Int J Colorectal Dis* 2026 (PMID 41484474); Abarna a kol. *J Clin Pathol* 2023 (PMID 37709490); Del Carpio a kol. *Eur J Cancer* 2025 (PMID 40628177); Shao a kol. *Ophthalmol Retina* 2019 (PMID 31014770)

- Doplnok z auditu snímok 23. 12. 2026 (abstrakty): de novo metylácia a preimplantačné embryo – Sen M a kol. *Nat Commun* 2021 (PMID 33627650); Auclair G a kol. *Genome Biol* 2014 (PMID 25476147); Borgel J a kol. *Nat Genet* 2010 (PMID 21057502); Doherty AS a kol. *Dev Biol* 2002 (PMID 11820819); Ding F, Chaillet JR. *PNAS* 2002 (PMID 12397175); Jeong YS a kol. *Dev Dyn* 2009 (PMID 19449302); Ohno R a kol. *Development* 2013 (PMID 23760957); DNMT a UHRF1 – Tajima S a kol. *Adv Exp Med Biol* 2022 (PMID 36350506); Dolen EK a kol. *Biochemistry* 2019 (PMID 31804802); Bröhm A a kol. *Commun Biol* 2022 (PMID 35236925); Liang G a kol. *Mol Cell Biol* 2002 (PMID 11756544); Haggerty C a kol. *Nat Struct Mol Biol* 2021 (PMID 34140676); Arand J a kol. *PLoS Genet* 2012 (PMID 22761581); Bostick M a kol. *Science* 2007 (PMID 17673620); Liu Y a kol. *Epigenetics* 2017 (PMID 28402695); Tittle RK a kol. *Dev Biol* 2011 (PMID 21126517); MeCP2 – Cheng J a kol. *J Neurochem* 2014 (PMID 24188180); Kaludov NK, Wolffe AP. *Nucleic Acids Res* 2000 (PMID 10756192); Guy J a kol. *Science* 2007 (PMID 17289941); demetylácia – Bordin DL a kol. *Nucleic Acids Res* 2025 (PMID 40716776); Alsøe L a kol. *Sci Rep* 2017 (PMID 28775312); Kreppel A, Ochsenfeld C. *J Chem Theory Comput* 2021 (PMID 33356236); Xu S a kol. *Cell Res* 2013 (PMID 23917530); históny – Shiio Y, Eisenman RN. *PNAS* 2003 (PMID 14578449); Cao TLD a kol. *Cancer Sci* 2026 (PMID 41316921); Kiriyama Y a kol. *Biochem Res Int* 2025 (PMID 40746844); Cole AJ a kol. *Endocr Relat Cancer* 2015 (PMID 24891457); Song Y a kol. *Cell Mol Immunol* 2021 (PMID 31729464); Shukla PK a kol. *Biochem J* 2026 (PMID 42095445); Duan Q a kol. *J Biol Chem* 2008 (PMID 18835819); Adhvaryu KK a kol. *PLoS Genet* 2011 (PMID 22242002); Lu C a kol. *Sci China Life Sci* 2010 (PMID 20602268); Anand R a kol. *Biochemistry* 2008 (PMID 18510339); Nelson CJ a kol. *Cell* 2006 (PMID 16959570); Monneau YR a kol. *J Biol Chem* 2013 (PMID 23888048); nádor – Fraga MF a kol. *Nat Genet* 2005 (PMID 15765097); Seligson DB a kol. *Nature* 2005 (PMID 15988529); Reddy D a kol. *Clin Epigenetics* 2017 (PMID 28360947); Lavoro A a kol. *J Transl Med* 2024 (PMID 39358721); Zhou Y a kol. *Cell Death Dis* 2026 (PMID 41620398); Klümper N a kol. *J Immunother Cancer* 2021 (PMID 34446578); Hoffmann F a kol. *Clin Epigenetics* 2023 (PMID 37415208); markery a metódy – Liu B a kol. *Clin Cancer Res* 2020 (PMID 32430478); Chen C a kol. *Clin Epigenetics* 2020 (PMID 32138766); Wei J a kol. *Dis Markers* 2016 (PMID 27493446); Jamialahmadi K a kol. *Cancer Genet* 2021 (PMID 33387936); Schmitt M a kol. *Breast Care* 2018 (PMID 30800037); Bertozzi S a kol. *BMC Cancer* 2021 (PMID 34663249); Uhl B a kol. *J Mol Diagn* 2017 (PMID 27939865); Genner R a kol. *Genome Res* 2025 (PMID 40054862); Ferreira MR a kol. *Forensic Sci Int Genet* 2025 (PMID 39427416); Zohreh R a kol. *Epigenomics* 2026 (PMID 42275231); Tsutsui H, Grossniklaus U. *Methods Mol Biol* 2025 (PMID 39576593); Gilfillan GD a kol. *BMC Genomics* 2012 (PMID 23171294); Seneviratne JA a kol. *Epigenetics Chromatin* 2024 (PMID 38336688); Sen S a kol. *BMC Med Genomics* 2016 (PMID 27634286)

**Obrázky**

Schémy 24.1–24.4 sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
