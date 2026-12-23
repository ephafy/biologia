---
num: 21
title: Replikácia DNA
part: Tok genetickej informácie
crumb: Replikácia DNA
eyebrow: Tok genetickej informácie · kopírovanie DNA
standfirst: Na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah stojí kapitola pri molekule: ako bunka pred delením skopíruje všetku DNA. Delí sa podľa štyroch úloh, ktoré musí kopírovanie vyriešiť – kde začať, ako predĺžiť reťazec, ako skopírovať dve opačné vlákna a čo s koncami –, a nakoniec podľa miesta, kde ho zastaví liek.
deps: [→ 4.2 Dvojzávitnica](04_nukleove_kyseliny_geny#sec-4-2) · [→ 13.2 Kruhový a lineárny chromozóm](13_chromatin_chromozom#sec-13-2) · [→ 16.2 Interfáza](16_bunkovy_cyklus_mitoza#sec-16-2)
next: [→ 22 Transkripcia a úpravy mRNA](22_transkripcia)
reviewed: —
stupen: B
rozsah_dovod: pokrytie podkladu; audit snímok 23. 12. (topoizomeráza IV)
---

## 21.1 Každá kópia je napoly stará
<!-- rozsah: 135 -->

Pred delením musí bunka skopírovať všetku DNA jadra tak, aby obe dcérske bunky dostali to isté ([→ 16.2](16_bunkovy_cyklus_mitoza#sec-16-2)). Vlákna dvojzávitnice sa párujú komplementárne ([→ 4.2](04_nukleove_kyseliny_geny#sec-4-2)), preto je každé matricou pre nové.

> [!JADRO]
> **Semikonzervatívna replikácia**: nová dvojzávitnica = jedno staré + jedno nové vlákno. Kopírovanie rieši štyri úlohy: **začať, predĺžiť, dve vlákna, konce**.

Každá dcérska molekula nesie jedno vlákno rodičovské a jedno nové; replikácia je **semikonzervatívna**. Dokázali to v roku 1958 Meselson a Stahl. Baktérie *Escherichia coli* rástli v ťažkom dusíku ¹⁵N, potom v bežnom ¹⁴N, a DNA sa delila centrifugáciou podľa hustoty. Po prvom kole mala jediný pás strednej hustoty: padol konzervatívny model, v ktorom stará molekula ostáva celá. Po druhom kole pribudol ľahký pás, čo vylúčilo rozptýlený model so starými kúskami v oboch vláknach.

Kapitolu vedú tieto úlohy ([Obr. 21.1](#fig-replikacia-mapa)).

![Obr. 21.1 — Mapa kapitoly: štyri úlohy kopírovania a miesto, kde ho zastaví liek.](fig/fig-replikacia-mapa.svg)

## 21.2 Kde začať: každý počiatok raz za cyklus
<!-- rozsah: 320 -->

Kopírovanie sa začína na **počiatkoch replikácie** (*origin*, ori). Počiatkov musí byť dosť, aby sa dlhá DNA stihla skopírovať, a žiadny sa nesmie použiť dvakrát.

> [!JADRO]
> Z počiatku dve **vidlice** opačne → bublina. Človek: desaťtisíce počiatkov. **Licencovanie** v G1 (ORC, Cdc6, Cdt1 → MCM); štart kinázou, ktorá nové licencovanie zakáže → každý počiatok raz.

Na počiatku sa dvojzávitnica otvorí do **replikačnej bubliny**. Na jej okrajoch sú dve **replikačné vidlice**, miesta, kde sa vlákna rozchádzajú. Vzďaľujú sa opačne, kým nenarazia na vidlicu susedného počiatku alebo na koniec chromozómu; úsek skopírovaný z jedného počiatku je **replikón**; u človeka sú susedné počiatky v zhluku od seba 30 000 až 300 000 párov báz. Kde sa dve vidlice stretnú, DNA-ligáza spojí konce nových vlákien. Terminačné sekvencie eukaryoty nemajú, vidlice sa stretnú na náhodnom mieste. Baktéria má na kruhovom chromozóme jeden počiatok a oproti nemu terminátory, na ktorých vidlicu zastaví bielkovina Tus ([→ 13.2](13_chromatin_chromozom#sec-13-2)).

Ľudská sada chromozómov (3 × 10⁹ párov báz) by sa z jediného počiatku aj rýchlosťou baktérie, až 1000 nukleotidov za sekundu, kopírovala asi tri týždne. Vidlica eukaryota je ešte desaťkrát pomalšia, podľa iných meraní až dvadsaťkrát: asi 50 nukleotidov za sekundu. Človek preto v každom cykle spustí (angl. *fires*) okolo 50 000 počiatkov z asi 500 000 pripravených a S fáza trvá asi 8 h ([→ 16.2](16_bunkovy_cyklus_mitoza#sec-16-2)).

Počiatok rozpozná v G1 iniciačný komplex **ORC** (*origin recognition complex*); pevnú sekvenciu počiatku človek nemá. Po vstupe do S fázy sa jeho podjednotka Orc6 z chromatínu uvoľní, čo bráni opätovnému nasadeniu MCM. Prípravu počiatku, **licencovanie**, a jeho štart riadi kruh (⟳, [Obr. 21.2](#fig-kruh-licencia)):

```chain
G1: ORC s Cdc6 a Cdt1 nasadí helikázu **MCM** → **licencovaný počiatok** → G1/S: kinázy CDK (závislá od cyklínu) a DDK (závislá od Dbf4) pripoja Cdc45 a GINS → helikáza **CMG** otvorí DNA a odíde s vidlicou
```

![Obr. 21.2 — Licencovanie počiatku ako kruh; bod zvratu je štart S fázy.](fig/fig-kruh-licencia.svg)

**Bod zvratu =** prechod G1/S: kináza, ktorá počiatky spustí, zároveň zakáže nové nasadenie MCM až do ďalšej mitózy; **geminín** navyše vyradí Cdt1 ([→ 17.2](17_regulacia_cyklu#sec-17-2)). **Keď zlyhá**, úsek DNA sa v tom istom cykle skopíruje znova (**re-replikácia**).

> [!POZOR]
> Počiatok nerozpozná **primáza**, ale ORC; primáza robí až primer na otvorenej vidlici ([→ 21.3](#sec-21-3)).

Zhluky počiatkov sa spúšťajú postupne, nie naraz, a úseky sa preto kopírujú asynchrónne, v stálom poradí: euchromatín skoro, **heterochromatín** a neaktívny chromozóm X neskoro ([→ 13.6](13_chromatin_chromozom#sec-13-6)). V neskorých úsekoch je viac mutácií.

> [!LAB]
> Analógy tymidínu **BrdU** a **EdU** sa zabudujú do novej DNA; protilátka alebo reakcia „click“ ukáže, kde a kedy sa DNA kopírovala.

> [!KLINIKA]
> **Meier-Gorlinov syndróm**: najmä recesívne mutácie génov, ktoré kopírovanie začínajú (napr. *ORC4*) → **primordiálny nanizmus** a vývojové vady.

## 21.3 Predĺžiť: primer, smer 5′→3′ a korektúra
<!-- rozsah: 275 -->

Všetky DNA-polymerázy robia tú istú reakciu a z nej plynú tri obmedzenia: potrebujú primer, rastú jedným smerom a väčšina vie opraviť vlastnú chybu.

> [!JADRO]
> Polymeráza pripojí **dNTP** na **3′-OH** → reťazec rastie len **5′→3′**, bez **primeru** nezačne, chybný koniec nepredĺži, ale vystrihne (**korektúra**). Chybovosť 10⁻⁴–10⁻⁵ → 10⁻⁹ až 10⁻¹⁰.

> [!MECH]
> **Reakcia.** Báza deoxyribonukleozidtrifosfátu (**dNTP**) sa spáruje s matricou. Skupina 3′-OH konca reťazca sa naviaže na jeho fosfát, vznikne fosfodiesterová väzba a odíde **pyrofosfát**; energiu dá trifosfát voľného nukleotidu.
> **Primer.** Polymeráza nespojí dva voľné nukleotidy, potrebuje začiatok: spárovaný koniec s 3′-OH. Dodá ho **primáza**: u človeka RNA s 8–12 nukleotidmi, ktorú **polymeráza α** predĺži asi o 20 nukleotidov DNA.
> **Smer.** Pri raste 3′→5′ by energiu na pripojenie niesol trifosfát na konci reťazca, nie prichádzajúci nukleotid. Po vystrihnutí chybného nukleotidu by koniec trifosfát stratil a reťazec by ďalej nerástol; pri raste 5′→3′ prinesie energiu každý nový dNTP.

**Presnosť.** Samotné párovanie by sa mýlilo raz na 10⁴ až 10⁵ nukleotidov, lebo bázy občas prejdú do vzácneho tvaru (tautoméru). Polymeráza vyberá správny nukleotid a nespárovaný koniec nepredĺži: jej **3′→5′ exonukleáza** ho vystrihne. Táto **korektúra** zlepší presnosť o 2–3 rády a oprava chybného párovania (MMR) ešte asi stokrát ([→ 36.4](36_reparacia#sec-36-4)). Výsledok je jedna chyba na 10⁹ až 10¹⁰ nukleotidov. Polymeráza α korektúru nemá, primer má najmenej jednu chybu na 10⁵ nukleotidov, a preto sa neskôr nahradí ([→ 21.4](#sec-21-4)).

> [!KVANT]
> **Zadanie:** Koľko nových chýb prinesie jedno skopírovanie diploidnej ľudskej bunky? **Postup:** sada chromozómov má 3 × 10⁹ párov báz, bunka dve, spolu 6 × 10⁹; krát chybovosť 10⁻⁹ až 10⁻¹⁰. **Výsledok:** 0,6 až 6 chýb. **Prečo:** každá nová zmena sa potom kopíruje ďalej ([→ 34.6](34_mutacie_mutageny#sec-34-6)).

## 21.4 Vidlica: dve vlákna, jeden smer
<!-- rozsah: 405 -->

Vlákna dvojzávitnice sú antiparalelné, polymeráza však rastie len 5′→3′. Jedno vlákno sa preto kopíruje plynulo, druhé po kúskoch; okolo nich pracujú bielkoviny, ktoré DNA pred vidlicou pripravia a za ňou dokončia ([Obr. 21.3](#fig-vidlica)).

> [!JADRO]
> Pred vidlicou: **helikáza** rozpletie, **RPA** drží jedno vlákno, **topoizomeráza** uvoľní napätie. **Vedúce vlákno** plynulo (pol ε), **oneskorené** po **Okazakiho fragmentoch** (primer, pol δ, FEN1, ligáza).

**Pred vidlicou.** **Helikáza** rozpletá dvojzávitnicu; u eukaryota je to **CMG**, ktorej jadrom je MCM z licencovania. Odkryté vlákna obsadia **bielkoviny viažuce jednovláknovú DNA** (**SSB**, u človeka **RPA**), aby sa znova nespárovali. Rozpletanie DNA pred vidlicou pretáča do superzávitnice; napätie uvoľnia **topoizomerázy**. **Topoizomeráza I** preruší jedno vlákno, **topoizomeráza II** obe a zlomom pretiahne druhú dvojzávitnicu. Tá istá topoizomeráza II rozpletie aj sesterské chromatídy v mitóze. Kruhový chromozóm baktérie ostane po skopírovaní ako dva navzájom prevlečené kruhy; oddelí ich **topoizomeráza IV**, inak by sa dcérske bunky nerozdelili.

![Obr. 21.3 — Vidlica postupuje nahor: vľavo vedúce vlákno, vpravo oneskorené po fragmentoch. Legenda rozlišuje matricu, novú DNA a RNA primer.](fig/fig-vidlica.svg)

**Vedúce vlákno.** Matrica ide v smere vidlice 3′→5′, nové vlákno teda rastie 3′ koncom za helikázou bez prerušenia; u človeka ho robí **polymeráza ε** spojená s CMG.

**Oneskorené vlákno.** Matrica ide opačne, polymeráza čaká, kým sa jej kus odkryje, a kopíruje ho smerom od vidlice. Vznikajú **Okazakiho fragmenty**, u eukaryota dlhé 100–200 nukleotidov, u baktérie 1000–2000. Každý fragment prejde kaskádou, u eukaryota takto:

```chain
primáza s polymerázou α: primer → RFC nasadí svorku **PCNA** → **polymeráza δ** predlžuje → narazí na starší fragment a nadvihne jeho primer do **klapky** → **FEN1** klapku odstrihne → **DNA-ligáza I** spojí zárez
```

U baktérie primer odbúra **RNáza H** a 5′→3′ exonukleáza, ktorú má **DNA-polymeráza I**; tá medzeru zároveň doplní DNA. U eukaryota RNáza H neprestrihne väzbu medzi posledným ribonukleotidom primeru a DNA, ten odstráni FEN1. U baktérie kopírujú obe vlákna dve molekuly polymerázy III spojené v jednom stroji; oneskorené vlákno sa pritom ohne do slučky, ktorá sa po dokončení fragmentu uvoľní (**trombónový model**).

| Úloha | *E. coli* {tyrk} | Človek {fial} |
| --- | --- | --- |
| rozpliesť | helikáza DnaB | helikáza CMG |
| držať jedno vlákno | SSB | RPA |
| uvoľniť napätie | gyráza (topoizomeráza II baktérií); dcérske kruhy oddelí topoizomeráza IV | topoizomeráza I a II |
| svorka, zavádzač | β, komplex γ | PCNA, RFC |
| predlžovať | DNA-polymeráza III (veľa podjednotiek) | ε vedúce, δ oneskorené |
| odstrániť primer | RNáza H, DNA-polymeráza I | FEN1, RNáza H2, polymeráza δ |
| spojiť | DNA-ligáza | DNA-ligáza I |

> [!IMPORTANT]
> **[R] Ktorá polymeráza robí ktoré vlákno**
> Kedysi (učebnice okolo roku 2000): polymeráza δ robí vedúce aj oneskorené vlákno, úloha polymerázy ε je nejasná. Dnes: vedúce predlžuje **polymeráza ε** s helikázou CMG, oneskorené **polymeráza δ**, polymeráza α robí len primer.

Ďalšie polymerázy jadro nekopírujú: **polymeráza β** opravuje DNA ([→ 36.3.1](36_reparacia#sub-36-3-1)), **polymeráza γ** kopíruje mitochondriálnu DNA ([→ 11.3](11_mitochondrie#sec-11-3)). Za vidlicou sa staré históny rozdelia na obe nové molekuly zvyčajne rovnakým dielom a chýbajúce nové ukladá **CAF-1** ([→ 13.4](13_chromatin_chromozom#sec-13-4)).

## 21.5 Konce: telomeráza
<!-- rozsah: 215 -->

Na konci lineárneho chromozómu sa kopírovanie nedokončí a bez náhrady by sa chromozóm každým delením skracoval.

> [!JADRO]
> Na špičke chýba miesto pre posledný primer → koniec sa skracuje. **Telomeráza** (TERT + RNA TERC) predĺži 3′ koniec o TTAGGG podľa vlastnej RNA. Bez nej senescencia; nádory ju zapnú.

**Problém konca.** Na špičke oneskoreného vlákna nie je kam položiť primer posledného Okazakiho fragmentu. Vedúce vlákno skopíruje koniec bez 3′ presahu, ktorý teloméra potrebuje, a bunka ho vytvorí orezaním protiľahlého vlákna. Ľudská teloméra má pri narodení asi 10–15 tisíc párov báz a pri každom delení stratí 50 až 200 ([→ 13.3](13_chromatin_chromozom#sec-13-3)).

**Telomeráza** je bielkovina s vlastnou RNA. Jej katalytická časť **TERT** je reverzná transkriptáza ([→ 43.2](43_mobilna_dna#sec-43-2)), RNA **TERC** nesie matricu. Naviaže sa na 3′ koniec vlákna bohatého na guanín a predlžuje ho 5′→3′ o opakovania TTAGGG, vždy po jednom. Po každom sa jej RNA od DNA odpári, posunie na nový koniec a znova spáruje (translokácia), takže tú istú matricu kopíruje opakovane. Protiľahlé vlákno nakoniec doplní polymeráza α s primázou a 3′ presah ostane ([Obr. 21.4](#fig-telomeraza)).

![Obr. 21.4 — Telomeráza predĺži presahujúci 3′ koniec podľa svojej RNA, potom primáza s polymerázou α dokopíruje druhé vlákno.](fig/fig-telomeraza.svg)

> [!POCUT]
> Primer doplneného vlákna teloméry odstráni **RNáza H**. V čítaných prameňoch sme tento krok nenašli; inde primer odstraňuje RNáza H2 s FEN1 ([→ 21.4](#sec-21-4)).

Telomerázu majú zárodočné a kmeňové bunky a aktivované lymfocyty; vo väčšine telových buniek je vypnutá. Ľudské fibroblasty plodu sa v kultúre zdvojnásobia asi 50-krát, potom krátke teloméry cez p53 delenie zastavia (**replikačná senescencia**, **Hayflickov limit**). Ak sa bunke vloží gén *TERT*, delí sa ďalej. Za objav telomér a telomerázy dostali Blackburnová, Greiderová a Szostak Nobelovu cenu za fyziológiu alebo medicínu 2009.

> [!KLINIKA]
> **Nádory**: 85–90 % zapne telomerázu, často mutáciou promótora *TERT* (pozície −124 a −146). Zvyšok, najmä sarkómy, predlžuje teloméry rekombináciou (**ALT**). Opačná porucha, **choroby telomér** ako dyskeratosis congenita: [→ 13.3](13_chromatin_chromozom#sec-13-3).

## 21.6 Zastaviť zámerne: inhibítory syntézy DNA
<!-- rozsah: 240 -->

Látka, ktorá zastaví kopírovanie DNA, zasiahne najmä to, čo sa množí: nádor, kostnú dreň, vírus, baktériu ([→ 19.3](19_vonkajsie_prostredie#sec-19-3)). Delia sa podľa miesta zásahu: **nepriame** vezmú stavebné látky, **priame** zasiahnu reťazec, matricu alebo topoizomerázu.

> [!JADRO]
> **Nepriamo**: chýbajú dNTP (hydroxymočovina, metotrexát). **Priamo**: reťazec (cytarabín, aciklovir), matrica (cisplatina, mitomycín C), topoizomeráza (etopozid). Zastavená vidlica → stop cyklu, zlom alebo mutácia.

| Kam zasiahne | Látka – cieľ | Prečo kopírovanie stojí |
| --- | --- | --- |
| stavebné látky | **hydroxymočovina** – ribonukleotidreduktáza; **metotrexát** – DHFR; **5-fluóruracil** – tymidylátsyntáza; **6-merkaptopurín**, **azaserín** – syntéza purínov | chýbajú dNTP |
| rastúci reťazec | **cytarabín**, **gemcitabín**; **aciklovir** (herpesvírusy); **zidovudín** (HIV) | analóg sa zabuduje, reťazec ďalej nerastie alebo sa silno spomalí |
| matrica | **cisplatina**, **mitomycín C** (alkylačné antibiotikum) – priečne väzby; alkylácia alebo strata bázy – miesto bez bázy; **doxorubicín** sa vsunie medzi bázy | vlákna sa nerozídu, polymeráza nemá čo čítať |
| topoizomeráza | **etopozid**, doxorubicín – topo II; **topotekán**, **irinotekán** – topo I; **fluorochinolóny** – gyráza a topo IV baktérií | zlomy DNA |

O selektivite rozhoduje cieľ. **Aciklovir** aktivuje vírusová tymidínkináza, preto pôsobí najmä v nakazenej bunke. **Zidovudín** a príbuzné lieky nemajú 3′-OH a spôsobia ukončenie reťazca pri reverznej transkripcii HIV. Fluorochinolóny zasiahnu baktériovú gyrázu (topoizomerázu II) a topoizomerázu IV. Zastavenú vidlicu chráni dráha **ATR–Chk1** a cyklus stojí ([→ 17.4](17_regulacia_cyklu#sec-17-4)).

> [!KLINIKA]
> **Hydroxymočovina** pri kosáčikovej anémii zvýši fetálny hemoglobín a uberie krízy ([→ 37.6](37_hemoglobinopatie#sec-37-6)). Brzdí syntézu DNA, nie RNA: erytrocyty sa už na začiatku liečby zväčšia (makrocytóza) a krvotvorba môže byť až **megaloblastová** ako pri nedostatku B12 alebo folátu, hoci ten pacientovi nechýba.

> [!KLINIKA]
> **Etopozid** a iné inhibítory topoizomerázy II prestavujú gén *KMT2A* na 11q23 a môžu vyvolať **sekundárnu leukémiu** ([→ 44.8](44_onkogeny_supresory#sec-44-8)).

## 21.7 Súhrn a rýchle rozlíšenie
<!-- rozsah: 70 -->

Súhrn ide po štyroch úlohách z mapy v 21.1 a piatom riadku o zásahu.

| Úloha | Riešenie | Porucha alebo zásah | Sekcia |
| --- | --- | --- | --- |
| začať | ORC, MCM v G1, štart kinázou | re-replikácia; Meier-Gorlin | 21.2 |
| predĺžiť | primer, rast 5′→3′, korektúra | chyba = mutácia; analóg ukončí reťazec | 21.3 |
| dve vlákna | vedúce plynulo, oneskorené po fragmentoch | jed topoizomerázy → zlom | 21.4 |
| konce | telomeráza | senescencia; nádor ju zapne | 21.5 |
| stavebné látky | dNTP z ribonukleotidov | hydroxymočovina, metotrexát, nedostatok B12 | 21.6 |

## 21.8 Otázky na zopakovanie

```quiz
? Prečo Meselsonov a Stahlov pokus vylúčil konzervatívny model už po prvom kole kopírovania?
= Konzervatívny model by dal dva pásy, ťažký (stará molekula) a ľahký (celá nová). Pás bol jediný, strednej hustoty: každá molekula mala jedno ťažké a jedno ľahké vlákno. [→ 21.1](#sec-21-1)
? Prečo sa počiatok v jednom cykle nespustí dvakrát?
= MCM sa na počiatok nasadí len v G1. Kináza, ktorá na prechode G1/S počiatky spustí, ďalšie nasadenie MCM zakáže až do mitózy a geminín vyradí Cdt1. Bez toho by sa úsek skopíroval znova. [→ 21.2](#sec-21-2) @ fig-kruh-licencia
? Prečo DNA-polymeráza nemôže predlžovať reťazec 3′→5′, hoci by to oneskorenému vláknu ušetrilo fragmenty?
= Energiu by niesol trifosfát na konci reťazca. Keď korektúra chybný koniec vystrihne, trifosfát zmizne a reťazec sa ďalej nepredĺži. Rast 5′→3′ berie energiu z prichádzajúceho dNTP, takže oprava rast nezastaví. [→ 21.3](#sec-21-3)
? Prečo sa primer z polymerázy α musí odstrániť, hoci DNA je s matricou spárovaná?
= Polymeráza α nemá korektúru, primer má najmenej jednu chybu na 10⁵ nukleotidov a jeho začiatok je RNA. Polymeráza δ ho vytlačí do klapky, FEN1 ju odstrihne a ligáza zárez spojí. [→ 21.4](#sec-21-4) @ fig-vidlica
? Prečo sa bez telomerázy skracujú konce chromozómov, ale kruhový chromozóm baktérie nie?
= Na špičke lineárneho chromozómu nie je kam položiť posledný primer a 3′ presah vzniká orezaním. Kruh koniec nemá. [→ 21.5](#sec-21-5) · [→ 13.2](13_chromatin_chromozom#sec-13-2)
? Prípad: dieťa s kosáčikovou anémiou užíva hydroxymočovinu a v krvnom obraze má veľké erytrocyty (makrocytóza). Je to nová choroba?
= Nie. Hydroxymočovina brzdí ribonukleotidreduktázu, a teda syntézu DNA, nie RNA: bunka rastie, kým sa DNA kopíruje pomaly, a erytrocyty sú veľké, krvotvorba až megaloblastová. Podobný obraz dá nedostatok B12 alebo folátu. [→ 21.6](#sec-21-6)
```

## 21.9 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science, 2002. Kap. 5 – [DNA Replication Mechanisms](https://www.ncbi.nlm.nih.gov/books/NBK26850/); [The Initiation and Completion of DNA Replication in Chromosomes](https://www.ncbi.nlm.nih.gov/books/NBK26826/)
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. Sunderland: Sinauer, 2000. [DNA Replication](https://www.ncbi.nlm.nih.gov/books/NBK9940/)
- Brown TA: *Genomes*, 2. vyd. Oxford: Wiley-Liss, 2002. Kap. 13 – [Genome Replication](https://www.ncbi.nlm.nih.gov/books/NBK21113/); 14.2 – [DNA Repair](https://www.ncbi.nlm.nih.gov/books/NBK21114/)

**Databázy, odporúčania a prehľady**

- GeneReviews (NCBI Bookshelf): [Dyskeratosis Congenita and Related Telomere Biology Disorders](https://www.ncbi.nlm.nih.gov/books/NBK22301/); [Meier-Gorlinov syndróm a primordiálny nanizmus](https://www.ncbi.nlm.nih.gov/books/NBK555474/)
- StatPearls (NCBI Bookshelf): [Hydroxyurea Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK537209/); [Methotrexate](https://www.ncbi.nlm.nih.gov/books/NBK556114/); [Fluorouracil](https://www.ncbi.nlm.nih.gov/books/NBK549808/); [Cytarabine](https://www.ncbi.nlm.nih.gov/books/NBK557680/); [Fluoroquinolones](https://www.ncbi.nlm.nih.gov/books/NBK557777/)
- Iniciácia a licencovanie (abstrakty): Moiseeva TN, Bakkenist CJ. *DNA Repair* 2019 (PMID 31311769); Tian M a kol. *eLife* 2024 (PMID 38567819); Prasanth SG a kol. *Phil Trans R Soc B* 2004 (PMID 15065651); Wu L a kol. *Sci China Life Sci* 2014 (PMID 24699916); Lei M. *Curr Cancer Drug Targets* 2005 (PMID 16101384); Zhang a kol. *Sci China Life Sci* 2025 (PMID 40455380); Sugimoto N, Fujita M. *Adv Exp Med Biol* 2017 (PMID 29357053); Falaschi A a kol. *Cell Cycle* 2007 (PMID 17622799); Guilbaud G a kol. *PLoS Comput Biol* 2011 (PMID 22219720); Hayashi-Takanaka Y a kol. *J Cell Sci* 2025 (PMID 40554748); De Jesús-Kim L a kol. *eLife* 2021 (PMID 33616038)
- Načasovanie a značenie (abstrakty): Oji A a kol. 2024 (PMID 39083950); Supek F, Lehner B. *Nature* 2015 (PMID 25707793); Sunada S a kol. *Methods Mol Biol* 2019 (PMID 31267420); Hanawalt PC. *PNAS* 2004 (PMID 15608066)
- Meier-Gorlinov syndróm (abstrakty): Yang a kol. *J Biol Chem* 2026 (PMID 41448435); McDaniel SL a kol. *Genetics* 2020 (PMID 31819869)
- Reakcia polymerázy a presnosť (abstrakty): Castro C a kol. *PNAS* 2007 (PMID 17360513); Sucato CA a kol. *Biochemistry* 2008 (PMID 18161950); Mayle R a kol. *PNAS* 2025 (PMID 40928879); Bębenek A, Ziuzia-Graczyk I. *Curr Genet* 2018 (PMID 29500597)
- Replizóm a Okazakiho fragmenty (abstrakty): Pellegrini L. *Curr Opin Struct Biol* 2023 (PMID 37244171); Yurieva O, O'Donnell M. *Nucleus* 2016 (PMID 27416113); Stodola JL, Burgers PM. *Nat Struct Mol Biol* 2016 (PMID 27065195); Kahli M a kol. *Nucleic Acids Res* 2019 (PMID 30541106); Liu B a kol. *J Biol Chem* 2017 (PMID 28159842); Ruhanen H a kol. *BBA* 2011 (PMID 21878356); Yao NY, O'Donnell M. *Mol Biosyst* 2008 (PMID 18931783); Bermek O a kol. *J Biol Chem* 2015 (PMID 25471368); Sparks JL a kol. *Mol Cell* 2012 (PMID 22864116)
- Históny za vidlicou (abstrakty): Hall a kol. *Biomolecules* 2026 (PMID 42793109); Sun a kol. *Cell Death Differ* 2026 (PMID 41310184); Davis a kol. *Open Biol* 2026 (PMID 42680176)
- Teloméry a telomeráza (abstrakty): Rubin H. *Arch Gerontol Geriatr* 2002 (PMID 14764330); Wang Y, Aguda BD, Friedman A. *Theor Biol Med Model* 2007 (PMID 17692115); Takai H a kol. *Nature* 2024 (PMID 38418884); Lansdorp PM. *Mech Ageing Dev* 2000 (PMID 10989122); Wong a kol. *Bosn J Basic Med Sci* 2020 (PMID 32156247); Portillo, Peláez. *Math Med Biol* 2021 (PMID 33786603); Allshire RC a kol. 1989 (PMID 2664709); Liu B a kol. *Nature* 2022 (PMID 35418675); Wang a kol. *Cell Biosci* 2025 (PMID 40696438); He Q, Lim CJ. *Trends Biochem Sci* 2023 (PMID 37586999); Kim a kol. *J Korean Med Sci* 2000 (PMID 10803692); Yashima K a kol. *J Clin Pathol* 1997 (PMID 9155690); Bodnar AG a kol. *Science* 1998 (PMID 9454332); Djelloul S a kol. *Oncogene* 2002 (PMID 11850815); Wang a kol. *Transl Cancer Res* 2024 (PMID 39145070); Mishra, Patel. *Med Oncol* 2025 (PMID 39964637); Elliott K a kol. *Nat Commun* 2024 (PMID 39557834); Khincha PP a kol. *Blood Adv* 2018 (PMID 29853525); Lue NF, Autexier C. *Nat Struct Mol Biol* 2023 (PMID 37400652); Parks JW, Stone MD. *Nat Commun* 2014 (PMID 24923681); Feng X a kol. *Nucleic Acids Res* 2017 (PMID 28334750); Fouquerel E, Opresko PL. *Photochem Photobiol* 2017 (PMID 27861975); Jain D, Cooper JP. *Annu Rev Genet* 2010 (PMID 21047259)
- Inhibítory syntézy DNA (abstrakty): Fogliazza a kol. *J Clin Med* 2025 (PMID 41375902); Toksvang LN a kol. *Leukemia* 2022 (PMID 35654820); Karim H a kol. *BBRC* 2013 (PMID 23811272); Haskó G a kol. *iScience* 2027 (PMID 43214805); Xiao Z a kol. *Acta Biochim Biophys Sin* 2023 (PMID 36942991); Plunkett W a kol. *Anticancer Drugs* 1995 (PMID 8718419); Philip a kol. *Oncology* 1999 (PMID 10442378); Shiraki K. *Adv Exp Med Biol* 2018 (PMID 29896665); Ilsley DD a kol. *Biochemistry* 1995 (PMID 7873530); Varga A a kol. *Curr Drug Metab* 2016 (PMID 26651972); Smith a kol. 2011 (PMID 22086103); Klaric JA a kol. *G3* 2020 (PMID 32220953); Aliyaskarova U a kol. *Sci Rep* 2023 (PMID 36997601); Pizzolato J a kol. *J Biol Chem* 2015 (PMID 26221031); Liu S a kol. *Adv Sci* 2026 (PMID 42850567); Perigolo de Oliveira M a kol. *Chem Res Toxicol* 2013 (PMID 24127848); Zou Z a kol. *Mutagenesis* 2019 (PMID 31318416); Shan L. MICAD 2004 (PMID 23304756); Guillemard V, Saragovi HU. *Oncogene* 2004 (PMID 15034547); Bailly C. *Cytokine* 2023 (PMID 37269699); Reddy a kol. *Mol Med* 2026 (PMID 41781859); Montecucco A a kol. *EXCLI J* 2015 (PMID 26600742); Fief CA a kol. *ACS Omega* 2019 (PMID 31459613); Ezoe S. 2012 (PMID 22851953); Doherty a kol. *Mol Cancer Ther* 2026 (PMID 42952303); Das KC a kol. *Med Princ Pract* 2005 (PMID 16103708); Taheri MR a kol. *Blood* 1982 (PMID 6977386)
- Doplnené pri audite snímok (abstrakty): Conin B a kol.: *Nucleic Acids Res* 2022;50:2635–2650 (PMID 35212387); Kumar R a kol.: *J Biol Chem* 2017;292:16921–16932 (PMID 28842485) – topoizomeráza IV a oddelenie dcérskych chromozómov.

**Obrázky**

Schémy 21.1–21.4 sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
