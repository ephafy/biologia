---
num: 20
title: Biologická variabilita a štatistika
part: Bunka
crumb: Variabilita a štatistika
eyebrow: Bunka · čísla o živom
standfirst: Na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah patrí táto kapitola k dôkazu. Vysvetľuje, prečo sa zdraví ľudia líšia a kedy rozdiel niečo znamená. Ide podľa toho, koho sa číslo týka: najprv jedného človeka, potom výberu ľudí, napokon porovnania skupín. Na konci stoja omyly, ktoré urobí aj správne vypočítaný test.
deps: [→ 18.4 Nová kombinácia](18_meioza_gametogeneza#sec-18-4) · [→ 2.6 Krvný náter a meranie buniek](02_mikroskopia_preparaty#sec-2-6)
next: [→ 21 Replikácia DNA](21_replikacia)
reviewed: —
stupen: B
rozsah_dovod: po audite úplnosti pribudli pásma P a presnosti odhadu, variačný koeficient, jednovýberový test, čítanie Q–Q grafu, rozdelenia testov a R², bez ktorých sa výsledok v článku nedá prečítať; audit snímok 23. 12.: tabuľka kritických t, porovnanie dvojíc po ANOVA, párový Wilcoxonov test, tepelná mapa
---

## 20.1 Tri otázky nad jedným číslom
<!-- rozsah: 53 -->

Laboratórium hlási sodík 146 mmol/l. Podľa porovnania vznikajú tri otázky ([Obr. 20.1](#fig-statistika-mapa)):

- **Je to ešte norma?** Človek oproti zdravej populácii.
- **Ako presne poznáme priemer?** Zmeraní ľudia oproti všetkým ostatným.
- **Je rozdiel skutočný?** Skupina oproti skupine alebo očakávaniu.

> [!JADRO]
> S čím číslo porovnáš → **norma**, **presnosť**, alebo **rozdiel**.

![Obr. 20.1 — Mapa kapitoly: hore príčina rozdielov, v strede tri otázky, dole omyl, ktorý pri každej hrozí.](fig/fig-statistika-mapa.svg)

## 20.2 Prečo sa zdraví ľudia líšia
<!-- rozsah: 186 -->

Dvaja zdraví ľudia sa líšia v znakoch každej úrovne, od molekúl po správanie: v zložení (biochemické, napríklad glykémia), v stavbe tela (morfologické, výška), vo funkcii (fyziologické, tlak krvi) aj v povahe (psychické). Táto **biologická variabilita** má tri príčiny podľa toho, čo majú ľudia rozdielne; číslami ju opisuje bioštatistika (biometrika).

> [!JADRO]
> Genotyp, prostredie, náhoda vo vývine → odlišnosť. Jeden gén → **kategórie**. Mnoho vplyvov → **plynulé hodnoty**.

- **Genotyp.** Meióza mieša alely rodičov do nových kombinácií segregáciou chromozómov a crossing-overom ([→ 18.4](18_meioza_gametogeneza#sec-18-4)), oplodnenie spojí náhodnú dvojicu gamét a nové alely pridáva mutácia ([→ 34.1](34_mutacie_mutageny#sec-34-1)). Bez dedičných rozdielov by prírodný výber nemal z čoho vyberať ([→ 32.5.1](32_populacna_genetika#sub-32-5-1)).
- **Prostredie.** Mení prejav genotypu, nie genotyp sám; výnimkou sú mutagény ([→ 19.2](19_vonkajsie_prostredie#sec-19-2)). Pri fenylketonúrii ([→ 38.3.1](38_enzymopatie_farmakogenetika#sub-38-3-1)) odvráti diéta od narodenia ťažké poškodenie mozgu.
- **Náhoda vo vývine.** Časť dejov prebieha náhodne, napríklad delenie kópií mitochondriálnej DNA ([→ 11.6](11_mitochondrie#sec-11-6)). Aj preto sa líšia jednovaječné dvojčatá.

Počet vplyvov určí, ako sa znak opisuje ([Obr. 20.2](#fig-vplyvy-zvon)). O krvnej skupine rozhoduje jeden gén a ľudia patria do oddelených kategórií; znak je **nespojitý** (kvalitatívny, [→ 27.8](27_krvne_skupiny#sec-27-8)). Výšku ovplyvňuje prostredie a vyše 12 000 miest v DNA. Hodnoty na seba plynule nadväzujú, znak je **spojitý**. Číslom vyjadrený znak je **kvantitatívny** ([→ 33.2 Hodnota na stupnici](33_polygenna_dermatoglyfika#sec-33-2)), aj počet materských znamienok, ktorý spojitý nie je.

![Obr. 20.2 — Ako z počtu vplyvov vznikne tvar rozdelenia. Každý vplyv znak zvýši s pravdepodobnosťou jedna polovica; výška stĺpca je podiel ľudí (výpočet, nie meranie).](fig/fig-vplyvy-zvon.svg)

## 20.3 Normálne rozdelenie: kde sa končí norma
<!-- rozsah: 200 -->

Veľmi vysoký je len ten, u koho takmer všetky vplyvy pôsobili jedným smerom. Krajných hodnôt je preto málo, stredných najviac. Vznikne súmerný zvon, **normálne (Gaussovo) rozdelenie**.

> [!JADRO]
> Zvon = **priemer** (vrchol) + **SD** (šírka). Priemer ± 1,96 SD = **referenčné rozpätie**: 95 % zdravých.

**Priemer** (μ) určuje miesto vrcholu, **smerodajná odchýlka** (SD, σ) šírku: ako ďaleko od priemeru hodnoty zvyčajne ležia. S väčšou SD je krivka nižšia a širšia. V rovnakom počte SD od priemeru však leží vždy rovnaký podiel ľudí ([Obr. 20.3](#fig-referencne-rozpatie)): do ± 1 SD 68,3 %, do ± 2 SD 95,5 %, do ± 3 SD 99,7 %.

**Referenčné rozpätie** laboratória je stredných 95 % hodnôt zdravých ľudí, od 2,5. do 97,5. **percentilu** (hodnoty, pod ktorou leží dané percento ľudí), pri zvone priemer ± 1,96 SD.

Vzdialenosť človeka od priemeru v SD udáva **z-skóre** = (hodnota − priemer) / SD. Sodík 146 pri priemere 140 a SD 2,5 mmol/l má z = +2,4, leží mimo rozpätia.

![Obr. 20.3 — Sodík v sére zdravých ľudí (krivka vypočítaná pre priemer 140 a SD 2,5 mmol/l). Vyfarbený stred je referenčné rozpätie, zvislá čiara výsledok 146 mmol/l.](fig/fig-referencne-rozpatie.svg)

> [!KLINIKA]
> **Zdravý a mimo normy.** Z 20 nezávislých vyšetrení vyjde aspoň jedno mimo rozpätia 64 % zdravých ľudí (1 − 0,95<sup>20</sup>). Hranicou choroby rozpätie nie je; kedy zasiahnuť, určuje **rozhodovací limit**.

> [!KLINIKA]
> **Rast v jednotkách SD.** V raste zaostáva dieťa, ktorého výška má voči štandardu WHO pre daný vek z-skóre pod −2.

## 20.4 Stred a rozptyl z niekoľkých meraní
<!-- rozsah: 266 -->

Priemer a SD celej populácie sa odhadujú z **výberu** (súboru) niekoľkých ľudí alebo buniek ([→ 2.6](02_mikroskopia_preparaty#sec-2-6)).

> [!JADRO]
> **Priemer** posunie krajná hodnota, **medián** len málo. **SD** = odmocnina z rozptylu, udáva šírku.

**Histogram** ukáže, koľko hodnôt padlo do každej triedy rovnakej šírky (**frekvencia**); spojnica stredov jeho stĺpcov je polygón. Dva vrcholy často prezradia zmes dvoch skupín. Mnoho čísel naraz, napríklad aktivitu stoviek génov v desiatkach vzoriek, ukáže **tepelná mapa** (angl. *heatmap*): tabuľka, v ktorej farba políčka kóduje hodnotu; riadky a stĺpce sa zoradia podľa podobnosti (zhluková analýza), takže skupiny podobných vzoriek vystúpia ako farebné bloky.

> [!POCUT]
> *Grupovací koeficient* je staršie meno šírky triedy histogramu.

Stred udáva jedno z troch čísel:

- **Priemer** – súčet delený počtom; nemusí ho mať nikto. Krajná hodnota ho posunie.
- **Medián** – prostredná hodnota, keď merania zoradíš podľa veľkosti (**variačný rad**); pri párnom počte priemer dvoch.
- **Modus** – najčastejšia hodnota; môže ich byť viac.

Vo zvone sa zhodujú. Bez zvona, napríklad pri dĺžke hospitalizácie, uveď medián a **kvartily**, medzi ktorými leží prostredná polovica hodnôt. Kategórie (krvná skupina) sa opisujú počtom a percentom ľudí.

K priemeru patrí rozptyl, lebo rovnaký priemer majú aj veľmi odlišné súbory. Súčet odchýlok od priemeru je vždy nula, preto sa umocnia:

- **rozptyl** (variancia): s² = Σ (hodnota − priemer)² / (n − 1)
- **smerodajná odchýlka**: SD = √s², znova v pôvodných jednotkách

Keďže je súčet nula, poslednú odchýlku určia ostatné; voľných je n − 1, to sú **stupne voľnosti**. Keď je zmeraná celá populácia, delí sa n.

Rozptyl znakov v rôznych jednotkách porovná **variačný koeficient** = SD / priemer (pulz nižšie: 6,7 / 68 = 10 %).

> [!KVANT]
> **Pulz šiestich študentov.** **Zadanie:** 58, 64, 66, 70, 74 a 76 úderov za minútu. **Postup:** priemer 408 / 6 = 68, medián (66 + 70) / 2 = 68, s² = 224 / 5 = 44,8, SD = 6,7. Siedmy po behu má 124. **Výsledok:** priemer stúpne na 76, medián len na 70, SD až na 22. **Prečo:** pre medián je 124 len ďalšie miesto v poradí.

## 20.5 Ako presne poznáme priemer
<!-- rozsah: 248 -->

Iných šesť študentov by dalo iný priemer. Ako veľmi sa také priemery líšia, udáva **stredná chyba priemeru** (SE, v článkoch aj SEM).

> [!JADRO]
> **SD** opisuje ľudí, **SE** = SD / √n presnosť priemeru.

Počíta sa z nej **95 % interval spoľahlivosti** (IS): priemer ± t · SE. Násobok t udáva tabuľka podľa stupňov voľnosti, vo veľkom súbore je asi 1,96. Pri opakovaných výberoch by skutočný priemer ležal asi v 95 % takých intervalov.

| | SD {zel} | SE {fial} | 95 % IS {tyrk} |
| --- | --- | --- | --- |
| Udáva | ako sa líšia ľudia | ako sa líšia priemery výberov | ktorý skutočný priemer sa s údajmi znáša |
| Väčší súbor | takmer rovnaká | klesá s √n | zúži sa |
| Pulz, n = 6 | 6,7 | 6,7 / √6 = 2,7 | 68 ± 2,571 · 2,7 → 61 až 75 |

> [!POZOR]
> **Úsečka v grafe** môže byť SD, SE aj IS (pozri popis). Rovnaký stĺpec dajú aj odlišné súbory, malý preto ukáž bod po bode. **Systematickú chybu** (zle nastavený prístroj) väčší súbor neodstráni.

Veľkosť súboru sa určuje v kruhu (⟳, [Obr. 20.4](#fig-kruh-subor)): zmeraj → vypočítaj SE a IS → ak je interval príliš široký, pridaj merania. Na polovičnú SE treba štvornásobný súbor. **Bod zvratu =** vopred určená šírka intervalu. **Čo sa stane, keď zlyhá:** kto zber ukončí, len čo sa mu výsledok páči, vydá náhodu za nález.

![Obr. 20.4 — Kruh rozhodovania o veľkosti súboru. Vpravo sa 95 % interval zužuje, keď sa súbor dvakrát zoštvornásobí (SD ostáva 6,7).](fig/fig-kruh-subor.svg)

> [!POCUT]
> **Pásma presnosti** podľa SE v percentách priemeru: do 5 % veľmi dobrý odhad, do 10 % dobrý, do 15 % dostatočný, nad 15 % slabý. Je to dohoda: 5 a 10 % používa aj indická štatistika, 15 % sme nenašli, inde odhad odmietajú až nad 20 až 30 %.

## 20.6 Rozdiel, alebo náhoda: testovanie hypotéz
<!-- rozsah: 186 -->

Dva výbery sa líšia takmer vždy, aj z tej istej populácie. Test zisťuje, či na rozdiel stačí náhoda.

> [!JADRO]
> **Nulová hypotéza** = rozdiel nie je. **P** pod **α** → zamietni ju.

```chain
**nulová hypotéza** (rozdiel nie je) → očakávané hodnoty → odchýlka nameraných od očakávaných → **hodnota P** → porovnanie s hladinou α → **zamietame, alebo nezamietame**
```

**Hodnota P** (od 0 do 1) je pravdepodobnosť rovnakých alebo ešte krajnejších údajov, keby nulová hypotéza platila. Čím je menšia, tým silnejší je dôkaz proti nej. **Hladina významnosti** α sa dohodne pred zberom: zvyčajne 0,05, prísnejšie 0,01 alebo 0,001. Pod týmito hranicami je výsledok významný (signifikantný), vysoko a veľmi vysoko významný, v grafoch zvyčajne jedna, dve a tri hviezdičky; nad 0,05 je nevýznamný. Pre každú α a počet stupňov voľnosti má test **kritickú hodnotu** v tabuľke svojho rozdelenia (t, F alebo χ², [→ 20.8](#sec-20-8)); keď ju výsledok prekročí, P je menšie než α.

> [!POZOR]
> **Čo P nie je.** Ani pravdepodobnosť, že nulová hypotéza platí, ani miera zhody dvoch súborov. Menší prekryv dvoch zvonov P zníži, väčší súbor však tiež.

> [!POCUT]
> Stupne sa píšu aj P+, P++, P+++: *slabo*, *viac*, *vysoko signifikantný*.

## 20.7 Test χ²: sedia početnosti?
<!-- rozsah: 180 -->

Test **χ²** (chí-kvadrát) porovná, koľko jedincov v kategórii je (pozorovaná početnosť **O**) a koľko ich tam podľa hypotézy má byť (očakávaná **E**).

> [!JADRO]
> **χ² = Σ (O − E)² / E**. Dve kategórie, α = 0,05: kritická hodnota **3,84**. Vyššie χ² → očakávanie nesedí.

Odchýlka sa delí E, lebo desať jedincov váži viac pri očakávaných 20 než pri 2 000.

**Stupňov voľnosti** je o jeden menej než kategórií, poslednú určí súčet. Kritické hodnoty pre 1, 2 a 3 stupne sú 3,84, 5,99 a 7,81. Podozrivé je aj takmer nulové χ².

> [!KVANT]
> **Sedí pomer 3 : 1?** **Zadanie:** Dve čierne myši nesú po jednej alele pre bielu srsť, čakáme 3 čierne na 1 bielu ([→ 26.3.1](26_mendelizmus#sub-26-3-1)). Zo 160 mláďat je 112 čiernych a 48 bielych. **Postup:** E = 120 a 40; χ² = (−8)² / 120 + 8² / 40 = 0,53 + 1,60 = 2,13. **Výsledok:** menej než 3,84 (P ≈ 0,14), pomer nezamietame. **Prečo:** údaje mu neodporujú, dôkaz to nie je.

> [!POZOR]
> **Do vzorca patria počty**, percentá zatajia veľkosť súboru. Pri niektorom E pod 5 sa volí Fisherov presný test (dve skupiny) alebo binomický (zhoda s pomerom).

## 20.8 Ktorý test kedy
<!-- rozsah: 336 -->

Počíta program (GraphPad Prism, R, IBM SPSS), test vyberáš ty: podľa toho, s čím smie počítať a čo porovnávaš.

> [!JADRO]
> Zvon → test z **priemerov** (t-test, ANOVA). Chýba zvon → test z **poradí**.

**Studentov t-test** (n₁ + n₂ − 2 stupňov voľnosti) delí rozdiel priemerov jeho strednou chybou. Jednovýberový porovná priemer s danou hodnotou a zamietne ju, keď leží mimo 95 % IS ([→ 20.5](#sec-20-5)). Kritické t klesá so stupňami voľnosti; nad 30 sa už líši len málo a pri veľkom súbore splynie s hodnotami normálneho rozdelenia (pri α = 0,05 z 2,042 na 1,960):

| Stupne voľnosti | α = 0,10 | α = 0,05 | α = 0,01 | α = 0,001 |
| --- | --- | --- | --- | --- |
| 1 | 6,314 | 12,706 | 63,657 | 636,619 |
| 2 | 2,920 | 4,303 | 9,925 | 31,599 |
| 5 | 2,015 | 2,571 | 4,032 | 6,869 |
| 10 | 1,812 | 2,228 | 3,169 | 4,587 |
| 20 | 1,725 | 2,086 | 2,845 | 3,850 |
| 30 | 1,697 | 2,042 | 2,750 | 3,646 |
| veľký súbor (∞) | 1,645 | 1,960 | 2,576 | 3,291 |

Tabuľka platí pre dvojstranný test: rozdiel sa hľadá oboma smermi.

Jednofaktorová **ANOVA** (analýza rozptylu) skúma vplyv jedného faktora, napríklad dávky lieku: či sa priemery skupín líšia viac, než zodpovedá náhodnému rozptylu. Séria t-testov by pridala falošné nálezy ([→ 20.9](#sec-20-9)). Test F delí rozptyl medzi skupinami rozptylom vnútri nich a má dvoje stupne voľnosti: k − 1 (k skupín) a N − k (N meraní spolu). Významné F, rovnako ako Kruskalov–Wallisov test, povie len, že sa niektoré skupiny líšia, nie ktoré. To ukáže až **porovnanie dvojíc** (*post hoc*) s korekciou na počet porovnaní: po ANOVA **Tukeyho test**, po Kruskalovom–Wallisovom **Dunnov test**, pri niekoľkých vopred vybraných dvojiciach Bonferroniho oprava.

Pri opakovaných meraniach toho istého človeka sa hodnotí zmena, trvalé rozdiely medzi ľuďmi odpadnú. Dve merania porovná párový t-test, bez zvona párový Wilcoxonov test: zoradí rozdiely dvojíc podľa veľkosti bez ohľadu na znamienko a sčíta poradia kladných a záporných rozdielov. Viac meraní porovná **ANOVA pre opakované merania**, z poradí **Friedmanov test**.

> [!KVANT]
> **Pomohol nácvik?** **Zadanie:** Všetci šiesti študenti majú po nácviku viac bodov než pred ním. **Postup:** Keby nácvik nepôsobil, mal by každý rozdiel znamienko + alebo − s rovnakou pravdepodobnosťou: 2<sup>6</sup> = 64 rovnako pravdepodobných možností. Samé + alebo samé − vyjdú len v dvoch. **Výsledok:** dvojstranné P = 2 / 64 = 0,031, nulovú hypotézu zamietame. **Prečo:** pri piatich študentoch by bolo P najmenej 2 / 32 = 0,063 – taký malý súbor nemôže dať významný výsledok nikdy.

> [!KVANT]
> **Líšia sa dve skupiny?** **Zadanie:** Šesť študentov má priemerný pulz 68, iných šesť po káve 76, s² je v oboch 44,8. **Postup:** SE rozdielu = √(44,8 / 6 + 44,8 / 6) = 3,86; t = 8 / 3,86 = 2,07. **Výsledok:** pre 10 stupňov voľnosti je kritické t 2,228, nulovú hypotézu nezamietame. **Prečo:** v malých súboroch je SE veľká.

| S čím test počíta | Jedna skupina | Dve skupiny | Tri a viac |
| --- | --- | --- | --- |
| **Priemery** | jednovýberový, pri dvoch meraniach párový t-test | dvojvýberový t-test | ANOVA (test F; k − 1 a N − k stupňov voľnosti) |
| **Poradia** | Wilcoxonov (aj párový) | Mannov–Whitneyho | Kruskalov–Wallisov (χ², stupne voľnosti: skupiny − 1), mediánový (Moodov) |
| **Počty** v kategóriách | χ², pri dvoch meraniach McNemarov (áno/nie) | χ² | χ² |

Testy z priemerov sú **parametrické**: predpokladajú normálne rozdelenie a podobný rozptyl skupín. Zvon overí Shapirov–Wilkov test alebo **Q–Q graf**: kvantily (percentily) údajov oproti kvantilom zvona. Normálne údaje ležia na priamke, ohyb alebo odľahlý bod je odchýlka. Overuje sa každá skupina, pri párovom teste rozdiely dvojíc. **Neparametrické** testy nahradia hodnoty poradím, krajná im preto neublíži a stačia im **ordinálne** údaje, ktoré majú len poradie (štádium nádoru).

Či dve veličiny súvisia, ukáže **korelácia**. Koeficient r siaha od −1 (jedna stúpa, druhá klesá) cez 0 (priamkový vzťah chýba) po 1 (stúpajú spolu). **Pearsonov** ráta s hodnotami, **Spearmanov** s poradím. Príčinu nedokážu, obe môže meniť tretia. Štvorec r, **koeficient determinácie** (R²), je podiel rozptylu, ktorý vysvetlí priamka vedená bodmi, napríklad trend v čase.

## 20.9 Keď významný výsledok klame
<!-- rozsah: 148 -->

Test rozhoduje podľa pravdepodobnosti, preto sa mýli dvoma smermi.

> [!JADRO]
> Veľa testov → falošné nálezy. Malý súbor → prehliadnutý rozdiel. Veľký súbor → významný aj nepatrný.

- **Chyba I. druhu:** zamietneme nulovú hypotézu, hoci platí. Riziko určuje α.
- **Chyba II. druhu:** skutočný rozdiel prehliadneme. Schopnosť zachytiť ho je **sila testu**; žiada sa aspoň 80 %, rastie so súborom.

Falošných nálezov pribúda s počtom testov ako pri vyšetreniach ([→ 20.3](#sec-20-3)). **Bonferroniho oprava** preto α delí počtom testov. Pri milióne testov v celogenómovej štúdii (GWAS) vyjde 5 · 10<sup>−8</sup>.

> [!KLINIKA]
> **Významný neznamená dôležitý.** Liek zníži tlak 10 000 pacientov o 1 mmHg (95 % IS 0,6 až 1,4). P je pod 0,001, o úžitku však rozhoduje ten 1 mmHg.

> [!IMPORTANT]
> **[R] Revízia — prah 0,05**
> Kedysi: P pod 0,05 je dôkaz, nad 0,05 účinok nie je. Dnes (vyhlásenie Americkej štatistickej asociácie, 2016): prah sám nerozhoduje, uvádza sa presné P, veľkosť rozdielu a IS.

## 20.10 Súhrn a rýchle rozlíšenie
<!-- rozsah: 68 -->

Otázky idú v poradí kapitoly.

| Otázka | Čím odpovieš | Pozor |
| --- | --- | --- |
| Je to ešte norma? | referenčné rozpätie, z-skóre | mimo rozpätia ≠ chorý |
| Aký je súbor? | priemer a SD; bez zvona medián, kvartily | krajná hodnota |
| Ako presný je priemer? | SE, 95 % IS | SE nie je rozptyl ľudí |
| Sedia početnosti? | χ² | nezamietnuté ≠ dokázané |
| Líšia sa skupiny? | t-test, ANOVA, testy z poradí | významné ≠ dôležité |
| Súvisia veličiny? | korelácia | súvislosť ≠ príčina |

## 20.11 Otázky na zopakovanie

```quiz
? Prečo má výška ľudí tvar zvona, ale krvná skupina AB0 nie?
= Výšku skladá mnoho malých vplyvov génov a prostredia. Krajnú hodnotu dá len zriedkavá súhra takmer všetkých, strednú mnoho rôznych kombinácií. O krvnej skupine rozhoduje jeden gén, preto vzniknú oddelené kategórie. [→ 20.2](#sec-20-2) · [→ 20.3](#sec-20-3)
@ fig-vplyvy-zvon
? Prípad: zdravý 24-ročný uchádzač o štúdium má z 20 laboratórnych hodnôt jednu tesne nad hornou hranicou. Prečo to samo osebe nie je nález choroby?
= Referenčné rozpätie zahŕňa len 95 % zdravých ľudí. Pri 20 nezávislých vyšetreniach má aspoň jeden výsledok mimo asi 64 % zdravých. Rozhoduje, ako ďaleko hodnota leží, či sedí s ťažkosťami a kde je rozhodovací limit. [→ 20.3](#sec-20-3)
@ fig-referencne-rozpatie
? Spätne ku kap. 2: štvornásobný súbor buniek zmenší strednú chybu na polovicu. Prečo nezmenší SD a prečo neopraví zle kalibrovaný mikrometer?
= SD opisuje, ako sa bunky líšia, a to sa väčším súborom nezmení. Stredná chyba je SD delená √n, a √4 = 2: náhodné odchýlky sa v priemere viac vyrušia. Zlý mikrometer posunie všetky merania jedným smerom; to je systematická chyba, ktorú väčší súbor neodstráni. [→ 20.5](#sec-20-5) · [→ 2.6](02_mikroskopia_preparaty#sec-2-6)
@ fig-kruh-subor
? Pri spätnom krížení čakáš pomer 1 : 1. Zo 160 potomkov je 95 jedného a 65 druhého typu. Sedí to?
= E = 80 a 80. χ² = 15² / 80 + 15² / 80 = 5,6, viac než 3,84, pomer 1 : 1 teda zamietame (P ≈ 0,02). Test nepovie prečo: jeden typ môže horšie prežívať alebo je hypotéza o dedení zlá. [→ 20.7](#sec-20-7)
? Prečo je podozrivé aj veľmi malé χ²?
= Aj keď očakávaný pomer platí, náhoda počty odchýli. Ak sedia zakaždým takmer presne, náhoda v údajoch chýba a treba sa pýtať, ako vznikli: či ich niekto nezaokrúhlil alebo nevybral. [→ 20.7](#sec-20-7)
? Spätne ku kap. 18: prečo sa súrodenci líšia, hoci majú tých istých rodičov a podobné prostredie?
= V meióze každého rodiča sa homologické chromozómy rozídu náhodne a crossing-over v nich vymení úseky. Každá gaméta je preto iná. K tomu sa pridá vlastné prostredie a náhoda vo vývine. [→ 18.4](18_meioza_gametogeneza#sec-18-4) · [→ 20.2](#sec-20-2)
? Prípad: štúdia s 12 pacientmi uzavrela, že liek neúčinkuje, lebo P = 0,20. Prečo je záver predčasný?
= P nad 0,05 hovorí len to, že údaje s nulovou hypotézou nie sú v rozpore. Malý súbor má malú silu, a tak prehliadne aj dôležitý rozdiel. Pozri interval spoľahlivosti: ak obsahuje aj klinicky dôležitý účinok, štúdia nerozhodla. [→ 20.9](#sec-20-9)
```

## 20.12 Zdroje

**Učebnice (kontrola faktov)**

- Kaye DH, Stern HS: Reference Guide on Statistics and Research Methods. In: *Reference Manual on Scientific Evidence*, 4. vyd. Washington: National Academies Press, 2025. [NBK621595](https://www.ncbi.nlm.nih.gov/books/NBK621595/)
- NIST/SEMATECH: *e-Handbook of Statistical Methods* – Measures of Location, Measures of Scale, Histogram, Normal Probability Plot, Scatter Plot, Quantile-Quantile Plot, Confidence Limits for the Mean, Two-Sample t-Test, Chi-Square Goodness-of-Fit Test, tabuľky kritických hodnôt t a χ², kontingenčná tabuľka, One-way ANOVA, Kruskal-Wallis Test, How can I tell if a model fits my data?, testy podielov a Fisherov presný test, viacnásobné porovnania, Mannov–Whitneyho test, Shapirov–Wilkov test, Bias and Accuracy. [itl.nist.gov/div898/handbook](https://www.itl.nist.gov/div898/handbook/)
- NIST: *Dataplot Reference Manual* – Signed Rank Test, Friedman Test, Kruskal Wallis, Median Test, Median Score, Correlation, Coefficient of Variation. [itl.nist.gov/div898/software/dataplot](https://www.itl.nist.gov/div898/software/dataplot/)

**Databázy, odporúčania a prehľady**

- CDC: *Principles of Epidemiology in Public Health Practice*, 3. vyd. – Lesson 2 (Summary), Lesson 4 (Histograms, Frequency polygons). [lekcia 2](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson2/summary.html) · [lekcia 4](https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson4/section3.html)
- El Omda S, Sergent SR: Standard Deviation. StatPearls, aktualizácia 2024. [NBK574574](https://www.ncbi.nlm.nih.gov/books/NBK574574/)
- Shreffler J, Huecker MR: Hypothesis Testing, P Values, Confidence Intervals, and Significance. StatPearls, aktualizácia 2023. [NBK557421](https://www.ncbi.nlm.nih.gov/books/NBK557421/)
- Shreffler J, Huecker MR: Type I and Type II Errors and Statistical Power. StatPearls, aktualizácia 2023. [NBK557530](https://www.ncbi.nlm.nih.gov/books/NBK557530/)
- Shreffler J, Huecker MR: Types of Variables and Commonly Used Statistical Designs. StatPearls, aktualizácia 2023. [NBK557882](https://www.ncbi.nlm.nih.gov/books/NBK557882/)
- Wadhwa RR, Marappa-Ganeshan R: T Test. StatPearls, aktualizácia 2023. [NBK553048](https://www.ncbi.nlm.nih.gov/books/NBK553048/)
- Tenny S, Abdelgawad I: Statistical Significance. StatPearls, aktualizácia 2023. [NBK459346](https://www.ncbi.nlm.nih.gov/books/NBK459346/)
- Collins AC, Sutton AE: McNemar and Mann-Whitney U Tests. StatPearls, aktualizácia 2026. [NBK560699](https://www.ncbi.nlm.nih.gov/books/NBK560699/)
- Buderer NM, Brannan GD: Comparing the Means of Independent Groups: ANOVA, ANCOVA, MANOVA, and MANCOVA. StatPearls, aktualizácia 2024. [NBK606084](https://www.ncbi.nlm.nih.gov/books/NBK606084/)
- Porter JL, Varacallo MA: Osteoporosis. StatPearls, aktualizácia 2023 (T-skóre a z-skóre). [NBK441901](https://www.ncbi.nlm.nih.gov/books/NBK441901/)
- Rout P, Afzal M: Hyponatremia. StatPearls, aktualizácia 2026 (hranica 135 mmol/l). [NBK470386](https://www.ncbi.nlm.nih.gov/books/NBK470386/)
- GeneReviews: Phenylalanine Hydroxylase Deficiency. [NBK1504](https://www.ncbi.nlm.nih.gov/books/NBK1504/)
- NHGRI, Talking Glossary: [Phenotype](https://www.genome.gov/genetics-glossary/Phenotype), [Genomic Variation](https://www.genome.gov/genetics-glossary/Genetic-Variation), [Crossing Over](https://www.genome.gov/genetics-glossary/Crossing-Over), [Meiosis](https://www.genome.gov/genetics-glossary/Meiosis).
- University of California Museum of Paleontology: *Understanding Evolution* – [Genetic variation](https://evolution.berkeley.edu/evolution-101/mechanisms-the-processes-of-evolution/genetic-variation/).
- MedlinePlus Genetics: [mnohofaktorové choroby](https://medlineplus.gov/genetics/understanding/mutationsanddisorders/complexdisorders/), [heritabilita a dvojčatá](https://medlineplus.gov/genetics/understanding/inheritance/heritability/), [povaha](https://medlineplus.gov/genetics/understanding/traits/temperament/), [zmeny génov](https://medlineplus.gov/genetics/understanding/mutationsanddisorders/genemutation/), [varianty a evolúcia](https://medlineplus.gov/genetics/understanding/mutationsanddisorders/evolution/).
- CDC, National Center for Health Statistics: [Relative standard error](https://www.cdc.gov/nchs/hus/sources-definitions/rse.htm); Parker JD a kol.: Data Presentation Standards for Proportions. *Vital Health Stat* 2017;2(175) (staršia hranica 30 %). [sr02_175](https://www.cdc.gov/nchs/data/series/sr_02/sr02_175.pdf)
- Hranice presnosti odhadu inde: Manna GC: Precision of Key Estimates. In: *75 Years of the Indian National Sample Survey*. Springer, 2025, s. 177–189 (abstrakt; 5 a 10 %). [ideas.repec.org](https://ideas.repec.org/h/spr/isbchp/978-981-96-7320-9_8.html); Office for National Statistics: [spoľahlivosť odhadov](https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/methodologies/measuringandreportingreliabilityoflabourforcesurveyandannualpopulationsurveyestimates) (20 %); Australian Bureau of Statistics: [príručka 6503.0](https://www.abs.gov.au/AUSSTATS/abs@.nsf/Latestproducts/019D9A78E6E59900CA25718C001AB9B3) (25 %).
- SD a stredná chyba: Altman DG, Bland JM: *BMJ* 2005;331:903. [PMC1255808](https://pmc.ncbi.nlm.nih.gov/articles/PMC1255808/); Andrade C: *Indian J Psychol Med* 2020;42:409–410. [PMC7746895](https://pmc.ncbi.nlm.nih.gov/articles/PMC7746895/); Mishra P a kol.: *Ann Card Anaesth* 2019;22:67–72. [PMC6350423](https://pmc.ncbi.nlm.nih.gov/articles/PMC6350423/)
- Variačný koeficient: Aljohani HM a kol.: *PLoS One* 2026;21:e0337982 (abstrakt). [doi:10.1371/journal.pone.0337982](https://doi.org/10.1371/journal.pone.0337982)
- Úsečky, stĺpce a body v grafe: Cumming G a kol.: *J Cell Biol* 2007;177:7–11. [PMC2064100](https://pmc.ncbi.nlm.nih.gov/articles/PMC2064100/); Weissgerber TL a kol.: *PLoS Biol* 2015;13:e1002128 (abstrakt). [doi:10.1371/journal.pbio.1002128](https://doi.org/10.1371/journal.pbio.1002128); Drummond GB, Vowler SL: *Br J Pharmacol* 2011;163:208–210 (abstrakt). [doi:10.1111/j.1476-5381.2011.01251.x](https://doi.org/10.1111/j.1476-5381.2011.01251.x)
- Normalita rozdielov dvojíc: Yalvaç Pınarbaşı B a kol.: *BMC Med Educ* 2026;26:1693 (abstrakt). [doi:10.1186/s12909-026-09973-3](https://doi.org/10.1186/s12909-026-09973-3); Rotondi A a kol.: *BMC Ophthalmol* 2026;26:602 (abstrakt). [doi:10.1186/s12886-026-05335-1](https://doi.org/10.1186/s12886-026-05335-1)
- Koeficient determinácie: Hazra A, Gogtay N: *Indian J Dermatol* 2016;61:593–601 (abstrakt). [doi:10.4103/0019-5154.193662](https://doi.org/10.4103/0019-5154.193662)
- Moodov mediánový test: Clay TH a kol.: *Clin EEG Neurosci* 2026 (abstrakt). [doi:10.1177/15500594261489309](https://doi.org/10.1177/15500594261489309)
- Náhodné oplodnenie: Kanatsu-Shinohara M a kol.: *Dev Cell* 2016;38:248–261 (abstrakt). [doi:10.1016/j.devcel.2016.07.011](https://doi.org/10.1016/j.devcel.2016.07.011)
- Výber testu, opakované merania a korelácia: Mishra P a kol.: *Ann Card Anaesth* 2019;22:297–301. [PMC6639881](https://pmc.ncbi.nlm.nih.gov/articles/PMC6639881/); Schober P a kol.: *Anesth Analg* 2018;126:1763–1768 (abstrakt). [doi:10.1213/ane.0000000000002864](https://doi.org/10.1213/ane.0000000000002864)
- Referenčné rozpätie: Ozarda Y: *Biochem Med (Zagreb)* 2016;26:5–16. [PMC4783089](https://pmc.ncbi.nlm.nih.gov/articles/PMC4783089/); Tan S a kol.: *EJIFCC* 2026;37:759–766 (abstrakt; sodík). [PMC13563528](https://pmc.ncbi.nlm.nih.gov/articles/PMC13563528/)
- Výška a gény: Yengo L a kol.: *Nature* 2022;610:704–712. [doi:10.1038/s41586-022-05275-y](https://doi.org/10.1038/s41586-022-05275-y)
- Náhoda vo vývine a dvojčatá: Colacurci D a kol.: *Genes (Basel)* 2026;17:832 (abstrakt). [doi:10.3390/genes17070832](https://doi.org/10.3390/genes17070832); Kiskowski M a kol.: *PLoS Comput Biol* 2019;15:e1006943 (abstrakt). [doi:10.1371/journal.pcbi.1006943](https://doi.org/10.1371/journal.pcbi.1006943); Tafakhori A a kol.: *BMC Neurol* 2026;26:202 (abstrakt, kazuistika). [doi:10.1186/s12883-026-04752-5](https://doi.org/10.1186/s12883-026-04752-5)
- Zaostávanie rastu: Abebe F a kol.: *Prim Health Care Res Dev* 2026;27:e140 (abstrakt). [doi:10.1017/s1463423626101960](https://doi.org/10.1017/s1463423626101960); Khan I a kol.: *Cureus* 2024;16:e68426 (abstrakt). [doi:10.7759/cureus.68426](https://doi.org/10.7759/cureus.68426); Meiyetriani E a kol.: *Nutrients* 2026;18:2309 (abstrakt). [doi:10.3390/nu18142309](https://doi.org/10.3390/nu18142309)
- Dĺžka hospitalizácie: Sîrbu I a kol.: *Medicina (Kaunas)* 2026;62:1931 (abstrakt). [doi:10.3390/medicina62101931](https://doi.org/10.3390/medicina62101931)
- Hodnota P a interval spoľahlivosti: Greenland S a kol.: *Eur J Epidemiol* 2016;31:337–350. [PMC4877414](https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/); Biau DJ a kol.: *Clin Orthop Relat Res* 2010;468:885–892. [PMC2816758](https://pmc.ncbi.nlm.nih.gov/articles/PMC2816758/); Di Leo G, Sardanelli F: *Eur Radiol Exp* 2020;4:18 (aj o vyhlásení Americkej štatistickej asociácie). [doi:10.1186/s41747-020-0145-y](https://doi.org/10.1186/s41747-020-0145-y); Gardner MJ, Altman DG: *Br Med J* 1986;292:746–750 (abstrakt). [doi:10.1136/bmj.292.6522.746](https://doi.org/10.1136/bmj.292.6522.746)
- Slovné stupne významnosti: Kibebew S a kol.: *Sci Rep* 2026;16:16336 (abstrakt). [doi:10.1038/s41598-026-45892-5](https://doi.org/10.1038/s41598-026-45892-5); Vishwanathaiah S a kol.: *Med Sci Monit* 2025;31:e946802 (abstrakt). [doi:10.12659/msm.946802](https://doi.org/10.12659/msm.946802)
- Hviezdičky významnosti a program (popisy obrázkov, metódy): Innamorati G a kol.: *Int J Mol Sci* 2025;26:147. [PMC11720446](https://pmc.ncbi.nlm.nih.gov/articles/PMC11720446/); Louzada-Flores VN a kol.: *Sci Rep* 2024;14:27565. [PMC11554803](https://pmc.ncbi.nlm.nih.gov/articles/PMC11554803/)
- Mnoho testov a ukončenie zberu: Marees AT a kol.: *Int J Methods Psychiatr Res* 2018;27:e1608. [PMC6001694](https://pmc.ncbi.nlm.nih.gov/articles/PMC6001694/); Anderson RB, Crawford JC, Bailey MH: *Behav Res Methods* 2022;54:1131–1147 (abstrakt). [doi:10.3758/s13428-021-01618-1](https://doi.org/10.3758/s13428-021-01618-1)
- Presné testy pri malých početnostiach: Monteiro-Amado F a kol.: *Braz Dent J* 2013;24:3–9 (abstrakt). [doi:10.1590/0103-6440201301941](https://doi.org/10.1590/0103-6440201301941); Francois CL, Davidowitz G: *J Insect Sci* 2020;20:19 (abstrakt; pomer v krížení). [doi:10.1093/jisesa/ieaa080](https://doi.org/10.1093/jisesa/ieaa080)
- NIST/SEMATECH e-Handbook of Statistical Methods: [The ANOVA table](https://www.itl.nist.gov/div898/handbook/prc/section4/prc433.htm), [How can we make multiple comparisons?](https://www.itl.nist.gov/div898/handbook/prc/section4/prc47.htm), [Critical Values of the Student's t Distribution](https://www.itl.nist.gov/div898/handbook/eda/section3/eda3672.htm); Dataplot Reference Manual: [Signed Rank Test](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/signrank.htm).
- Larget B: [t table](https://pages.stat.wisc.edu/~larget/t-table.pdf). University of Wisconsin–Madison (stĺpec 0,9995).
- Kim TK: Understanding one-way ANOVA using conceptual figures. *Korean J Anesthesiol* 2017;70:22–26. [PMC5296382](https://pmc.ncbi.nlm.nih.gov/articles/PMC5296382/)
- Porovnanie dvojíc po ANOVA a Kruskalovom–Wallisovom teste (abstrakty): Kralick AE a kol.: *Integr Comp Biol* 2023;63:907–921 [doi:10.1093/icb/icad015](https://doi.org/10.1093/icb/icad015); Rohilla S a kol.: *Transfus Med* 2026 [doi:10.1111/tme.70150](https://doi.org/10.1111/tme.70150).
- Párový Wilcoxonov test (abstrakty): Emre T, Mete F: *Clin Lab* 2026;72:2293–2299 [doi:10.7754/clin.lab.2026.260204](https://doi.org/10.7754/clin.lab.2026.260204); Manuel AL a kol.: *Arch Oral Biol* 2026;191:106692 [doi:10.1016/j.archoralbio.2026.106692](https://doi.org/10.1016/j.archoralbio.2026.106692).
- Tepelná mapa (abstrakty): Skuta C, Bartůněk P, Svozil D: *J Cheminform* 2014;6:44 [doi:10.1186/s13321-014-0044-4](https://doi.org/10.1186/s13321-014-0044-4); Karataş MD: *BMC Plant Biol* 2026;26:1578 [doi:10.1186/s12870-026-09382-0](https://doi.org/10.1186/s12870-026-09382-0).
- NHGRI: [Phenotype](https://www.genome.gov/genetics-glossary/Phenotype) (Talking Glossary), 2026; povahové znaky (abstrakty): Hansen HMU a kol.: *PLoS One* 2025;20:e0329808 [doi:10.1371/journal.pone.0329808](https://doi.org/10.1371/journal.pone.0329808); Stolarski M a kol.: *J Pers* 2024;92:1050–1066 [doi:10.1111/jopy.12870](https://doi.org/10.1111/jopy.12870).

**Obrázky**

Všetky schémy sú vlastné a vypočítané (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
