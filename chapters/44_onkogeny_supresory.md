---
num: 44
title: Protoonkogény, onkogény a nádorové supresory
part: Nádory, smrť bunky a vývin
crumb: Onkogény a supresory
eyebrow: Nádory · gény delenia
standfirst: Nádor vzniká, keď sa v jednej bunke nahromadia zmeny génov, ktoré riadia jej delenie. Kapitola tieto gény delí podľa toho, čo s funkciou urobí mutácia: protoonkogén sa ziskom funkcie zmení na onkogén a stačí na to jedna alela, nádorový supresor sa stratou funkcie vyradí, až keď vypadnú obe. Potom sleduje, ako sa zásahy hromadia v jednom klone, čo z toho vidno a ako sa prvý zásah prejaví na klinike. Na osi knihy stojí pri poruche: od génu bunkového cyklu k nádoru, jeho markeru a cielenému lieku.
deps: [→ 14.6 Receptor je enzým](14_signalizacia#sec-14-6) · [→ 17.3 Začať? Gény S fázy drží Rb](17_regulacia_cyklu#sec-17-3) · [→ 17.4 Pokračovať? Len s celou DNA](17_regulacia_cyklu#sec-17-4) · [→ 40.5 Polohový efekt a fúzny gén](40_chromozomove_aberacie#sec-40-5)
next: [→ 45 Onkogénne vírusy](45_onkogenne_virusy)
reviewed: —
stupen: A
rozsah_dovod: doplnenia z auditu úplnosti – správny fakt z podkladu sa nevynecháva; audit snímok 23. 12.: TNM, mutácia promótora TERT, SMAD4 (DPC4)
---

## 44.1 Nádor: klon, ktorý prestal poslúchať
<!-- rozsah: 205 -->

Nádor je skupina buniek, ktoré sa delia, aj keď ich telo nepotrebuje. Takmer vždy pochádza z jedinej bunky, ktorej zmenu zdedili všetci jej potomkovia, je to teda **klon**. O tom, či ostane neškodný, rozhoduje, či jeho bunky prerastú do okolia.

> [!JADRO]
> Nádor = klon jednej bunky. **Benígny** rastie expanzívne, **malígny** infiltratívne a metastázuje. Plyn (onkogén, zisk funkcie) + brzda (supresor, strata) → viac zásahov v jednom klone → **malígna transformácia**.

**Benígny nádor** rastie **expanzívne**: drží pohromade v jednej mase, okolie odtláča a býva obalený puzdrom. **Malígny nádor** rastie **infiltratívne**: jeho bunky prerazia bazálnu laminu, prenikajú do väziva, do lymfatických a krvných ciev a v iných orgánoch zakladajú **metastázy**. Rakovinou je len malígny nádor: adenóm je benígny nádor žľazového epitelu, adenokarcinóm malígny.

Ako ďaleko sa malígny nádor dostal, opisuje **klasifikácia TNM**: T veľkosť a rozsah primárneho nádoru, N postihnutie blízkych lymfatických uzlín, M vzdialené metastázy; číslo za písmenom rozsah stupňuje (T3N1M0). Predpona p (pT, pN) znamená, že údaj určil patológ z odstráneného nádoru a uzlín, predpona c klinické určenie pred operáciou. Podľa štádia sa volí liečba.

Na **malígnu transformáciu** jedna mutácia nestačí. Myš s jednou cielenou mutáciou mávala len mierne poruchy rastu a výskyt rakoviny u ľudí strmo stúpa s vekom, ako sa zmeny pomaly hromadia. Zásahy postihujú dva druhy génov, ktoré sa líšia tým, čo mutácia urobí s ich funkciou ([Obr. 44.1](#fig-onko-mapa)):

```cols
**Plyn: protoonkogén.** Mutácia funkciu pridá. Z génu je **onkogén**, z jeho bielkoviny **onkoproteín**; stačí zmena jednej alely ([→ 44.2](#sec-44-2), [→ 44.3](#sec-44-3)).

---

**Brzda: nádorový supresor.** Mutácia funkciu vezme. Bunka sa vymkne, až keď vypadnú obe alely ([→ 44.4](#sec-44-4), [→ 44.5](#sec-44-5)).
```

![Obr. 44.1 — Mapa kapitoly. Vľavo plyn, vpravo brzda; oba druhy zásahov sa stretnú v jednom klone, ktorý vidno pod mikroskopom a na klinike.](fig/fig-onko-mapa.svg)

## 44.2 Plyn: protoonkogény a ich bielkoviny
<!-- rozsah: 265 -->

**Protoonkogény** sú normálne gény každej bunky. Ich bielkoviny vedú povel na delenie od rastového faktora až ku génom v jadre a riadia aj dozrievanie a prežitie bunky. Dajú sa preto zoradiť podľa toho, kde na tejto ceste stoja.

> [!JADRO]
> Protoonkogén = normálny článok dráhy rastového signálu: **rastový faktor**, **receptor**, **prevodník**, **transkripčný faktor**, **regulátor cyklu a prežitia**. Onkogén = ten istý článok zapnutý natrvalo.

Cestu od receptora cez G proteín Ras a proteínkinázy MAP do jadra opisuje [→ 14.6](14_signalizacia#sec-14-6); iné receptory zapínajú G proteín, ten adenylátcyklázu a jej produkt cAMP proteínkinázu A ([→ 14.4](14_signalizacia#sec-14-4), [→ 14.5](14_signalizacia#sec-14-5)). Ako cyklín zapne CDK a inhibítor CDK ju pri kontrolnom bode zastaví, [→ 17.2](17_regulacia_cyklu#sec-17-2). Onkogén vznikne z ktoréhokoľvek článku:

| Článok dráhy | Onkogén (bielkovina) | Čo robí v nádore |
| --- | --- | --- |
| rastový faktor | *SIS* (reťazec B rastového faktora z doštičiek), *INT2* (*FGF3*) | bunka vyrába faktor, na ktorý sama odpovedá |
| receptor | *ERBB* (EGFR), *ERBB2* (HER2), *KIT*, *RET* | tyrozínkináza signalizuje aj bez faktora |
| prevodník signálu | *HRAS*, *KRAS* (Ras), *BRAF*; *SRC*, *ABL1* (kináza vnútri bunky) | prepínač ostane zapnutý |
| transkripčný faktor | *MYC*; *FOS* a *JUN* (spolu AP-1) | zapína gény rastu |
| regulátor cyklu a prežitia | *CCND1* (cyklín D1), *BCL2* | spustí cyklus; zablokuje apoptózu |

*SIS* sa našiel ako onkogén vírusu opičieho sarkómu, *INT2* kóduje rastový faktor fibroblastov. Bielkovina **Bcl-2** bráni apoptóze, okrem iného tým, že nepustí z mitochondrie cytochróm c; jej príbuzná **Bax** apoptózu presadzuje ([→ 46.2.2](46_apoptoza_nekroza#sub-46-2-2)). Niektoré onkogénne transkripčné faktory nepoháňajú delenie, ale bránia dozrievaniu: fúzna bielkovina PML–RARα zastaví vývin promyelocytu ([→ 40.6.2](40_chromozomove_aberacie#sub-40-6-2)).

> [!POZOR]
> **Dva rôzne p21.** Ras sa v literatúre volá aj p21ras. Inhibítor CDK p21 (gén *CDKN1A*) je iná bielkovina: jej gén zapína p53 a p21 delenie brzdí ([→ 17.4.1](17_regulacia_cyklu#sub-17-4-1)).

## 44.3 Z protoonkogénu onkogén: iná bielkovina, alebo jej priveľa
<!-- rozsah: 505 -->

Spôsoby, ktorými sa protoonkogén zmení na onkogén, roztriedi jediná otázka: zmenila sa bielkovina, alebo len to, koľko jej vzniká a kde?

> [!JADRO]
> **Iná bielkovina**: bodová mutácia (Ras G12), fúzny gén (*BCR::ABL1*) → stále aktívna. **Priveľa bielkoviny**: amplifikácia (*MYCN*, *ERBB2*), cudzí zosilňovač (*MYC*, *BCL2*). Stačí jedna alela – dominantne.

Onkogén pôsobí v bunke **dominantne**: bielkovina so ziskom funkcie poháňa delenie, aj keď druhá alela ostala normálna. Preto sa prejaví aj zdedený onkogén, napríklad *RET* pri autozómovo dominantnej mnohopočetnej endokrinnej neoplázii typu 2 (MEN2).

### 44.3.1 Iná bielkovina: bodová mutácia a fúzny gén

Pri **bodovej mutácii** stačí zámena jedného nukleotidu v kódujúcej oblasti. Gény *RAS* sú takto zmenené asi v pätine až tretine ľudských nádorov. Ras posiela signál, kým viaže GTP; bielkovina GAP mu pomáha GTP rozštiepiť, a tak ho vypína. Zámena najčastejšie v kodóne 12 alebo 61, zriedkavejšie v kodóne 13 či 59, túto pomoc zruší:

```chain
kodón 12: GGC → GTC (Gly → Val) → Ras neodpovedá na GAP → ostáva s GTP → kaskáda RAF–MEK–ERK beží bez rastového faktora → **delenie**
```

> [!POZOR]
> **Glycín, nie alanín.** Prvá objavená mutácia *RAS* mení v kodóne 12 glycín na valín; údaj „alanín → valín“ je chybný.

Mutáciu *RAS* dokáže vyvolať aj chemický karcinogén ([→ 34.4.2](34_mutacie_mutageny#sub-34-4-2)). Bodová mutácia môže bielkovinu aj ochrániť pred rozkladom: po zámene serínu 33, 37, 45 alebo treonínu 41, ktoré kináza fosforyluje, je β-katenín (gén *CTNNB1*) odolný proti degradácii ([→ 44.7](#sec-44-7)). **Fúzny gén** vzniká, keď translokácia pretne dva gény a spojí ich časti: pri t(9;22) nahradí začiatok kinázy Abl úsek bielkoviny Bcr a kináza sa už nevypne ([→ 44.8.1](#sub-44-8-1)).

### 44.3.2 Priveľa bielkoviny: amplifikácia a nový sused

Druhá skupina bielkovinu nemení. Množstvo zvýši aj **bodová mutácia v regulačnej oblasti**: zámena v promótore *TERT* vytvorí nové väzbové miesto pre transkripčné faktory ETS a bunka znova zapne telomerázu ([→ 21.5](21_replikacia#sec-21-5)); je to najčastejšia nekódujúca mutácia nádorov, napríklad melanómu a glioblastómu. **Amplifikácia** namnoží gén vo viacerých kópiách; v nádorových bunkách je vyše tisíckrát častejšia než v normálnych. *MYCN* je takto znásobený asi v 20 % neuroblastómov, ktoré rastú agresívne, *ERBB2* (HER2) pri karcinóme prsníka a vaječníka. **Translokácia** môže preniesť celý gén k cudziemu zosilňovaču (úsek DNA, ktorý zosilní prepis génu) – **polohový efekt** (efekt polohy, [→ 40.5](40_chromozomove_aberacie#sec-40-5)): *MYC* pri Burkittovom lymfóme ([→ 44.8.2](#sub-44-8-2)) a *BCL2* pri folikulovom lymfóme sa dostanú k stále zapnutým zosilňovačom lokusu ťažkého reťazca imunoglobulínov *IGH*. Prestavbu *BCL2*, t(14;18), má vyše 90 % folikulových lymfómov, no nájde sa aj u zdravých ľudí. Myc pritom nie je „promótor replikácie“: je to transkripčný faktor zapínaný mitogénmi (signálmi, ktoré bunku podnietia k deleniu), ktorý zosilňuje prepis už aktívnych génov. Vírus môže priniesť onkogén pod vlastným promótorom (*SRC* sa prvý raz našiel ako onkogén vírusu Rousovho sarkómu, [→ 45.2](45_onkogenne_virusy#sec-45-2)) alebo sa vložiť vedľa bunkového génu (inzerčná mutagenéza, [→ 45.3](45_onkogenne_virusy#sec-45-3)).

| Mechanizmus | Čo sa zmení | Príklad | Čo z toho na klinike |
| --- | --- | --- | --- |
| bodová mutácia | jedna aminokyselina, bielkovina hyperaktívna | *KRAS* G12C; *BRAF* V600E | sotorasib; dabrafenib, vemurafenib |
| fúzny gén | nová bielkovina z dvoch | *BCR::ABL1* | imatinib |
| amplifikácia | viac kópií normálneho génu | *ERBB2* (asi 15–20 % karcinómov prsníka); *MYCN* | trastuzumab; agresívny priebeh |
| polohový efekt | normálny gén pri cudzom zosilňovači | *MYC*, *BCL2* | marker typu lymfómu |

> [!POCUT]
> Že polohový efekt je „nealelická interakcia“ a leukémiu pri Downovom syndróme spôsobí amplifikácia protoonkogénov. Doklad sme nenašli; pri Downovom syndróme je známe 10- až 20-krát vyššie riziko akútnej leukémie a skrátený GATA1 ([→ 41.4.1](41_aneuploidie#sub-41-4-1)).

## 44.4 Brzda: nádorové supresory
<!-- rozsah: 310 -->

**Nádorový supresor** (antionkogén) kóduje bielkovinu, ktorá delenie alebo prežitie bunky tlmí. Na brzdenie stačí aj jedna funkčná alela, preto nádor musí vyradiť obe: v bunke je supresor **recesívny**. Supresory sa delia podľa toho, čo strážia.

> [!JADRO]
> Supresor = brzda; strata funkcie oboch alel. **Strážca delenia**: Rb, APC, NF1, p16 → klon získa náskok. **Strážca genómu**: MMR, BRCA1/2 → viac mutácií. **p53** stráži oboje.

```cols
**Strážcovia delenia** (*gatekeeper*) priamo brzdia množenie buniek; ich strata dá klonu náskok. Patrí sem *RB1*, *APC* v epiteli hrubého čreva, *NF1* (neurofibromín vypína Ras, [→ 14.6](14_signalizacia#sec-14-6)), *VHL* v obličke, *PTEN* (tlmí dráhu PI3K–Akt), *CDKN2A* (p16 blokuje CDK4/6) a *WT1* pri Wilmsovom nádore.

---

**Strážcovia genómu** (*caretaker*) udržiavajú DNA neporušenú. Ich strata nádor priamo nespustí, ale zvýši počet mutácií v ostatných génoch. Patria sem gény opravy chybného párovania a *BRCA1/2* ([→ 36.8](36_reparacia#sec-36-8)).
```

**Rb** (gén *RB1*, 13q14.2) je jadrový fosfoproteín. Bez fosfátu drží transkripčný faktor E2F a gény S fázy mlčia; fosfát od cyklínu D–CDK4/6 E2F uvoľní ([→ 17.3](17_regulacia_cyklu#sec-17-3)). Bez Rb bunka na povel nečaká.

**p53** (gén *TP53*, 17p13.1) stráži delenie aj genóm. Je to transkripčný faktor, ktorý sa po poškodení DNA, napríklad ultrafialovým žiarením, hromadí: cez inhibítor p21 zastaví bunku pred S fázou, aby DNA opravila, a pri priveľkej škode zapne gény *BAX*, *PUMA* a *NOXA*, tlmí *BCL2* a spustí apoptózu; príbuznú bielkovinu Bcl-2, CED-9, má aj hlística ([→ 17.4.1](17_regulacia_cyklu#sub-17-4-1)). Inak ho na nízkej hladine drží ligáza MDM2, ktorá ho označí ubikvitínom na rozklad ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)). *TP53* je zmenený asi v polovici ľudských nádorov, väčšinou zámenou aminokyseliny v časti, ktorou p53 sadá na DNA. Tým je p53 výnimkou z recesivity supresorov: pracuje ako štvorica, preto chybná podjednotka vyradí aj zdravé a funkciu oslabí už jedna zmutovaná alela – **dominantne negatívny** účinok ([→ 17.4.3](17_regulacia_cyklu#sub-17-4-3)). Vírusové bielkoviny E6 a E7 ľudského papilomavírusu vyradia p53 a Rb ([→ 45.4](45_onkogenne_virusy#sec-45-4)).

> [!POCUT]
> Že p53 „pôsobí na Bcl-X“. Doložené je zastavenie pred S fázou cez p21 a tlmenie *BCL2*.

## 44.5 Dva zásahy: odkiaľ príde prvý
<!-- rozsah: 240 -->

Dedičný a sporadický nádor sa líšia len tým, odkiaľ príde prvá z dvoch mutácií, ktoré supresor v jednej bunke vyradia.

> [!JADRO]
> **Knudson (1971)**: nádor = dva zásahy v jednej bunke; kto prvý zdedil, tomu stačí jeden ďalší. Dedičný: prvý z gaméty, druhý somatický → skôr, v oboch očiach. Sporadický: oba somatické → neskôr, jedno oko. Druhý zásah často **LOH**.

Alfred Knudson v roku 1971 zistil, že deti so zdedenou mutáciou ochorejú na retinoblastóm skôr, a vyvodil z toho, že im stačí jeden ďalší zásah, kým ostatným treba dva ([Obr. 44.2](#fig-dva-zasahy)).

```fork
Dedičná forma | prvý zásah príde **gamétou** → každá bunka tela je heterozygot **Aa** → stačí jeden somatický zásah v ktorejkoľvek bunke sietnice → **aa** → nádor skôr, často v oboch očiach a na viacerých miestach
Sporadická forma | obe alely musia vypadnúť somaticky v tej istej bunke (**AA → Aa → aa**) → nádor neskôr, jeden, v jednom oku
```

![Obr. 44.2 — Dva zásahy pri retinoblastóme. Vľavo dedičná forma: prvý zásah nesie gaméta, druhý príde v sietnici. Vpravo sporadická forma: oba zásahy v tej istej bunke sietnice.](fig/fig-dva-zasahy.svg)

Druhým zásahom býva **strata heterozygotnosti** (*loss of heterozygosity*, LOH): bunka zdravú alelu nezmutuje, ale stratí. Zo 101 retinoblastómov so stratou na 13q14 ju delécia odstránila len v 7; v ostatných ju nahradila kópia chybnej alely – nondisjunkciou ([→ 41.3](41_aneuploidie#sec-41-3)) alebo mitotickou rekombináciou, výmenou úsekov medzi chromatídami homologických chromozómov. Ako zásah pôsobí aj umlčanie promótora *RB1* metyláciou, asi v 11–15 % sporadických nádorov ([→ 24.6](24_epigenetika#sec-24-6)).

> [!POZOR]
> **Recesívny v bunke, dominantný v rodine.** Nádor vznikne až bez oboch alel, no sklon k nemu sa dedí autozómovo dominantne: dieťa nosiča zdedí chybnú alelu s pravdepodobnosťou 50 %. Retinoblastóm teda nie je autozómovo recesívna choroba.

## 44.6 Čo uvidíš: bunka bez kontrol
<!-- rozsah: 210 -->

Nádorová bunka prezradí, ktoré kontroly stratila: v preparáte vzhľadom jadra, v kultúre správaním a v tele spotrebou glukózy.

> [!JADRO]
> Jadro veľké a tmavé, veľké jadierko, atypické mitózy, zmenená **ploidia**. Bez kontaktnej inhibície a adhézie → pohyb, invázia. Bez dozrievania → **anaplázia**. Glykolýza aj s kyslíkom (**Warburgov efekt**) → PET.

> [!MORF]
> **Jadro** je zväčšené, pomer jadra k cytoplazme vysoký ([→ 12.1](12_jadro_jadierko#sec-12-1)), chromatín hrubý a tmavý, jadierko veľké ([→ 12.6](12_jadro_jadierko#sec-12-6)). **Mitózy** sú početné a časť atypických, napríklad viacpólových ([→ 16.6](16_bunkovy_cyklus_mitoza#sec-16-6)); s nimi sa mení **ploidia**: bunky strácajú a získavajú chromozómy, niektoré sú obrovské a polyploidné ([→ 17.5](17_regulacia_cyklu#sec-17-5)). **Správanie.** Pri dotyku sa nezastaví ani pohyb, ani delenie (strata **kontaktnej inhibície**). Bunky k sebe menej priľnú (ubudne E-kadherín), vylučujú proteázy, napríklad kolagenázu, a prerazia bazálnu laminu – **porucha pohyblivosti** prechádza do invázie. **Dozrievanie** uviazne na ranom stupni, nápadne pri leukémiách; nediferencovaná bunka, ktorá stratila znaky pôvodného tkaniva a líši sa tvarom aj veľkosťou, je **anaplastická** (anaplázia).

![Obr. 44.3 — Trojpólová mitóza v nádore prsníka. Chromozómy stoja v troch ramenách; takáto atypická mitóza je typická pre nádorové tkanivo.](img/trojpolova-mitoza.jpg "Ed Uthman · výrez · Wikimedia Commons · CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Tripolar_Mitosis_-_breast_carcinoma.jpg | fw=420")

Mnohé nádorové bunky spotrebúvajú veľa glukózy a kvasia ju na laktát aj pri dostatku kyslíka – **aeróbna glykolýza**, **Warburgov efekt**. Mitochondrie pritom väčšinou ostávajú funkčné ([→ 11.7](11_mitochondrie#sec-11-7)); z medziproduktov glykolýzy stavajú nové molekuly. Prečo to delenie podporuje, úplne vysvetlené nie je.

> [!LAB]
> **FDG-PET.** Glukóza značená <sup>18</sup>F (fluórdeoxyglukóza) sa hromadí tam, kde ju tkanivo vychytáva najviac, a nádor na snímke vynikne.

## 44.7 Slučka: zásah, výhoda, ďalší zásah
<!-- rozsah: 300 -->

Zásahy neprichádzajú naraz, ale za sebou, v priebehu mesiacov až rokov. Každý dá bunke výhodu, jej klon sa rozrastie a v ňom sa ďalší zásah nájde skôr: nádor sa vyvíja ako populácia, v ktorej pôsobí mutácia a prirodzený výber (⟳, [Obr. 44.4](#fig-kruh-klon)).

> [!JADRO]
> Zásah → výhoda v delení → väčší klon → výber → ďalší zásah ⟳. Bod zvratu: **p53**. Hrubé črevo: *APC* → *KRAS* → 18q → *TP53*; popri tom sa mení metylácia DNA.

![Obr. 44.4 — Slučka klonového výberu. Každý zásah dá bunke výhodu, väčší klon skôr získa ďalší zásah. Bod zvratu je p53: bunku so zásahom zastaví alebo zabije; bez neho sa kruh zrýchli.](fig/fig-kruh-klon.svg)

**Bod zvratu =** p53. Bunku, ktorej onkogén dáva priveľký signál alebo ktorej sa poškodila DNA, p53 zastaví alebo pošle do apoptózy; v B-lymfocyte takto zanikne bunka s nadbytkom Myc. **Čo sa stane, keď zlyhá:** klon so zásahmi prežije, mutácie sa hromadia rýchlejšie a ďalšie zásahy prichádzajú skôr. Preto Hanahan a Weinberg radia **genómovú nestabilitu** spolu so zápalom medzi vlastnosti, ktoré nádoru umožnia získať ostatné.

Poradie zásahov najlepšie poznáme pri karcinóme hrubého čreva ([Obr. 44.5](#fig-crc-kroky)). Bielkovina APC posiela β-katenín na rozklad; keď *APC* vypadne, β-katenín sa hromadí, zapína gény delenia a v epiteli vznikne adenóm (polyp). Mutácia *KRAS* prichádza už v malých adenómoch, neskôr sa stráca úsek 18q s kandidátskymi supresormi *SMAD4* a *DCC* a napokon *TP53*. *SMAD4* (staršie *DPC4*, gén „vymazaný pri karcinóme pankreasu“) prenáša do jadra brzdiaci signál TGF-β a chýba asi v polovici karcinómov pankreasu. Karcinóm je adenóm, ktorý prerazil bazálnu laminu. Genóm ako celok stráca metyl skoro, metylácia promótorov pribúda postupne ([→ 24.6](24_epigenetika#sec-24-6)). Poradie je model, nie zákon: časť nádorov ide serátnou (pílovitou) cestou cez *BRAF* a umlčaný *MLH1* ([→ 36.8.1](36_reparacia#sub-36-8-1)). Pri familiárnej adenomatóznej polypóze (FAP) je prvý zásah, zárodočný variant *APC*, v každej bunke čreva: od priemerne 16 rokov vznikajú stovky až tisíce adenómov a bez odstránenia hrubého čreva príde karcinóm, priemerne v 39 rokoch.

![Obr. 44.5 — Kroky od epitelu ku karcinómu hrubého čreva. Šípky nesú gén, ktorého zmena posun obvykle sprevádza; poradie je model.](fig/fig-crc-kroky.svg)

Hanahan a Weinberg zhrnuli výsledok do znakov nádoru (2011): trvalý signál na delenie (onkogény), únik brzdám rastu (supresory), odolnosť voči smrti, neobmedzené delenie (telomeráza, [→ 21.5](21_replikacia#sec-21-5)), tvorba ciev, invázia s metastázami, zmenený metabolizmus a únik pred imunitou; v roku 2022 pribudla plasticita s narušeným dozrievaním.

## 44.8 Klinika: prvý zásah získaný, alebo zdedený
<!-- rozsah: 795 -->

Klinika sa delí podľa toho, kde vznikol prvý zásah: v somatickej bunke, alebo už v gaméte rodiča.

> [!JADRO]
> Získaný: Ph (*BCR::ABL1*) → CML → imatinib; t(8;14) *MYC* → Burkittov lymfóm. Zdedený, dominantne, 50 %: *RB1* → retinoblastóm; *TP53* → Li–Fraumeni; *BRCA1/2*. Nosič: skoré sledovanie, menej žiarenia.

```fork
V somatickej bunke | zmena patrí len nádoru → poslúži pri diagnóze a ako terč lieku ([→ 44.8.1](#sub-44-8-1), [→ 44.8.2](#sub-44-8-2))
V gaméte | zmenu zdedí celé telo potomka → riziko pre príbuzných, test v rodine ([→ 44.8.3](#sub-44-8-3), [→ 44.8.4](#sub-44-8-4))
```

### 44.8.1 Chronická myeloidná leukémia

Získanú translokáciu t(9;22)(q34;q11.2) nesie 90–95 % chorých s **CML**. Skrátený chromozóm 22, **Philadelphský chromozóm** (Ph), opísali Nowell a Hungerford v roku 1960. Nesie fúzny gén *BCR::ABL1*, ktorého tyrozínkináza je stále aktívna a poháňa delenie myeloidných buniek. V krvi pribudnú granulocyty, zrelé aj nezrelé, a často bazofily ([→ 40.6.2](40_chromozomove_aberacie#sub-40-6-2)). Choroba môže prejsť z chronickej fázy, často bez príznakov, cez akcelerovanú (blastov 10–19 %) do blastovej krízy podobnej akútnej leukémii (blastov ≥ 20 %, v niektorých klasifikáciách ≥ 30 %).

> [!IMPORTANT]
> **[R] Revízia — tri fázy CML**
> Kedysi: chronická, akcelerovaná a blastová fáza. Dnes: klasifikácia WHO (5. vydanie, 2022) akcelerovanú fázu vypustila a pozná len chronickú a blastovú; Medzinárodná konsenzuálna klasifikácia (ICC, 2022) ju ponechala. V nálezoch preto stretneš oba zápisy.

![Obr. 44.6 — Krvný náter pri CML (May-Grünwald-Giemsa). Medzi červenými krvinkami je veľa granulocytov v rôznom štádiu zrenia, aj nezrelých.](img/cml-nater.jpg "Paulo Henrique Orlandi Mourao · Wikimedia Commons · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Chronic_Myeloid_Leukemia_smear_2009-04-09.JPG | fw=420")

> [!LAB]
> **Dôkaz a sledovanie.** Karyotyp ukáže Ph; kvantitatívna RT-PCR zmeria prepis *BCR::ABL1* na medzinárodnej škále a pri liečbe sleduje, ako klon ustupuje.

> [!KLINIKA]
> **Liek na fúzny gén.** Imatinib (od roku 2001) obsadí v kináze miesto pre ATP; dnes sú v prvej línii aj dasatinib, nilotinib, bosutinib a asciminib. Z CML, ktorá bývala smrteľná, sa u väčšiny chorých stala chronická choroba. Mutácia T315I robí bunky odolnými proti imatinibu aj liekom druhej generácie; proti nej účinkuje ponatinib. Nádorová bunka môže liek aj vypumpovať P-glykoproteínom ([→ 6.4](06_membranovy_transport#sec-6-4)).

> [!POCUT]
> O „latentnom štádiu“ CML (doložená je chronická fáza) a o postupe choroby pribúdaním mutácií v klone; príčinu postupu sme nedoložili.

### 44.8.2 Burkittov lymfóm

**Burkittov lymfóm** je veľmi agresívny lymfóm z B-lymfocytov. Takmer každý nesie translokáciu *MYC* k lokusu imunoglobulínu: v 70–80 % t(8;14)(q24;q32) k *IGH*, ostatné t(2;8) k lokusu ľahkého reťazca κ alebo t(8;22) k lokusu λ. Gén ostáva celý, mení sa jeho sused. Sama translokácia nestačí ([→ 44.7](#sec-44-7)). Formy sú tri: endemická (Afrika, malária, vírus Epsteina–Barrovej), sporadická a pri imunodeficiencii. Ten istý vírus spôsobuje aj infekčnú mononukleózu ([→ 45.4.2](45_onkogenne_virusy#sub-45-4-2)).

> [!POZOR]
> **Kde leží *MYC*.** V pásme 8q24.21, nie 8q24.13; *IGH* v 14q32.33.

> [!MORF]
> Stredne veľké bunky s bazofilnou cytoplazmou a výraznými vakuolami; makrofágy so zvyškami odumretých buniek medzi nimi dávajú obraz **hviezdnej oblohy**. Endemická forma u detí rastie v čeľusti a okolo očnice.

> [!POCUT]
> Že Burkittov lymfóm rastie v ústnej dutine; doklad sme nenašli.

![Obr. 44.7 — Burkittov lymfóm (H&E). Bunky sú strednej veľkosti; malé okrúhle svetlé škvrny sú makrofágy so zvyškami buniek – „hviezdna obloha“. Vodorovné biele pruhy sú artefakt spracovania tkaniva.](img/burkitt-hviezdna-obloha.jpg "Datta S, Gogia A, Mallick S · výrez panelu A, upravené · Wikimedia Commons · CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Microscopic_panel_showing_intermediate-sized_atypical_lymphoid_cells_arranged_in_sheets_with_numerous_tingible-body_macrophages,_creating_a_starry-sky_pattern_(H%26E,_%C3%97200).jpg | fw=420")

> [!LAB]
> Podozrenie z mikroskopie alebo prietokovej cytometrie potvrdí imunohistochémia a cytogenetika (FISH na t(8;14)). Translokácia *MYC* je **chromozómový diagnostický marker**, sama však diagnózou nie je: má ju aj asi 10 % difúznych veľkobunkových B-lymfómov.

### 44.8.3 Retinoblastóm

**Retinoblastóm** je zhubný nádor sietnice malých detí. Vzniká z predchodcu čapíkov, ktorý stratil obe alely *RB1*, a postihne 1 z 15 000 až 20 000 živonarodených. Asi 60 % detí má nádor v jednom oku (diagnóza priemerne v 24 mesiacoch), 40 % v oboch (v 15 mesiacoch). Dedičná forma zahŕňa všetky obojstranné prípady a časť jednostranných, rodinné a viacložiskové; rodinný výskyt však má len 6–10 % chorých: väčšina nosičov je v rodine prvá.

> [!MORF]
> Prvým znakom býva biely odraz zrenice (**leukokória**), druhým škúlenie. V jamke **fovea centralis** sú husto len čapíky a videnie je najostrejšie, v **slepej škvrne**, kde vystupuje zrakový nerv, fotoreceptory chýbajú. Z oka sa nádor môže šíriť zrakovým nervom; pri vyšetrení v anestézii sa preto hodnotí jeho vzťah k nervu.

> [!KLINIKA]
> **Nosič a rodina.** Keď je variant *RB1* v rodine známy, molekulový test odhalí heterozygotov; kto ho nezdedil, nepotrebuje opakované vyšetrenia. Nosičovi sa oči vyšetrujú v anestézii, spočiatku každé 3–4 týždne. Hrozia mu druhé nádory – osteosarkóm, sarkómy mäkkých tkanív, melanóm –, preto sa vyhýba röntgenovému žiareniu a látkam, ktoré poškodzujú DNA.

> [!IMPORTANT]
> **[R] Revízia — penetrancia „asi 90 %“**
> Kedysi: dedičný retinoblastóm s penetranciou asi 90 %. Dnes: alely *RB1*, z ktorých nevzniká bielkovina, sa prejavia vo vyše 99 %. Menej ako 10 % rodín má variant s nízkou penetranciou, najviac 25 %.

### 44.8.4 Li–Fraumeniho syndróm a *BRCA1/2*

Zárodočný variant *TP53* spôsobuje **Li–Fraumeniho syndróm** (LFS), dedičný autozómovo dominantne. Väčšinu nádorov tvorí päť druhov: karcinóm kôry nadobličiek, karcinóm prsníka, nádory mozgu, osteosarkóm a sarkómy mäkkých tkanív. Celoživotné riziko nádoru je pri klasickej forme asi 90 % u žien a 70 % u mužov; variant, ktorý p53 vyradí úplne alebo dominantne negatívne, dáva ťažší priebeh.

Karcinóm prsníka pred 31. rokom je dôvod myslieť na LFS. Dedičný nádor prsníka však nie je len p53: stoja za ním aj *BRCA1* a *BRCA2*, strážcovia genómu z opravy zlomov homologickou rekombináciou ([→ 36.8.2](36_reparacia#sub-36-8-2)). Zárodočný variant *BRCA2* zvyšuje riziko karcinómu prsníka aj u mužov.

> [!KLINIKA]
> **Od nálezu k vyšetreniu.** Sekvenovanie exónov 2–11 *TP53* zachytí asi 95 % variantov. Nosičovi LFS sa lekár podľa možnosti vyhne rádioterapii a sleduje ho raz ročne magnetickou rezonanciou celého tela, dieťa aj sonografiou brucha a panvy každé 3–4 mesiace. Nádor nosiča *BRCA1/2* je citlivý na PARP inhibítor (syntetická letalita, [→ 36.8.2](36_reparacia#sub-36-8-2)).

## 44.9 Súhrn a rýchle rozlíšenie
<!-- rozsah: 80 -->

Súhrn porovnáva dva druhy génov z mapy v 44.1.

| | Protoonkogén → onkogén {fial} | Nádorový supresor {zel} |
| --- | --- | --- |
| Mutácia | zisk funkcie | strata funkcie |
| V bunke | dominantne: stačí jedna alela | recesívne: obe alely |
| Ako sa zmení | bodová mutácia, fúzia, amplifikácia, polohový efekt | mutácia, delécia, LOH, metylácia promótora |
| Zárodočný variant | *RET* (MEN2) | dedičné syndrómy, dominantne (*RB1*, *TP53*, *APC*) |
| Príklad | *KRAS*, *ERBB2*, *MYC*, *BCR::ABL1* | *RB1*, *TP53*, *APC*, *BRCA1/2* |
| Liek | inhibítor kinázy, protilátka | PARP inhibítor pri *BRCA* ([→ 36.8.2](36_reparacia#sub-36-8-2)) |

## 44.10 Otázky na zopakovanie

```quiz
? Prečo stačí na aktiváciu onkogénu zmena jednej alely, kým supresor musí stratiť obe?
= Onkogén má zisk funkcie: hyperaktívna bielkovina (Ras s GTP) poháňa delenie bez ohľadu na druhú alelu – dominantne. Supresor brzdí a na brzdenie stačí aj jedna funkčná kópia, preto nádor potrebuje stratu oboch – v bunke recesívne. [→ 44.3](#sec-44-3) · [→ 44.4](#sec-44-4)
@ fig-onko-mapa
? Prečo pri Burkittovom lymfóme ostane bielkovina Myc normálna, kým pri CML vznikne nová bielkovina?
= t(8;14) prenesie celý gén *MYC* k zosilňovačom *IGH*, mení sa len množstvo (polohový efekt). t(9;22) pretne *BCR* aj *ABL1* a spojí ich časti do fúzneho génu; mení sa stavba kinázy, ktorá sa už nevypne. [→ 44.3](#sec-44-3) · [→ 40.5](40_chromozomove_aberacie#sec-40-5)
? Prečo mutácia Ras v kodóne 12 rozbehne delenie aj bez rastového faktora? Ako s tým súvisí neurofibromín?
= Mutovaný Ras neodpovedá na GAP, GTP nerozštiepi a ostáva zapnutý; kaskáda RAF–MEK–ERK potom beží bez signálu z receptora. Neurofibromín Ras vypína, preto je supresor: jeho strata (NF1) dá podobný výsledok. [→ 44.3.1](#sub-44-3-1) · [→ 14.6](14_signalizacia#sec-14-6)
? Prečo má dieťa s dedičným retinoblastómom nádory skôr a často v oboch očiach?
= Prvý zásah zdedilo gamétou a má ho v každej bunke sietnice; stačí jeden somatický zásah v ktorejkoľvek z nich. Pri sporadickej forme musia prísť dva zásahy v tej istej bunke, a to trvá dlhšie. [→ 44.5](#sec-44-5)
@ fig-dva-zasahy
? Prípad: otec prekonal v detstve obojstranný retinoblastóm. Aké je riziko, že ochorie jeho dcéra, a čo jej treba?
= Obojstranný nádor = dedičná forma, otec je heterozygot. Dcéra zdedí variant *RB1* s pravdepodobnosťou 50 %; alela bez bielkoviny sa prejaví vo vyše 99 %, riziko je teda takmer 50 %. Test na rodinný variant; ak ho zdedila, vyšetrenia očí v anestézii najprv každé 3–4 týždne a menej žiarenia. [→ 44.5](#sec-44-5) · [→ 44.8.3](#sub-44-8-3)
? Prečo je sklon k retinoblastómu v rodine dominantný, hoci supresor je recesívny?
= Recesívny je mechanizmus v bunke (treba stratiť obe alely). Dedí sa však jedna chybná alela a druhý zásah v niektorej z buniek sietnice takmer iste príde, preto sa sklon prejaví už u heterozygota. [→ 44.5](#sec-44-5) · [→ 26.9](26_mendelizmus#sec-26-9)
? Prečo strata p53 urýchli celý vývoj nádoru, a nie len jeden krok?
= p53 je bod zvratu slučky: zastaví alebo zabije bunku s poškodenou DNA či priveľkým signálom. Bez neho klon prežije, mutácie sa hromadia rýchlejšie a ďalšie zásahy prichádzajú skôr. [→ 44.7](#sec-44-7) · [→ 17.4](17_regulacia_cyklu#sec-17-4)
@ fig-kruh-klon
? Prečo nádor na FDG-PET vynikne, hoci mitochondrie má väčšinou funkčné?
= Pri Warburgovom efekte spotrebúva veľa glukózy a kvasí ju aj pri kyslíku; značená glukóza sa hromadí tam, kde sa vychytáva najviac. PET meria vychytávanie glukózy, nie funkciu mitochondrií. [→ 44.6](#sec-44-6) · [→ 11.7](11_mitochondrie#sec-11-7)
```

## 44.11 Zdroje

**Učebnice**

- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. Sunderland (MA): Sinauer Associates, 2000 – kapitoly The Development and Causes of Cancer, Oncogenes, Tumor Suppressor Genes a Rb. [NBK9963](https://www.ncbi.nlm.nih.gov/books/NBK9963/), [NBK9840](https://www.ncbi.nlm.nih.gov/books/NBK9840/), [NBK9894](https://www.ncbi.nlm.nih.gov/books/NBK9894/), [NBK9962](https://www.ncbi.nlm.nih.gov/books/NBK9962/)
- Alberts B a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science, 2002 – Cancer as a Microevolutionary Process, Finding the Cancer-Critical Genes, Programmed Cell Death. [NBK26891](https://www.ncbi.nlm.nih.gov/books/NBK26891/), [NBK26816](https://www.ncbi.nlm.nih.gov/books/NBK26816/), [NBK26873](https://www.ncbi.nlm.nih.gov/books/NBK26873/)
- Frank SA: *Dynamics of Cancer: Incidence, Inheritance, and Evolution*. Princeton: Princeton University Press, 2007. [NBK1569](https://www.ncbi.nlm.nih.gov/books/NBK1569/)
- Kufe DW a kol. (ed.): *Holland-Frei Cancer Medicine*, 6. vyd. Hamilton (ON): BC Decker, 2003 – gatekeeper a caretaker, signalizácia receptorových tyrozínkináz. [NBK13603](https://www.ncbi.nlm.nih.gov/books/NBK13603/), [NBK12569](https://www.ncbi.nlm.nih.gov/books/NBK12569/)
- Kolb H a kol.: *Webvision: The Organization of the Retina and Visual System* – fovea, 2020 (súhrn kapitoly). [NBK554706](https://www.ncbi.nlm.nih.gov/books/NBK554706/)

**Databázy, odporúčania a prehľady**

- GeneReviews (NCBI Bookshelf): [Retinoblastoma](https://www.ncbi.nlm.nih.gov/books/NBK1452/); [Li-Fraumeni Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1311/); [BRCA1- and BRCA2-Associated Hereditary Breast and Ovarian Cancer](https://www.ncbi.nlm.nih.gov/books/NBK1247/); [APC-Associated Polyposis Conditions](https://www.ncbi.nlm.nih.gov/books/NBK1345/); [Neurofibromatosis 1](https://www.ncbi.nlm.nih.gov/books/NBK1109/); [PTEN Hamartoma Tumor Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1488/); [Von Hippel-Lindau Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1463/)
- MedlinePlus Genetics: [RB1](https://medlineplus.gov/genetics/gene/rb1/), [TP53](https://medlineplus.gov/genetics/gene/tp53/), [APC](https://medlineplus.gov/genetics/gene/apc/), [HRAS](https://medlineplus.gov/genetics/gene/hras/), [VHL](https://medlineplus.gov/genetics/gene/vhl/), [WT1](https://medlineplus.gov/genetics/gene/wt1/), [CDKN2A](https://medlineplus.gov/genetics/gene/cdkn2a/), [NF1](https://medlineplus.gov/genetics/gene/nf1/), [BRCA2](https://medlineplus.gov/genetics/gene/brca2/), [SMAD4](https://medlineplus.gov/genetics/gene/smad4/).
- NCI (National Cancer Institute): [Cancer Staging](https://www.cancer.gov/about-cancer/diagnosis-staging/staging).
- StatPearls (NCBI Bookshelf): [Chronic Myelogenous Leukemia](https://www.ncbi.nlm.nih.gov/books/NBK531459/); [Burkitt Lymphoma](https://www.ncbi.nlm.nih.gov/books/NBK538148/); [BRAF](https://www.ncbi.nlm.nih.gov/books/NBK538532/); [Neuroblastoma](https://www.ncbi.nlm.nih.gov/books/NBK448111/); [Breast Cancer](https://www.ncbi.nlm.nih.gov/books/NBK482286/); [Anatomy, Retina](https://www.ncbi.nlm.nih.gov/books/NBK545310/); [Acute Promyelocytic Leukemia](https://www.ncbi.nlm.nih.gov/books/NBK459352/) (archivované)
- PDQ: [Adult Indolent B-Cell Non-Hodgkin Lymphoma](https://www.ncbi.nlm.nih.gov/books/NBK592890/); Dean L, Kane M: Trastuzumab Therapy and ERBB2 Genotype. *Medical Genetics Summaries* (súhrn). [PMID 28520362](https://pubmed.ncbi.nlm.nih.gov/28520362/)
- Znaky nádoru: Hanahan D, Weinberg RA: Hallmarks of cancer: the next generation. *Cell* 2011;144:646–674 (abstrakt). [doi:10.1016/j.cell.2011.02.013](https://doi.org/10.1016/j.cell.2011.02.013); Hanahan D: Hallmarks of cancer: new dimensions. *Cancer Discov* 2022;12:31–46 (abstrakt). [doi:10.1158/2159-8290.CD-21-1059](https://doi.org/10.1158/2159-8290.CD-21-1059); Gong H a kol. 2020 (abstrakt) [PMID 32807056](https://pubmed.ncbi.nlm.nih.gov/32807056/); Darwiche N 2020 (abstrakt) [PMID 32774995](https://pubmed.ncbi.nlm.nih.gov/32774995/)
- Onkogény (abstrakty): Sewastianik T a kol. 2014, MYC [PMID 25199984](https://pubmed.ncbi.nlm.nih.gov/25199984/); Hodge RG a kol. 2020, RAS [PMID 32838579](https://pubmed.ncbi.nlm.nih.gov/32838579/); Chen SJ, Zhou GB 2012 [PMID 22714999](https://pubmed.ncbi.nlm.nih.gov/22714999/); Stepanenko AA a kol. 2013 [PMID 23933273](https://pubmed.ncbi.nlm.nih.gov/23933273/); Mund JA a kol. 2020, p21RAS [PMID 32471868](https://pubmed.ncbi.nlm.nih.gov/32471868/); Shin Y a kol. 2018 [PMID 30271600](https://pubmed.ncbi.nlm.nih.gov/30271600/); Funa K, Uramoto H: *Acta Biochim Pol* 2003;50:647–658 (v-sis) [PMID 14515146](https://pubmed.ncbi.nlm.nih.gov/14515146/); Antoine M a kol.: *Cell Growth Differ* 2000;11:593–605 (int-2); Huang L a kol. 2025, SRC [PMID 40643733](https://pubmed.ncbi.nlm.nih.gov/40643733/); El Khatib 2026, RET [PMID 42866309](https://pubmed.ncbi.nlm.nih.gov/42866309/); Dubaj M a kol. 2026, BRAF [PMID 43173823](https://pubmed.ncbi.nlm.nih.gov/43173823/); Li S a kol. 2018, RAS [PMID 30420765](https://pubmed.ncbi.nlm.nih.gov/30420765/); Wu a kol. 2006, β-katenín [PMID 16618120](https://pubmed.ncbi.nlm.nih.gov/16618120/); Sakanaka 2002 [PMID 12417018](https://pubmed.ncbi.nlm.nih.gov/12417018/); Seldin a kol. 2005 [PMID 16342409](https://pubmed.ncbi.nlm.nih.gov/16342409/)
- Cielená liečba (abstrakty): George B a kol. 2024 [PMID 39139284](https://pubmed.ncbi.nlm.nih.gov/39139284/); Gholizadeh S a kol. 2025 [PMID 39908916](https://pubmed.ncbi.nlm.nih.gov/39908916/); Singh D a kol. 2026 [PMID 42613714](https://pubmed.ncbi.nlm.nih.gov/42613714/); Ma Y a kol. 2026, HER2 [PMID 42343365](https://pubmed.ncbi.nlm.nih.gov/42343365/); Karimov 2026 [PMID 43080843](https://pubmed.ncbi.nlm.nih.gov/43080843/); Mokfi 2025, trastuzumab [PMID 41567886](https://pubmed.ncbi.nlm.nih.gov/41567886/); Barmas-Alamdari 2024 [PMID 39478296](https://pubmed.ncbi.nlm.nih.gov/39478296/); Ishida 2021, sotorasib [PMID 34137282](https://pubmed.ncbi.nlm.nih.gov/34137282/); Roskoski R 2026 [PMID 42860233](https://pubmed.ncbi.nlm.nih.gov/42860233/); Takamori 2026 [PMID 42557306](https://pubmed.ncbi.nlm.nih.gov/42557306/); Atallah E, Deininger M 2025, fázy CML [PMID 39638957](https://pubmed.ncbi.nlm.nih.gov/39638957/)
- Fázy CML (abstrakty): Atallah E, Deininger M 2025 [PMID 39638957](https://pubmed.ncbi.nlm.nih.gov/39638957/); Emiliano EG a kol. 2026 [PMID 42142415](https://pubmed.ncbi.nlm.nih.gov/42142415/)
- Translokácie (abstrakty): Siebert R a kol. 1998 [PMID 9446660](https://pubmed.ncbi.nlm.nih.gov/9446660/); Kiaei A a kol. 2016 [PMID 27352258](https://pubmed.ncbi.nlm.nih.gov/27352258/); De Souza MT a kol. 2014 [PMID 24668946](https://pubmed.ncbi.nlm.nih.gov/24668946/); Chinaka I a kol. 2026, 8q24.21 [PMID 42357869](https://pubmed.ncbi.nlm.nih.gov/42357869/); Ma X a kol. 2024, 14q32.33 [PMID 39011558](https://pubmed.ncbi.nlm.nih.gov/39011558/); Guan H a kol. 2013 [PMID 23341364](https://pubmed.ncbi.nlm.nih.gov/23341364/); Ghazzaui N a kol. 2020 [PMID 31899800](https://pubmed.ncbi.nlm.nih.gov/31899800/); Oishi N 2023, t(14;18) [PMID 37380471](https://pubmed.ncbi.nlm.nih.gov/37380471/); Roulland S a kol. 2004 [PMID 15026372](https://pubmed.ncbi.nlm.nih.gov/15026372/); Haider MZ, Anwer F 2023, Ph [PMID 32809524](https://pubmed.ncbi.nlm.nih.gov/32809524/); Ortiz-Hidalgo C 2025 [PMID 40106215](https://pubmed.ncbi.nlm.nih.gov/40106215/); Anagnostopoulos I a kol. 2026 [PMID 41749833](https://pubmed.ncbi.nlm.nih.gov/41749833/); Thewjitcharoen Y 2025 [PMID 40822047](https://pubmed.ncbi.nlm.nih.gov/40822047/); Sharlai AS a kol. 2026 [PMID 41591348](https://pubmed.ncbi.nlm.nih.gov/41591348/)
- Supresory a dva zásahy (abstrakty): Chernoff J 2021 [PMID 34735271](https://pubmed.ncbi.nlm.nih.gov/34735271/); Aerts I a kol. 2016 [PMID 26679524](https://pubmed.ncbi.nlm.nih.gov/26679524/); He a kol. 2025 [PMID 40463882](https://pubmed.ncbi.nlm.nih.gov/40463882/); Abu-Amero KK a kol. 2025 [PMID 41009976](https://pubmed.ncbi.nlm.nih.gov/41009976/); Hagstrom SA, Dryja TP 1999 [PMID 10077618](https://pubmed.ncbi.nlm.nih.gov/10077618/); Rosen DM a kol. 2013 [PMID 24068975](https://pubmed.ncbi.nlm.nih.gov/24068975/); Price EA a kol. 2018 [PMID 29851531](https://pubmed.ncbi.nlm.nih.gov/29851531/); Hansen MF a kol. 1985 [PMID 2994066](https://pubmed.ncbi.nlm.nih.gov/2994066/); Zhao J a kol. 2021 [PMID 33481394](https://pubmed.ncbi.nlm.nih.gov/33481394/); Zhao, Epstein 2011 [PMID 21368766](https://pubmed.ncbi.nlm.nih.gov/21368766/); Velkova 2026 [PMID 42463867](https://pubmed.ncbi.nlm.nih.gov/42463867/); Cordani M a kol. 2024 [PMID 38927053](https://pubmed.ncbi.nlm.nih.gov/38927053/); Zhou X, Hao Q, Lu H 2019 [PMID 30508182](https://pubmed.ncbi.nlm.nih.gov/30508182/); Billant O a kol. 2016 [PMID 27589690](https://pubmed.ncbi.nlm.nih.gov/27589690/); Hao Q a kol.: *J Mol Cell Biol* 2023;14:mjac074 (p53 a BCL-2); Keegan J a kol. 2026, 17p13.1 [PMID 42243724](https://pubmed.ncbi.nlm.nih.gov/42243724/); Privitera F a kol. 2023, 5q22.2 [PMID 37510409](https://pubmed.ncbi.nlm.nih.gov/37510409/); Zhang Y a kol. 2022 [PMID 35303016](https://pubmed.ncbi.nlm.nih.gov/35303016/); Zhou H a kol. 2025, p53 R249S [PMID 41271583](https://pubmed.ncbi.nlm.nih.gov/41271583/)
- Viac zásahov a hrubé črevo (abstrakty): Gharib E, Robichaud GA 2024 [PMID 39273409](https://pubmed.ncbi.nlm.nih.gov/39273409/); Tang a kol. 2024 [PMID 38290660](https://pubmed.ncbi.nlm.nih.gov/38290660/); Tarafa G a kol. 2000 [PMID 10698524](https://pubmed.ncbi.nlm.nih.gov/10698524/); Terdiman JP a kol. 2002 [PMID 12237237](https://pubmed.ncbi.nlm.nih.gov/12237237/); Alazzouzi H a kol. 2005 [PMID 15814640](https://pubmed.ncbi.nlm.nih.gov/15814640/); Koyama M a kol. 1999 [PMID 10479724](https://pubmed.ncbi.nlm.nih.gov/10479724/); Bacolod MD, Barany F 2011 [PMID 21347779](https://pubmed.ncbi.nlm.nih.gov/21347779/); Kwon HJ a kol. 2010 [PMID 20711609](https://pubmed.ncbi.nlm.nih.gov/20711609/); Molnár B a kol. 2018 [PMID 29945573](https://pubmed.ncbi.nlm.nih.gov/29945573/); Verma A a kol. 2023 [PMID 37440251](https://pubmed.ncbi.nlm.nih.gov/37440251/); Barwe SP a kol. 2024 [PMID 38016838](https://pubmed.ncbi.nlm.nih.gov/38016838/); Verboon LJ a kol. 2026 [PMID 41945753](https://pubmed.ncbi.nlm.nih.gov/41945753/); Kohler a kol. 2010, APC [PMID 19966865](https://pubmed.ncbi.nlm.nih.gov/19966865/); Chan a kol. 1999 [PMID 10192393](https://pubmed.ncbi.nlm.nih.gov/10192393/)
- Nádorová bunka a Warburgov efekt (abstrakty): Li Z … Vander Heiden MG 2025 [PMID 39284669](https://pubmed.ncbi.nlm.nih.gov/39284669/); Nehra B a kol. 2026 [PMID 42144518](https://pubmed.ncbi.nlm.nih.gov/42144518/); Soni V 2026 [PMID 41820210](https://pubmed.ncbi.nlm.nih.gov/41820210/); Yao S, Zhao J 2026 [PMID 43041367](https://pubmed.ncbi.nlm.nih.gov/43041367/); Cannon M, Peldyak J 2026 [PMID 42511476](https://pubmed.ncbi.nlm.nih.gov/42511476/); Kenny TC, Birsoy K: *Cold Spring Harb Perspect Med* 2024;14:a041534; Ren J a kol. 2026 [PMID 43005372](https://pubmed.ncbi.nlm.nih.gov/43005372/); Bereczki-Temistocle DL a kol. 2026 [PMID 42793691](https://pubmed.ncbi.nlm.nih.gov/42793691/); Satala CB a kol. 2026 [PMID 41718306](https://pubmed.ncbi.nlm.nih.gov/41718306/); Maharjan M a kol. 2025 [PMID 40727203](https://pubmed.ncbi.nlm.nih.gov/40727203/); Verma N a kol. 2026, leukokória [PMID 42200737](https://pubmed.ncbi.nlm.nih.gov/42200737/); Lipsky T a kol. 2026 [PMID 42635474](https://pubmed.ncbi.nlm.nih.gov/42635474/); Balakrishnan U a kol. 2026 [PMID 42397659](https://pubmed.ncbi.nlm.nih.gov/42397659/). Jadro, jadierko a mitózy nádorovej bunky: pramene v kap. 12, 13 a 16.
- Štádium TNM, promótor *TERT* a *SMAD4* (abstrakty): Okabayashi T a kol., *J Clin Med* 2022;11:6792 [PMID 36431269](https://pubmed.ncbi.nlm.nih.gov/36431269/); Stefanovski DT a kol., *Mol Imaging Radionucl Ther* 2026;35:145 [PMID 41923565](https://pubmed.ncbi.nlm.nih.gov/41923565/); Shao XX a kol. 2024 [PMID 38644290](https://pubmed.ncbi.nlm.nih.gov/38644290/); Salgado C a kol., *PLoS One* 2020;15:e0231418 [PMID 32267900](https://pubmed.ncbi.nlm.nih.gov/32267900/); Godoy PM a kol., *Commun Biol* 2023;6:1216 [PMID 38030698](https://pubmed.ncbi.nlm.nih.gov/38030698/); Stevers N a kol., *Neuro Oncol* 2021;23:vi32 (abstrakt zjazdu); Herman JM a kol., *Pancreas* 2018;47:208 [PMID 29329157](https://pubmed.ncbi.nlm.nih.gov/29329157/); Wang H a kol., *Pancreas* 2009;38:551 [PMID 19276868](https://pubmed.ncbi.nlm.nih.gov/19276868/); Zhang Q a kol., *Nat Cell Biol* 2019;21:179 [PMID 30664791](https://pubmed.ncbi.nlm.nih.gov/30664791/).

**Obrázky**

Schémy sú vlastné (CC BY-NC-SA 4.0); autor, licencia a odkaz na zdroj každej fotografie sú pri nej, súhrn je v registri `ZDROJE-OBRAZKOV.md`.
