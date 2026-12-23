---
num: 43
title: Provírus, lyzogénia a prenos génov u baktérií
part: Genetika vírusov a baktérií
crumb: Mobilná DNA
eyebrow: Genetika vírusov a baktérií · mobilná DNA
standfirst: Genóm nie je uzavretý: vírus doň vloží svoju DNA, baktérie si gény podávajú a niektoré úseky DNA sa v genóme presúvajú samy. Kapitola tieto deje delí podľa toho, odkiaľ a kam sa DNA pohne – z vírusu do chromozómu, z bunky do bunky, z miesta na miesto – a končí tým, čo vloženie urobí s génom. Na osi knihy stojí pri molekule a poruche: od enzýmov, ktoré DNA prepíšu a vložia, k HIV, toxínom baktérií, rezistencii na antibiotiká a mutácii vložením.
deps: [→ 13.2 Odovzdať: kruhový a lineárny chromozóm](13_chromatin_chromozom#sec-13-2) · [→ 22.5 Baktéria: operón ako vypínač](22_transkripcia#sec-22-5) · [→ 36.6 Keď oprava nestihne: tolerancia poškodenia](36_reparacia#sec-36-6)
next: [→ 44 Protoonkogény, onkogény a nádorové supresory](44_onkogeny_supresory)
reviewed: —
stupen: B
rozsah_dovod: v 43.2 pribudli virogén (historický termín, skúškový pojem), krok reverznej transkripcie a všeobecný pojem provírus; v 43.4 mechanizmy rezistencie a prenos Hfr – pojmy z osnovy a skúškových otázok, ktoré kapitola predtým iba pomenovala
---

## 43.1 DNA, ktorá mení miesto
<!-- rozsah: 80 -->

Bunka dedí gény od materskej bunky, časť DNA sa však do genómu dostane inou cestou alebo sa v ňom presunie. Kapitola tieto deje delí podľa toho, odkiaľ a kam sa DNA pohne ([Obr. 43.1](#fig-mobil-mapa)).

> [!JADRO]
> Tri smery: **z vírusu do chromozómu** (provírus, profág), **z bunky do bunky** (transformácia, transdukcia, konjugácia), **z miesta na miesto** (transpozóny). Vložená DNA môže zasiahnuť gén.

Ako vírus bunku nakazí, vysvetľuje [→ 42.4](42_genetika_virusov#sec-42-4), ako sa mení, [→ 42.6](42_genetika_virusov#sec-42-6); tu ide o osud jeho genómu v bunke.

![Obr. 43.1 — Mapa kapitoly: tri smery pohybu DNA a čo z nich plynie.](fig/fig-mobil-mapa.svg)

## 43.2 Z vírusu do chromozómu: retrovírus a provírus
<!-- rozsah: 420 -->

Retrovírus má genóm z RNA, do chromozómu sa však vloží ako DNA a na oba kroky si nesie vlastné enzýmy. Obráti tak obvyklý smer toku informácie z DNA do RNA.

> [!JADRO]
> RNA → **reverzná transkriptáza** → DNA s LTR → **integráza** → **provírus** v chromozóme → kopíruje sa s bunkou, vystrihnúť sa nedá. RT nemá korektúru → vírus sa rýchlo mení.

**Reverzná transkripcia.** **Reverznú transkriptázu** (RT), enzým, ktorý podľa RNA syntetizuje DNA, našli nezávisle Temin a Baltimore (Nobelova cena 1975). Reverznou transkriptázou je aj katalytická časť telomerázy ([→ 21.5](21_replikacia#sec-21-5)).

> [!MECH]
> RT má dve činnosti: **DNA polymerázu**, ktorá číta RNA aj DNA, a **RNázu H**, ktorá rozkladá RNA spárovanú s DNA. Prvé (minusové) vlákno DNA po prepise 5′ konca RNA **preskočí** na opačný koniec predlohy a pokračuje podľa neho; po druhom skoku sú koncové úseky zdvojené, takže DNA má na oboch koncoch **dlhé koncové opakovania** (LTR), ktoré v RNA nie sú. Sú v nich regulačné prvky pre RNA polymerázu II ([→ 22.2](22_transkripcia#sec-22-2)).

**Integrácia.** Retrovírusová DNA sa sama nekopíruje, deliaca sa bunka by ju stratila. **Integráza** uvoľní na jej koncoch skupiny 3′-OH, ktoré napadnú chromozóm – ako transpozáza, ktorej sa podobá aj tvarom ([→ 43.5](#sec-43-5)) – a DNA vírusu sa tak kovalentne spojí s chromozómom. Vložený **provírus** stratí z každého konca 2 páry báz a sedí na takmer náhodnom mieste ([→ 43.6](#sec-43-6)); vystrihnúť ho retrovírus nevie. Replikuje sa s chromozómom a dedí sa ako jeho súčasť, zo zárodočnej bunky aj k potomkom ako **endogénny retrovírus** – ich zvyšky nesie genóm každého človeka ([→ 43.5](#sec-43-5)).

**Provírus všeobecne.** Provírusom sa nazýva každá DNA vírusu vložená do genómu hostiteľa: s hostiteľskou DNA prejde do dcérskych buniek a môže mlčať, kým ho induktor neprebudí. Profág je provírus baktérie ([→ 43.3](#sec-43-3)); vkladajú sa aj niektoré DNA vírusy ([→ 42.5](42_genetika_virusov#sec-42-5)).

> [!IMPORTANT]
> **[R] Virogénia a virogén**
> **Virogénia** je stav, keď bunka nesie genóm vírusu v chromozóme – provírus alebo profág. Kedysi (1968, hypotéza virogén–onkogén): Huebner a Todaro nazvali **virogénmi** zdedené gény normálnej bunky pre bielkoviny retrovírusu; „induktory“, napríklad chemikálie, ich zapnú a vyvolajú nádor. Dnes: virogény sú časti endogénnych provírusov, onkogény retrovírusov pochádzajú z bunkových protoonkogénov ([→ 45.2](45_onkogenne_virusy#sec-45-2)).

![Obr. 43.2 — HIV-1 (zelený, farby umelé) pučí z kultivovaného lymfocytu. Okrúhle výčnelky sú miesta skladania virionov.](img/hiv-pupenie.jpg "C. Goldsmith, CDC · Wikimedia Commons · voľné dielo (public domain) | https://commons.wikimedia.org/wiki/File:HIV-budding-Color.jpg | fw=460")

**HIV** nesie na RNA dlhej 9,8 kb gény *gag* (matrica p17, kapsida p24), *pol* (RT, integráza, proteáza) a *env* (glykoproteíny **gp120** a **gp41**). Kapsida s dvoma kópiami RNA a enzýmami leží pod matricou, navrchu sú v lipidovom obale glykoproteíny; virión meria asi 120 nm. Každý krok cyklu má liek:

```chain
gp120 sa naviaže na hlavný receptor **CD4** → druhý receptor (koreceptor) **CCR5** alebo **CXCR4** zmení tvar obalu → splynutie membrán → **RT** prepíše RNA na DNA → **integráza** vloží provírus → RNA polymeráza II ho prepíše → polyproteíny Gag, Gag-Pol → **proteáza** ich rozstrihá → infekčný virión
```

> [!IMPORTANT]
> **[R] Kde vzniká DNA HIV**
> Kedysi: kapsida sa rozpadne v cytoplazme a DNA vzniká tam. Dnes: DNA rastie vnútri kapsidy, ktorá často prejde jadrovým pórom celá a otvorí sa v jadre pri mieste integrácie.

> [!KLINIKA]
> **Prečo kombinácia.** RT nemá korektúru ([→ 21.3](21_replikacia#sec-21-3)) a mýli sa oveľa častejšie než bunkové polymerázy s korektúrou – odolný variant sa objaví rýchlo. Lieky: nukleozidové a nenukleozidové inhibítory RT (NRTI, NNRTI), inhibítory integrázy (INSTI) a proteázy (PI). Vyliečeniu bráni **latentný rezervoár**: tichý provírus v pokojových CD4+ T-lymfocytoch.

> [!KLINIKA]
> **Bez koreceptora.** Homozygot CCR5Δ32 (delécia 32 bp) nemá receptor CCR5 na povrchu buniek: R5-tropný HIV (vstupuje cez CCR5) ho nenakazí, CXCR4-tropný môže. Z desiatich pacientov v remisii HIV po transplantácii krvotvorných buniek malo osem homozygotného darcu; dvaja (Ženeva, druhý berlínsky pacient) remisiu dosiahli aj bez neho.

## 43.3 Z fága do chromozómu: profág a lyzogénia
<!-- rozsah: 310 -->

Bakteriofágy sa delia podľa toho, čo môžu urobiť po vstupe DNA do baktérie. **Virulentný fág** sa len pomnoží a baktériu rozpustí (**lytický cyklus**: prichytenie, vstup DNA, pomnoženie, skladanie, lýza). **Temperovaný fág**, napríklad λ baktérie *Escherichia coli*, môže aj vložiť DNA do chromozómu ako **profág** a mlčať – **lyzogénia**.

> [!JADRO]
> Temperovaný fág: lýza, alebo **profág**. Profág drží represor **cI**, ktorý zapína sám seba ⟳. Poškodenie DNA → RecA → cI sa rozštiepi → lýza. Profág môže baktérii dať **toxín**.

![Obr. 43.3 — Bakteriofágy na stene baktérie (elektrónová mikrofotografia, asi 200 000 ×). Hlavička nesie DNA, chvost fág pripája k bunke.](img/bakteriofagy-tem.jpg "Professor Graham Beards · Wikimedia Commons · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Phage.jpg | fw=380")

> [!MECH]
> Lineárna DNA fága λ sa v bunke uzavrie do kruhu. Fágová **integráza** ju vloží rekombináciou miesta *attP* (asi 240 nt) s miestom *attB* chromozómu (asi 25 nt) – miestovo špecificky. Vystrihne ju integráza s **excizionázou**, ktorú fág tvorí len v strese baktérie. Profág sa kopíruje s chromozómom ([→ 13.2](13_chromatin_chromozom#sec-13-2)) ako provírus baktérie ([→ 43.2](#sec-43-2)): prejde do dcérskych buniek, nesie ho celý **lyzogénny klon** a jeho lytické gény mlčia, kým ho induktor neprebudí.

**Prepínač ⟳.** Profág drží **represor cI**: sedí na operátore, vypína gén *cro* a lytické gény a zapína vlastný gén ([Obr. 43.4](#fig-kruh-lambda)) – podobne ako represor operónu lac ([→ 22.5](22_transkripcia#sec-22-5)). Druhý stály stav drží **Cro**: obsadí iné miesto operátora a vypne gén pre cI.

![Obr. 43.4 — Prepínač fága λ, v strede znak spätnej väzby. Represor cI vypína lytické gény a zapína vlastný gén. Bod zvratu (poškodenie DNA a RecA) je vo farbe akcentu-2.](fig/fig-kruh-lambda.svg)

**Bod zvratu = poškodenie DNA.** UV žiarenie alebo mitomycín C spustia odpoveď SOS; aktivovaný **RecA** prinúti cI, aby sa sám rozštiepil ako LexA ([→ 36.6](36_reparacia#sec-36-6)). Prevládne Cro, profág sa vystrihne a nastane lýza (**indukcia**); samovoľne len v malej časti buniek.

**Lyzogénna konverzia.** Profág môže niesť gén, ktorý fág nepotrebuje, a baktéria získa nový znak, napríklad toxín: *Corynebacterium diphtheriae* (fág β, gén *tox*), *Vibrio cholerae* (vláknitý fág CTXφ), enterohemoragická *E. coli* (Shigov toxín, Stx), *Clostridium botulinum* typov C a D (botulotoxín, [→ 9.7](09_golgi_exocytoza#sec-9-7)) a *Streptococcus pyogenes* (erytrogénny toxín).

> [!KLINIKA]
> **Antibiotikum, ktoré zhorší chorobu.** Ciprofloxacín poškodí DNA a indukuje profág s *stx* v EHEC; baktéria vytvorí viac Shigovho toxínu. Pri podozrení na kmeň tvoriaci Shigov toxín sa preto antibiotiká nedávajú – zvyšujú riziko hemolyticko-uremického syndrómu. **Záškrt:** toxín tvorí len kmeň s fágom nesúcim *tox* a niektoré kmene gén majú, ale toxín netvoria – dôkaz génu nestačí. Cholerový toxín drží G<sub>s</sub> zapnutý ([→ 14.4](14_signalizacia#sec-14-4)).

## 43.4 Z bunky do bunky: plazmidy a horizontálny prenos
<!-- rozsah: 370 -->

Baktéria môže gény prijať aj od inej baktérie, dokonca iného druhu – **horizontálny prenos génov** (HGT). Cesty sa líšia tým, v čom DNA k príjemcovi príde: voľná, vo fágu, alebo mostíkom medzi bunkami ([Obr. 43.5](#fig-mobil-prenos)).

> [!JADRO]
> **Transformácia** – voľná DNA. **Transdukcia** – DNA vo fágu. **Konjugácia** – plazmid cez mostík. Gény rezistencie nesú **R plazmidy**, transpozóny a integróny; antibiotikum ich nositeľov vyberá.

**Plazmidy** sú replikóny mimo chromozómu, bez ktorých baktéria prežije; často nesú gény virulencie alebo rezistencie (**R plazmidy**). **Konjugatívny plazmid** kóduje aj vlastný prenos.

**Transformácia.** Baktéria v stave **kompetencie**, ktorý závisí od jej fyziologického stavu, prijme voľnú DNA dlhú aspoň 500 nukleotidov. Vie to napríklad pneumokok, *Haemophilus*, *Neisseria*, *Bacillus* či *Staphylococcus*. Griffith ju opísal na pneumokokovi (1928): usmrtený kmeň s hladkými kolóniami premenil živý drsný na hladký. Avery a spol. (1944) ukázali, že premenu nesie DNA – nositeľka dedičnosti: v pokuse ju DNáza zruší. Nádorová transformácia bunky je iný pojem ([→ 45.1](45_onkogenne_virusy#sec-45-1)).

**Transdukcia.** Fág občas zabalí DNA baktérie a vnesie ju do ďalšej. Pri **všeobecnej** transdukcii balí DNA „na plnú hlavičku“, prenesie teda hocijaký úsek s približne rovnakou pravdepodobnosťou. Pri **špecializovanej** sa profág temperovaného fága pri indukcii zriedka vystrihne nepresne a vezme len gény pri mieste *att*.

**Konjugácia.** Darca nesie plazmid F (F⁺), príjemca nie (F⁻). Aspoň 25 génov *tra* kóduje 1–3 **F-pili**, ktoré sa uchytia na príjemcovi; mostíkom prejde takmer len plazmid F a príjemca sa stane darcom. V kmeni **Hfr** je F vložený v chromozóme a ťahá chromozómové gény s vysokou účinnosťou; prenos začína na počiatku vnútri F a ide jedným smerom, takže úsek F s génmi *tra* prejde posledný, až za celým chromozómom; mostík sa zvyčajne skôr preruší, preto príjemca väčšinou ostane F⁻. Nepresné vystrihnutie dá **plazmid F′** s kúskom chromozómu. Grampozitívne baktérie sa pri konjugácii zlepia adhezínmi.

| | Transformácia {zel} | Transdukcia {fial} | Konjugácia {tyrk} |
| --- | --- | --- | --- |
| DNA príde | voľná | vo fágu | mostíkom |
| Kontakt buniek | netreba | netreba | nutný |
| Čo prenesie | úsek ≥ 500 nt | hocijaký úsek, alebo gény pri *att* | plazmid, z Hfr chromozóm |
| Príjemca | kompetentný | hostiteľ fága | F⁻ |

![Obr. 43.5 — Tri cesty horizontálneho prenosu génov a čím sa líšia.](fig/fig-mobil-prenos.svg)

**Rezistencia.** Gén rezistencie chráni baktériu jednou zo štyroch ciest: enzým liek inaktivuje (napríklad β-laktamáza), bunka ho menej prijme, aktívne ho vypumpuje alebo zmení jeho cieľ. R plazmidy vznikli zo starších plazmidov, ktoré takéto gény nabrali. Ležia často v transpozóne (napríklad Tn3 s rezistenciou na ampicilín) alebo v **integróne**, ktorý miestovo špecifickou rekombináciou zachytáva **génové kazety**. Gén tak preskočí z chromozómu na plazmid a do iného druhu: *vanA* z enterokokov môže urobiť MRSA odolným na vankomycín. Antibiotikum v liečbe aj v krmive zvierat nositeľov zvýhodní; rezistencia baktérií súvisela v roku 2021 s vyše 4,7 milióna úmrtí (WHO).

## 43.5 Z miesta na miesto: transpozóny
<!-- rozsah: 245 -->

Transpozóny, úseky DNA presúvajúce sa v genóme, opísala McClintocková v 40. rokoch na pestrých zrnách kukurice (Nobelova cena 1983); v 60. rokoch sa našli v baktériách ako nosiče rezistencie. Delia sa podľa toho, či sa presúvajú ako DNA, alebo cez RNA.

> [!JADRO]
> **DNA transpozón**: transpozáza ho vystrihne a vloží. **Retrotranspozón**: RNA → reverzná transkriptáza → nová kópia. Mobilné prvky tvoria vyše 45 % ľudského genómu; aktívne sú L1, Alu a SVA.

**DNA transpozón** má na koncoch obrátené opakovania; **transpozáza** ho vystrihne a vloží inam (pri replikatívnej transpozícii ostane aj originál) a cieľ si takmer nevyberá. Bakteriálna **inzerčná sekvencia** (IS) má 800–2 000 nukleotidov: len gén transpozázy medzi opakovaniami asi po 20 nt. Dve IS okolo iných génov tvoria **zložený transpozón** – tak cestujú gény rezistencie. U človeka sú DNA transpozóny len neaktívne zvyšky.

**Retrotranspozón** sa prepíše do RNA, reverzná transkriptáza (RT) z nej urobí DNA a tá sa vloží inde; originál ostáva.
- **S LTR** – kóduje RT a integrázu ako retrovírus, bez obalu však bunku neopustí. Sem patria **ľudské endogénne retrovírusy** (HERV), zvyšky infekcií zárodočnej línie, asi 8 % genómu.
- **LINE-1** (L1; LINE – dlhý rozptýlený prvok, *long interspersed element*) – bez LTR, kóduje RT a endonukleázu. Reverzná transkripcia začne na zlomenom konci cieľovej DNA: voľný 3′ koniec slúži ako štart RT, ktorá prepíše RNA L1 priamo do cieľa. Asi 17 % genómu, jediná aktívna samostatná rodina.
- **Alu** (SINE – krátky rozptýlený prvok, *short interspersed element*; asi 300 bp) – vlastné enzýmy nemá, používa enzýmy L1; vyše milióna kópií, viac než 10 % genómu, nová inzercia asi raz na 20 pôrodov.
- **SVA** (SINE-VNTR-Alu) – zložený retrotranspozón, ktorý majú len hominidy.

Prvky drží v tichu metylácia DNA ([→ 24.2](24_epigenetika#sec-24-2)), v zárodočnej línii ju navedú piRNA s bielkovinami PIWI ([→ 25.2](25_nekodujuce_rna#sec-25-2)); vekom ju L1 stráca.

## 43.6 Klinika: vloženie, ktoré zasiahne gén
<!-- rozsah: 155 -->

Vložená DNA – provírus, vektor alebo retrotranspozón – mení gén; to je **inzerčná mutagenéza** ([→ 34.4](34_mutacie_mutageny#sec-34-4)). Následok určí miesto.

> [!JADRO]
> V géne → gén sa preruší. Pred génom → LTR ho môže zapnúť (protoonkogén → nádor). Príklady: provírus pri *Wnt-1*, vektor pri *LMO2*, L1 v *F8*.

**Zapnutie.** Provírus vírusu nádoru mliečnej žľazy myši (MMTV) vložený pred promótor génu *Wnt-1* ho prepisuje od LTR. Iné retrovírusy nesú hotový onkogén, ktorý kedysi rekombináciou prevzali z bunkového protoonkogénu ([→ 45.2](45_onkogenne_virusy#sec-45-2)). Retrovírusový vektor génovej terapie sa v klinických štúdiách vložil pri protoonkogéne *LMO2* a vyvolal leukémiu ([→ 54.3.1](54_genova_terapia#sub-54-3-1)).

**Prerušenie.** Nová inzercia L1 do génu faktora VIII (*F8*) spôsobila hemofíliu A, zdrojová kópia ležala na chromozóme 22; L1 v *CYBB* dáva chronickú granulomatóznu chorobu, SVA v *F9* ťažkú hemofíliu B. Najviac známych prípadov spôsobili Alu. Kópie prvkov navyše môžu nesprávne rekombinovať ([→ 40.6](40_chromozomove_aberacie#sec-40-6)).

> [!KLINIKA]
> **Vektor ako mutagén.** Vkladajúci sa vektor nesie riziko leukémie; laboratórne testy majú rizikové vloženia zachytiť pred liečbou.

## 43.7 Súhrn a rýchle rozlíšenie
<!-- rozsah: 75 -->

Súhrn ide po troch smeroch z 43.1.

| Prvok | Ako sa pohne | Enzým | Čo ostane | Klinika |
| --- | --- | --- | --- | --- |
| provírus | RNA → DNA → chromozóm | RT, integráza | natrvalo, s LTR | HIV, rezervoár |
| profág | DNA fága → chromozóm | integráza, excizionáza | do indukcie | toxíny: záškrt, cholera, Stx |
| plazmid | bunka → bunka | F-pili (gény *tra*) | mimo chromozómu | R plazmidy |
| DNA transpozón | vystrihni a vlož, alebo skopíruj (replikatívne) | transpozáza | presunie sa | Tn3, rezistencia |
| retrotranspozón | skopíruj cez RNA | RT (L1) | kópia navyše | L1 v *F8*, Alu |

## 43.8 Otázky na zopakovanie

```quiz
? Prečo retrovírus potrebuje integrázu, hoci RT už vyrobila hotovú dvojvláknovú DNA?
= Retrovírusová DNA sa v bunke sama nekopíruje; deliaca sa bunka by ju stratila. Až provírus v chromozóme sa replikuje s ním a prejde do dcérskych buniek. [→ 43.2](#sec-43-2)
? Prečo sa HIV stane odolným proti jednému lieku rýchlo, kým bunková DNA sa mení len zriedka?
= RT nemá 3′→5′ exonukleázu na korektúru a mýli sa oveľa častejšie; bunková polymeráza chybný koniec vystrihne. Preto sa lieči kombináciou. [→ 43.2](#sec-43-2), [→ 21.3](21_replikacia#sec-21-3)
? Prečo UV žiarenie spustí lýzu lyzogénnej baktérie?
= Poškodenie DNA aktivuje RecA, ten podnieti autoštiepenie represora cI ako pri LexA; Cro prevládne a profág sa vystrihne. [→ 43.3](#sec-43-3), [→ 36.6](36_reparacia#sec-36-6)
@ fig-kruh-lambda
? Prípad: dieťa s krvavou hnačkou po EHEC. Prečo mu lekár nedá ciprofloxacín?
= Fluorochinolón poškodí DNA, indukuje profág s génom *stx* a baktéria vytvorí viac Shigovho toxínu; pri podozrení na kmeň tvoriaci Shigov toxín sa antibiotiká nedávajú pre riziko hemolyticko-uremického syndrómu. [→ 43.3](#sec-43-3)
? Prečo po konjugácii s kmeňom Hfr ostáva príjemca väčšinou F⁻?
= Oblasť *tra* prejde až za celým chromozómom; mostík sa skôr preruší. [→ 43.4](#sec-43-4)
? Prečo Alu nedokáže skákať sama, a predsa má vyše milióna kópií?
= Nekóduje RT ani endonukleázu; používa enzýmy L1, ktorá je aktívna. [→ 43.5](#sec-43-5)
? Prípad: pacient s hemofíliou A, v géne *F8* nová inzercia L1. Odkiaľ prišla?
= Kópia L1 inde v genóme (tu na chromozóme 22) sa prepísala do RNA, RT z nej urobila DNA a tá sa vložila do *F8* – inzerčná mutagenéza. [→ 43.6](#sec-43-6)
```

## 43.9 Zdroje

**Učebnice (kontrola faktov)**

- Alberts B. a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002 – kap. 5 (Transposition and Conservative Site-specific Recombination) a kap. 7 (Two Proteins That Repress Each Other's Synthesis…). [NBK26845](https://www.ncbi.nlm.nih.gov/books/NBK26845/), [NBK26854](https://www.ncbi.nlm.nih.gov/books/NBK26854/), [NBK26890](https://www.ncbi.nlm.nih.gov/books/NBK26890/)
- Cooper G. M.: *The Cell: A Molecular Approach*, 2. vyd., Sunderland: Sinauer, 2000 – DNA Rearrangements. [NBK9937](https://www.ncbi.nlm.nih.gov/books/NBK9937/)
- Coffin J. M., Hughes S. H., Varmus H. E. (ed.): *Retroviruses*, Cold Spring Harbor Laboratory Press, 1997 – Integration; Overview of Reverse Transcription; Synthesis and Processing of Viral RNA; Living with Endogenous Retroviruses; Tumor Induction by Viruses Containing v-onc Genes; Reverse Transcriptase. [NBK19392](https://www.ncbi.nlm.nih.gov/books/NBK19392/), [NBK19409](https://www.ncbi.nlm.nih.gov/books/NBK19409/), [NBK19424](https://www.ncbi.nlm.nih.gov/books/NBK19424/), [NBK19367](https://www.ncbi.nlm.nih.gov/books/NBK19367/), [NBK19467](https://www.ncbi.nlm.nih.gov/books/NBK19467/), [NBK19435](https://www.ncbi.nlm.nih.gov/books/NBK19435/); Telesnitsky A., Goff S. P.: Reverse Transcriptase and the Generation of Retroviral DNA (abstrakt, PMID 21433342)
- Baron S. (ed.): *Medical Microbiology*, 4. vyd., 1996 – kap. 5 Genetics a kap. 62 Human Oncogenic RNA Viruses (staré vydanie; čísla a kliniku dopĺňajú novšie zdroje). [NBK7908](https://www.ncbi.nlm.nih.gov/books/NBK7908/), [NBK7998](https://www.ncbi.nlm.nih.gov/books/NBK7998/)
- Nickle T., Barrette-Ng I.: *Online Open Genetics*, 8.5 Cloning DNA – Plasmid Vectors (LibreTexts, CC BY-SA). [bio.libretexts.org](https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng))

**Databázy, odporúčania a prehľady**

- StatPearls, 2024–2026: HIV [NBK534860](https://www.ncbi.nlm.nih.gov/books/NBK534860/); Diphtheria [NBK560911](https://www.ncbi.nlm.nih.gov/books/NBK560911/); Cholera [NBK526099](https://www.ncbi.nlm.nih.gov/books/NBK526099/); Bacterial Gastroenteritis [NBK551643](https://www.ncbi.nlm.nih.gov/books/NBK551643/); Enterococcus [NBK567759](https://www.ncbi.nlm.nih.gov/books/NBK567759/); Bacteriophages [NBK493185](https://www.ncbi.nlm.nih.gov/books/NBK493185/)
- National Toxicology Program: Report on Carcinogens Monograph on Human Immunodeficiency Virus Type 1, 2016. [NBK580418](https://www.ncbi.nlm.nih.gov/books/NBK580418/)
- Varmus H.: *Discovering the src Progenitor* (NCBI Bookshelf). [NBK190611](https://www.ncbi.nlm.nih.gov/books/NBK190611/)
- WHO: [Antimicrobial resistance – fact sheet](https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance) (prístup 22. 12. 2026)
- Nobelprize.org: [The Nobel Prize in Physiology or Medicine 1975](https://www.nobelprize.org/prizes/medicine/1975/summary/); [Press release 1983](https://www.nobelprize.org/prizes/medicine/1983/press-release/)
- Retrovírusy a HIV (abstrakty): Roberts J. D., Bebenek K., Kunkel T. A.: *Science* 1988;242:1171 (PMID 2460925); Han Y. a kol.: *Nat Rev Microbiol* 2007;5:95 (PMID 17224919); Kufera J. T. a kol.: *J Exp Med* 2024;221:e20231511 (PMID 38270554); Allers K., Gaebler C., Schneider T.: *Dtsch Arztebl Int* 2026 (PMID 42839696); Myhre a kol.: *Nat Microbiol* 2026;11:1374 (PMID 41975092); Broccolo F. a kol.: *Pathogens* 2026;15:766 (PMID 42515093); Müller T. G. a kol.: *EMBO J* 2026;45:449 (PMID 41326693); Burdick R. C. a kol.: *Nat Commun* 2026;17:4840 (PMID 41957012); Ghosh K., Gupta M., Voth G. A.: *PNAS* 2026;123:e2617714123 (PMID 42900720); Todaro G. J.: *Ric Clin Lab* 1975;5:191 (PMID 59381)
- Lyzogénia a toxíny (abstrakty): Kobiler O. a kol.: *PNAS* 2005;102:4470 (PMID 15728384); McCabe B. C. a kol.: *J Bacteriol* 2005;187:5624 (PMID 16077107); Thomason L. C., Court D. L.: *FEMS Microbiol Lett* 2016;363:fnv244 (PMID 26705574); Sima a kol.: *Front Microbiol* 2026;17:1972752 (PMID 43032091); Hong A. a kol.: *Cell Host Microbe* 2026;34:1814 (PMID 42462716); Laird W., Groman N.: *J Virol* 1976;19:220 (PMID 820873); McLeod S. M. a kol.: *Mol Microbiol* 2005;57:347 (PMID 15978069); Quinones M. a kol.: *J Biol Chem* 2006;281:39407 (PMID 17046810); Gavric D., Knezevic P.: *Int J Antimicrob Agents* 2026;67:107655 (PMID 41167349); Seo U. S. a kol.: *Arch Microbiol* 2026;208:440 (PMID 42301365); Gong C. a kol.: *Nucleic Acids Res* 2024;52:856 (PMID 38084890)
- Prenos génov a rezistencia (abstrakty): Lorenz M. G., Wackernagel W.: *Microbiol Rev* 1994;58:563 (PMID 7968924); Carrada-Bravo T.: *Rev Chilena Infectol* 2016;33:61 (PMID 26965880); Belanger A. E. a kol.: *J Bacteriol* 2004;186:8164 (PMID 15576764); Borralho J. a kol.: *mBio* 2026;17:e0271625 (PMID 41773866); Wolput S. a kol.: *Nucleic Acids Res* 2024;52:7780 (PMID 38884209); Morgese a kol.: *Viruses* 2025;17:1474 (PMID 41305496); Thierauf A., Perez G., Maloy A. S.: *Methods Mol Biol* 2009;501:267 (PMID 19066827); Ben-Shir O., Burstein D.: bioRxiv 2026, preprint (DOI 10.64898/2026.12.17.774924); Darracq B. a kol.: *C R Biol* 2026;349:299 (PMID 43182668); Hosseini Bafghi M. a kol.: *Microbiologyopen* 2026;15:e70447 (PMID 42973105); Sun J. a kol.: *Cell Rep* 2026;46:118451 (PMID 43204216); Huang W. a kol.: *Front Plant Sci* 2026;17:2036416 (PMID 43141848); Abdallah E. M. a kol.: *Front Pharmacol* 2026;17:1699987 (PMID 42038316); Tonco D. C. a kol.: *Front Cell Infect Microbiol* 2026;16:1877136 (PMID 42639299); Joshi P. R. a kol.: *Iran J Microbiol* 2026;18:637 (PMID 42992021)
- Transpozóny a choroby (abstrakty): Benler S. a kol.: *mBio* 2021;12:e02938-21 (PMID 34872347); Hughes J. F., Coffin J. M.: *Genomics* 2002 (PMID 12408960); Mercado-Celin a kol.: *Curr Opin Immunol* 2026;102:102828 (PMID 42497488); Jia a kol.: *Retrovirology* 2022;19:11 (PMID 35676699); Turčić a kol.: *Int J Mol Sci* 2024;25:13360 (PMID 39769125); Patterson a kol.: *Genome Biol* 2026 (PMID 43200098); Kines K. J. a kol.: *Mob DNA* 2016;7:8 (PMID 27099633); Armoundas, Piperi: *Mech Ageing Dev* 2026 (PMID 42580558); Aktaş T. a kol.: *Nature* 2017 (PMID 28355180); Kim a kol.: *Genomics Inform* 2016 (PMID 27729835); Ade C., Roy-Engel A. M.: *Methods Mol Biol* 2016;1400:183 (PMID 26895055); Luqman-Fatah A. a kol.: *RNA Biol* 2024;21:11 (PMID 39396200); Cuenca-Guardiola a kol.: *Sci Rep* 2025 (PMID 40281075); Chowdhury a kol.: *Nature* 2026;650:779 (PMID 41535457); Dias Mirandela M. a kol.: *Nature* 2024;634:979 (PMID 39294378); Chiappinelli K. B., Burns K. H.: *Cancer Discov* 2026 (PMID 41997583); Das a kol.: *Mob DNA* 2022;13:30 (PMID 36461093); Dombroski B. A., Scott A. F., Kazazian H. H.: *PNAS* 1993;90:6513 (PMID 8393568); Niu Y. a kol.: *Nucleic Acids Res* 2022;50:2493 (PMID 35212372); Roos D., de Boer M.: *Eur J Clin Invest* 2018 (PMID 29774526); Nakamura Y. a kol.: *Int J Hematol* 2015;102:134 (PMID 25739383); Cesana D. a kol.: *Nat Commun* 2024;15:3662 (PMID 38688902); Bastone A. L. a kol.: *Mol Ther Methods Clin Dev* 2023;30:515 (PMID 37693949); Kirby A. E. a kol.: *Mob DNA* 2025;16:42 (PMID 41199327); Zhou Z. a kol.: *STAR Protoc* 2026;7:104468 (PMID 41903144); Vörösvácki D. a kol.: *Biomolecules* 2026;16:1247 (PMID 42793079)

**Obrázky**

Vlastné schémy (Obr. 43.1, 43.4, 43.5) z faktov kapitoly a dve fotografie (Obr. 43.2, 43.3) s voľnou licenciou; zdroj a licencia každej sú v popisku obrázka a v registri `ZDROJE-OBRAZKOV.md`.
