---
num: 31
title: Rodokmene a koeficient inbrídingu
part: Dedičnosť znakov
crumb: Rodokmene
eyebrow: Dedičnosť znakov · rodokmeň, riziko a príbuzenstvo
standfirst: Kapitola stojí na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah medzi dedičnosťou a dôkazom – u človeka sa nedá krížiť, a tak sa typ dedičnosti a riziko pre dieťa čítajú z rodokmeňa. Kapitola ide v poradí práce genetika s rodinou: zapísať ju, určiť z nej typ dedičnosti, odhaliť, čo obraz skresľuje, vypočítať riziko; nakoniec osobitný prípad príbuzných rodičov a ich koeficienty.
deps: [→ 26.8 Riziko ako počet](26_mendelizmus#sec-26-8) · [→ 26.9 Jedna alebo dve kópie](26_mendelizmus#sec-26-9) · [→ 30.5 Gén na X alebo Y](30_dedicnost_pohlavie#sec-30-5)
next: [→ 32 Populačná genetika](32_populacna_genetika)
reviewed: —
stupen: A
rozsah_dovod: pokrytie podkladu – riešený rodokmeň, tabuľka príkladov chorôb a revízia Y-viazaného znaku
---

## 31.1 Východisko a mapa
<!-- rozsah: 135 -->

Pri hrachu sa typ dedičnosti zistí krížením stoviek rastlín ([→ 26.3 Mendelove pravidlá](26_mendelizmus#sec-26-3)); u človeka sa krížiť nedá a rodiny majú málo detí. Náhradou je **genealogická metóda**: zostaví sa **rodokmeň** (angl. *pedigree*) – kresba príbuzných s vyznačením, kto znak má – a z ciest, ktorými sa znak šíri, sa usúdi, kde gén leží a ako sa prejavuje. Obraz rodokmeňa určujú dve vlastnosti génu: či sedí na autozóme, na X, na Y alebo v mitochondriovej DNA a či znak vystúpi už pri jednej kópii alely, alebo až pri dvoch.

> [!JADRO]
> Rodokmeň = náhrada kríženia. Zapísať → určiť typ (chromozóm × dominancia) → odhaliť skreslenia → vypočítať riziko; príbuzní rodičia → koeficient inbrídingu.

Kritériom delenia kapitoly je krok práce s rodinou:

```cols
**Zapísať** – značky ([→ 31.2](#sec-31-2)).

---

**Prečítať** – typ ([→ 31.3](#sec-31-3)) a skreslenia ([→ 31.4](#sec-31-4)).

---

**Vypočítať** – riziko a jeho prepočet ([→ 31.5](#sec-31-5), [→ 31.6](#sec-31-6)).

---

**Príbuzní rodičia** – r a F ([→ 31.7](#sec-31-7)).
```

## 31.2 Zápis rodokmeňa: symboly a pravidlá
<!-- rozsah: 345 -->

Aby rodokmeň prečítal ktokoľvek, kreslí sa značkami americkej spoločnosti genetických poradcov (NSGC; 1995, aktualizácie 2008 a 2022). Značky sa delia podľa toho, čo zapisujú: osobu, vzťah medzi osobami a miesto osoby v rodine (Obr. 31.1).

> [!JADRO]
> Symbol = osoba: tvar = pohlavie, výplň = stav. Čiary = vzťahy. Rad = generácia (rímske číslo), poradie zľava = vek (arabské číslo). Šípka = proband. Legenda vždy.

### 31.2.1 Osoba: tvar a výplň

Tvar hovorí o pohlaví, výplň o tom, čo osoba nesie. Štvorec je muž, kruh žena, kosoštvorec neznáme pohlavie. Plný symbol má osoba so znakom – **postihnutá**. Polovičná výplň je v učebniciach heterozygot (rodič dieťaťa s AR chorobou); norma NSGC, a s ňou aj táto kniha, kreslí **nositeľa**, ktorý neochorie, bodkou v strede, tradične napríklad nositeľku X-viazanej recesívnej choroby. Šikmá čiara cez symbol znamená smrť. Tehotenstvo nesie písmeno P, samovoľný potrat je trojuholník, umelé prerušenie prečiarknutý trojuholník, mŕtvonarodené dieťa prečiarknutý symbol so skratkou SB. Pri predčasnom pôrode sa pod symbol pripíše týždeň tehotenstva.

### 31.2.2 Vzťahy: čiary

Čiara ukazuje, kto s kým má deti a kto je čie dieťa. Partnerov spája vodorovná čiara, **dvojitá**, ak sú pokrvní príbuzní; dve šikmé čiarky cez ňu znamenajú koniec vzťahu. Od páru vedie zvislá čiara k súrodeneckej a z nej visia deti zľava od najstaršieho. Dvojčatá vychádzajú z jedného bodu, jednovaječné spája navyše priečka. Pár bez detí má zvislú čiaru s priečkou, dvojitá priečka znamená neplodnosť.

### 31.2.3 Miesto v rodine: generácie a proband

Poloha symbolu dáva každému adresu: generácia leží v jednom rade, rady sa neprekrývajú a číslujú sa rímskymi číslicami zhora, osoby arabskými zľava (III-2). Vodorovne sa preto rodokmeň číta po príbuzných jednej generácie (súrodenci, bratranci), zvislo po línii od predkov k potomkom. **Proband** je postihnutý, kvôli ktorému rodina prišla ku genetikovi, a má šípku s písmenom P; kto prišiel po radu bez choroby (konzultand), má šípku bez P. Pod symbol patrí vek, vek na začiatku choroby a príčina smrti, pod rodokmeň legenda. Čím viac generácií rodokmeň zachytí, tým menej typov dedičnosti mu vyhovuje – skús nakresliť tri generácie vlastnej rodiny.

![Obr. 31.1 — Značky rodokmeňa podľa toho, čo zapisujú: osobu, vzťah, tehotenstvo. Tvar = pohlavie, výplň = stav, čiara = vzťah.](fig/fig-rodokmen-symboly.svg)

> [!IMPORTANT]
> **[R] Revízia — štvorec a kruh**
> Kedysi tvar symbolu znamenal pohlavie. Revízia NSGC z roku 2022 doplnila, ako zapísať pohlavie a rodovú identitu, aby sa nezamieňali; ostatné značky platia ďalej. Pre výpočet rizika rozhodujú pohlavné chromozómy osoby, lebo podľa nich sa dedí gén na X a Y.

## 31.3 Typ dedičnosti: vylučovanie
<!-- rozsah: 500 -->

Typ dedičnosti sa z rodokmeňa neurčí jedným pohľadom, ale vylučovaním: tri otázky, každá podľa jedného mechanizmu, a typ, ktorému odporuje čo i len jeden pár rodič – dieťa, vypadne (Obr. 31.2). Mechanizmy sú doma inde: dominancia v [→ 26.9 Jedna alebo dve kópie](26_mendelizmus#sec-26-9), gén na X a Y v [→ 30.5 Gén na X](30_dedicnost_pohlavie#sec-30-5), mitochondrie v [→ 11.6 Po matke](11_mitochondrie#sec-11-6).

> [!JADRO]
> Chorý so zdravými rodičmi → recesívna. Otec → syn → nie X. Chorý otec → všetky dcéry, žiadny syn → XD. Len muži, otec → synovia → Y. Len po matke → mitochondrie.

### 31.3.1 Má chorý zdravých rodičov?

Prvá otázka triedi podľa dominancie. Pri dominantnej dedičnosti stačí jedna alela, a tak každý chorý má chorého rodiča, choroba je v každej generácii a zdravý člen rodiny ju nedá ďalej. Pri recesívnej sú rodičia chorého zvyčajne zdraví heterozygoti a choroba generácie „preskakuje“. Choré dieťa zdravých rodičov preto dominantnú dedičnosť vylúči – s výhradami z [→ 31.4](#sec-31-4).

### 31.3.2 Prejde znak z otca na syna?

Druhá otázka triedi podľa chromozómu: syn dostane od otca Y, nikdy X, takže znak, ktorý prešiel z otca na syna, na X neleží. Pri dominantnom obraze teda prenos otec → syn znamená **autozómovo dominantnú (AD)** dedičnosť; chorý otec so všetkými dcérami chorými a synmi zdravými svedčí o **X-viazanej dominantnej (XD)** dedičnosti (staršie gonozómovo dominantnej), pri ktorej je chorých viac žien ako mužov. Pri recesívnom obraze chorá dcéra zdravého otca vylúči **X-viazanú recesívnu (XR)** (staršie gonozómovo recesívnu) – otec by jej dal zmenený X a sám by bol chorý – a ostáva **autozómovo recesívna (AR)**. Pri XR sú chorí takmer len muži a alelu nesú ich zdravé matky a sestry. Nositeľka môže mať ľahký prejav, lebo v časti jej buniek je vypnutý X so zdravou alelou ([→ 30.3 Dávka](30_dedicnost_pohlavie#sec-30-3)).

### 31.3.3 Ide znak len jednou líniou?

Tretia otázka zachytí dva typy mimo mendelovských pravidiel. Gén na Y má len muž a dá ho všetkým synom, žiadnej dcére. Príkladom sú delécie AZF na Y: neplodný muž ich väčšinou nemá po rodičoch, pri ICSI ich však dostanú všetci jeho synovia ([→ 30.5.3](30_dedicnost_pohlavie#sub-30-5-3)). Mitochondrie dáva dieťaťu len vajíčko: chorá matka môže mať chorých synov aj dcéry, chorý otec chorobu prakticky nedá nikomu; prečo deti tej istej matky ochorejú rôzne ťažko, vysvetľuje [→ 11.7 Prah](11_mitochondrie#sec-11-7).

> [!MORF]
> **Čo uvidíš:** AD – stĺpec chorých cez generácie. AR – chorí súrodenci pod zdravými rodičmi, často dvojitá čiara. XR – chorí muži cez zdravé ženy. XD – chorý otec, choré všetky dcéry. Mitochondriálna – len cez ženy.

| Typ | Kto ochorie | Otec → syn | Riziko pre dieťa |
| --- | --- | --- | --- |
| AD | obe pohlavia, každá generácia | áno | 1/2 (chorý × zdravý) |
| AR | obe pohlavia, zdraví rodičia | nerozhoduje | 1/4 (nositeľ × nositeľ) |
| XR | takmer len muži | nikdy | syn nositeľky chorý 1/2 |
| XD | viac žien | nikdy | chorý otec: všetky dcéry, žiadny syn; heterozygotná žena: 1/2 detí oboch pohlaví ([→ 30.5.2](30_dedicnost_pohlavie#sub-30-5-2)) |
| Y | len muži | vždy | všetci synovia |
| mitochondriálna | obe pohlavia, od matky | nikdy | každé dieťa chorej, prejav podľa podielu |

> [!KVANT]
> **Zadanie (rodokmeň → tri otázky → genotypy):** V generácii I sú všetci zdraví. Zdraví rodičia II-1 a II-2 sú pokrvní príbuzní (dvojitá čiara), ich dcéra III-1 je chorá, syn III-2 zdravý. Aký je typ dedičnosti a aké sú genotypy?
> **Postup:** 1. Chorá dcéra zdravých rodičov (otázka 31.3.1) → dominantná dedičnosť vypadne. 2. Chorá dcéra zdravého otca (31.3.2) → XR vypadne; Y vypadne, lebo chorá je žena (31.3.3) → ostáva AR. 3. Genotypy: III-1 aa; II-1 a II-2 obligátni nositelia Aa; III-2 AA alebo Aa.
> **Výsledok:** AR; III-1 aa, II-1 a II-2 Aa, III-2 nositeľ s pravdepodobnosťou 2/3 ([→ 31.5](#sec-31-5)).
> **Prečo to tak vychádza:** každý pár rodič – dieťa vylúči typy, ktorým odporuje; dvojitá čiara AR podporí, lebo príbuzní rodičia mohli dostať tú istú alelu od spoločného predka ([→ 31.7](#sec-31-7)).

Typ je vlastnosťou génu, nie orgánu. Tabuľka radí príklady podľa typu a uvádza, čo robí bielkovina génu: nadmerne aktívny receptor sa prejaví už pri jednej kópii, chýbajúci kanál či oprava DNA až pri dvoch ([→ 26.9](26_mendelizmus#sec-26-9)).

| Typ | Príklad | Gén a čo robí jeho bielkovina |
| --- | --- | --- |
| AD | achondroplázia | *FGFR3* – nadmerne aktívny receptor naruší rast kostí ([→ 35.4](35_genove_mutacie#sec-35-4)) |
| AD | Huntingtonova choroba | *HTT* (huntingtín) – expanzia repetície CAG ([→ 35.6](35_genove_mutacie#sec-35-6)) |
| AD | brachydaktýlia typu A1, synpolydaktýlia (spojené a nadpočetné prsty) | najčastejší typ synpolydaktýlie: *HOXD13* |
| AR | cystická fibróza | *CFTR* – chloridový kanál |
| AR | okulokutánny albinizmus, xeroderma pigmentosum | pri xeroderma pigmentosum gény opravy DNA – poškodenie po UV ostane neopravené ([→ 36.7](36_reparacia#sec-36-7)) |
| XR | hemofília A a B, Duchennova dystrofia | hemofília B *F9*; Duchennova dystrofia *DMD* – dystrofín ([→ 30.6](30_dedicnost_pohlavie#sec-30-6)) |
| Y | neplodnosť muža pri deléciách AZF | oblasť AZF potrebná na tvorbu spermií ([→ 30.5.3](30_dedicnost_pohlavie#sub-30-5-3)) |

![Obr. 31.2 — Rozhodovanie o type dedičnosti tromi otázkami. Každá vetva vylúči typy, ktorým odporuje jeden pár rodič – dieťa.](fig/fig-rodokmen-typ.svg)

> [!POZOR]
> **Farbosleposť nie je jeden typ.** Červeno-zelená je X-viazaná, modro-žltá AD, úplná (achromatopsia) AR.

> [!POZOR]
> **Rodokmeň často vyhovuje viacerým typom.** Dvaja chorí bratia zdravých rodičov sedia na AR aj XR; riziko sa vypočíta pre oba, alebo rozhodne DNA ([→ 31.6](#sec-31-6)).

> [!IMPORTANT]
> **[R] Revízia — ochlpenie ušnice nie je doložený Y-viazaný znak**
> Staršie a aj niektoré dnešné učebnice uvádzajú ochlpenie ušnice ako príklad holandrickej (Y-viazanej) dedičnosti. Muži s ochlpením však majú rovnaké spektrum haploskupín chromozómu Y ako kontrolní muži z toho istého kraja, takže Y-viazanosť sa nepotvrdila. Kritérium ostáva: len muži, od otca všetci synovia.

## 31.4 Čo obraz rodokmeňa skreslí
<!-- rozsah: 280 -->

Kritériá z [→ 31.3](#sec-31-3) platia pre ideálnu rodinu; skutočnú od nich odchýlia dva zdroje: biológia génu mení, kto ochorie, údaje menia, čo genetik vidí.

> [!JADRO]
> Biológia: neúplná penetrancia, expresivita, nová mutácia, mozaicizmus, fenokópia. Údaje: malá rodina, chybné informácie, nepravé otcovstvo, výber rodín cez chorého.

### 31.4.1 Biológia génu

Prvý zdroj mení vzťah genotypu a fenotypu ([→ 26.7 Penetrancia a expresivita](26_mendelizmus#sec-26-7)):

- **Neúplná penetrancia** – nie každý nositeľ variantu ochorie; nositeľ bez prejavu vyzerá zdravý a aj pri AD „preskočí“ generácia, ako pri synpolydaktýlii. **Variabilná expresivita** – ten istý variant dá rôzne ťažký prejav a ľahko postihnutého člena rodina prehliadne. Expresivita sa hodnotí len u toho, kto znak má; nulový prejav je nepenetrancia.
- **Nová mutácia** – chorý s AD chorobou nemá chorých predkov. Asi 80 % ľudí s achondropláziou má rodičov priemernej výšky; pri neurofibromatóze typu 1 je z novej mutácie asi polovica chorých ([→ 14.6 Receptor je enzým](14_signalizacia#sec-14-6)).
- **Germinálny mozaicizmus** – zdravý rodič nesie mutáciu len v časti zárodočných buniek, a tak sa „nová“ mutácia zopakuje u súrodenca ([→ 41.3.2 Po oplodnení: mozaika](41_aneuploidie#sub-41-3-2)).
- **Fenokópia a heterogenita** – podobný obraz môže mať negenetická príčina, napríklad spoločné prostredie rodiny (fenokópia), alebo iný gén (heterogenita – rôzny gén pri rovnakom obraze).

### 31.4.2 Údaje

Druhý zdroj mení, ktorú rodinu a koho v nej genetik uvidí:

- **Malá rodina** – dvaja nositelia AR s dvoma deťmi nemajú choré dieťa s pravdepodobnosťou (3/4)² = 9/16; viac ako polovica takých rodín znak neukáže.
- **Chybné informácie** – príbuzní nepoznajú diagnózy predkov alebo rôzne choroby zlúčia (informačný šum).
- **Nepravé otcovstvo** – biologický otec nie je muž zapísaný v rodokmeni; vo švédskej celoštátnej kohorte išlo o 1,7 % detí, v posledných ročníkoch asi o 1 %.
- **Výber rodín** (angl. *ascertainment*) – ku genetikovi príde rodina, v ktorej sa chorý narodil. Pri úplnom výbere sa zaradia všetky rodiny s aspoň jedným chorým dieťaťom; rodiny dvoch nositeľov bez chorého chýbajú, preto podiel chorých súrodencov vyjde nad 1/4 – pri dvoch deťoch 4/7 (vrátane probanda). Pri neúplnom výbere sa rodina nájde len s istou pravdepodobnosťou, zvyčajne cez jedno choré dieťa (probanda), a skreslenie závisí od tejto pravdepodobnosti. Pri odhade štiepneho pomeru sa oba spôsoby korigujú, napríklad vyradením probandov z počtu.

## 31.5 Výpočet rizika
<!-- rozsah: 390 -->

Riziko pre dieťa je súčin pravdepodobností pozdĺž línie, ktorou by alela musela prejsť – od predka so známym genotypom cez každé odovzdanie až k dieťaťu ([→ 26.8 Riziko ako počet](26_mendelizmus#sec-26-8)). Články línie sa delia podľa toho, ako isto poznáme ich genotyp.

> [!JADRO]
> Riziko = súčin po línii. Obligátny nositeľ = 1; zdravý súrodenec chorého (AR) = 2/3; partner z populácie = 2pq; každé odovzdanie = 1/2; nový údaj → Bayes.

```chain
istý genotyp predka → × 1/2 za každé odovzdanie → nositeľstvo rodiča → × nositeľstvo partnera → × 1/4 pri AR → **riziko pre dieťa**
```

- **Istý genotyp** – rodičia dieťaťa s AR chorobou sú **obligátni nositelia**, dcéra muža s XR chorobou obligátna nositeľka (dostala jeho X). Z kríženia: heterozygot so zdravým homozygotom má polovicu detí heterozygotných, dvaja heterozygoti majú štvrtinu detí aa. Pri AR má chorý (aa) s nositeľom polovicu detí chorých a polovicu nositeľov; pri AD dá chorý homozygot (AA) zmenenú alelu každému dieťaťu.
- **Pravdepodobný genotyp** – zdravý súrodenec chorého s AR chorobou je nositeľ s **2/3**, nie 1/2: z možností AA : Aa : aa = 1 : 2 : 1 vypadne aa.
- **Genotyp z populácie** – partner bez rodinnej anamnézy je nositeľ s 2pq z Hardyho–Weinbergovej rovnováhy ([→ 32.3 Hardyho–Weinbergov zákon](32_populacna_genetika#sec-32-3)); výskyt chorých = q².
- **Podmienený genotyp** – zdravé deti či výsledok vyšetrenia ho zmenia; prepočet robí **Bayesova analýza** ([→ 31.6](#sec-31-6)).

> [!KVANT]
> **Zadanie:** Zdravý muž má brata s AR chorobou, ktorú má 1 z 10 000 ľudí. Partnerka z tej istej populácie nemá chorých príbuzných. Aké je riziko pre ich dieťa?
> **Postup:** 1. Rodičia brata sú obligátni nositelia. 2. Muž je zdravý → nositeľ s 2/3. 3. q² = 1/10 000 → q = 0,01; 2pq = 2 × 0,99 × 0,01 ≈ 1/50. 4. Dieťa aa: 2/3 × 1/50 × 1/4 = 1/300.
> **Výsledok:** asi 0,33 %, približne 33-krát viac ako 1 : 10 000.
> **Prečo to tak vychádza:** najmenším činiteľom je nositeľstvo partnerky; keby bola partnerka sesternicou muža, jej nositeľstvo by bolo oveľa pravdepodobnejšie ([→ 31.7](#sec-31-7)).

> [!KVANT]
> **Zadanie:** Brat matky ženy (jej ujo) mal hemofíliu; babička a matka sú zdravé. Aké je riziko pre syna ženy? A aké, keď má matka okrem ženy dvoch zdravých synov?
> **Postup:** 1. Babička má chorého syna; ak nepredpokladáme novú mutáciu, je nositeľka s istotou. 2. Matka, jej dcéra, je nositeľka s 1/2. 3. Žena dostane zmenený X od matky s pravdepodobnosťou 1/2, nositeľka je teda s 1/4; jej syn je chorý s 1/8. 4. Dvaja zdraví synovia matky majú pravdepodobnosť 1/4, ak je nositeľka, a 1, ak nie je: 1/2 × 1/4 = 1/8 proti 1/2 × 1 = 1/2, matka je teda nositeľka s (1/8) / (1/8 + 1/2) = 1/5; žena s 1/10 a jej syn má riziko 1/20.
> **Výsledok:** bez údaja o bratoch ženy 1/8; po dvoch zdravých bratoch 1/20.
> **Prečo to tak vychádza:** každý zdravý syn matky posunie pomer hypotéz dvakrát k „nie je nositeľka“ a nižšie nositeľstvo matky sa prenesie na ženu aj jej syna.

## 31.6 Slučka: hypotéza, údaj, prepočet
<!-- rozsah: 125 -->

Rozbor rodokmeňa nie je jednorazový výpočet, ale kruh (⟳, Obr. 31.3): hypotéza o type dedičnosti predpovie genotypy a riziká, nový údaj – ďalší člen rodiny, zdravé dieťa, nález – ju potvrdí alebo vylúči a pravdepodobnosti sa prepočítajú.

> [!JADRO]
> Hypotéza → predpoveď → údaj → prepočet ⟳. Bod zvratu: variant nájdený u chorého – nositeľstvo príbuzných sa už neodhaduje, ale vyšetrí.

![Obr. 31.3 — Kruh rozboru rodokmeňa a jeho bod zvratu. Vpravo prepočet nositeľstva po dvoch zdravých synoch z príkladu v 31.5.](fig/fig-kruh-rodokmen.svg)

Bayesov prepočet má tri kroky: apriórna pravdepodobnosť (angl. *prior*; matka z 31.5: 1/2) sa vynásobí pravdepodobnosťou údaja pri každej hypotéze (dvaja zdraví synovia: 1/4 pri nositeľke, 1 pri nenositeľke), vzniknú spoločné pravdepodobnosti 1/8 : 1/2 a ich normovanie na súčet 1 dá 1/5 ([→ 31.5](#sec-31-5)).

**Bod zvratu =** príčinný variant nájdený u chorého: nositeľstvo príbuzných sa odvtedy neodhaduje z línie, ale vyšetrí – pravdepodobnosť sa zmení na áno alebo nie. **Čo sa stane, keď kruh nič nezastaví:** riziko ostáva odhadom, ktorý stojí na správnosti rodokmeňa – nepravé otcovstvo alebo nová mutácia ho celé zmenia ([→ 31.4](#sec-31-4)).

> [!LAB]
> Variant sa najprv nájde u chorého, potom sa ten istý hľadá u príbuzných; výsledok nahradí pravdepodobnosť z línie.

## 31.7 Príbuzní rodičia: koeficient príbuznosti a inbrídingu
<!-- rozsah: 530 -->

**Inbríding** (príbuzenské kríženie) je potomstvo jedincov so spoločným predkom; u človeka sa za **príbuzenské (konsangvinné) manželstvo** berie vzťah bratrancov druhého stupňa alebo bližší (F dieťaťa ≥ 1/64, [→ 31.7.2](#sub-31-7-2)). Kritériom delenia je, čo sa meria: príbuznosť dvoch osôb, alebo homozygotnosť ich dieťaťa.

> [!JADRO]
> Spoločný predok → dve kópie tej istej alely. r = podiel alel, ktoré majú dve osoby zhodné pôvodom; F = pravdepodobnosť, že dieťa má na lokuse obe. F = Σ(1/2)ⁿ; r rodičov = 2F dieťaťa.

### 31.7.1 Zhodné kópie: r a F

Oba koeficienty merajú to isté – kópie jednej alely predka –, raz u dvoch osôb, raz u jednej.

> [!MECH]
> Alela predka sa môže skopírovať do dvoch vetiev rodiny a u ich spoločného potomka sa stretnúť; obe kópie sú **zhodné pôvodom** (angl. *identical by descent*). **Koeficient príbuznosti (r)** je podiel alel, ktoré majú dve osoby takto zhodné (súrodenci 1/2). **Koeficient inbrídingu (F)** je pravdepodobnosť, že dieťa má na lokuse obe alely zhodné pôvodom, čiže podiel lokusov, na ktorých je takto homozygotné. Alelu, ktorú dieťa dostane od jedného rodiča, má druhý rodič v zhodnej kópii s pravdepodobnosťou r a dieťaťu ju odovzdá s pravdepodobnosťou 1/2; preto F = r/2, čiže r = 2F.

### 31.7.2 Výpočet cez slučky

Cesta od jedného rodiča hore k spoločnému predkovi a dole k druhému rodičovi je **slučka**. Pri každom odovzdaní ide alela ďalej s pravdepodobnosťou 1/2, a tak slučka s n osobami (oba rodičia, predok a všetci medzi nimi, nie dieťa) prispeje (1/2)ⁿ. Každý spoločný predok uzatvára vlastnú slučku a príspevky sa sčítajú: **F = Σ (1/2)ⁿ**; inbrédny predok prispeje ešte krát (1 + F predka). Bratranec a sesternica majú dvoch spoločných predkov, slučky po piatich osobách, preto F = 2 × 1/32 = **1/16** – dieťa je homozygotné zhodným pôvodom asi na 6 % lokusov (Obr. 31.4).

![Obr. 31.4 — Koeficient inbrídingu dieťaťa bratranca a sesternice. Každý spoločný predok uzatvára jednu slučku s piatimi osobami.](fig/fig-inbriding-bratranci.svg)

> [!POZOR]
> **Osoby, nie čiary.** Čiar je v slučke o jednu menej ako osôb, preto zápis s generáciami pripočíta jednotku: (1/2)^(n₁ + n₂ + 1), n₁ a n₂ = generácie od rodičov k predkovi. Polosúrodenec (jeden spoločný rodič) má r = 1/4; nevlastný súrodenec bez spoločného rodiča r = 0 – nie je pokrvný príbuzný.

Riadky sú zoradené podľa klesajúcej F – čím viac osôb v slučke k spoločnému predkovi, tým menšia F.

| Vzťah rodičov dieťaťa | r | F dieťaťa |
| --- | --- | --- |
| jednovaječné dvojčatá | 1 | 1/2 (bez praktického významu) |
| rodič – dieťa | 1/2 | 1/4 |
| súrodenci, dvojvaječné dvojčatá | 1/2 | 1/4 |
| polosúrodenci | 1/4 | 1/8 |
| strýko – neter, teta – synovec | 1/4 | 1/8 |
| dvojití bratranci | 1/4 | 1/8 |
| bratranec – sesternica | 1/8 | 1/16 |
| muž – dcéra polosúrodenca | 1/8 | 1/16 |
| polobratranci | 1/16 | 1/32 |
| muž – dcéra bratranca | 1/16 | 1/32 |
| bratranci 2. stupňa | 1/32 | 1/64 |

### 31.7.3 Prečo pribúda recesívnych chorôb

Vzácnu alelu od spoločného predka môžu dieťaťu dať obaja príbuzní rodičia, kým náhodný partner ju takmer určite nemá. Pri koeficiente F je podiel homozygotov aa q² + Fpq (a AA p² + Fpq) a podiel heterozygotov klesne na 2pq(1 − F), teda o 2Fpq; príbuzenstvo preto zvýši riziko tým viac, čím je alela vzácnejšia.

> [!KVANT]
> **Zadanie:** Dieťa bratranca a sesternice (F = 1/16); AR alela s q = 0,01, inde 0,1. Koľkokrát je riziko aa vyššie ako u nepríbuzných?
> **Postup:** 1. q = 0,01: q² = 0,0001; Fpq = 1/16 × 0,99 × 0,01 ≈ 0,00062; spolu ≈ 0,00072. 2. q = 0,1: q² = 0,01; Fpq = 1/16 × 0,9 × 0,1 ≈ 0,0056; spolu ≈ 0,0156.
> **Výsledok:** pri vzácnej alele asi 7-krát, pri častej asi 1,6-krát.
> **Prečo to tak vychádza:** q² klesá so štvorcom frekvencie, Fpq len úmerne.

Príbuzenské manželstvá porušujú panmixiu ([→ 32.4](32_populacna_genetika#sec-32-4)), náhodné párenie, s ktorým ráta Hardyho–Weinbergov zákon ([→ 32.3](32_populacna_genetika#sec-32-3)). Pribudne homozygotov pre škodlivé, čiastočne recesívne varianty a klesne životaschopnosť potomstva – **inbrédna depresia**. Pri autogamii ubudne heterozygotov každou generáciou na polovicu; v uzavretej komunite sa rýchlo rozšíri recesívna mutácia zakladateľa ([→ 32.6 Náhoda: drift a efekt zakladateľa](32_populacna_genetika#sec-32-6)).

## 31.8 Klinika
<!-- rozsah: 230 -->

Rodokmeň je prvé vyšetrenie genetickej poradne: určí, koho a na čo vyšetriť a aké riziko povedať. Klinika sa delí podľa otázky, s ktorou rodina prichádza.

> [!JADRO]
> Príbuzní rodičia → viac AR chorôb. Dvaja AD rodičia → riziko homozygota. Izolovaný chorý → nová mutácia, AR alebo mozaicizmus. XR → riziko cez ženy.

> [!KLINIKA]
> **Príbuzný pár pred počatím.** Dieťa bratranca a sesternice má riziko vrodenej vady alebo vážnej choroby asi o 2–3 percentuálne body nad populačným pozadím 2–3 %, väčšinou pre AR choroby; vo vzorke z prenatálnej diagnostiky malo závažnú anomáliu 8,5 % detí bratrancov a 2,8 % detí nepríbuzných. Páry príbuzné ako bratranci druhého stupňa alebo bližšie a ich potomstvo tvoria asi 10,4 % svetovej populácie (údaj z roku 2010); podľa údaja z toho istého roku je v 31 z 50 štátov USA sobáš bratranca a sesternice zakázaný alebo trestný. Poradňa vezme rodinnú anamnézu a ponúkne vyšetrenie nositeľstva.

> [!KLINIKA]
> **Dvaja rodičia s achondropláziou.** Deti: 1/4 priemerný vzrast, 1/2 achondroplázia, 1/4 homozygot s veľmi krátkymi kosťami a nevyvinutým hrudníkom, ktorý väčšinou zomrie krátko po pôrode. Aj homozygot familiárnej hypercholesterolémie je ťažší ako heterozygot – bez liečby zomiera pred 20. rokom.

> [!KLINIKA]
> **Kráľovská choroba.** Hemofília potomkov kráľovnej Viktórie je učebnicový rodokmeň XR: chorí muži, alela ide ďalej cez zdravé dcéry-nositeľky. Objavila sa v kráľovských rodoch Anglicka, Španielska, Nemecka a Ruska; genotypovanie pozostatkov z ruskej vetvy rodu ju v roku 2009 určilo ako hemofíliu B – variant *F9* mení zostrih ([→ 30.6](30_dedicnost_pohlavie#sec-30-6)).

> [!KLINIKA]
> **Jediný chorý v rodine.** Od nálezu k príčine: nová AD mutácia, AR choroba dvoch nositeľov alebo mozaicizmus rodiča. Riziko pre súrodencov je pri AR 1/4, pri novej mutácii nízke, nie však nulové. Rozhodne DNA chorého a rodičov.

## 31.9 Súhrn a rýchle rozlíšenie
<!-- rozsah: 75 -->

Súhrn sleduje kroky z mapy v [→ 31.1](#sec-31-1).

| Krok | Otázka | Nástroj |
| --- | --- | --- |
| Zapísať | kto, s kým, v akom poradí | symboly NSGC, rímske a arabské čísla, šípka |
| Určiť typ | dominancia? chromozóm? jedna línia? | vylučovanie párov rodič – dieťa |
| Skreslenia | prečo obraz nesedí | penetrancia, nová mutácia, fenokópia |
| Riziko | aké je pre dieťa | súčin po línii, 2/3, 2pq, Bayes |
| Príbuzní rodičia | koľko pribudne homozygotov | F = Σ(1/2)ⁿ, r = 2F, q² + Fpq |

## 31.10 Otázky na zopakovanie

```quiz
? Prečo prenos choroby z otca na syna vylúči X-viazanú dedičnosť?
= Syn dostáva od otca chromozóm Y, nie X. Ak choroba prešla z otca na syna, jej gén neleží na X; pri dominantnom obraze ostáva AD. [→ 31.3](#sec-31-3) @ fig-rodokmen-typ
? Prečo je zdravá sestra chorého s AR chorobou nositeľkou s pravdepodobnosťou 2/3, a nie 1/2?
= Z možností AA : Aa : aa = 1 : 2 : 1 vypadne aa, lebo je zdravá. Z troch ostávajúcich rovnako pravdepodobných možností sú dve Aa. [→ 31.5](#sec-31-5)
? Prečo dvaja zdraví synovia znížia pravdepodobnosť, že žena je nositeľkou hemofílie?
= Nositeľka má dvoch zdravých synov len s pravdepodobnosťou 1/4, žena bez alely s istotou. Bayesov prepočet posunie 1/2 na 1/5. [→ 31.5](#sec-31-5) · [→ 31.6](#sec-31-6) @ fig-kruh-rodokmen
? Prečo má dieťa bratranca a sesternice F = 1/16, hoci jeho rodičia majú zhodných 1/8 alel?
= Alelu, ktorú dieťa dostane od jedného rodiča, má druhý rodič v zhodnej kópii s pravdepodobnosťou 1/8 a odovzdá ju s pravdepodobnosťou 1/2: F = r/2 = 1/16. Cez slučky: dvaja predkovia, každá slučka s piatimi osobami, 2 × 1/32. [→ 31.7](#sec-31-7) @ fig-inbriding-bratranci
? Prečo príbuzenstvo rodičov zvýši riziko vzácnej AR choroby viac ako častej?
= Riziko je q² + Fpq. Pri vzácnej alele je q² zanedbateľné a prevládne príspevok cez spoločného predka; pri častej je q² veľké samo. [→ 31.7](#sec-31-7)
? Prečo v rodinách nájdených cez chorého dieťa vyjde podiel chorých súrodencov nad 1/4?
= Rodiny dvoch nositeľov, ktorým sa chorý nenarodil, sa do výberu nedostanú. Pri dvoch deťoch je v nájdených rodinách chorých 4/7 detí (vrátane probanda). [→ 31.4](#sec-31-4)
? Prečo chorá matka s mitochondriálnou chorobou môže mať deti s rôzne ťažkým prejavom, kým chorý otec chorobu nedá ďalej?
= Mitochondrie dieťa dostane len z vajíčka; každé vajíčko nesie iný podiel zmenenej mtDNA a prejav závisí od prahu. [→ 11.7 Prah](11_mitochondrie#sec-11-7) · [→ 31.3](#sec-31-3)
? Prípad: rodičia priemernej výšky majú syna s achondropláziou. Je riziko pre ďalšie dieťa nulové?
= Väčšinou ide o novú mutáciu, preto je riziko nízke. Nulové nie je: rodič môže mať mutáciu v časti zárodočných buniek (germinálny mozaicizmus). [→ 31.4](#sec-31-4)
```

## 31.11 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Nickle T, Barrette-Ng I: *Online Open Genetics*. LibreTexts – kap. 5.02 Pedigree Analysis, 5.03 Inferring the Mode of Inheritance, 5.04 Sporadic and Non-Heritable Diseases, 5.05 Calculating Probabilities, 5.06 Population Genetics. [bio.libretexts.org](https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)/05%3A_Pedigrees_and_Populations)
- Angastiniotis M a kol.: *Prevention of Thalassaemias and Other Haemoglobin Disorders*, Vol. 1, 2. vyd. Nicosia: Thalassaemia International Federation, 2013 – oddiel 2.3. [NBK190485](https://www.ncbi.nlm.nih.gov/books/NBK190485/)

**Databázy, odporúčania a prehľady**

- MedlinePlus Genetics: [What are the different ways a genetic condition can be inherited?](https://medlineplus.gov/genetics/understanding/inheritance/inheritancepatterns/) · [What are reduced penetrance and variable expressivity?](https://medlineplus.gov/genetics/understanding/inheritance/penetranceexpressivity/)
- MedlinePlus Genetics – choroby: [Achondroplasia](https://medlineplus.gov/genetics/condition/achondroplasia/) · [Color vision deficiency](https://medlineplus.gov/genetics/condition/color-vision-deficiency/) · [Achromatopsia](https://medlineplus.gov/genetics/condition/achromatopsia/) · [Xeroderma pigmentosum](https://medlineplus.gov/genetics/condition/xeroderma-pigmentosum/) · [Oculocutaneous albinism](https://medlineplus.gov/genetics/condition/oculocutaneous-albinism/) · [Cystic fibrosis](https://medlineplus.gov/genetics/condition/cystic-fibrosis/) · [Huntington disease](https://medlineplus.gov/genetics/condition/huntington-disease/) · [Duchenne and Becker muscular dystrophy](https://medlineplus.gov/genetics/condition/duchenne-and-becker-muscular-dystrophy/) · [Y chromosome infertility](https://medlineplus.gov/genetics/condition/y-chromosome-infertility/)
- Legare JM, Modaff P: Achondroplasia. GeneReviews (NCBI Bookshelf). [PMID 20301331](https://pubmed.ncbi.nlm.nih.gov/20301331/) – abstrakt
- Bennett RL a kol.: Standardized human pedigree nomenclature: update and assessment of the recommendations of the National Society of Genetic Counselors. *J Genet Couns* 2008;17:424. [PMID 18792771](https://pubmed.ncbi.nlm.nih.gov/18792771/) – abstrakt
- Bennett RL a kol.: revízia nomenklatúry rodokmeňa so zreteľom na pohlavie a rod (NSGC). *J Genet Couns* 2022;31:1238. [PMID 36106433](https://pubmed.ncbi.nlm.nih.gov/36106433/) – abstrakt
- Hamamy H: Consanguineous marriages: preconception consultation in primary health care settings. *J Community Genet* 2012;3:185. [PMC3419292](https://pmc.ncbi.nlm.nih.gov/articles/PMC3419292/)
- Bittles AH, Black ML: Consanguinity, human evolution, and complex diseases. *PNAS* 2010;107 Suppl 1:1779. [PMC2868287](https://pmc.ncbi.nlm.nih.gov/articles/PMC2868287/)
- Ogino S, Wilson RB: Bayesian analysis and risk assessment in genetic counseling and testing. *J Mol Diagn* 2004;6:1. [PMID 14736820](https://pubmed.ncbi.nlm.nih.gov/14736820/) – abstrakt
- Yao YC, Tai JJ: Bias correction for segregation ratio estimation. *Biometrics* 2000;56:795. [PMID 10985218](https://pubmed.ncbi.nlm.nih.gov/10985218/) – abstrakt · Moreno LA, Murphy EA: *Am J Med Genet* 1981;8:305. [PMID 6972169](https://pubmed.ncbi.nlm.nih.gov/6972169/) – abstrakt · Goldstein AM a kol.: *Melanoma Res* 1993;3:15. [PMID 8471833](https://pubmed.ncbi.nlm.nih.gov/8471833/) – abstrakt
- Othman H, Saadat M: *J Biosoc Sci* 2009;41:685. [PMID 19433003](https://pubmed.ncbi.nlm.nih.gov/19433003/) – abstrakt
- Woods CG a kol.: *Am J Hum Genet* 2006;78:889. [PMID 16642444](https://pubmed.ncbi.nlm.nih.gov/16642444/) – abstrakt
- Becker R a kol.: *Prenat Diagn* 2015;35:81. [PMID 25174624](https://pubmed.ncbi.nlm.nih.gov/25174624/) – abstrakt
- Dahlén T a kol.: *J Intern Med* 2022;291:95. [PMID 34288189](https://pubmed.ncbi.nlm.nih.gov/34288189/) – abstrakt
- Rogaev EI a kol.: Genotype analysis identifies the cause of the „royal disease“. *Science* 2009;326:817. [PMID 19815722](https://pubmed.ncbi.nlm.nih.gov/19815722/) – abstrakt
- Martorell L a kol.: Advanced cell-based modeling of the royal disease: characterization of the mutated F9 mRNA. *J Thromb Haemost* 2017;15:2188. [PMID 28834196](https://pubmed.ncbi.nlm.nih.gov/28834196/) – abstrakt
- Killeen RB, Rokkam VR: Hemophilia B. StatPearls (NCBI Bookshelf). [PMID 32809627](https://pubmed.ncbi.nlm.nih.gov/32809627/) – abstrakt
- Lee a kol.: Molecular evidence for absence of Y-linkage of the Hairy Ears trait. *Eur J Hum Genet* 2004;12:1077. [PMID 15367914](https://pubmed.ncbi.nlm.nih.gov/15367914/) – abstrakt
- Singerline a kol.: *Am J Med Genet A* 2026. [PMID 41540951](https://pubmed.ncbi.nlm.nih.gov/41540951/) – abstrakt · Chen a kol.: *BMC Med Genomics* 2023. [PMID 37076826](https://pubmed.ncbi.nlm.nih.gov/37076826/) – abstrakt
- Alkhairy a kol.: *JACC Case Rep* 2025;30:104648. [PMID 40846360](https://pubmed.ncbi.nlm.nih.gov/40846360/) – abstrakt
- Johnson EC a kol.: *PLoS Genet* 2018;14:e1007556. [PMID 30052639](https://pubmed.ncbi.nlm.nih.gov/30052639/) – abstrakt · Kyriazis CC, Lohmueller KE: *PLoS Genet* 2024;20:e1011198. [PMID 39302992](https://pubmed.ncbi.nlm.nih.gov/39302992/) – abstrakt
- Khan H a kol.: HOXD12 a candidate gene for a novel form of synpolydactyly. *Bone* 2026;207:117842. [PMID 41786235](https://pubmed.ncbi.nlm.nih.gov/41786235/) – abstrakt; kandidát novej formy synpolydaktýlie · Rips a kol.: *Am J Med Genet A* 2025;197:e64130. [PMID 40444971](https://pubmed.ncbi.nlm.nih.gov/40444971/) – abstrakt (najčastejší typ synpolydaktýlie: *HOXD13*)
- Zeng F a kol.: Brachydactyly type A1 induced by a novel variant of in-frame insertion in the IHH gene. *Front Genet* 2022;13:814786. [PMID 35669189](https://pubmed.ncbi.nlm.nih.gov/35669189/) – abstrakt
- Shen a kol.: *Am J Case Rep* 2025. [PMID 40765127](https://pubmed.ncbi.nlm.nih.gov/40765127/) – abstrakt · George a kol.: WAGR syndrome. GeneReviews. [PMID 41818601](https://pubmed.ncbi.nlm.nih.gov/41818601/) – abstrakt

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
