---
num: 55
title: Editovanie genómu: CRISPR/Cas9
part: Molekulové metódy a genetika v medicíne
crumb: Editovanie genómu
eyebrow: Genetika v medicíne · zásah do DNA
standfirst: Kapitola stojí na samom konci osi knihy, pri zásahu: ako v živej bunke zmeniť sekvenciu na mieste, ktoré si vyberieme. Každý nástroj spája adresu, ktorá miesto nájde, s efektorom, ktorý tam niečo urobí. Kapitola nástroje delí podľa toho, čo efektor urobí s cieľom – prestrihne obe vlákna, len sa naviaže, prepíše bázu bez zlomu, alebo zasiahne RNA – a nakoniec rieši, čo editor urobí tam, kde nemal.
deps: [→ 36.5 Zlom oboch vlákien](36_reparacia#sec-36-5) · [→ 35.3.2 Rámec posunutý](35_genove_mutacie#sub-35-3-2) · [→ 25.7 Umlčať RNA](25_nekodujuce_rna#sec-25-7)
next: [→ 54 Génová terapia: ako editor doručiť a liečiť](54_genova_terapia) · [→ 37.6 Hemoglobinopatie: dôkaz a zásah](37_hemoglobinopatie#sec-37-6)
reviewed: —
stupen: B
rozsah_dovod: pokrytie podkladu – oprava 23. 12. 2026 doplnila z recenzie a auditu zinkový prst, históriu CRISPR, kroky prime editingu, morfolíno, schválenie a nežiaduce účinky exa-cel a reguláciu zárodočných úprav; strop 1,3 × (2 210 slov) nedotknutý
---

## 55.1 Východisko a mapa
<!-- rozsah: 110 -->

**Editovanie genómu** (angl. *genome editing*) mení sekvenciu DNA živej bunky na zvolenom mieste; zmenu bunka pri delení skopíruje do dcérskych buniek. Umlčanie na úrovni RNA pôsobí inak ([→ 25.7](25_nekodujuce_rna#sec-25-7)): siRNA a shRNA dajú mRNA rozložiť cez RISC, antisense oligonukleotid (ASO) ju bez RISC rozloží RNázou H alebo jej miesto len zakryje – tak pôsobí morfolíno s fosforodiamidátovou kostrou, ktoré pri zostrihu vyvolá preskočenie exónu. Genóm ostane bez zmeny a účinok pominie s liekom. Každý editor má **adresu**, ktorá miesto nájde, a **efektor**, ktorý tam niečo urobí ([Obr. 55.1](#fig-editovanie-mapa)).

> [!JADRO]
> Editor = adresa + efektor. Efektor: zlom oboch vlákien (výsledok určí oprava), väzba bez strihu (zmení prepis), zámena bázy bez zlomu, zásah do RNA. Zmena DNA sa dedí v bunkovej línii, umlčanie RNA pominie.

![Obr. 55.1 — Mapa kapitoly. Adresa nájde miesto; podľa toho, čo efektor urobí s cieľom, sa kapitola delí na štyri vetvy. Necielené zásahy hrozia vo všetkých.](fig/fig-editovanie-mapa.svg)

> [!POCUT]
> Antisense oligonukleotid má vraj 15–25 nukleotidov; doklad sme nenašli.

## 55.2 Adresa: bielkovina, alebo vodiaca RNA
<!-- rozsah: 320 -->

Miesto v genóme nájde bielkovina, ktorú treba pre každý cieľ navrhnúť nanovo, alebo krátka RNA, ktorá sa s cieľom spáruje.

> [!JADRO]
> ZFN, TALEN: adresu nesie bielkovina, FokI strihá v páre → nový cieľ = nová bielkovina. Cas9: ≈ 20 nt sgRNA vedľa **PAM** → HNH, RuvC → tupý zlom 3 nt pred PAM. Nový cieľ = nová RNA.

### 55.2.1 Bielkovina: ZFN a TALEN

Prvé programovateľné nukleázy spojili väzbovú doménu s nukleázovou doménou enzýmu **FokI**, ktorá sama sekvenciu nerozlišuje. **ZFN** (nukleázy so zinkovými prstami, angl. *zinc finger nucleases*) čítajú DNA radom navrhnutých zinkových prstov – umelé reštrikčné enzýmy ([→ 50.2](50_hybridizacia_restrikcia#sec-50-2)); jeden zinkový prst rozpozná tri páry báz. **TALEN** ju čítajú blokmi z bakteriálnych bielkovín TALE (≈ 33–34 aminokyselín); dve premenlivé aminokyseliny bloku (**RVD**) určia jeden pár báz: NI čítajú A, HD C, NN najčastejšie G a NG T. FokI štiepi len ako dimér, preto sa na cieľ navrhuje dvojica nukleáz a zlom vznikne, kde sa ich FokI stretnú. Nový cieľ znamená nové bielkoviny; CRISPR ich väčšinou nahradil, lebo mu stačí nová RNA.

### 55.2.2 Vodiaca RNA: CRISPR/Cas9

**CRISPR** (angl. *clustered regularly interspaced short palindromic repeats*) je v genóme baktérií rad opakovaní a medzi nimi **spacerov**, úsekov z DNA bakteriofágov ([→ 43.3](43_mobilna_dna#sec-43-3)); prvý taký rad opakovaní našli v roku 1987 v genóme *Escherichia coli*. Názov CRISPR a prvé gény *cas* zaviedli v roku 2002. V roku 2005 tri skupiny nezávisle zistili, že spacery pochádzajú z fágov a plazmidov a fág či plazmid nenakazí kmeň, ktorý nesie jeho spacer; odtiaľ hypotéza, že CRISPR je obrana baktérie. Prepis spacera, **crRNA**, sa spáruje s **tracrRNA** a dvojica navedie nukleázu **Cas9** (z bielkovín Cas, angl. *CRISPR-associated*) na DNA zhodnú so spacerom – pri ďalšej infekcii baktéria DNA fága rozstrihne. V roku 2012 sa obe RNA spojili do jednej **sgRNA** (angl. *single guide RNA*); Charpentier a Doudna za tento nástroj dostali v roku 2020 Nobelovu cenu za chémiu.

Cas9 strihne len tam, kde za cieľom leží **PAM** (angl. *protospacer adjacent motif*); v baktérii tak odlíši cudziu DNA od vlastnej. Pre Cas9 zo *Streptococcus pyogenes* je PAM NGG (N = ľubovoľná báza), pre iné Cas9 iný motív. Cieľ určí ≈ 20 nukleotidov sgRNA spárovaných s DNA ([Obr. 55.2](#fig-55-2)). Doména **HNH** prestrihne vlákno spárované s RNA, **RuvC** druhé a vznikne tupý zlom 3 nukleotidy pred PAM. **Nikáza** (nCas9) má jednu doménu vypnutú (D10A vypne RuvC, H840A HNH) a nareže jedno vlákno; **dCas9** (angl. *dead*) má vypnuté obe, miesto nájde, no nestrihne ([Obr. 55.3](#fig-cas9-varianty)).

![Obr. 55.2 — Cas9 so sgRNA a cieľovou DNA. Fialová je sgRNA, modrá cieľová DNA, červený nukleázový lalok štiepi DNA, oranžový lalok rozpoznáva RNA a DNA.](img/cas9-sgrna-dna-4oo8.jpg "Nishimasu H. a kol. (PDB 4OO8); vizualizácia Synpath · Wikimedia Commons · CC0 | https://commons.wikimedia.org/wiki/File:Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png")

![Obr. 55.3 — Jedna adresa, rôzne nožnice: Cas9 strihne obe vlákna, nikáza jedno, dCas9 sa len naviaže; na ne sa pripájajú ďalšie enzýmy.](fig/fig-cas9-varianty.svg)

## 55.3 Zlom oboch vlákien: výsledok určí oprava
<!-- rozsah: 330 -->

Nukleáza zlom iba urobí; čo sa v mieste zmení, rozhodne oprava bunky.

> [!JADRO]
> Zlom → **NHEJ** (chybové) → indel → posun rámca → **knock-out**. Zlom + donorová DNA → **HDR** (len S a G2, zriedka) → **knock-in**. Presná oprava obnoví cieľ → nový strih ⟳.

Zlom oboch vlákien bunka spojí dvoma cestami ([→ 36.5](36_reparacia#sec-36-5)). **NHEJ** zlepí konce bez predlohy a v spoji často ostane chýbajúci či navyše vložený úsek, **indel** ([→ 36.5.2](36_reparacia#sub-36-5-2)); homologická rekombinácia (HR) sekvenciu skopíruje podľa predlohy, prednostne sesterskej chromatídy, a preto beží v S a G2 ([→ 36.5.3](36_reparacia#sub-36-5-3)).

**Knock-out** (vyradenie génu či zosilňovača) stojí na chybovosti NHEJ a na NMD, rozklade mRNA s predčasným stop kodónom ([→ 35.3.2](35_genove_mutacie#sub-35-3-2)); stop v poslednom exóne NMD unikne:

```chain
sgRNA navedie Cas9 do exónu → **dvojvláknový zlom** → NHEJ spojí konce s indelom → dĺžka nie je násobkom troch → **posun čítacieho rámca** → predčasný stop kodón → NMD mRNA zvyčajne rozloží → bielkovina chýba alebo je skrátená
```

**Knock-in** (vloženie či náhrada sekvencie) potrebuje k zlomu **donorovú DNA** s homologickými ramenami, podľa ktorej bunka zlom opraví (**HDR**, angl. *homology-directed repair*: HR s donorom namiesto sesterskej chromatídy). Knock-in tak vloží reportérový gén, zavedie mutáciu alebo opraví variant; miesto aj výsledok sú vopred známe. HDR však aj v S a G2 prehráva s NHEJ, presných úprav je preto oveľa menej ako indelov.

Strih a oprava sa točia v slučke ([Obr. 55.4](#fig-kruh-strih)): presný spoj NHEJ nechá cieľ aj PAM a Cas9 strihne znova. **Bod zvratu** nastane, keď oprava zmení PAM alebo úsek, ktorým sa sgRNA páruje – Cas9 miesto nespozná a zmena ostane. Preto donor pri knock-in nesie aj zmenu, ktorá ďalší strih zablokuje; slučku ukončí aj rozklad Cas9 ([→ 55.7](#sec-55-7)).

![Obr. 55.4 — Slučka strihu a opravy. Presná oprava vráti cieľ na ďalší strih; zastaví ju až zmena PAM alebo úseku párovania.](fig/fig-kruh-strih.svg)

> [!KLINIKA]
> **Exa-cel (Casgevy)**, prvá schválená liečba CRISPR (Spojené kráľovstvo 16. 11. 2023; FDA 8. 12. 2023 pri kosáčikovej chorobe, 2024 pri β-talasémii závislej od transfúzií): Cas9 ako hotový komplex so sgRNA (RNP, [→ 55.7](#sec-55-7)) preruší ex vivo v krvotvorných kmeňových bunkách pacienta cez NHEJ erytroidný zosilňovač *BCL11A*. Represora ubudne, gény γ sa prepisujú a pribudne HbF ([→ 37.5](37_hemoglobinopatie#sec-37-5)). Bunky sa vracajú po myeloablatívnom busulfane, z ktorého pochádza väčšina závažných nežiaducich účinkov.

> [!KLINIKA]
> **Knock-out v tele:** NTLA-2001, skúšaný liek (fáza 1), je lipidová nanočastica ([→ 54.3.3](54_genova_terapia#sub-54-3-3)) s mRNA pre Cas9 a sgRNA proti *TTR*; vyradí v pečeni gén transtyretínu pri dedičnej transtyretínovej amyloidóze; sérový TTR klesol za 28 dní v priemere o 52 % a 87 % podľa dávky.

> [!KLINIKA]
> **Zárodočná línia:** v roku 2018 boli embryá upravené CRISPR implantované a narodili sa dvojičky (prípad He Jiankui). Zmena v embryu prejde aj na potomkov; nasledovali výzvy na moratórium a rámec WHO a väčšina krajín s príslušným právom zárodočné úpravy zakazuje alebo obmedzuje. Schválená liečba upravuje len somatické bunky.

## 55.4 Väzba bez strihu: dCas9 riadi prepis
<!-- rozsah: 160 -->

dCas9 miesto nájde, ale DNA nestrihne a sekvencia ostane nezmenená. Čo urobí, určí doména, ktorú nesie; domény sa delia podľa účinku: prepis tlmia, zapínajú, alebo len ukážu polohu lokusu.

> [!JADRO]
> Prepis ↓: dCas9 (baktéria), + KRAB → **CRISPRi**; + DNMT3A → metyl CpG. Prepis ↑: + VP64 → **CRISPRa**; + p300 → acetyl H3K27; + TET1 → metyl preč. + svietiaca bielkovina → poloha. DNA bez zmeny.

- **Prepis ↓:** **CRISPRi** (angl. *CRISPR interference*) gén tlmí. V baktérii stačí, že dCas9 sedí v promótore či v géne a zavadzia RNA-polymeráze alebo transkripčnému faktoru ([→ 22.2](22_transkripcia#sec-22-2)). V ľudských bunkách nesie represorovú doménu **KRAB**, ktorá gén umlčí spoľahlivejšie. Útlm je vratný. **Epigenómové editovanie**, zmena značiek chromatínu, gén umlčí metyltransferázou **DNMT3A**, ktorá metyluje CpG ([→ 24.2](24_epigenetika#sec-24-2)); metylácia môže pretrvať aj po odchode dCas9.
- **Prepis ↑:** pri **CRISPRa** (angl. *CRISPR activation*) nesie dCas9 aktivačnú doménu, napríklad VP64, ktorá privolá aparát prepisu. Z epigenómových domén gén zapne acetyltransferáza **p300**: acetylácia H3K27 uvoľní chromatín ([→ 24.3](24_epigenetika#sec-24-3)), a katalytická časť **TET1**, ktorá metyl odstráni ([→ 24.4](24_epigenetika#sec-24-4)).
- **Zobrazenie:** dCas9 so svietiacou bielkovinou ukáže, kde v jadre živej bunky lokus leží; najľahšie pri opakujúcich sa sekvenciách.

## 55.5 Zámena bázy bez zlomu: base a prime editing
<!-- rozsah: 310 -->

Base a prime editory menia sekvenciu bez dvojvláknového zlomu a bez donorovej DNA; líšia sa tým, aké zmeny dokážu.

> [!JADRO]
> Base editor: Cas9 bez zlomu + deamináza → **CBE** C•G→T•A, **ABE** A•T→G•C. Prime editor: nikáza + reverzná transkriptáza + **pegRNA** → všetky zámeny, malé inzercie a delécie. Bez zlomu → menej indelov a translokácií.

**Base editor** nesie deaminázu, ktorá zmení bázu v krátkom okne cieľa; prvé verzie niesli dCas9, novšie nikázu, ktorá nareže needitované vlákno, aby ho bunka prepísala podľa editovaného. **Cytozínový** (CBE) premení C na U ako spontánna deaminácia ([→ 34.3](34_mutacie_mutageny#sec-34-3)); pripojený inhibítor uracil-DNA-glykozylázy (UGI) bráni vyrezaniu U ([→ 36.3.1](36_reparacia#sub-36-3-1)) a replikácia urobí z páru C•G pár T•A. **Adenínový** (ABE) zmení A na inozín, ktorý polymeráza číta ako G: z A•T je G•C. Deaminázu adenínu v DNA príroda nemá, vznikla riadenou evolúciou (2017). Tranzícia C•G→T•A tvorí asi polovicu známych patogénnych bodových mutácií a ABE ju vie vrátiť. Okno však zasiahne aj susedné bázy (**bystander**) a CBE deaminuje cytozíny aj mimo cieľa.

**Prime editor** spája nikázu s reverznou transkriptázou. Jeho **pegRNA** (angl. *prime editing guide RNA*) nesie adresu, väzbové miesto primera (PBS) a šablónu so zmenou (RTT). Nikáza nareže (angl. *nick*) jedno vlákno, jeho voľný 3′ koniec sa spáruje s PBS a reverzná transkriptáza ho predĺži podľa RTT; vznikne 3′ klapka DNA (angl. *flap*) s úpravou. Prime editor zvládne všetkých 12 typov zámen aj malé inzercie a delécie.

> [!POCUT]
> Pôvodný úsek vraj bunka odstráni a druhé vlákno dorovná podľa upraveného; doklad sme nenašli.

> [!IMPORTANT]
> **[R] Revízia — zmena bez zlomu**
> Kedysi: zmena sekvencie = zlom oboch vlákien (ZFN, TALEN, Cas9) a oprava, teda prevažne indely. Dnes: base editory (2016) a prime editory (2019) bez zlomu.

> [!KLINIKA]
> **Base editing u pacienta:** cytozínový editor vyradil v darcovských T-lymfocytoch s CAR (chimérický antigénový receptor) proti CD7 tri gény (CD52, CD7, reťazec β receptora T-lymfocytov), aby bunky odolali alemtuzumabu, nezničili sa navzájom a nenapadli príjemcu. Trinásťročná pacientka s relapsom T-ALL (akútna T-lymfoblastová leukémia) bola do 28 dní v molekulovej remisii; pri troch zámenach bez zlomov translokácie nevznikli.

## 55.6 Cieľ RNA: Cas13
<!-- rozsah: 130 -->

Niektoré nukleázy CRISPR cielia RNA namiesto DNA; ako pri RNA interferencii ostane genóm nezmenený a účinok trvá, kým nástroj pôsobí ([→ 25.2](25_nekodujuce_rna#sec-25-2)). Čo s RNA urobia, závisí od nukleázy: aktívna ju štiepi, neaktívna ju mení alebo označí.

> [!JADRO]
> Adresa RNA: **Cas13** + crRNA, aj FnCas9. Aktívna Cas13 štiepi jednovláknovú RNA → knockdown (aj lncRNA), vírusová RNA; riziko kolaterálne štiepenie. dCas13 + ADAR2 → A→I v RNA; dCas13 + značka → poloha RNA.

RNA ako cieľ nájde **Cas13** vedená crRNA, ale aj FnCas9 z *Francisella novicida*. Aktívna Cas13 štiepi jednovláknovú RNA a zníži jej množstvo (angl. *knockdown*). Utlmí aj dlhú nekódujúcu RNA (lncRNA, [→ 25.4](25_nekodujuce_rna#sec-25-4)), ktorú indel Cas9 nevyradí, lebo nemá čítací rámec, a rozkladá RNA vírusov, napríklad SARS-CoV-2 či HIV. Po rozpoznaní cieľa však strihá aj okolité RNA; toto **kolaterálne štiepenie** v ľudských bunkách hrozí toxicitou, v diagnostike zosilní signál. **dCas13** s deaminázou ADAR2 mení v RNA adenozín na inozín, čítaný ako G, a so svietiacou značkou ukáže polohu RNA v živej bunke.

## 55.7 Necielené zásahy a ako ich zmenšiť
<!-- rozsah: 210 -->

Editor zasiahne aj miesto, ktoré sa s vodiacou RNA zhoduje len čiastočne; riešenia sa delia podľa toho, čo menia.

> [!JADRO]
> Off-target: Cas9 znesie nepárové bázy → strih podobných miest; na cieli aj veľké delécie. Proti: presnejší enzým, dve nikázy, krátke pôsobenie (RNP, nanoblade), editor bez zlomu. Dôkaz: GUIDE-seq.

**Off-target** (necielená) aktivita vzniká, lebo SpCas9 znesie v páre RNA–DNA nepárové bázy a strihne aj podobné miesto; indel tam môže poškodiť iný gén. Aj na cieli sa zlom niekedy zmení na deléciu dlhú mnoho kilobáz. Dlhšie pôsobenie nukleázy riziko zvyšuje.

- **Presnejší enzým:** eSpCas9 a SpCas9-HF1 majú oslabené nešpecifické kontakty s DNA; cieľ strihajú naďalej; eSpCas9 necielené strihy zníži, SpCas9-HF1 ich takmer odstráni.
- **Dve rozpoznania:** **párové nikázy** na protiľahlých vláknach blízko seba. Osamotený zárez bunka opraví verne, zlom vznikne len tam, kde sa spárujú obe sgRNA; necielená aktivita klesla 50- až 1 500-násobne.
- **Krátke pôsobenie:** Cas9 vnesená ako hotový komplex so sgRNA (**RNP**) strihne hneď a rýchlo sa rozloží; žiadna DNA sa nemá kam včleniť. Cas9 z plazmidu sa naopak začne tvoriť neskôr, jej expresia trvá dlho a necielených strihov pribudne. **Nanoblades**, častice podobné vírusu myšej leukémie, takýto komplex dopravia aj do krvotvorných kmeňových buniek (o nosičoch [→ 54.3](54_genova_terapia#sec-54-3)).
- **Bez zlomu:** base a prime editory ([→ 55.5](#sec-55-5)).

> [!LAB]
> **GUIDE-seq:** krátke dvojvláknové oligonukleotidy sa zachytia v každom zlome; sekvenovanie ich okolia ukáže, kde všade nukleáza strihla.

## 55.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 90 -->

Súhrn ide po mape z 55.1.

| Nástroj | Efektor a cieľ | Výsledok | Pozor na |
| --- | --- | --- | --- |
| ZFN, TALEN | dimér FokI, zlom | knock-out, knock-in | nový cieľ = nová bielkovina |
| Cas9 + NHEJ | zlom → indel | knock-out | off-target, veľké delécie |
| Cas9 + donor | zlom → HDR | knock-in | HDR zriedka, len S a G2 |
| dCas9 + doména | väzba | CRISPRi, CRISPRa, epigenóm | vratné; metyl môže ostať |
| base editor | deaminácia | tranzícia | bystander |
| prime editor | zárez + prepis | zámena, malá inzercia či delécia | návrh pegRNA |
| Cas13 | štiepi RNA | knockdown, A→I v RNA | kolaterálne štiepenie |

## 55.9 Otázky na zopakovanie

```quiz
? Prečo knock-out pomocou Cas9 funguje bez donorovej DNA, kým knock-in ju potrebuje?
= Knock-out využíva chybovosť NHEJ: spoj koncov často nesie indel, a ak jeho dĺžka nie je násobkom troch, posunie čítací rámec. Presnú novú sekvenciu NHEJ nevytvorí – na to treba predlohu, ktorú HDR prečíta z donora (a len v S a G2). [→ 55.3](#sec-55-3)
? Prečo Cas9 to isté miesto strihá znova a znova a čo slučku zastaví?
= Presný spoj NHEJ obnoví cieľ aj PAM, takže sgRNA sa spáruje opäť. Slučka sa zastaví, keď oprava zmení PAM alebo úsek párovania, alebo keď sa Cas9 rozloží. [→ 55.3](#sec-55-3)
@ fig-kruh-strih
? Prečo cytozínový base editor premení pár C•G na T•A a prečo nesie aj UGI? Spoj to so spontánnou mutáciou z kap. 34.
= Deamináza zmení C na U ako spontánna deaminácia; uracil sa páruje s A, takže replikácia urobí T•A. Bez UGI by U vyrezala glykozyláza bázovej excíznej opravy a vrátila C. [→ 55.5](#sec-55-5) · [→ 34.3](34_mutacie_mutageny#sec-34-3) · [→ 36.3.1](36_reparacia#sub-36-3-1)
? Prečo párové nikázy znižujú necielené strihy?
= Osamotený zárez bunka opraví verne. Zlom vznikne len tam, kde sa súčasne spárujú dve rôzne sgRNA blízko seba na protiľahlých vláknach, a to je na necielenom mieste málo pravdepodobné. [→ 55.7](#sec-55-7)
@ fig-cas9-varianty
? Prípad: pri kosáčikovej chorobe exa-cel nemení gén β-globínu. Prečo sa choroba napriek tomu zmierni?
= Cas9 vyradí erytroidný zosilňovač *BCL11A*; bez represora sa znovu prepisujú gény γ a HbF riedi HbS, takže polymér vzniká menej. Ide o knock-out regulačného úseku cez NHEJ. [→ 55.3](#sec-55-3) · [→ 37.5](37_hemoglobinopatie#sec-37-5)
? Prípad: lekári chceli v darcovských T-lymfocytoch vyradiť naraz tri gény. Prečo zvolili base editor a nie Cas9 nukleázu?
= Tri dvojvláknové zlomy naraz môžu spojiť nesprávne konce – vznikajú translokácie a prestavby. Base editor gén vyradí zámenou bázy bez zlomu. [→ 55.5](#sec-55-5)
? Prípad: rodičia, obaja nosiči HbS, sa pýtajú, či by sa embryo nedalo opraviť CRISPR. Čo sa líši od liečby exa-cel?
= Exa-cel upravuje somatické bunky jedného pacienta. Zmena v embryu by prešla do pohlavných buniek a na potomkov; pre riziko necielených strihov väčšina krajín s príslušným právom dedičné editovanie zakazuje alebo obmedzuje. [→ 55.3](#sec-55-3) · [→ 55.7](#sec-55-7)
```

## 55.10 Zdroje

**Učebnice a odborné správy (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- National Academies of Sciences, Engineering, and Medicine: *Human Genome Editing: Science, Ethics, and Governance*. Washington (DC): National Academies Press, 2017 – kap. 3 a príloha A. [NBK447268](https://www.ncbi.nlm.nih.gov/books/NBK447268/), [NBK447276](https://www.ncbi.nlm.nih.gov/books/NBK447276/)
- The Royal Swedish Academy of Sciences: The Nobel Prize in Chemistry 2020 – tlačová správa a súhrn. [nobelprize.org](https://www.nobelprize.org/prizes/chemistry/2020/press-release/)

**Databázy, odporúčania a prehľady** (články čítané len v abstrakte, ak nie je uvedené inak)

- Jinek M. et al.: A programmable dual-RNA–guided DNA endonuclease in adaptive bacterial immunity. *Science* 2012;337:816–821. PMID 22745249 (abstrakt)
- Yanik M. et al. *PLoS One* 2013;8:e82539. PMID 24349308 (abstrakt) · Chao R. et al. *ACS Synth Biol* 2017;6:678–685. PMID 28103009 (abstrakt) · Juillerat A. et al. *Nucleic Acids Res* 2014;42:5390. PMID 24569350 (abstrakt)
- Stephenson A. A., Raper A. T., Suo Z. *J Am Chem Soc* 2018;140:3743. PMID 29461055 (abstrakt) · Lee et al. *Nat Commun* 2023;14:1786. PMID 36997524 (abstrakt) · Rengifo-Gonzalez M. et al. *Nat Commun* 2025;16:3796. PMID 40263274 (abstrakt)
- Heeb et al. *Bio Protoc* 2023;13:e4724. PMID 37497456 · Li et al. *Cell Biosci* 2023;13:215. PMID 38007480 · Pade et al. *Cell Rep* 2026;45:118238. PMID 42976007 · Shams et al. *Bioimpacts* 2022;12:371. PMID 35975201 · Siwak J. F. et al. *Cells* 2026;15:768. PMID 42121869 · Shin K., Kim E. T. *J Virol* 2026;100:e0204825. PMID 41705810 (všetky abstrakt)
- Locatelli F. et al. *Nat Med* 2026. PMID 43187780 · Frangoul H. et al. *Nat Med* 2026. PMID 43187779 · Park, Lee, Kim. *Hum Gene Ther* 2026. PMID 43070491 · Gillmore J. D. et al. *N Engl J Med* 2021;385:493–502. PMID 34215024 (všetky abstrakt)
- Qi L. S. et al. *Cell* 2013. PMID 23452860 · Gilbert L. A. et al. *Cell* 2013. PMID 23849981 · Park et al. *Cells* 2026;15:1150. PMID 42439627 · Whitt A. G. et al. *Biosci Rep* 2026;46:BSR20260015. PMID 43122373 · Alayoubi A. M. et al. *Front Oncol* 2026;16:1905881. PMID 43151518 · Li A. et al. *Theranostics* 2026;16:8215. PMID 42559426 (všetky abstrakt)
- Fatima. *Cancer Lett* 2026;656:218679. PMID 42297231 · Chen et al. *J Am Chem Soc* 2017. PMID 28787145 · Lin et al. *Zool Res* 2026. PMID 41633939 · Nowaczyk M. et al. *BioTechnologia* 2026;107:99–110. PMID 42064336 · Adams B. G., Wu J. *Curr Opin Chem Biol* 2026;93:102700. PMID 42190501 (všetky abstrakt)
- Komor A. C. et al. *Nature* 2016;533:420–424. PMID 27096365 · Gaudelli N. M. et al. *Nature* 2017;551:464–471. PMID 29160308 · Peña-Gutierrez et al. *Methods Mol Biol* 2027;3075. PMID 42771322 · Anderson, Komor. *Curr Opin Chem Biol* 2026. PMID 43044265 · Lam D. K. et al. *Nat Biotechnol* 2023. PMID 36624149 (všetky abstrakt)
- Anzalone A. V. et al. *Nature* 2019;576:149–157. PMID 31634902 · Lee, Kim. *Methods Mol Biol* 2027;3099. PMID 43015539 · Berry et al. *Methods Mol Biol* 2027. PMID 43015537 (všetky abstrakt)
- Chiesa R. et al. *N Engl J Med* 2023;389:899–910. PMID 37314354 · Chiesa R. et al. *N Engl J Med* 2026;394:152. PMID 41363805 (oba abstrakt)
- Hou et al. *Nucleic Acids Res* 2026;54:gkag616. PMID 42333809 · Osakada et al. *Mol Ther Nucleic Acids* 2026. PMID 42725063 · Chao et al. *Methods Mol Biol* 2027;3091. PMID 42911498 · Cox D. B. T. et al. *Science* 2017;358:1019–1027. PMID 29070703 · O'Hanlon, Wu. *Bio Protoc* 2026. PMID 42367205 · Tan et al. *Genes* 2025;16:875. PMID 40869923 · Price A. A. et al. *PNAS* 2015;112:6164. PMID 25918406 (všetky abstrakt)
- Slaymaker I. M. et al. *Science* 2016;351:84–88. PMID 26628643 · Hibshman, Taylor. *Nucleic Acids Res* 2025. PMID 40613710 · Tsai S. Q. et al. *Nat Biotechnol* 2015;33:187–197. PMID 25513782 · Kleinstiver B. P. et al. *Nature* 2016;529:490–495. PMID 26735016 · Ran F. A. et al. *Cell* 2013;154:1380–1389. PMID 23992846 · Kim S. et al. *Genome Res* 2014;24:1012–1019. PMID 24696461 · Pečan, Manček-Keber. *Methods Mol Biol* 2027. PMID 42771314 · Kosicki M. et al. *Nat Biotechnol* 2018;36:765–771. PMID 30010673 · Aboelhassan. *Mol Biol Rep* 2026. PMID 43055974 (všetky abstrakt)
- Gutierrez-Guerrero A. et al. *Mol Ther Nucleic Acids* 2025;36:102495. PMID 40125271 · Van Cleemput et al. *EMBO Mol Med* 2026. PMID 42410265 · Wang et al. *Reprod Domest Anim* 2026;61:e70255. PMID 42370783 (všetky abstrakt)
- Qiu. *CRISPR J* 2025;8:257. PMID 40397095 · Barlevy et al. *Sci Public Policy* 2024. PMID 39035203 · Zou et al. *J Law Biosci* 2025. PMID 40364832 · Kaan et al. *PLoS Genet* 2021. PMID 34499642 · Xue, Shang. *Int J Environ Res Public Health* 2022. PMID 35682323 (všetky abstrakt)
- Nukleázy, CRISPR a umlčanie RNA: Imanishi M. *Yakugaku Zasshi* 2012;132:1431. PMID 23208050 · Using TALEN Technology as a Core Facility Resource. *J Biomol Tech* 2013;24:S18 · Erkes A. et al. *PLoS Comput Biol* 2019;15:e1007206. PMID 31295249 · Ishino Y. et al. *J Bacteriol* 2018;200:e00580-17. PMID 29358495 · Yang W. et al. *BMC Genomics* 2024;25:1153. PMID 39614172 · Kuroda T., Yokota T. *Biomolecules* 2026;16:794. PMID 42352260 · Pendergraff H. M. et al. *Mol Ther Nucleic Acids* 2017;8:158. PMID 28918018 (všetky abstrakt)
- Oprava zlomu, prime editing a doručenie: Roy S. et al. *Sci Adv* 2022;8:eabo0721. PMID 35776792 · Shoubridge C. et al. *Am J Med Genet A* 2019;179:1483. PMID 31145546 · Calame D. G. et al. *Genet Med* 2021;23:2455. PMID 34385670 · Liu S. et al. *Cell Regen* 2026;15:41. PMID 43222107 · Antoniou P. et al. *Nat Commun* 2025;16:3374. PMID 40204736 · Zheng C., Xue W. *Methods Mol Biol* 2027;3099:145. PMID 43015547 · Han Y. et al. *J Anim Sci Biotechnol* 2026;17:82. PMID 42071241 · Knott M. M. L., Li J. *Methods Mol Biol* 2027;3084:235. PMID 42879020 (všetky abstrakt)
- Klinika a regulácia: Parums D. V. *Med Sci Monit* 2024;30:e944204. PMID 38425279 · Huang Q. *Soc Sci Med* 2026;411:119978. PMID 42925849 · Inam Z. et al. *Transfus Med Rev* 2025;39:150930. PMID 41223813 · Frangoul H. et al. *N Engl J Med* 2026;395:947. PMID 42274009 · Al-Subaie A. M., Borgio J. F. *Gene Ther* 2026. PMID 42977761 · Kotit S. *Glob Cardiol Sci Pract* 2023;2023:e202304. PMID 37928601 · Macintosh K. L. *CRISPR J* 2019;2:272. PMID 31599680 · Khan S., Drabiak K. *J Bioeth Inq* 2024;21:81. PMID 37523056 · Baylis F. et al. *CRISPR J* 2020;3:365. PMID 33095042 (všetky abstrakt)
- Predtlače (abstrakt, slabší doklad): Wang et al. bioRxiv 2022, [doi:10.1101/2022.11.08.515552](https://doi.org/10.1101/2022.11.08.515552) · Christenson et al. bioRxiv 2026, [doi:10.64898/2026.02.24.707761](https://doi.org/10.64898/2026.02.24.707761) · Spratt et al. bioRxiv 2026, [doi:10.64898/2026.07.12.737793](https://doi.org/10.64898/2026.07.12.737793) · Yamamoto et al. bioRxiv 2025, [doi:10.1101/2025.04.22.649962](https://doi.org/10.1101/2025.04.22.649962)
- História CRISPR: Jansen R a kol.: *Mol Microbiol* 2002;43:1565–75 ([PMID 11952905](https://pubmed.ncbi.nlm.nih.gov/11952905/), abstrakt); Mojica FJ a kol.: *J Mol Evol* 2005;60:174–82 ([PMID 15791728](https://pubmed.ncbi.nlm.nih.gov/15791728/), abstrakt); Bolotin A a kol.: *Microbiology* 2005;151:2551–61 ([PMID 16079334](https://pubmed.ncbi.nlm.nih.gov/16079334/), abstrakt); Gostimskaya I: *Biochemistry (Mosc)* 2022 ([PMC9377665](https://europepmc.org/article/PMC/PMC9377665), plný text); Kansal R: *Genes* 2024 ([PMC11276294](https://europepmc.org/article/PMC/PMC11276294), plný text).

**Obrázky**

Autor, licencia a odkaz na zdroj sú pri každom obrázku; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
