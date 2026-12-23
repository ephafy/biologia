---
num: 32
title: Populačná genetika
part: Dedičnosť znakov
crumb: Populačná genetika
eyebrow: Dedičnosť znakov · alely v populácii
standfirst: Od rodiny k celej populácii: kapitola stojí na osi pri dedičnosti a pýta sa, koľko ktorých alel populácia nesie a čo ten počet mení. Delí sa podľa toho, čo sa mení – nič (Hardyho–Weinbergova rovnováha), len genotypy (spôsob párenia), alebo samotné alely: smerovanými silami, náhodou a v rovnováhe protichodných síl.
deps: [→ 26.3 Mendelove pravidlá](26_mendelizmus#sec-26-3) · [→ 26.8 Pravidlá pravdepodobnosti](26_mendelizmus#sec-26-8) · [→ 20.7 Test χ²](20_variabilita_statistika#sec-20-7)
next: [→ 33 Polygénna a multifaktoriálna dedičnosť, dermatoglyfika](33_polygenna_dermatoglyfika)
reviewed: —
stupen: A
rozsah_dovod: pokrytie podkladu – výpočty HW pre autozómy, X a tri alely, model panmixie (9 poradí párov), autogamia oproti panmixii, štyri smerované sily, drift, dva typy rovnováhy a sporné tvrdenia ako Môžeš počuť
---

## 32.1 Východisko a mapa

<!-- rozsah: 180 -->

Mendelove pravidlá predpovedajú deti jedného páru [→ 26.3](26_mendelizmus#sec-26-3); lekár sa však pýta aj na celok: koľko zdravých ľudí nesie alelu choroby a prečo je choroba v jednej komunite častá a inde takmer neznáma. Odpovedá populačná genetika – počíta alely celej populácie a sleduje, čo ich počet mení z generácie na generáciu.

> [!JADRO]
> **Populácia** = jedinci, ktorí sa navzájom krížia; počítajú sa jej alely. Delenie podľa toho, čo sa mení: nič (HW) · len genotypy (párenie) · alely smerovane · alely náhodou · rovnováha síl.

**Populácia** je skupina jedincov jedného druhu, ktorí v rovnakom čase obývajú spoločný životný priestor (biotop), môžu sa navzájom krížiť a odovzdávať gény ďalšej generácii. Opisujú ju štatistické ukazovatele (podiely, priemery, rozptyl) [→ 20.4](20_variabilita_statistika#sec-20-4). Vývoj prebieha len v populácii: jedinec svoj genotyp nezmení, populácia mení podiely alel. Mení ich cez dva vzťahy – vodorovný v rámci generácie (kto sa s kým pári) a zvislý medzi generáciami (čo z rodičov prejde do detí).

Mapa (Obr. 32.1) vedie od stavu bez síl (32.3) cez párenie, ktoré mení len genotypy (32.4), k silám meniacim alely smerovane (32.5) a náhodne (32.6) a k ich rovnováhe (32.7).

![Obr. 32.1 — Mapa kapitoly. Horný rad: čo sa v populácii mení. Dolný rad: výsledok, ktorý z toho vidí lekár.](fig/fig-populacia-mapa.svg)

## 32.2 Genofond v číslach

<!-- rozsah: 260 -->

Zmenu možno opísať až vtedy, keď je stav zmeraný; v populácii sa merajú dve rôzne veličiny – podiel alel a podiel genotypov.

> [!JADRO]
> **Genofond** = všetky alely populácie. **Frekvencia alely** (p, q; p + q = 1) ≠ frekvencia genotypu. To isté p sa dá rozložiť do rôznych genotypov.

Štyri príbuzné pojmy sa líšia tým, čie alely zahŕňajú a v ktorom okamihu:

| Pojem | Čie alely | Čo zahŕňa |
| --- | --- | --- |
| **genóm** [→ 4.5](04_nukleove_kyseliny_geny#sec-4-5) | jedinca | celú genetickú informáciu |
| **genotyp** [→ 26.2](26_mendelizmus#sec-26-2) | jedinca | dvojicu alel jedného lokusu |
| **genofond** (angl. gene pool) | populácie | všetky alely jedincov, ktorí sa rozmnožujú |
| **gametický fond** | jednej generácie | všetky jej gaméty pred oplodnením |

**Frekvencia alely** (génová frekvencia) je podiel danej alely medzi všetkými alelami lokusu v populácii, **frekvencia genotypu** podiel jedincov s daným genotypom. Pri dvoch alelách sa frekvencia dominantnej alely A značí p a recesívnej alely a q; frekvencia je zároveň pravdepodobnosť výskytu alely. Obe ležia od 0 do 1 a p + q = 1. Alela s frekvenciou 1 je v populácii jediná – **fixovaná alela**; s frekvenciou 0 je stratená.

Z genotypov sa frekvencia alely spočíta priamo: homozygot nesie dve kópie, heterozygot jednu. Populácia A s 98 AA, 84 Aa a 18 aa má p = (2 · 98 + 84) / 400 = 0,7; populácia B so 120 AA, 40 Aa a 40 aa tiež p = (2 · 120 + 40) / 400 = 0,7. Obe nesú rovnaký podiel alely A, len rozdelený medzi jedincov inak – o tom rozdelení rozhoduje, kto sa s kým pári (32.4).

> [!POZOR]
> Nezamieňaj q s podielom chorých: recesívna choroba postihne len homozygota, takže chorých je q² – pri q = 0,1 jedno percento, nie desať.

## 32.3 Hardyho–Weinbergov zákon: keď nič nepôsobí

<!-- rozsah: 680 -->

Hardyho–Weinbergov zákon hovorí, čo sa stane, keď na populáciu nepôsobí žiadna sila: frekvencie alel aj genotypov ostanú rovnaké. Je preto nulovým modelom – odchýlka od neho prezradí, že niečo pôsobí.

> [!JADRO]
> Náhodné spojenie gamét → **p², 2pq, q²**, po jednej generácii (autozómy), ak chýba selekcia, mutácia, migrácia, drift aj výber partnera. Chorí q² → q → nositelia 2pq. Gén na X: muži q, ženy q².

### 32.3.1 Prečo frekvencie stoja

Zákon odvodili v roku 1908 nezávisle Hardy a Weinberg z pravidla súčinu [→ 26.8](26_mendelizmus#sec-26-8). Pri náhodnom párení vzniká jedinec spojením dvoch náhodne vybraných gamét z gametického fondu; pravdepodobnosť každého spojenia dá Punnettov štvorec 2 × 2 (čísla pre p = 0,3):

| Gaméty | ♂ A (p) | ♂ a (q) |
| --- | --- | --- |
| **♀ A (p)** | AA: p² (0,09) | Aa: pq (0,21) |
| **♀ a (q)** | Aa: pq (0,21) | aa: q² (0,49) |

Súčet polí je (p + q)² = 1. Gaméty novej generácie nesú A s frekvenciou p² + pq = p ako rodičia, preto sa rovnováha ustáli po jedinej generácii. Populácia A z 32.2 v rovnováhe je, B sa do nej dostane za generáciu.

> [!POCUT]
> **„Hardy bol anglický matematik, Weinberg nemecký lekár“:** často sa uvádza, v prameňoch kapitoly neoverené.

To isté vyjde z náhodných párov rodičov: tri genotypy dajú 3 × 3 = 9 poradí ♀ × ♂, obe poradia páru sú v jednom riadku (p = 0,3):

| Pár (poradí) | Pravdepodobnosť | Potomstvo |
| --- | --- | --- |
| AA × AA (1) | 0,0081 | AA |
| AA × Aa (2) | 0,0756 | ½ AA, ½ Aa |
| AA × aa (2) | 0,0882 | Aa |
| Aa × Aa (1) | 0,1764 | ¼ AA, ½ Aa, ¼ aa |
| Aa × aa (2) | 0,4116 | ½ Aa, ½ aa |
| aa × aa (1) | 0,2401 | aa |

Potomstvo vyjde opäť 0,09 : 0,42 : 0,49.

Heterozygotov je najviac (50 %) pri p = q = 0,5 a pri vzácnej alele ďaleko prevyšujú homozygotov (Obr. 32.2).

![Obr. 32.2 — Genotypy v rovnováhe podľa frekvencie alely a. Pri malom q je heterozygotov (2pq) oveľa viac než homozygotov aa (q²).](fig/fig-hw-krivky.svg)

> [!POZOR]
> Heterozygotov je **2pq**, nie pq: alela A môže prísť od ktoréhokoľvek z rodičov.

### 32.3.2 Kedy platí

**Ideálna populácia** spĺňa päť podmienok: párenie je náhodné (**panmixia**), genotypy majú rovnakú plodnosť a prežitie (bez selekcie), nevznikajú nové alely (bez mutácie), nikto neprichádza ani neodchádza (bez migrácie) a populácia je taká veľká, že náhoda pri výbere gamét je zanedbateľná (bez driftu). Odvodenie predpokladá aj rovnaké frekvencie u oboch pohlaví; ak sa líšia, treba dve generácie. Ideálna populácia neexistuje a ideálna panmixia aj absolútna autogamia (32.4) sú len modely na poznanie síl; veľké populácie vrátane ľudskej sa pri mnohých lokusoch k rovnováhe predsa blížia.

> [!LAB]
> Zhoda s p², 2pq, q² sa testuje χ² testom dobrej zhody s 1 stupňom voľnosti (3 genotypy − 1 − odhadnuté p) [→ 20.7](20_variabilita_statistika#sec-20-7) alebo exaktným testom; χ² zlyháva pri malom súbore a vzácnej alele. Pri géne na X sa pohlavia hodnotia oddelene.

### 32.3.3 Výpočty: od chorých k nositeľom

Pri recesívnej chorobe sa dajú spočítať len chorí: z podielu chorých q² sa vypočíta q a z neho nositelia 2pq, pri malom q ≈ 2q.

> [!KVANT]
> **Zadanie:** recesívna choroba postihuje 1 z 3 600 novorodencov. Koľko je nositeľov? **Postup:** q = √(1/3 600) = 1/60 ≈ 0,017; 2pq ≈ 2 · 0,983 · 0,017 ≈ 0,033. **Výsledok:** nositeľom je ≈ 1 z 30 ľudí, na jedného chorého ≈ 120 nositeľov (2p / q). **Prečo:** vzácna alela sa takmer vždy spojí s častou.

> [!KLINIKA]
> Cystická fibróza postihuje v Európe 1 z 2 500 až 3 500 novorodencov [→ 6.8](06_membranovy_transport#sec-6-8). Pri 1 : 2 500 je q = 1/50, nositeľov ≈ 1/25 a riziko dieťaťa dvoch zdravých partnerov bez rodinnej anamnézy 1/25 · 1/25 · 1/4 = 1/2 500.

**Gén na X** má muž len raz [→ 30.5](30_dedicnost_pohlavie#sec-30-5), preto je postihnutých mužov q, žien q² a prenášačiek 2pq. Platí to pri rovnakom q u oboch pohlaví; inak sa rozdiel q♀ − q♂ každú generáciu zmení na −½-násobok a rovnováha prichádza postupne. V šiestich populáciách indickej provincie Džammú malo farbocit 5,3–11,4 % chlapcov (spolu 7,5 %) a 0–3,0 % dievčat (spolu 0,8 %).

> [!KVANT]
> **Zadanie:** farbocit má 8 % mužov. Koľko žien? **Postup:** q = 0,08 → q² = 0,0064; 2pq ≈ 0,147. **Výsledok:** postihnutých je ≈ 0,6 % žien, ≈ 15 % sú prenášačky. **Prečo:** žena potrebuje alelu na oboch X, muž na jedinom.

**Viac alel** [→ 26.4.3](26_mendelizmus#sub-26-4-3) rozšíri vzorec na (p + q + r)². V systéme AB0 [→ 27.2](27_krvne_skupiny#sec-27-2) je skupina 0 = r², A = p² + 2pr, B = q² + 2qr a AB = 2pq: pri r = 0,7, p = 0,2 a q = 0,1 má 49 % ľudí skupinu 0, 32 % A, 15 % B a 4 % AB.

## 32.4 Spôsob párenia mení genotypy, nie alely

<!-- rozsah: 480 -->

Kto sa s kým pári, nerozhoduje o tom, koľko alel populácia má, ale ako sa poskladajú do genotypov: nenáhodné párenie mení frekvencie genotypov a frekvencie alel nechá.

> [!JADRO]
> Párenie mení genotypy, nie alely. Autogamia: heterozygoti ↓ na polovicu za generáciu. Inbríding: H = 2pq(1 − F) → viac homozygotov → odkryté recesívne choroby. Panmixia drží 2pq, outbríding heterozygotov pridáva.

Spôsoby párenia sa líšia tým, o koľko sú partneri príbuznejší než náhodná dvojica. Pri **panmixii** je partner náhodný, iné párenie je nenáhodné. **Inbríding** je párenie príbuznejších jedincov, než určí náhoda – u človeka príbuzenské sobáše; jeho krajným prípadom je **autogamia**, keď samičie gaméty jedinca oplodnia jeho vlastné samčie (rastliny, hermafroditné živočíchy ako hlístovec *Caenorhabditis elegans*). Obe znižujú rozmanitosť genotypov: heterozygotov ubúda, homozygotov pribúda a populácia sa homogenizuje, hoci počet alel ostáva (inak než pri drifte, 32.6). Pri **outbrídingu**, párení s jedincom z inej populácie, prídu jej alely, heterozygotov pribúda a heterogenita rastie – pre populáciu je to tok génov (32.5.3).

Mieru inbrídingu udáva koeficient inbrídingu F ([→ 31.7](31_rodokmene#sec-31-7)) – pravdepodobnosť, že obe alely lokusu v jedincovi pochádzajú z tej istej alely spoločného predka (zaviedol ho S. Wright). O tento podiel ubudne heterozygotov: **H = 2pq(1 − F)**, homozygotov aa je q² + Fpq. Deti bratranca a sesternice majú F = 1/16; keby sa tak sobášili všetci, pri p = q = 0,5 klesne podiel heterozygotov z 0,500 na 0,469 (0,5 · 15/16) a aa stúpne z 0,250 na 0,266.

Pri autogamii dá homozygot len homozygotov a heterozygot ¼ AA, ½ Aa a ¼ aa, takže heterozygotov každú generáciu ubudne na polovicu (Obr. 32.3). Panmixia naopak rovnováhu drží: kríženie AA × aa dá F1 samých Aa (gaméty ½ A : ½ a), F2 ¼ AA : ½ Aa : ¼ aa a F3 rovnakú ako F2. Tabuľka štartuje z rovnováhy s p = 0,3 (32.3.1); pri autogamii je Aa = 2pq(1 − F):

| t | AA | Autogamia: podiel Aa | aa | F = 1 − (½)<sup>t</sup> | Panmixia: podiel Aa |
| --- | --- | --- | --- | --- | --- |
| 0 | 0,09 | 0,42 | 0,49 | 0 | 0,42 |
| 1 | 0,195 | 0,21 | 0,595 | ½ | 0,42 |
| 2 | 0,2475 | 0,105 | 0,6475 | ¾ | 0,42 |
| 3 | 0,27375 | 0,0525 | 0,67375 | 7/8 | 0,42 |
| → ∞ | 0,3 | 0 | 0,7 | 1 | 0,42 |

> [!POZOR]
> „1 : 0 : 1“ je limita autogamie: za konečný počet generácií heterozygoti celkom nezmiznú a AA : aa = p : q.

![Obr. 32.3 — Podiel heterozygotov oproti náhodnému páreniu pri rastúcom F, vypočítaný z H = 2pq(1 − F).](fig/fig-inbriding-f.svg)

Inbríding je častý v **izolátoch**, ktoré oddelí geografia (Fínsko), náboženstvo (amiši), etnická hranica (aškenázski Židia) alebo dynastia. Partner z malej skupiny býva príbuzný, preto je homozygotov viac, než keby sa vyberal z celej populácie. U španielskych Habsburgovcov stúpol F z 0,025 u Filipa I. na 0,254 u Karola II., ktorý zomrel v roku 1700 bez potomkov. Odkryté recesívne alely pridajú AR choroby a znížia kvantitatívny znak – potomkovia bratrancov a sesterníc sú v priemere o 1,2 cm nižší.

> [!KLINIKA]
> Príbuzní partneri môžu niesť tú istú alelu od spoločného predka, preto stúpa riziko AR choroby dieťaťa; pre konkrétnu rodinu sa ráta z rodokmeňa ([→ 31.7](31_rodokmene#sec-31-7)).

> [!POZOR]
> Hemofília panovníckych rodov nie je dôsledok inbrídingu: X-viazanú alelu rozniesli sobášmi potomkovia kráľovnej Viktórie [→ 30.6](30_dedicnost_pohlavie#sec-30-6).

## 32.5 Smerované sily: selekcia, mutácia, migrácia, meiotický ťah

<!-- rozsah: 760 -->

Štyri sily menia frekvencie alel predvídateľným smerom; líšia sa tým, kde zmena vzniká: pri rozmnožovaní (selekcia), pri vzniku alely (mutácia), pri príchode ľudí (migrácia) a v meióze (meiotický ťah).

> [!JADRO]
> **Selekcia**: rozdielna fitness → proti dominantnej rýchlo, proti recesívnej pomaly. **Mutácia**: nové alely, tlak slabý. **Migrácia**: prinesie alely, zbližuje populácie. **Meiotický ťah**: alela vo viac než polovici gamét.

> [!POCUT]
> **„Deväť faktorov“** proti rovnováhe: zoznamy sa líšia len delením síl (selekcia podľa štádia, migrácia podľa smeru) alebo pridanou lekárskou starostlivosťou (32.8).

### 32.5.1 Selekcia: nerovnaký príspevok do ďalšej generácie

Ak genotyp odovzdá do ďalšej generácie o 15 % menej alel než najúspešnejší genotyp, jeho **fitness** je w = 0,85 a **koeficient selekcie** s = 1 − w = 0,15. **Selekcia** je rozdielna fitness genotypov – pôsobí na jedincov, ale mení frekvencie alel. Zasiahne pri gamétach, pri zygote a plode (letalita) aj po narodení (prežitie, plodnosť, výber partnera); čo škodí až po reprodukcii, takmer nezachytí. Pri plode ju vidno ako spontánny potrat: chromozómovú odchýlku má až polovica embryí a plodov potratených v prvom trimestri, medzi 6. a 10. týždňom viac než 60 %. Selekcia vidí fenotyp: nositeľ s neúplnou penetranciou [→ 26.7](26_mendelizmus#sec-26-7) sa rozmnoží ako zdravý a pri variabilnej expresivite (rôzna sila a rozsah prejavu) má tá istá alela u rôznych nositeľov rôzne ťažký fenotyp, a teda aj rôznu šancu mať deti.

Rýchlosť selekcie závisí od toho, či alelu vidí u každého nositeľa:

| | Dominantná alela | Recesívna alela |
| --- | --- | --- |
| kde ju selekcia vidí | u každého nositeľa | len v aa |
| úplná selekcia (s = 1) | zmizne za generáciu; ďalšie prípady = nové mutácie | q<sub>t</sub> = q<sub>0</sub> / (1 + t · q<sub>0</sub>) |
| prečo | nemá sa kde skryť | alely v heterozygotoch : v homozygotoch = pq : q² = p : q; pri q = 0,01 je 99 % alel mimo dosahu |
| neúplná selekcia | klesá postupne | ešte pomalšie |

Inbríding pokles recesívnej alely urýchli, lebo ju vystaví v homozygotoch.

> [!KVANT]
> **Zadanie:** chorí s AR chorobou sa nerozmnožujú (s = 1), q = 0,02. Kedy klesne q na 0,01? **Postup:** t = 1/q<sub>t</sub> − 1/q<sub>0</sub> = 100 − 50. **Výsledok:** 50 generácií, pri 25 rokoch na generáciu ≈ 1 250 rokov; na 0,005 ďalších 100 generácií. **Prečo:** čím vzácnejšia alela, tým väčší podiel je skrytý v heterozygotoch.

> [!POCUT]
> **Ateroskleróza a reprodukčný vek pohlaví** ako príklady selekcie: doložené je len, že choroba po reprodukčnom veku selekciu takmer neovplyvní. **„10–20 %“ penetrancie** neexistuje – penetrancia patrí konkrétnej alele.

> [!IMPORTANT]
> **[R] Pohlavný pomer pri počatí**
> Kedysi: pri počatí vzniká viac chlapcov (≈ 1,3 : 1), lebo spermie s Y sú rýchlejšie – gametická selekcia. Dnes: najväčší súbor údajov od embryí po pôrody ukázal pri počatí podiel chlapcov 0,5; prebytok ≈ 105 chlapcov na 100 dievčat vzniká až v tehotenstve.

### 32.5.2 Mutácia: zdroj nových alel

**Mutácia** vytvára nové alely náhodne a vratne – zdroj heterogenity populácie. Opakovaná mutácia A → a s rýchlosťou μ za generáciu tlačí q nahor (**mutačný tlak**), spätná mutácia a → A s rýchlosťou ν ho vracia; samy by ustálili **mutačnú rovnováhu** q = μ / (μ + ν). Keďže μ a ν sa obvykle líšia, tlak má smer k alele, ktorá vzniká častejšie (mutačný trend). Za generáciu však pribudne najviac μ · p, preto mutácia pôsobí hlavne v rovnováhe so selekciou (32.7). Selekcia (32.5.1) potom nové alely triedi na priaznivé, neutrálne a nepriaznivé – dominantné, recesívne alebo s oneskoreným prejavom.

> [!POCUT]
> „Recesívna mutácia sa prejaví asi po 50 rokoch“: pevné číslo neexistuje – prejaví sa, až keď sa stretnú dvaja nositelia, a to závisí od q a od príbuznosti partnerov.

### 32.5.3 Migrácia: alely prídu s ľuďmi

**Migrácia** (tok génov) prinesie alely inej populácie: ak prisťahovalci s frekvenciou q<sub>m</sub> tvoria podiel m, nová frekvencia je q<sub>1</sub> = (1 − m) · q<sub>0</sub> + m · q<sub>m</sub>. Pri stálom prílive sa rozdiel voči prisťahovalcom každú generáciu zmenší na (1 − m)-násobok: q<sub>t</sub> − q<sub>m</sub> = (1 − m)<sup>t</sup> · (q<sub>0</sub> − q<sub>m</sub>). Pri m = 0,10 ostane po 10 generáciách 0,9<sup>10</sup> ≈ 35 % pôvodného rozdielu. Prílev nových alel rozmanitosť príjemcu zvýši, odliv ju zníži – tým menej, čím je populácia izolovanejšia. Účinok na q príjemcu podľa trvania toku:

| Migrácia podľa trvania | Čo urobí s q príjemcu |
| --- | --- |
| jednorazová | posun na q<sub>1</sub>, potom nová rovnováha |
| periodická | q kolíše s každou vlnou |
| trvalá | q sa blíži k q<sub>m</sub> |

Podľa smeru je migrácia jednosmerná (mení len príjemcu) alebo obojsmerná (obe populácie sa zbližujú).

### 32.5.4 Meiotický ťah: viac než polovica gamét

**Meiotický ťah** (angl. meiotic drive, presnejšie skreslenie pomeru prenosu) nastane, keď sa alela dostane do viac než polovice gamét heterozygota; porušuje tak prvé Mendelovo pravidlo [→ 26.3](26_mendelizmus#sec-26-3) a šíri sa, aj keď nositeľovi neprospieva. U myši sú spermie samca t/+, ktoré nesú normálny chromozóm 17, čiastočne nefunkčné; samec preto odovzdá t-haplotyp oveľa viac než polovici potomkov: v laboratórnych kmeňoch viac než 95 %, v divokých populáciách až ≈ 90 %. Naopak ubúda aj výhodná alela, ak leží na homológu, ktorý ťah vytláča z gamét.

## 32.6 Náhoda: drift a efekt zakladateľa

<!-- rozsah: 390 -->

V malej populácii mení frekvencie aj náhoda: do ďalšej generácie sa dostane len vzorka gamét a vzorka sa od celku líši tým viac, čím je menšia.

> [!JADRO]
> **Drift** = náhodné kolísanie q, silné v malej populácii → fixácia alebo strata alely. **Efekt zakladateľa** a **hrdlo fľaše**: populácia vyrastie z malej vzorky → vzácna alela môže zbohatnúť.

**Genetický drift** je náhodné kolísanie frekvencie alely z generácie na generáciu; smer sa predpovedať nedá a rozkmit rastie so zmenšovaním populácie. Končí sa fixáciou alebo stratou alely: malá populácia sa homogenizuje a izolované populácie sa od seba vzďaľujú. Páry Aa × Aa dajú vo veľkej populácii s mnohými deťmi takmer presne ¼ AA : ½ Aa : ¼ aa; malá populácia založená len dvoma potomkami jedného páru môže mať náhodou oboch aa (¼ · ¼ = 1/16) – alela A sa stratí a a je fixovaná.

Populácia sa môže zúžiť pri vzniku – pri **efekte zakladateľa** ju založí malá skupina, ktorej alely sú náhodnou vzorkou – alebo neskôr, pri **efekte hrdla fľaše** (angl. bottleneck), keď prežije len málo jedincov. Vzácna alela tak môže zbohatnúť:

```chain
malá skupina zakladateľov → náhodou nesie vzácnu alelu → izolácia: sobáše vnútri skupiny → drift a rast populácie udržia vysoké q → príbuznosť partnerov zvýši podiel homozygotov → **choroba v skupine častá, inde vzácna**
```

> [!KLINIKA]
> Ellisov–van Creveldov syndróm prešiel touto reťazou u amišov v Pensylvánii: alelu priniesol jeden pár prisťahovalcov z polovice 18. storočia, preto je tam syndróm častý, kým inde postihne 1 zo 60 000 až 200 000. Nositeľom Tayovej–Sachsovej choroby [→ 10.8](10_endocytoza_lyzozomy#sec-10-8) je ≈ 1 z 29 amerických Židov, v bežnej populácii USA ≈ 1 z 250.

Patogénny variant jedného alebo niekoľkých predkov, z ktorých skupina vyrástla, sa rozmnoží s ich potomstvom a ostane v skupine častejší než v pôvodnej populácii – je to **zakladateľský variant**. U aškenázskych Židov nastal zakladateľský efekt asi pred 30 generáciami (či k častosti Tayovej–Sachsovej choroby prispela aj výhoda heterozygota, je sporné); vo Fínsku obohatili vzácne alely zakladatelia, izolácia a hrdlá fľaše. U pacienta z izolátu sa preto hľadajú najprv známe varianty jeho skupiny ([→ 53.7.2](53_metody_prenatalna_dg#sub-53-7-2)).

Sily z 32.4 až 32.6 sa líšia tým, čo menia a čo urobia s rozmanitosťou alel:

| Sila | Mení | Smer | Rozmanitosť alel | Príklad |
| --- | --- | --- | --- | --- |
| nenáhodné párenie | genotypy | predvídateľný | nezmenená | Habsburgovci |
| selekcia | alely | predvídateľný | ↓; výhoda heterozygota drží | HbS [→ 32.7](#sec-32-7) |
| mutácia | alely | predvídateľný, pomalý | ↑ | achondroplázia [→ 32.7](#sec-32-7) |
| migrácia | alely | predvídateľný | ↑; populácie sa zbližujú | tok génov |
| meiotický ťah | alely | predvídateľný | ↓ | t-haplotyp [→ 32.5.4](#sub-32-5-4) |
| drift | alely | náhodný | ↓; populácie sa vzďaľujú | amiši |

## 32.7 Rovnováha síl: mutácia proti selekcii, výhoda heterozygota

<!-- rozsah: 440 -->

Škodlivá alela z populácie nezmizne, ak proti selekcii stojí iná sila – nové mutácie alebo výhoda heterozygota; frekvencia sa ustáli tam, kde sa straty a zisky za generáciu vyrovnajú.

> [!JADRO]
> Selekcia odoberá, mutácia pridáva: recesívna q ≈ √(μ/s), dominantná q ≈ μ/s. **Balansovaný polymorfizmus**: najvyššiu fitness má heterozygot → q̂ = s/(s + t). HbAS chráni pred ťažkou maláriou.

**Rovnováha mutácie a selekcie** nastane, keď nové mutácie nahradia alely, ktoré selekcia odstráni. Recesívnu alelu selekcia zasiahne len v homozygotoch, preto sa udrží vyššie: q ≈ √(μ/s), pri letálnej chorobe (s = 1) q ≈ √μ. Dominantnú zasiahne u každého nositeľa: q ≈ μ/s, chorých je ≈ 2q a veľká časť z nich má novú mutáciu – ≈ 80 % ľudí s achondropláziou má rodičov priemernej výšky, rizikom je vyšší vek otca ([→ 34.3](34_mutacie_mutageny#sec-34-3)).

> [!POZOR]
> Vzorce sú model: podľa rozboru ľudských génov z roku 2026 klasickej recesívnej rovnováhe zodpovedá len málo génov.

**Balansovaný polymorfizmus** udržiava dve alely v stabilnom pomere, lebo najvyššiu fitness má heterozygot (**výhoda heterozygota**). Vzorom je HbS (kosáčiková anémia, [→ 37.3.1](37_hemoglobinopatie#sub-37-3-1)) v oblastiach malárie, ktorú spôsobuje *Plasmodium falciparum* prenášané komármi *Anopheles* (Obr. 32.5). HbAA ohrozuje ťažká malária, HbSS kosáčiková choroba, HbAS ani jedno – každá generácia stráca alelu A v obetiach malárie a alelu S v chorých s HbSS. Selekcia tak tvorí slučku (⟳, Obr. 32.4).

![Obr. 32.4 — Slučka balansovaného polymorfizmu. Vzostup q sa trestá stratou S, pokles stratou A; bod zvratu je q̂.](fig/fig-kruh-balans.svg)

![Obr. 32.5 — Ilustrácia rodu *Anopheles*, ktorého komáre prenášajú maláriu; na fotografii samica amerického druhu *A. albimanus* pri cicaní krvi – telo drží šikmo až kolmo na kožu.](img/anopheles-komar.jpg "James Gathany (CDC) · Wikimedia Commons · voľné dielo (PD-USGov-HHS-CDC) | https://commons.wikimedia.org/wiki/File:Anopheles_albimanus_mosquito.jpg | fw=460")

**Bod zvratu =** rovnovážna frekvencia q̂ = s / (s + t), kde s a t sú straty fitness AA a SS: nad q̂ frekvencia klesá, pod ňou stúpa. **Keď malária zmizne**, ostane len selekcia proti SS a q klesá pomaly ako pri každej recesívnej alele (32.5.1).

> [!KVANT]
> **Zadanie:** fitness AA je o 15 % nižšia než AS (s = 0,15), SS o 80 % (t = 0,8). Kde je rovnováha? **Postup:** q̂ = 0,15 / 0,95 ≈ 0,16; 2pq ≈ 2 · 0,84 · 0,16 ≈ 0,27. **Výsledok:** ≈ 27 % ľudí má HbAS, ≈ 2,5 % HbSS. **Prečo:** silnejšia malária (väčšie s) posúva q̂ nahor, ťažšia choroba homozygota (väčšie t) nadol.

> [!KLINIKA]
> HbAS chráni silno pred ťažkou maláriou: deti s HbAS v kenskom Kilifi mali pomer šancí ťažkej malárie 0,15 (95 % IS 0,11–0,20). Pred nekomplikovanou chráni mierne: v Mali mali 0,66-násobný výskyt epizód (95 % IS 0,59–0,75), v Ugande sa ochrana nepreukázala. HbAS malo 14 % detí v Mali; nositeľom je ≈ 1 z 12 až 13 Afroameričanov.

Pri ďalších alelách je dôkaz slabší. α⁺-talasémia ([→ 37.4.2](37_hemoglobinopatie#sub-37-4-2)) nákaze nebráni, ale zastaví prechod do ťažkej malárie nevysvetleným mechanizmom; spolu s HbAS sa ochrana stráca. Deficit G6PD chráni čiastočne pred nekomplikovanou maláriou, pred ťažkou neisto ([→ 38.5](38_enzymopatie_farmakogenetika#sec-38-5)). Ochrana nositeľov alel *CFTR* pred týfusom je hypotéza: heterozygotné myši prepustia cez črevo o 86 % menej *Salmonella* Typhi, u ľudí je len asociácia.

## 32.8 Populačná genetika v ambulancii

<!-- rozsah: 210 -->

Lekár siaha po populačnej genetike, keď potrebuje riziko bez rodokmeňa: nosičstvo, výber vyšetrenia podľa pôvodu a vplyv liečby na budúce frekvencie.

> [!JADRO]
> Bez rodinnej anamnézy: riziko nosičstva 2pq, dieťaťa 2pq · 2pq · ¼. Pôvod pacienta → skríning podľa izolátu. Liečba fenylketonúrie zvyšuje q veľmi pomaly.

Apriórne riziko z 32.3 platí len pre populáciu, z ktorej pochádza q; izolát má iné q než celá krajina (32.6), preto sa skríning nosičov vyberá podľa pôvodu pacienta ([→ 53.7.2](53_metody_prenatalna_dg#sub-53-7-2)).

Liečba mení selekciu. Liečená fenylketonúria (kap. 38) vráti chorým plodnosť; pri nosičstve ≈ 1 z 50 v severnej Európe je q ≈ 0,01. Ak bola alela v rovnováhe mutácie a selekcie, nové mutácie teraz pridajú za generáciu ≈ q² = 0,0001, takže q sa zdvojnásobí až za ≈ 100 generácií. Tehotná s PKU bez diéty však fenylalanínom poškodí mozog a srdce plodu, aj keď plod PKU nemá, a zvýši riziko potratu; diéta preto platí už pred počatím.

**Fenokópia** – znak vyvolaný prostredím, ktorý napodobní dedičný – frekvenciu alel nemení ([→ 34.7](34_mutacie_mutageny#sec-34-7)). Patria k nej poruchy plodu po liekoch: talidomid užitý v prvom trimestri spôsobil vady končatín vrátane fokomélie, genotyp dieťaťa však nezmenil, takže sa vada na jeho deti nededí.

> [!POCUT]
> „Medicína zhoršuje kvalitu genofondu“ je hodnotenie, nie meranie; merateľné je zvýšenie q o ≈ q² za generáciu.

## 32.9 Súhrn a rýchle rozlíšenie

<!-- rozsah: 120 -->

Súhrn sleduje mapu z 32.1: čo sa pýtaš, ktorý vzorec použiješ a kedy platí.

| Otázka | Vzorec | Platí, keď |
| --- | --- | --- |
| frekvencia alely z genotypov | p = (2 · AA + Aa) / 2N | vždy |
| genotypy z alel | p², 2pq, q² | rovnováha (32.3) |
| nositelia recesívnej choroby | q = √(podiel chorých); 2pq ≈ 2q | malé q |
| gén na X | muži q, ženy q², prenášačky 2pq | rovnováha |
| tri alely | (p + q + r)² | AB0 |
| inbríding, autogamia | H = 2pq(1 − F); autogamia: heterozygoti × ½ za generáciu | príbuzenské párenie |
| úplná selekcia proti aa | t = 1/q<sub>t</sub> − 1/q<sub>0</sub> | s = 1 |
| mutácia proti selekcii | √(μ/s) recesívna; μ/s dominantná | rovnováha |
| výhoda heterozygota | q̂ = s / (s + t) | balansovaný polymorfizmus |
| migrácia | q<sub>1</sub> = (1 − m) q<sub>0</sub> + m q<sub>m</sub> | prílev podielu m |

## 32.10 Otázky na zopakovanie

```quiz
? Prečo je pri vzácnej recesívnej chorobe nositeľov oveľa viac než chorých?
= Chorých je q², nositeľov 2pq ≈ 2q. Pri q = 1/60 pripadá na jedného chorého ≈ 120 nositeľov, lebo vzácna alela sa takmer vždy spojí s častou. [→ 32.3.3](#sub-32-3-3)
@ fig-hw-krivky
? Prečo príbuzenské sobáše zvyšujú výskyt recesívnych chorôb, hoci frekvenciu alel nemenia?
= Inbríding mení genotypy, nie alely: podľa H = 2pq(1 − F) ubudnú heterozygoti a pribudnú homozygoti, v ktorých sa recesívna alela prejaví. F z rodokmeňa ráta [→ 31.7](31_rodokmene#sec-31-7). [→ 32.4](#sec-32-4)
@ fig-inbriding-f
? Prečo selekcia odstráni škodlivú dominantnú alelu rýchlo a recesívnu pomaly?
= Dominantná sa prejaví u každého nositeľa. Recesívna je pri malom q takmer celá v zdravých heterozygotoch (pomer p : q) a selekcia ju vidí len v homozygotoch. [→ 32.5.1](#sub-32-5-1)
? Prečo sa HbS udrží v oblasti malárie, hoci HbSS je ťažká choroba?
= Najvyššiu fitness má HbAS: chráni pred ťažkou maláriou a nespôsobí kosáčikovú chorobu. Selekcia odoberá A u AA aj S u SS, q sa ustáli pri q̂ = s/(s + t). [→ 32.7](#sec-32-7)
@ fig-kruh-balans
? Prípad: v izolovanej náboženskej komunite sa narodili tri deti s rovnakým vzácnym recesívnym syndrómom, ktorý lekári mimo komunity takmer nevidia. Čo to vysvetľuje a čo z toho plynie pre vyšetrenie?
= Efekt zakladateľa a drift: alelu priniesol niektorý zo zakladateľov, izolácia udržala vysoké q a príbuznosť partnerov zvýšila podiel homozygotov. Vyšetrenie začne známymi variantmi skupiny; rodinám sa ponúkne skríning nosičov. [→ 32.6](#sec-32-6)
? Spätne ku kap. 30: farbocit má 8 % mužov. Prečo je postihnutých žien len ≈ 0,6 %?
= Muž má jeden X, takže postihnutých mužov je q = 0,08. Žena potrebuje alelu na oboch X: q² = 0,0064; ďalších ≈ 15 % sú prenášačky. [→ 32.3.3](#sub-32-3-3) · [→ 30.5](30_dedicnost_pohlavie#sec-30-5)
? Spätne ku [→ 26.3](26_mendelizmus#sec-26-3): prečo meiotický ťah porušuje Mendelovo pravidlo a čo urobí s frekvenciou alely?
= Podľa prvého pravidla dá heterozygot každú alelu polovici gamét. Pri ťahu dostane alela viac než polovicu, preto jej frekvencia stúpa, aj keď nositeľovi neprospieva. [→ 32.5.4](#sub-32-5-4) · [→ 26.3](26_mendelizmus#sec-26-3)
? Vo vzorke je menej heterozygotov, než predpovedá 2pq. Prečo to samo osebe nedokazuje selekciu?
= Rovnaký nedostatok spôsobí nenáhodné párenie alebo vzorka z podskupín, ktoré sa pária vnútri; malý súbor a vzácna alela navyše robia χ² test nespoľahlivým. [→ 32.3.2](#sub-32-3-2) · [→ 32.4](#sec-32-4)
```

## 32.11 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Nickle T, Barrette-Ng I: *Online Open Genetics* – 5.06 Population Genetics. LibreTexts. [bio.libretexts.org](https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)/05%3A_Pedigrees_and_Populations/5.06%3A_Population_Genetics)
- LibreTexts: *General Biology (Boundless)* – 19.1A Defining Population Evolution, 19.2B Genetic Drift, 19.2C Gene Flow and Mutation, 19.3A Natural Selection and Adaptive Evolution. [19.1A](https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/19%3A_The_Evolution_of_Populations/19.01%3A_Population_Evolution/19.1A%3A_Defining_Population_Evolution)
- National Research Council: *The Evaluation of Forensic DNA Evidence*. Washington: National Academy Press, 1996 – Population Genetics a kap. 4. [NBK232606](https://www.ncbi.nlm.nih.gov/books/NBK232606/) · [NBK232608](https://www.ncbi.nlm.nih.gov/books/NBK232608/)
- National Academy of Sciences: *In the Light of Evolution III: Two Centuries of Darwin*. Washington: National Academies Press, 2009. [NBK219741](https://www.ncbi.nlm.nih.gov/books/NBK219741/)
- *Reference Manual on Scientific Evidence*, 4. vyd. Washington: National Academies Press, 2025 (náhodné párenie a rovnováha). [NBK621610](https://www.ncbi.nlm.nih.gov/books/NBK621610/)

**Databázy, odporúčania a prehľady**

- Andrews CA: The Hardy-Weinberg Principle. *Nature Education Knowledge* 2010;3(10):65. [Scitable](https://www.nature.com/scitable/knowledge/library/the-hardy-weinberg-principle-13235724/)
- NHGRI Talking Glossary: [Gene Pool](https://www.genome.gov/genetics-glossary/Gene-Pool) · [Genetic Drift](https://www.genome.gov/genetics-glossary/Genetic-Drift) · [Founder Effect](https://www.genome.gov/genetics-glossary/Founder-Effect)
- MedlinePlus Genetics: [Cystic fibrosis](https://medlineplus.gov/genetics/condition/cystic-fibrosis/) · [Phenylketonuria](https://medlineplus.gov/genetics/condition/phenylketonuria/) · [Reduced penetrance and variable expressivity](https://medlineplus.gov/genetics/understanding/inheritance/penetranceexpressivity/)
- StatPearls: Phenylketonuria [NBK535378](https://www.ncbi.nlm.nih.gov/books/NBK535378/) · Ellis-van Creveld syndrome [NBK623721](https://www.ncbi.nlm.nih.gov/books/NBK623721/) · Tay-Sachs disease [NBK564432](https://www.ncbi.nlm.nih.gov/books/NBK564432/) · Sickle cell disease [NBK482384](https://www.ncbi.nlm.nih.gov/books/NBK482384/) · G6PD deficiency [NBK470315](https://www.ncbi.nlm.nih.gov/books/NBK470315/) · Malaria [NBK551711](https://www.ncbi.nlm.nih.gov/books/NBK551711/) · Achondroplasia, 2025 (abstrakt, [PMID 32644689](https://pubmed.ncbi.nlm.nih.gov/32644689/)) · Spontaneous abortion [NBK560521](https://www.ncbi.nlm.nih.gov/books/NBK560521/)
- GeneReviews: Legare JM, Modaff P: Achondroplasia (abstrakt, [PMID 20301331](https://pubmed.ncbi.nlm.nih.gov/20301331/)) · Sephardic Jewish founder variants, 2023 [NBK588574](https://www.ncbi.nlm.nih.gov/books/NBK588574/)
- WHO: [Sickle-cell disease](https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease), fact sheet. · CDC: *Data and Statistics on Sickle Cell Disease* (cdc.gov).
- Wang J, Shete S: Testing departure from Hardy-Weinberg proportions. *Methods Mol Biol* 2012;850:77-102 (abstrakt, [PMID 22307695](https://pubmed.ncbi.nlm.nih.gov/22307695/)) · Lauretto MS a kol.: *Genet Mol Biol* 2009 (abstrakt, [PMID 21637528](https://pubmed.ncbi.nlm.nih.gov/21637528/)) · Graffelman J, Weir BS: *Heredity* 2016 (abstrakt, [PMID 27071844](https://pubmed.ncbi.nlm.nih.gov/27071844/))
- Fareed M a kol.: *Genes Dis* 2015;2:211-218 (abstrakt, [PMID 30258865](https://pubmed.ncbi.nlm.nih.gov/30258865/)) · Samorlu A, Saleem M: *Health Sci Rep* 2026;9:e72503 (abstrakt, [PMID 42110385](https://pubmed.ncbi.nlm.nih.gov/42110385/))
- Orzack SH a kol.: The human sex ratio from conception to birth. *PNAS* 2015;112:E2102-11 (abstrakt, [doi:10.1073/pnas.1416546112](https://doi.org/10.1073/pnas.1416546112)) · Gavalas V a kol.: *J Biosoc Sci* 2015;47:363-375 (abstrakt, [PMID 24849079](https://pubmed.ncbi.nlm.nih.gov/24849079/)) · Howell EM a kol.: *J Immigr Minor Health* 2018;20:711-716 (abstrakt, [PMID 28434135](https://pubmed.ncbi.nlm.nih.gov/28434135/))
- Alvarez G, Ceballos FC, Quinteiro C: The role of inbreeding in the extinction of a European royal dynasty. *PLoS One* 2009;4:e5174 (abstrakt, [doi:10.1371/journal.pone.0005174](https://doi.org/10.1371/journal.pone.0005174)) · Ceballos FC, Alvarez G: *Heredity* 2013;111:114-121 (abstrakt, [doi:10.1038/hdy.2013.25](https://doi.org/10.1038/hdy.2013.25)) · Joshi PK a kol.: *Nature* 2015;523:459-462 (abstrakt, [doi:10.1038/nature14618](https://doi.org/10.1038/nature14618)) · Rogaev EI a kol.: *Science* 2009;326:817 (abstrakt, [doi:10.1126/science.1180660](https://doi.org/10.1126/science.1180660))
- Noël E a kol.: *Evol Lett* 2019 (abstrakt, [PMID 30788144](https://pubmed.ncbi.nlm.nih.gov/30788144/)) · Judd a kol.: *Genetics* 2026;234:iyag150 (abstrakt, [PMID 42289869](https://pubmed.ncbi.nlm.nih.gov/42289869/)) · Overall, Waxman: *J Hum Genet* 2020 (abstrakt, [PMID 32699346](https://pubmed.ncbi.nlm.nih.gov/32699346/))
- Clark, Perlman: *Heredity* 2026 (abstrakt, [PMID 42120601](https://pubmed.ncbi.nlm.nih.gov/42120601/)) · Camacho JPM: *Chromosome Res* 2022 (abstrakt, [PMID 35657532](https://pubmed.ncbi.nlm.nih.gov/35657532/)) · Bauer H a kol. 2012 (abstrakt, [PMID 22438820](https://pubmed.ncbi.nlm.nih.gov/22438820/)) · Manser A a kol. 2011 (abstrakt, [PMID 21884047](https://pubmed.ncbi.nlm.nih.gov/21884047/))
- Rivas MA a kol.: *PLoS Genet* 2018 (abstrakt, [PMID 29795570](https://pubmed.ncbi.nlm.nih.gov/29795570/)) · Frisch A a kol. 2004 (abstrakt, [PMID 14727180](https://pubmed.ncbi.nlm.nih.gov/14727180/)) · Chakravarti A 1978 (abstrakt, [PMID 677122](https://pubmed.ncbi.nlm.nih.gov/677122/)) · Trotta L a kol.: *Eur J Hum Genet* 2016 (abstrakt, [PMID 27142677](https://pubmed.ncbi.nlm.nih.gov/27142677/)) · Peltonen L a kol. 1995 (abstrakt, [PMID 9072044](https://pubmed.ncbi.nlm.nih.gov/9072044/))
- Pires a kol.: *Blood Cells Mol Dis* 2025 (abstrakt, [PMID 40782493](https://pubmed.ncbi.nlm.nih.gov/40782493/)) · Hamilton a kol. 2026 (abstrakt, [PMID 42226152](https://pubmed.ncbi.nlm.nih.gov/42226152/)) · Yamti a kol.: *Acta Trop* 2025 (abstrakt, [PMID 41290096](https://pubmed.ncbi.nlm.nih.gov/41290096/)) · Lopera-Mesa TM a kol.: *Lancet Haematol* 2015 (abstrakt, [PMID 26687956](https://pubmed.ncbi.nlm.nih.gov/26687956/)) · Mpimbaza A a kol. 2018 (abstrakt, [PMID 30222732](https://pubmed.ncbi.nlm.nih.gov/30222732/)) · Aluoch JR: *Trop Med Int Health* 1997 (abstrakt, [PMID 9236824](https://pubmed.ncbi.nlm.nih.gov/9236824/))
- Opi DH a kol.: *EBioMedicine* 2014 (abstrakt, [PMID 25893206](https://pubmed.ncbi.nlm.nih.gov/25893206/)) · Roth EF a kol.: *PNAS* 1983 (abstrakt, [PMID 6337374](https://pubmed.ncbi.nlm.nih.gov/6337374/)) · Pier GB a kol.: *Nature* 1998;393:79-82 (abstrakt, [PMID 9590693](https://pubmed.ncbi.nlm.nih.gov/9590693/)) · Wang Y, Lipton SA: *J Neurochem* 2026;170:e70365 (abstrakt, [PMID 41635116](https://pubmed.ncbi.nlm.nih.gov/41635116/))
- Zhang QS, Goudet J, Weir BS: *Heredity* 2022;128:1-10 (abstrakt, [PMID 34824382](https://pubmed.ncbi.nlm.nih.gov/34824382/)) · Pilon B a kol.: *Animals* 2021;11:3105 (abstrakt, [PMID 34827837](https://pubmed.ncbi.nlm.nih.gov/34827837/)) · Henn IW a kol.: *PLoS One* 2019;14:e0214946 (abstrakt, [PMID 30973902](https://pubmed.ncbi.nlm.nih.gov/30973902/)) · Rachagani S a kol.: *BMC Genet* 2006;7:31 (abstrakt, [PMID 16725039](https://pubmed.ncbi.nlm.nih.gov/16725039/)) · van der Hout S a kol.: *Eur J Hum Genet* 2023;31:1317 (abstrakt, [PMID 37280360](https://pubmed.ncbi.nlm.nih.gov/37280360/))
- Kingdom R, Wright CF: *Front Genet* 2022;13:920390 (abstrakt, [PMID 35983412](https://pubmed.ncbi.nlm.nih.gov/35983412/)) · Savarese G a kol.: *Fetal Diagn Ther* 2026 (abstrakt, [PMID 42435360](https://pubmed.ncbi.nlm.nih.gov/42435360/)) · Collins MD, Scott WJ: *Arch Toxicol* 2025;99:1643 (abstrakt, [PMID 40198353](https://pubmed.ncbi.nlm.nih.gov/40198353/)) · Mansour S a kol.: *J Hand Surg Eur Vol* 2019;44:96 (abstrakt, [PMID 30253685](https://pubmed.ncbi.nlm.nih.gov/30253685/))
- Luo J a kol.: *Curr Biol* 2024;34:1309 (abstrakt, [PMID 38471505](https://pubmed.ncbi.nlm.nih.gov/38471505/)) · Gimond C a kol.: *PLoS One* 2025;20:e0336162 (abstrakt, [PMID 41202014](https://pubmed.ncbi.nlm.nih.gov/41202014/)) · Lindholm AK a kol.: *Trends Ecol Evol* 2016;31:315 (abstrakt, [PMID 26920473](https://pubmed.ncbi.nlm.nih.gov/26920473/)) · Courret C a kol.: *Curr Opin Insect Sci* 2026;73:101452 (abstrakt, [PMID 41106809](https://pubmed.ncbi.nlm.nih.gov/41106809/))
- Ndila CM a kol.: *Lancet Haematol* 2018;5:e333 (abstrakt, [PMID 30033078](https://pubmed.ncbi.nlm.nih.gov/30033078/)) · Williams TN a kol.: *Nat Genet* 2005;37:1253 (abstrakt, [PMID 16227994](https://pubmed.ncbi.nlm.nih.gov/16227994/)) · Veenemans J a kol.: *J Infect Dis* 2008;198:401 (abstrakt, [PMID 18582194](https://pubmed.ncbi.nlm.nih.gov/18582194/)) · Kwiatkowski DP: *Am J Hum Genet* 2005;77:171 (abstrakt, [PMID 16001361](https://pubmed.ncbi.nlm.nih.gov/16001361/)) · van de Vosse E a kol.: *Hum Genet* 2005;118:138-140 (abstrakt, [PMID 16078047](https://pubmed.ncbi.nlm.nih.gov/16078047/))
- Baroni D: *Int J Mol Sci* 2025;26:6708 (abstrakt, [PMID 40724963](https://pubmed.ncbi.nlm.nih.gov/40724963/)) · Pullan: *Ann Clin Biochem* 2013;50:267 (abstrakt, [PMID 23605131](https://pubmed.ncbi.nlm.nih.gov/23605131/))

**Obrázky**

Schémy 32.1–32.4 sú vlastné (CC BY-NC-SA 4.0), vypočítané alebo zostavené z faktov kapitoly; súhrn je v registri `ZDROJE-OBRAZKOV.md`.

Obr. 32.5: James Gathany (CDC) · Wikimedia Commons · voľné dielo (PD-USGov-HHS-CDC).
