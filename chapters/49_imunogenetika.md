---
num: 49
title: Imunogenetika: protilátky, TCR a HLA
part: Imunogenetika
crumb: Imunogenetika
eyebrow: Imunogenetika · receptory lymfocytov a HLA
standfirst: Prečo každý lymfocyt rozpozná niečo iné a prečo telo odmietne štep od cudzieho človeka? Kapitola triedi gény imunity podľa toho, odkiaľ ich bunka má: receptor si lymfocyt poskladá sám z úsekov DNA (protilátky, receptor T-lymfocytu), molekulu HLA dostane človek hotovú od rodičov. Napokon ukáže, čo prinesie porucha jedných aj druhých – imunodeficienciu, nezhodu pri transplantácii a riziko niektorých chorôb. Na osi knihy ide od molekuly cez dedičnosť k poruche a zásahu.
deps: [→ 36.5.2 Zlepiť: NHEJ](36_reparacia#sub-36-5-2) · [→ 26.4.2 Kodominancia](26_mendelizmus#sub-26-4-2) · [→ 29.6 Väzbová nerovnováha](29_vazba_genov#sec-29-6)
next: [→ 50 Hybridizačné metódy, reštrikcia a rekombinantná DNA](50_hybridizacia_restrikcia)
reviewed: —
stupen: A
rozsah_dovod: pokrytie podkladu – kapitola je domovom troch tém naraz (gény receptorov lymfocytov: V(D)J, exklúzia, hypermutácia, TCR; HLA so štyrmi povinnými výpočtami: haplotypy, segregácia a odvodenie antigénov v rodine, frekvencia v populácii, kompatibilný darca; karta SCID s ďalšími imunodeficienciami) plus rámec vrodenej imunity a komplementu, ktorý má domov tu; audit snímok 23. 12.: lyzozým a mikroflóra, CD40LG pri hyper-IgM, zastaraný počet génov
---

## 49.1 Dve genetiky imunity
<!-- rozsah: 291 -->

Imunita chráni telo v dvoch vrstvách: **vrodená (nešpecifická)** zasiahne rýchlo v mieste infekcie, **adaptívna (špecifická)** sa spustí po nej a mieri na konkrétny **antigén**. Adaptívna stojí na dvoch genetikách, podľa ktorých sa delí kapitola (Obr. 49.1). Receptor si každý lymfocyt **poskladá sám** z úsekov DNA (49.2–49.6); molekulu **HLA**, na ktorej T-lymfocyt antigén vidí, dostane človek **hotovú od rodičov** (49.7, 49.8). Ich poruchy rozoberá 49.9.

> [!JADRO]
> **Receptor lymfocytu** = gén poskladaný v bunke → každý klon iný. **HLA** = gén zdedený od rodičov → rovnaký v bunkách, iný u ľudí. Zlyhá skladanie → imunodeficiencia; iné HLA → odmietnutie štepu.

Vrodená imunita rozpozná znaky spoločné celým skupinám mikróbov. Zastaví ich epitel kože a slizníc s hlienom a antimikróbnymi peptidmi (defenzínmi); **lyzozým** v slzách a slinách štiepi peptidoglykán steny baktérií. Neškodná **mikroflóra** povrchov odoberá pôvodcom chorôb živiny a miesta prichytenia; keď ju vybije antibiotikum, nákaza je ľahšia. Kto prenikne, vyvolá zápal: prvé prídu **neutrofily**, po nich monocyty (v tkanive makrofágy) a mikrób pohltia. **Komplement** mikrób označí pre fagocyt (**opsonizácia**), zosilní zápal a vytvorí v jeho membráne pór, ktorý ho môže zabiť.

Z antigénu – bielkoviny, polysacharidu puzdra baktérie – rozpozná lymfocyt len malú časť, **epitop** (antigénnu determinantu); antigén ich nesie spravidla viac. Malý **haptén** protilátka naviaže, tvorbu protilátok však vyvolá až pripojený na väčšiu bielkovinu. Obe vrstvy spájajú makrofágy a dendritické bunky: mikrób pohltia v tkanive a odnesú do uzliny, kde ho ukážu lymfocytom.

> [!POCUT]
> **Antigén nad 10 000 (10 kDa)** ako hranica imunogénnosti: doklad sme nenašli.

Lymfocyty vznikajú v **centrálnych lymfatických orgánoch** (B-lymfocyty v kostnej dreni, u plodu v pečeni; T-lymfocyty v týmuse) a antigén stretnú v **periférnych** (uzliny, slezina). Z B-lymfocytu sa stane **plazmatická bunka**, ktorá vylučuje protilátky (**humorálna odpoveď**); T-lymfocyt zabíja infikované bunky alebo pomáha iným (**bunková odpoveď**). **NK bunky** (prirodzení zabíjači) sú cytotoxické lymfocyty vrodenej imunity bez receptora pre konkrétny antigén: bunku s vírusom či nádorovú zabijú apoptózou, ak má na povrchu málo HLA triedy I ([→ 49.7](#sec-49-7)). Lymfocyt v nátere: [→ 2.6](02_mikroskopia_preparaty#sec-2-6).

![Obr. 49.1 — Mapa kapitoly. Vľavo gény, ktoré si lymfocyt poskladá sám, vpravo zdedené HLA; dole, čo prinesie ich porucha.](fig/fig-imuno-mapa.svg)

## 49.2 Protilátka: ramená na epitop, stopka na účinok
<!-- rozsah: 337 -->

Protilátka (**imunoglobulín**, Ig) má dve časti: jedna viaže epitop, druhá určuje účinok. V membráne B-lymfocytu slúži ako receptor (**BCR**); vylučovaná forma sa líši len koncom ťažkého reťazca; ten vzniká iným spracovaním prepisu RNA ([→ 22.4.3](22_transkripcia#sub-22-4-3)).

> [!JADRO]
> Väzbové miesto = **V-časti** oboch reťazcov vo **Fab** → špecifita. Stopka **Fc** z C-častí → účinok a trieda (μ, δ, γ, ε, α).

Molekulu skladajú štyri reťazce zopnuté disulfidovými mostíkmi: pár **ťažkých (H)** s ≈ 440 aminokyselinami (≈ 50 kDa) a pár **ľahkých (L)** s ≈ 220 (≈ 25 kDa), v každom páre zhodné. Prvých ≈ 110 aminokyselín od N-konca tvorí **variabilnú (V) časť**, zvyšok **konštantnú (C)**. Väzbové miesto skladajú slučky **CDR1–3** z V-častí oboch reťazcov, špecifitu teda určí ich dvojica. Papaín molekulu rozštiepi na dva **Fab**, ktoré viažu antigén, a **Fc**, ktorý ho neviaže; spája ich pánt. Ľahký reťazec je **κ** alebo **λ** (funkčne rovnaké, v molekule vždy dva rovnaké). **Triedu (izotyp)** určí C-časť ťažkého reťazca (tabuľka); spolu tvoria ≈ 20 % bielkovín plazmy.

> [!POZOR]
> **Fab nie je ľahký reťazec.** Obsahuje celý ľahký reťazec a k nemu V-časť a prvú C-doménu (C<sub>H</sub>1) ťažkého. Fc je zvyšok oboch ťažkých reťazcov.
>
> **Ťažký reťazec má ≈ 50 kDa, ľahký ≈ 25 kDa** – údaj 60 a 23 kDa s prameňmi nesedí.

| Trieda | Ťažký reťazec | Forma a čím sa líši |
| --- | --- | --- |
| IgM | μ | v krvi pentamér s 10 väzbovými miestami; prvá v odpovedi, najúčinnejšie spustí komplement |
| IgD | δ | vylučuje sa málo; spolu s IgM receptor B-lymfocytu |
| IgG | γ; IgG1–4 podľa množstva v sére | monomér; prejde placentou, označí mikrób pre fagocyt a spustí komplement |
| IgA | α | monomér či dimér; prejde epitelom na sliznice, do mlieka, slín a sĺz |
| IgE | ε | monomér; v krvi stopy, sedí na žírnych bunkách – alergia |

> [!KLINIKA]
> **IgG matky a myelóm.** IgG prejde placentou – novorodenec ho má v plazme toľko ako matka –, no tak prejde aj anti-D ([→ 27.7](27_krvne_skupiny#sec-27-7)). Myelóm je klon plazmatickej bunky a vylučuje jediný druh Ig, monoklonálnu protilátku ([→ 8.6](08_er_ribozomy#sec-8-6)); v laboratóriu ju dá hybridóm ([→ 52.3](52_fuzia_monoklonalne#sec-52-3)).

> [!POCUT]
> **Podiely tried v sére a ich hmotnosti** sme doslovne nenašli; isté je poradie IgG1–4 podľa množstva a stopy IgE v krvi.

![Obr. 49.2 — Plazmatické bunky v nátere kostnej drene pacienta s myelómom. Hľadaj okrúhle jadro posadené excentricky v bunke.](img/myelom-nater.jpg "Dr Osaro Erhabor · Wikimedia Commons · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Plasma_Cells_in_a_Marrow_film_on_a_Myeloma_patient.jpg | fw=420")

## 49.3 Gény protilátok: stavebnica z úsekov DNA
<!-- rozsah: 453 -->

Človek vytvorí ≥ 10<sup>11</sup>–10<sup>12</sup> rôznych protilátok z troch lokusov, lebo každý B-lymfocyt poskladá V-časť z oddelených **génových segmentov** (angl. *gene segments*). Sekcia ide v poradí deja: segmenty v DNA, ich spojenie, počet kombinácií.

> [!JADRO]
> Segmenty **V, D, J** → **RAG1/2** strihne pri signálnej sekvencii (RSS) → oprava zlomov spojí → jedinečný V-exón. Výber segmentov × nepresný spoj × párovanie ťažkého a ľahkého reťazca = obrovský repertoár.

### 49.3.1 Tri lokusy, štyri druhy segmentov

Ťažký reťazec kóduje **IGH** (14q32.33), ľahký κ **IGK** (2p11), λ **IGL** (22q11). Lokus (v starších textoch *komplexný gén*) je rad segmentov (*subgénov*) **V** (variabilné), **D** (diverzitné, len IGH), **J** (spájacie) a **C** (konštantné); V-časť ťažkého reťazca vzniká z V + D + J, ľahkého z V + J; v ľahkom reťazci kóduje V prvých 95–101 aminokyselín, J zvyšok (najviac 13). IGH má viac než 40 funkčných V (starší údaj 65), ≈ 27 D a 6 J; IGK ≈ 40 V a 5 J; IGL ≈ 30 V a 4 J. K J leží najbližšie C<sub>μ</sub>.

> [!POCUT]
> **Dĺžky úsekov J a D ťažkého reťazca** v aminokyselinách: doklad sme nenašli.

> [!IMPORTANT]
> **[R] Jeden gén na každú protilátku?**
> Kedysi *germinálna teória*: každý reťazec má vlastný zdedený gén. Dnes: sondy pre V a C našli v zárodočnej DNA dva rôzne reštrikčné fragmenty, v nádorovej B-bunke jeden – gén sa skladá až v lymfocyte (Tonegawa, Nobelova cena 1987).

### 49.3.2 Spojenie: V(D)J rekombinácia

Pri každom segmente leží **rekombinačná signálna sekvencia** (RSS): heptamér CACAGTG, medzerník (angl. *spacer*) s 12 alebo 23 nukleotidmi a nonamér. Spoja sa len segmenty s medzerníkmi 12 a 23 (**pravidlo 12/23**): V a J ťažkého reťazca majú 23, D má 12 na oboch stranách, preto V nepreskočí D. **RAG1 a RAG2**, bielkoviny len lymfocytov, pri RSS prestrihnú obe vlákna a konce segmentov uzavrú do vlásenky; spojí ich NHEJ s ligázou IV, bežná oprava dvojvláknových zlomov ([→ 36.5.2](36_reparacia#sub-36-5-2)). Najprv sa spojí D s J, potom V s DJ; DNA medzi nimi sa vystrihne ako kruh a vznikne jedinečný V-exón (Obr. 49.3).

```chain
zárodočný lokus IGH → **RAG1/2** prestrihnú pri RSS → spoj D–J → spoj V–DJ (NHEJ, ligáza IV) → prepis od V po C<sub>μ</sub> a zostrih → **reťazec μ, IgM na povrchu B-lymfocytu**
```

![Obr. 49.3 — V(D)J rekombinácia v lokuse IGH. Sleduj, ako sa po dvoch strihoch priblíži jeden V, jeden D a jeden J a čo sa vystrihne.](fig/fig-vdj.svg)

Spoj je nepresný (**junkčná diverzita**): konce strácajú nukleotidy, pribudnú **P-nukleotidy** (z otvorenej vlásenky) a **N-nukleotidy**, ktoré bez predlohy pridá **TdT** (terminálna deoxynukleotidyltransferáza), hlavne v ťažkom reťazci. Repertoár tým narastie o niekoľko rádov, no asi dve z troch preskupení porušia čítací rámec.

### 49.3.3 Odkiaľ toľko špecifít

Rozmanitosť sa násobí, lebo výber v každom kroku je nezávislý a párovanie ťažkého reťazca s ľahkým je ľubovoľné. Už samotné segmenty dajú pri zjednodušení na 50 V, 25 D a 6 J 7 500 ťažkých V-častí (50 × 25 × 6) a 320 ľahkých (40 × 5 κ + 30 × 4 λ), spolu 2,4 × 10<sup>6</sup> dvojíc. Do ≥ 10<sup>11</sup> chýbajú vyše štyri rády: dodá ich nepresný spoj a po aktivácii hypermutácia ([→ 49.5](#sec-49-5)).

> [!POZOR]
> **≈ 10<sup>5</sup> génov je zastaraný údaj:** génov pre bielkoviny je ≈ 20 000 ([→ 4.5](04_nukleove_kyseliny_geny#sec-4-5)), protilátok ≥ 10<sup>11</sup>.

## 49.4 Jeden lymfocyt, jeden receptor
<!-- rozsah: 196 -->

Klonálna selekcia potrebuje, aby mal každý B-lymfocyt receptor jedinej špecificity; zaručí to skladanie po jednej alele s brzdou po prvom úspechu.

> [!JADRO]
> Šesť lokusov v bunke (po 2 × IGH, IGK, IGL), použije sa jeden ťažký a jeden ľahký. Prvý funkčný spoj → stop ďalšiemu (**alelická a izotypová exklúzia**) → jeden klon, jedna špecifita.

Diploidná bunka nesie šesť lokusov: po dva IGH, IGK a IGL. D sa s J spojí na oboch alelách IGH, V s DJ najprv len na jednej. Funkčný ťažký reťazec ďalšie preskupovanie zastaví a druhá alela ostane nevyužitá (**alelická exklúzia**, angl. *allelic exclusion*); nefunkčný spoj nie, bunka skúsi druhú alelu. Ľahký reťazec pochádza len z κ, alebo len z λ (**izotypová exklúzia**). Výnimkou sú zriedkavé B-lymfocyty s dvoma receptormi.

Lymfocyt je zaviazaný k jednému epitopu skôr, než ho stretne (**klonálna selekcia**). Reakcia má tri fázy: **rozpoznanie** – antigén v periférnom orgáne aktivuje klon, ktorého receptor mu sedí; **množenie** – klon sa namnoží, väčšinou na efektorové bunky, časť na **pamäťové**; **efektorová fáza** – plazmatické bunky vylučujú protilátky, T-lymfocyty zabíjajú alebo pomáhajú. Efektorové bunky žijú dni až týždne, pamäťové celý život a pri ďalšom stretnutí reagujú rýchlejšie. Väčšina lymfocytov však zahynie už v centrálnom orgáne.

## 49.5 Po stretnutí s antigénom: hypermutácia a prepnutie triedy
<!-- rozsah: 219 -->

Aktivovaný B-lymfocyt mení svoj gén ešte raz, tentoraz bez RAG: vo V-časti kvôli pevnejšej väzbe, pri C-časti kvôli inému účinku. Oba deje spúšťa enzým **AID** (aktiváciou indukovaná cytidíndeamináza, gén *AICDA*).

> [!JADRO]
> **AID** → hypermutácia V-časti → antigén vyberie pevnejšie viažuce klony (⟳ afinitné dozrievanie). **AID** → prepnutie triedy: rovnaká V-časť, iná C-časť. TCR nemá ani jedno.

**Somatická hypermutácia** (SHM) vnáša do V-časti oboch reťazcov bodové mutácie asi milión-krát častejšie, než gény mutujú inak. Väzba sa mení náhodne; ďalej sa delia bunky, ktorých receptor antigén zachytí lepšie, a ich potomstvo mutuje znova (⟳, Obr. 49.4). Tak vzniká **afinitné dozrievanie** (angl. *affinity maturation*): protilátky neskorej odpovede viažu pevnejšie než prvé.

![Obr. 49.4 — Afinitné dozrievanie ako kruh. Bod zvratu je výber antigénom: ďalej sa delí len bunka, ktorej receptor ho viaže lepšie.](fig/fig-kruh-afinita.svg)

**Bod zvratu =** výber antigénom; **keď chýba spúšťač** (AID), hypermutácia nenastane a protilátky ostanú na úrovni prvej odpovede.

**Prepnutie triedy** (CSR, angl. *class switch recombination*) spojí dve **prepínacie oblasti** pred génmi C; DNA medzi nimi aj s C<sub>μ</sub> sa vystrihne a V-exón sa dostane k C<sub>γ</sub>, C<sub>α</sub> či C<sub>ε</sub>. Špecifita ostane, mení sa účinok. Na rozdiel od V(D)J je prepnutie vždy produktívne, nastane až po stimulácii antigénom, smer určia cytokíny T-lymfocytov a je nevratné. Prvou protilátkou odpovede je preto IgM: C<sub>μ</sub> leží najbližšie.

> [!IMPORTANT]
> **[R] AID**
> Kedysi (okolo roku 2002) neznámy enzým podobný úpravcom RNA; dnes: AID je cytidíndeamináza.

## 49.6 Receptor T-lymfocytu: tá istá stavebnica, iné použitie
<!-- rozsah: 221 -->

T-lymfocyt skladá svoj receptor (**TCR**, angl. *T-cell receptor*) tými istými RSS a enzýmami ako B-lymfocyt; líši sa tým, čo rozpozná, a tým, že po aktivácii sa jeho gén už nemení.

> [!JADRO]
> **TCR** α:β (väčšina) alebo γ:δ; V(D)J ako pri Ig. Vidí peptid na HLA, nevylučuje sa, nemutuje, triedu nemení. Týmus ponechá bunky, ktoré vlastné HLA viažu, ale nie príliš silno.

Väčšina T-lymfocytov má reťazce **α a β**, menšina **γ a δ**. Lokus **TRA** sa podobá ľahkému reťazcu (V, J; až 61 J<sub>α</sub> na ≈ 80 kb), **TRB** ťažkému (V, D, J). TRA a TRD ležia na 14q11.2, TRB na 7q34, TRG na 7p14; lokus δ leží celý vnútri lokusu α medzi V<sub>α</sub> a J<sub>α</sub>, preto ho preskupenie α vystrihne. TCR sa nevylučuje; rozmanitosť nesie spoj v slučke CDR3.

> [!POCUT]
> **Počty segmentov V a J v lokusoch TCR** (okrem 61 J<sub>α</sub>): doklad sme nenašli.

TCR vidí len peptid na HLA ([→ 49.7](#sec-49-7)): bunky CD8 (cytotoxické) na HLA triedy I, bunky CD4 (pomocné) na HLA triedy II. V kôre týmusu sa TCR preskupí; prežije bunka, ktorá viaže vlastné HLA s vlastným peptidom (**pozitívna selekcia**), a apoptózou ([→ 46.2](46_apoptoza_nekroza#sec-46-2)) zahynie tá, ktorá ich viaže príliš silno (**negatívna selekcia**). Tak vzniká **centrálna tolerancia** voči vlastnému.

## 49.7 HLA: zdedená molekula, ktorá ukazuje peptid
<!-- rozsah: 431 -->

Gény HLA si bunka nepreskupuje – človek ich zdedí a vo všetkých bunkách sú rovnaké. Názov HLA (ľudský leukocytový antigén) vznikol preto, že sérum senzibilizovaných ľudí zhlukovalo leukocyty len niektorých darcov. Ležia v **MHC** (hlavnom histokompatibilnom komplexe) na 6p21.3: ≈ 260 génov na ≈ 4 Mb, vo väzbovej mape ≈ 4 cM ([→ 29.4](29_vazba_genov#sec-29-4)). Delia sa podľa toho, čo robí ich produkt (tabuľka).

> [!JADRO]
> **HLA I** (A, B, C) na bunkách s jadrom → peptid pre CD8; **HLA II** (DR, DQ, DP) na bunkách prezentujúcich antigén → peptid pre CD4. Polymorfizmus najvyšší zo všetkých génov, alely kodominantné, dedia sa v **haplotype**.

| | Trieda I {zel} | Trieda II {fial} | Trieda III {tyrk} |
| --- | --- | --- | --- |
| Gény | HLA-A, -B, -C (reťazec α); β<sub>2</sub>-mikroglobulín z chromozómu 15 | páry α a β: HLA-DR, -DQ, -DP | komplement C2, C4, faktor B; TNF, lymfotoxín |
| Kde | všetky bunky s jadrom, nie erytrocyt | bunky prezentujúce antigén (APC): B-lymfocyty, makrofágy, dendritické bunky; inde po cytokínoch | – |
| Ukáže | peptid z cytosolu bunkám CD8 | peptid z vezikúl bunkám CD4 | peptid neukazuje |

**Polymorfizmus** (variant aspoň u 1 % ľudí, [→ 38.6](38_enzymopatie_farmakogenetika#sec-38-6)) je tu najvyšší zo všetkých génov: IPD-IMGT/HLA eviduje k 22. 12. 2026 46 146 alel HLA (31 311 triedy I, 14 835 triedy II). Nepolymorfný je len reťazec DRα. Alely sa líšia až o 20 aminokyselín, hlavne v ryhe pre peptid, preto každá ukáže iný výber peptidov.

Alely sú **kodominantné** ([→ 26.4.2](26_mendelizmus#sub-26-4-2)): heterozygot tvorí typicky šesť molekúl triedy I a osem triedy II. Genotyp HLA sa teda prejaví vždy (úplná penetrancia), no množstvo molekúl na povrchu aj ich rozloženie v tkanivách sa mení (premenlivá expresivita, [→ 26.7](26_mendelizmus#sec-26-7)). Neúplná penetrancia sa týka až choroby viazanej na alelu ([→ 49.9.2](#sub-49-9-2)). **Nulová alela** (značka N) molekulu na povrch nedostane. Jediný antigén na lokuse preto znamená homozygota alebo heterozygota s nulovou či neurčenou („blank“) alelou; rozhodne DNA alebo rodina. Typizácia sa kedysi robila protilátkami (sérologicky), dnes z DNA: PCR (SSO, SSP) a NGS.

Alely jedného chromozómu 6 tvoria **haplotyp**, ktorý sa obvykle dedí celý (rekombinácia v oblasti presahuje 1 % na meiózu, [→ 49.8.1](#sub-49-8-1)); niektoré kombinácie sú v populácii častejšie, než by dala náhoda – väzbová nerovnováha ([→ 29.6](29_vazba_genov#sec-29-6)).

> [!KVANT]
> **Zadanie:** Štyri lokusy majú 6, 12, 1 a 9 alel – koľko je haplotypov, genotypov a fenotypov? **Postup:** haplotypy 6 × 12 × 1 × 9 = 648; genotypy (dvojice haplotypov) 648 × 649 / 2 = 210 276; fenotypy (lokus po lokuse, z n alel n(n + 1)/2) 21 × 78 × 1 × 45 = 73 710 – lokus s jedinou alelou násobí jednotkou a nič nepridá. **Výsledok:** fenotypov je asi trikrát menej (pomer ≈ 2,9). **Prečo:** fenotyp neukáže, ktoré alely ležia na jednom chromozóme; to ukáže rodina.

> [!POCUT]
> **Oblasť „D“** – staršie označenie triedy II (dnes HLA-DR, -DQ, -DP); doslovne sme ho nenašli.

## 49.8 HLA v rodine a pri transplantácii
<!-- rozsah: 636 -->

Haplotypy HLA sa dedia ako celky podľa Mendelových pravidiel, takže zhodu v rodine vypočítame; mimo rodiny ju určí frekvencia haplotypov. Oboje rozhodne, kde hľadať darcu.

> [!JADRO]
> Súrodenec zhodný v oboch haplotypoch: 25 %. Rodič a dieťa: vždy zhoda v jednom. Nepríbuzný: súčin frekvencií haplotypov → registre. Zhoda HLA odmietnutie zmenší, odstráni ho len u jednovaječných dvojčiat.

### 49.8.1 Rodina: štyri kombinácie haplotypov

Otec s haplotypmi a/b a matka s c/d dajú každému dieťaťu po jednom haplotype: ac, ad, bc alebo bd, každú kombináciu s pravdepodobnosťou 1/4 (Punnettova tabuľka, Obr. 49.5). Dvaja súrodenci sú **HLA-identickí** (zhodní v oboch haplotypoch) s pravdepodobnosťou 25 %, **haploidentickí** (v jednom) s 50 % a nezhodní s 25 %. Rodič a dieťa zdieľajú vždy práve jeden haplotyp. Rekombinácia (49.7) dá dieťaťu nečakaný haplotyp, preto zhodu súrodenca potvrdí rodinná štúdia.

![Obr. 49.5 — Segregácia haplotypov HLA v rodine. Punnettova tabuľka: riadky sú haplotypy otca, stĺpce matky. Hľadaj, že každé dieťa má jeden haplotyp z riadku a jeden zo stĺpca.](fig/fig-hla-rodina.svg)

Každý antigén dieťaťa preto nesie aspoň jeden rodič; z dvoch antigénov rodiča na lokuse prejde každý s pravdepodobnosťou 1/2 a viac ako dva na lokus dieťa nemá.

> [!KVANT]
> **Zadanie:** Otec: A26, A68, B13, B57, DR7, DR13; matka: A29, A33, B14, B51, DR11, DR16. Zdravé deti: A26, A29, B51, B57, DR7, DR11 a A29, A68, B13, B51, DR11, DR13; choré: A26, A33, B14, B57, DR7, DR16. Je v rodine HLA-identický darca? **Postup:** obe zdravé deti majú od matky A29–B51–DR11 (c), jej druhý haplotyp je A33–B14–DR16 (d); od otca dostali A26–B57–DR7 (a) a A68–B13–DR13 (b); choré dieťa je ad. **Výsledok:** súrodenec ac je s chorým haploidentický (zdieľa a), bc nezhodný; identický chýba. **Prečo:** spoločné antigény detí prezradia, ktoré alely ležia spolu.

### 49.8.2 Populácia: frekvencia haplotypov

U nepríbuzných platí Hardyho–Weinbergov zákon pre viac alel ([→ 32.3.3](32_populacna_genetika#sub-32-3-3)): genotyp z haplotypov s frekvenciami p a q má frekvenciu 2pq, homozygot p². Antigén s frekvenciou alely p nesie 1 − (1 − p)² ľudí, pri p = 0,15 asi 28 %. Pacienta s haplotypmi s frekvenciami 0,05 a 0,01 je náhodný nepríbuzný plne zhodný s pravdepodobnosťou 2 × 0,05 × 0,01 = 0,001, teda jeden z 1 000.

**Kompatibilný darca** nenesie antigén, ktorý príjemca nemá (T-lymfocyty príjemcu rozpoznajú nezhodný komplex HLA–peptid), každá jeho alela je teda jednou z alel príjemcu. Pre príjemcu A32, A68 / B13, B57 je jeho frekvencia (p<sub>A32</sub> + p<sub>A68</sub>)² × (p<sub>B13</sub> + p<sub>B57</sub>)², ak väzbovú nerovnováhu zanedbáme; pri zvolených 0,04 + 0,05 a 0,03 + 0,04 je to 0,09² × 0,07² ≈ 0,00004, asi jeden z 25 000. Darcu preto hľadajú registre; plne zhodného (10/10) nájdu (podľa registra) pre viac než 75 % Európanov, pre Afroameričanov menej než 30 %.

### 49.8.3 Výber darcu a odmietnutie štepu

Pri transplantácii krvotvorných buniek (HSCT) je prvou voľbou HLA-identický súrodenec (12 z 12 alel v lokusoch A, B, C, DRB1, DQB1 a DPB1), potom nepríbuzný darca zhodný 8/8 v lokusoch A, B, C a DRB1 (v Európe často 10/10 s DQB1), napokon 7/8 (9/10) alebo haploidentický príbuzný, ktorého má viac než 90 % pacientov. Po zhode HLA rozhoduje najviac vek darcu. Pri obličke, najčastejšie transplantovanom orgáne, nezhoda HLA zhoršuje výsledok a **krížová skúška** (angl. *crossmatch*) hľadá v sére príjemcu protilátky proti HLA darcu (DSA, angl. *donor-specific antibodies*), ktoré vznikli senzibilizáciou.

> [!POCUT]
> **Príčiny senzibilizácie** (transfúzie, tehotenstvá, predošlý štep): doklad sme nenašli.

Štep odmietajú T-lymfocyty príjemcu dvoma cestami: priamo rozpoznajú celý cudzí komplex HLA–peptid na bunke štepu, nepriamo peptidy z cudzieho HLA, ktoré im ukáže vlastné HLA. Priamo reaguje 1–10 % T-buniek a to poháňa akútne odmietnutie, preto imunosupresiu potrebuje každý príjemca okrem jednovaječného dvojčaťa. Pri HSCT napadnú T-lymfocyty darcu tkanivá príjemcu (**reakcia štepu proti hostiteľovi**, GVHD) aj po HLA-identickom súrodencovi, lebo ich cieľom sú **minoritné histokompatibilné antigény** – polymorfné peptidy z iných génov.

> [!KLINIKA]
> **Pozitívna krížová skúška.** Protilátky príjemcu s komplementom zabijú lymfocyty darcu v skúmavke; obličku by zničili hneď (hyperakútne odmietnutie), preto sa zvyčajne netransplantuje. Pri HSCT sa treba vyhnúť darcovi, proti ktorého HLA má príjemca DSA.

## 49.9 Keď gény imunity zlyhajú
<!-- rozsah: 600 -->

Gén imunity ohrozí zdravie dvoma spôsobmi, podľa ktorých sa sekcia delí: funkcia chýba (vrodená porucha imunity), alebo funguje, no alela zvýši riziko autoimunity či reakcie na liek.

> [!JADRO]
> **Chýba funkcia** → imunodeficiencia → infekcie; liečba HSCT, génová terapia, protilátky. **Riziková alela HLA** → choroba len u časti nosičov.

### 49.9.1 Chýba funkcia: primárne imunodeficiencie

**Primárne imunodeficiencie** (vrodené poruchy imunity, angl. *inborn errors of immunity*) spôsobujú varianty génov vývinu alebo práce imunity; IUIS (2024) ich pozná v 508 génoch a triedi podľa zložky, ktorá zlyhá. Takmer polovica sú poruchy tvorby protilátok, najčastejšou jednotlivou je **selektívny deficit IgA** (1 z 300–700 ľudí európskeho pôvodu).

**Ťažká kombinovaná imunodeficiencia** (SCID) je najťažšia porucha T-lymfocytov, často aj B a NK buniek. Postihne asi 1 z 58 000 novorodencov (skríning v USA); dieťa má ťažké infekcie, neprospieva a bez transplantácie krvotvorných buniek či génovej terapie zomiera. Chýbajúce línie určí gén:

- **X-SCID** (*IL2RG*, X-viazaná recesívna, [→ 30.5.1](30_dedicnost_pohlavie#sub-30-5-1)) patrí k najčastejším. Gén kóduje **spoločný reťazec γ** cytokínových receptorov; bez signálu IL-7 a IL-15 nevzniknú T ani NK bunky, B áno (T–B+NK–). Prenášačka odovzdá variant v každom tehotenstve s pravdepodobnosťou 50 %.
- **Deficit ADA** (*ADA*, AR): chýba enzým odbúravania purínov a toxické metabolity adenínu zabíjajú lymfocyty všetkých línií; asi 80 % chorých ochorie ako dojčatá.
- **Deficit RAG** (*RAG1*, *RAG2*): bez V(D)J rekombinácie niet receptora, chýbajú T aj B-lymfocyty ([→ 49.3.2](#sub-49-3-2)). Hypomorfný variant (funkcia len znížená) dá „netesný“ SCID, napríklad **Omennov syndróm**.

Ostatné poruchy sa líšia tým, ktorá zložka chýba:

| Porucha | Gén, dedičnosť | Čo chýba | Nález |
| --- | --- | --- | --- |
| X-viazaná agamaglobulinémia (XLA) | *BTK*, XR | kináza signálu z BCR → B-lymfocyty nedozrejú | B-lymfocyty (CD19+) pod 1 %, IgG pod 2 g/l; 3–6 z 1 000 000 mužov |
| Syndróm hyper-IgM | najčastejšie *CD40LG*, XR ([→ 30.6](30_dedicnost_pohlavie#sec-30-6)); *AICDA* a ďalšie | prepnutie triedy ([→ 49.5](#sec-49-5)): chýba ligand CD40 T-lymfocytu alebo AID | IgG a IgA nízke, IgM normálny alebo vysoký |
| Delécia 22q11.2 | mikrodelécia ([→ 40.6.1](40_chromozomove_aberacie#sub-40-6-1)), AD, > 90 % de novo | vývin týmusu | zhoršená tvorba T-lymfocytov asi u 2/3 (67 %) |

Poruchy fagocytov – chronickú granulomatóznu chorobu a Chédiakov–Higashiho syndróm – vysvetľuje [→ 10.5](10_endocytoza_lyzozomy#sec-10-5).

> [!LAB]
> **Skríning SCID.** PCR z kvapky krvi novorodenca zmeria **TREC** – kruhy DNA vystrihnuté pri preskupení TCR. Málo TREC = málo nových T-lymfocytov (pod 1 500 T/µl), nielen pri SCID. Pozitívne dieťa nedostane živú vakcínu.

> [!KLINIKA]
> **Liečba podľa chýbajúcej zložky.** HLA-zhodná HSCT obnoví T-lymfocyty u > 90 % chorých so SCID aj bez predliečby (kondicionovania). Génová terapia vloží zdravý gén do vlastných krvotvorných buniek ([→ 54.4.1](54_genova_terapia#sub-54-4-1)); po leukémiách z inzercie γ-retrovírusových vektorov sa prešlo na lentivírusové. Pri deficite ADA pomôže aj enzým s PEG, pri XLA doplnenie protilátok – podkožne týždenne alebo do žily každé 2–4 týždne.

### 49.9.2 Alela zvýši riziko: HLA a choroby

Niektoré alely HLA sú medzi chorými oveľa častejšie než v populácii, no väčšina nosičov ostane zdravá: alela riziko zvýši, chorobu nespôsobí. Rozhoduje pravdepodobne výber peptidov, ktoré molekula ukáže; peptid mikróbu podobný vlastnému spustí skríženú reakciu (**molekulová mimikria**). Autoprotilátka receptor pri myasthenia gravis zablokuje, pri Gravesovej chorobe zapne ([→ 14.3](14_signalizacia#sec-14-3), [→ 14.7](14_signalizacia#sec-14-7)).

- **HLA-B27 a ankylozujúca spondylitída:** alelu má ≈ 90 % chorých (podľa oblasti 60–90 %), no v strednej Európe aj ≈ 8 % ľudí, z ktorých ochorie 1–5 % (neúplná penetrancia). Okrem mimikrie sa zvažuje, že sa B27 zle skladá a zaťaží ER ([→ 8.6](08_er_ribozomy#sec-8-6)).
- **Celiakia:** viac než 90 % chorých má HLA-DQ2, takmer všetci ostatní DQ8; spolu vysvetľujú ≈ 40 % dedivosti.
- **Diabetes 1. typu:** HLA dáva asi polovicu genetického rizika; rizikové sú haplotypy DR3-DQ2 a DR4-DQ8.
- **Reakcie na lieky:** HLA-B\*57:01 dá precitlivenosť na abakavir, preto sa testuje pred liečbou a pozitívnemu sa liek nedáva. HLA-B\*15:02, častá v juhovýchodnej Ázii, zvyšuje riziko ťažkej kožnej reakcie (SJS/TEN) na karbamazepín ([→ 38.8](38_enzymopatie_farmakogenetika#sec-38-8)).

> [!KLINIKA]
> **Od nálezu k významu.** Pozitívny HLA-B27 chorobu nedokazuje a negatívny ju nevylučuje (alelu nemá 10–40 % chorých). Typizácia DQ2/DQ8 nie je diagnóza; pri nejasnom náleze pomôže najmä negatívny výsledok.

## 49.10 Súhrn a rýchle rozlíšenie
<!-- rozsah: 106 -->

Súhrn ide po mape z 49.1: poskladané gény, zdedené HLA a ich porucha.

| Molekula | Ako gén vznikne | Čo rozpozná alebo ukáže | Po aktivácii | Porucha |
| --- | --- | --- | --- | --- |
| Protilátka (BCR) | V(D)J v B-lymfocyte, RAG | epitop voľného antigénu | hypermutácia, prepnutie triedy, vylučuje sa | XLA, hyper-IgM, SCID |
| TCR | V(D)J v týmuse, RAG | peptid na HLA | nemení sa, nevylučuje sa | SCID |
| HLA I | zdedený, alely kodominantné | ukáže peptid z cytosolu bunkám CD8 | – | B27, B\*57:01; odmietnutie štepu |
| HLA II | zdedený, alely kodominantné | ukáže peptid z vezikúl bunkám CD4 | – | DQ2/DQ8, DR3/DR4; odmietnutie štepu |

## 49.11 Otázky na zopakovanie

```quiz
? Prečo B-lymfocyt s chybným spojom na prvej alele IGH ešte nemusí zahynúť, ale s funkčným spojom druhú alelu už nepreskupí?
= Preskupovanie ide po jednej alele a brzdu zapne až funkčný ťažký reťazec. Neproduktívny spoj (asi dve z troch) brzdu nezapne a bunka skúsi druhú alelu; produktívny ju zapne. Alelická exklúzia tak zaručí jednu špecifitu na bunku. [→ 49.4](#sec-49-4)
? Prečo sa segment V ťažkého reťazca nemôže spojiť priamo so segmentom J?
= Oba majú RSS s medzerníkom 23 a RAG spojí len pár 12 + 23. D má medzerník 12 z oboch strán, preto musí ležať medzi nimi. [→ 49.3.2](#sub-49-3-2)
@ fig-vdj
? Prečo má dieťa bez RAG1 málo T aj B-lymfocytov, kým chlapec s X-SCID B-lymfocyty má?
= RAG strihá DNA pri skladaní receptora oboch línií a bez receptora lymfocyt nedozreje. Spoločný reťazec γ prenáša signál IL-7 a IL-15, bez ktorého nevzniknú T a NK bunky; B-lymfocyty vzniknú. [→ 49.9.1](#sub-49-9-1)
? Prečo protilátky neskorej odpovede viažu antigén pevnejšie než prvé?
= AID vnáša do V-časti bodové mutácie a antigén potom prednostne udrží pri delení bunky s pevnejšie viažucim receptorom. Kruh sa opakuje – afinitné dozrievanie. [→ 49.5](#sec-49-5)
@ fig-kruh-afinita
? Prečo v týmuse prežije len T-lymfocyt, ktorý vlastné HLA viaže, ale nie príliš silno?
= TCR vidí antigén len ako peptid na HLA: bunka, ktorá vlastné HLA neviaže, by nebola na nič, preto zahynie (pozitívna selekcia). Bunka, ktorá ho viaže príliš silno, by napádala vlastné tkanivá, preto zahynie apoptózou (negatívna selekcia). Výsledkom je centrálna tolerancia. [→ 49.6](#sec-49-6)
? Prečo NHEJ, ktorý pri náhodnom zlome DNA mení sekvenciu v mieste spoja, imunite pomáha? (spojenie s kap. 36)
= Pri V(D)J rekombinácii je nepresný spoj žiaduci: stratené a pridané nukleotidy zväčšia rozmanitosť v CDR3. Cenou sú neproduktívne spoje. [→ 49.3.2](#sub-49-3-2) · [→ 36.5.2](36_reparacia#sub-36-5-2)
? Prečo majú dvaja súrodenci 25 % šancu na úplnú zhodu HLA, ale rodič s dieťaťom sa zhodujú vždy v jednom haplotype?
= Haplotyp sa dedí ako celok; každé dieťa dostane jeden z dvoch otcových a jeden z dvoch matkiných, teda jednu zo štyroch kombinácií. Dieťa nesie vždy práve jeden haplotyp každého rodiča. [→ 49.8.1](#sub-49-8-1)
@ fig-hla-rodina
? Dieťa má antigény A26 a A33, jeho matka A33 a A68. Ktorý antigén dostalo od otca a čo z toho vieš o otcovi?
= Na lokus má dieťa najviac dva antigény, po jednom od každého rodiča, a nemá antigén, ktorý nemá ani jeden rodič. A26 matka nemá, preto ho dieťa dostalo od otca a otec A26 nesie; A33 je od matky. Druhý antigén otca z toho nevyčítaš. [→ 49.8.1](#sub-49-8-1)
? Prípad: chlapec potrebuje transplantáciu krvotvorných buniek, jediný súrodenec je haploidentický. Koho hľadať ďalej a prečo môže GVHD vzniknúť aj pri plnej zhode HLA?
= Ďalší je nepríbuzný darca zhodný 8/8 (10/10) z registra; až po ňom nepríbuzný 7/8 (9/10) alebo haploidentický príbuzný. GVHD vyvolajú T-lymfocyty darcu proti minoritným histokompatibilným antigénom z génov mimo HLA. [→ 49.8.3](#sub-49-8-3)
? Prečo HLA-B27 nestačí na diagnózu ankylozujúcej spondylitídy?
= Alelu nesie ≈ 8 % ľudí a ochorie z nich 1–5 %, kým časť chorých ju nemá. Alela riziko zvýši, nie je príčinou ani testom choroby. [→ 49.9.2](#sub-49-9-2)
```

## 49.12 Zdroje

**Učebnice (kontrola faktov)** — len prečítané oddiely

- Janeway CA Jr., Travers P, Walport M, Shlomchik MJ: *Immunobiology*, 5. vyd., New York: Garland Science, 2001. NCBI Bookshelf: vrodená obrana epitelov [NBK27105](https://www.ncbi.nlm.nih.gov/books/NBK27105/), gény protilátok a rekombinácia [NBK27140](https://www.ncbi.nlm.nih.gov/books/NBK27140/), stavba protilátky [NBK27144](https://www.ncbi.nlm.nih.gov/books/NBK27144/), [NBK27160](https://www.ncbi.nlm.nih.gov/books/NBK27160/), prepnutie triedy [NBK27106](https://www.ncbi.nlm.nih.gov/books/NBK27106/), triedy a funkcie [NBK27162](https://www.ncbi.nlm.nih.gov/books/NBK27162/), vývin B-lymfocytu [NBK27113](https://www.ncbi.nlm.nih.gov/books/NBK27113/), gény TCR [NBK27145](https://www.ncbi.nlm.nih.gov/books/NBK27145/), MHC [NBK27156](https://www.ncbi.nlm.nih.gov/books/NBK27156/), transplantácia [NBK27163](https://www.ncbi.nlm.nih.gov/books/NBK27163/), prezentácia antigénu [NBK10766](https://www.ncbi.nlm.nih.gov/books/NBK10766/), vrodená a adaptívna imunita [NBK27090](https://www.ncbi.nlm.nih.gov/books/NBK27090/), komplement [NBK27100](https://www.ncbi.nlm.nih.gov/books/NBK27100/).
- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002. Lymfocyty a klonálna selekcia [NBK26921](https://www.ncbi.nlm.nih.gov/books/NBK26921/), protilátky [NBK26884](https://www.ncbi.nlm.nih.gov/books/NBK26884/), tvorba diverzity [NBK26860](https://www.ncbi.nlm.nih.gov/books/NBK26860/), T-lymfocyty a MHC [NBK26926](https://www.ncbi.nlm.nih.gov/books/NBK26926/), vrodená imunita a NK bunky [NBK26846](https://www.ncbi.nlm.nih.gov/books/NBK26846/).
- Baron S (ed.): *Medical Microbiology*, 4. vyd., Galveston: University of Texas Medical Branch, 1996. Normálna mikroflóra [NBK7617](https://www.ncbi.nlm.nih.gov/books/NBK7617/).
- Spierings E, Madrigal A, Fleischhauer K: Histocompatibility. In: *The EBMT Handbook*, 2024, kap. 9. [NBK608307](https://www.ncbi.nlm.nih.gov/books/NBK608307/)
- Lawrence JM a kol.: Genetics of Type 1 Diabetes. In: *Diabetes in America*, 2023. [NBK597411](https://www.ncbi.nlm.nih.gov/books/NBK597411/)

**Databázy, odporúčania a prehľady**

- GeneReviews (NCBI Bookshelf): X-Linked Severe Combined Immunodeficiency [NBK1410](https://www.ncbi.nlm.nih.gov/books/NBK1410/); Hershfield M, Tarrant T: Adenosine Deaminase Deficiency [NBK1483](https://www.ncbi.nlm.nih.gov/books/NBK1483/); X-Linked Agammaglobulinemia [NBK1453](https://www.ncbi.nlm.nih.gov/books/NBK1453/); 22q11.2 Deletion Syndrome [NBK1523](https://www.ncbi.nlm.nih.gov/books/NBK1523/) (podiel s poruchou tvorby T-lymfocytov – jeden zdroj); CD40 Ligand Deficiency [NBK1402](https://www.ncbi.nlm.nih.gov/books/NBK1402/).
- MedlinePlus Genetics: [X-linked hyper IgM syndrome](https://medlineplus.gov/genetics/condition/x-linked-hyper-igm-syndrome/) (frekvencia – jeden zdroj).
- StatPearls: Immunodeficiency Disorders (Primary and Secondary), 2026 [NBK500027](https://www.ncbi.nlm.nih.gov/books/NBK500027/).
- Medical Genetics Summaries: Abacavir Therapy and HLA-B\*57:01 Genotype [NBK315783](https://www.ncbi.nlm.nih.gov/books/NBK315783/); Carbamazepine Therapy and HLA Genotype [NBK321445](https://www.ncbi.nlm.nih.gov/books/NBK321445/).
- National Academies: Enhancing NIH Research on Autoimmune Disease, 2022 [NBK605868](https://www.ncbi.nlm.nih.gov/books/NBK605868/) (celiakia a HLA).
- IPD-IMGT/HLA Database: [Statistics](https://www.ebi.ac.uk/ipd/imgt/hla/about/statistics/) (stav 22. 12. 2026); Barker DJ a kol.: *Nucleic Acids Res* 2026;54:D1152 (abstrakt). [PMID 41251166](https://pubmed.ncbi.nlm.nih.gov/41251166/)
- Klasifikácia IUIS (abstrakty): Tangye SG a kol.: *J Clin Immunol* 2022;42:1473 [PMID 35748970](https://pubmed.ncbi.nlm.nih.gov/35748970/); Poli MC a kol.: *J Hum Immun* 2025;1:e20250003 [PMID 41608114](https://pubmed.ncbi.nlm.nih.gov/41608114/); Bousfiha A a kol.: *J Hum Immun* 2025;1:e20250002 [PMID 41608113](https://pubmed.ncbi.nlm.nih.gov/41608113/).
- The Nobel Prize in Physiology or Medicine 1987 (Tonegawa): [nobelprize.org](https://www.nobelprize.org/prizes/medicine/1987/summary/).
- Gény a diverzita protilátok (abstrakty): Ford MKB a kol.: *Cell Syst* 2022;13:808 [PMID 36265467](https://pubmed.ncbi.nlm.nih.gov/36265467/); Briney B a kol.: *Nature* 2019;566:393 [PMID 30664748](https://pubmed.ncbi.nlm.nih.gov/30664748/); Scheepers C a kol.: *J Immunol* 2015 [PMID 25825450](https://pubmed.ncbi.nlm.nih.gov/25825450/); Zhu L a kol.: *Cell Mol Life Sci* 2023 [PMID 37804328](https://pubmed.ncbi.nlm.nih.gov/37804328/); Meng FL, Yeap LS: *Annu Rev Immunol* 2026 [PMID 43172321](https://pubmed.ncbi.nlm.nih.gov/43172321/); Belcheva A a kol.: *Cell Rep* 2026;45:118221 [PMID 42961899](https://pubmed.ncbi.nlm.nih.gov/42961899/).
- Polohy lokusov (abstrakty): Pandey 2025 [PMID 40795249](https://pubmed.ncbi.nlm.nih.gov/40795249/); Zanda 2014 [PMID 24875393](https://pubmed.ncbi.nlm.nih.gov/24875393/); Kroenlein 2012 [PMID 22120970](https://pubmed.ncbi.nlm.nih.gov/22120970/); Lin 2008 [PMID 18656237](https://pubmed.ncbi.nlm.nih.gov/18656237/); Nagaie 2025 [PMID 40729218](https://pubmed.ncbi.nlm.nih.gov/40729218/); Abe 2018 [PMID 31938130](https://pubmed.ncbi.nlm.nih.gov/31938130/); Musilova 2014 [PMID 25038896](https://pubmed.ncbi.nlm.nih.gov/25038896/); Salgado 2011 [PMID 21872828](https://pubmed.ncbi.nlm.nih.gov/21872828/).
- Týmus a NK bunky (abstrakty): Zúñiga MC: *Int J Mol Sci* 2026;27:9078 [PMID 42941850](https://pubmed.ncbi.nlm.nih.gov/42941850/); Luo Y a kol.: *Immunology* 2026;179:210 [PMID 42339513](https://pubmed.ncbi.nlm.nih.gov/42339513/); Zhang Z a kol.: *Precis Clin Med* 2026 [PMID 42564860](https://pubmed.ncbi.nlm.nih.gov/42564860/); Khalifa AM, Berrien-Elliott MM: *Mo Med* 2026;123:136 [PMID 42125282](https://pubmed.ncbi.nlm.nih.gov/42125282/).
- HLA, typizácia a transplantácia (abstrakty): Abad-Molina 2026 [PMID 42461131](https://pubmed.ncbi.nlm.nih.gov/42461131/); Nong 2026 [PMID 42910568](https://pubmed.ncbi.nlm.nih.gov/42910568/); Muro-Pérez 2026 [PMID 42794646](https://pubmed.ncbi.nlm.nih.gov/42794646/); Yamamoto 2022 [PMID 37675007](https://pubmed.ncbi.nlm.nih.gov/37675007/); Peng 2019 [PMID 30712055](https://pubmed.ncbi.nlm.nih.gov/30712055/); Sachdeva 2026 [PMID 42638165](https://pubmed.ncbi.nlm.nih.gov/42638165/).
- Imunodeficiencie (abstrakty): Li X a kol., *Mol Genet Genomic Med* 2021;9:e1646 [PMID 33764006](https://pubmed.ncbi.nlm.nih.gov/33764006/); Van Hoeyveld E a kol., *Immunology* 2007;120:497 [PMID 17244160](https://pubmed.ncbi.nlm.nih.gov/17244160/); Vickery JD a kol. 2013 [PMID 23988001](https://pubmed.ncbi.nlm.nih.gov/23988001/); Lugo-Reyes SO a kol. 2021 [PMID 33954879](https://pubmed.ncbi.nlm.nih.gov/33954879/); Cutts 2021 [PMID 33511666](https://pubmed.ncbi.nlm.nih.gov/33511666/); Wang 2022 [PMID 36335443](https://pubmed.ncbi.nlm.nih.gov/36335443/); Chen 2024 [PMID 38787962](https://pubmed.ncbi.nlm.nih.gov/38787962/); Kohn DB 2024 [PMID 38033164](https://pubmed.ncbi.nlm.nih.gov/38033164/); Papaioannou 2023 [PMID 37177842](https://pubmed.ncbi.nlm.nih.gov/37177842/); Ruigómez-Martín 2026 [PMID 42889016](https://pubmed.ncbi.nlm.nih.gov/42889016/); van Oers NSC, Sullivan KE 2026 [PMID 41608124](https://pubmed.ncbi.nlm.nih.gov/41608124/).
- Vrodená obrana (abstrakty): To K a kol., *Methods Mol Biol* 2024;2727:27 [PMID 37815706](https://pubmed.ncbi.nlm.nih.gov/37815706/); Oliver WT, Wells JE, *J Anim Sci Biotechnol* 2015;6:35 [PMID 26273432](https://pubmed.ncbi.nlm.nih.gov/26273432/).
- HLA a choroby (abstrakty): Ravkov 2025 [PMID 39287115](https://pubmed.ncbi.nlm.nih.gov/39287115/); Braun J, Sieper J 2023 [PMID 37652557](https://pubmed.ncbi.nlm.nih.gov/37652557/); Braun J a kol. 2024 [PMID 38112753](https://pubmed.ncbi.nlm.nih.gov/38112753/); Zormpa 2025 [PMID 40507438](https://pubmed.ncbi.nlm.nih.gov/40507438/); Lobiuc 2025 [PMID 40904690](https://pubmed.ncbi.nlm.nih.gov/40904690/); Garrido-Mesa N, Brown MA 2022 [PMID 36197645](https://pubmed.ncbi.nlm.nih.gov/36197645/); Ortega 2013 [PMID 24040774](https://pubmed.ncbi.nlm.nih.gov/24040774/); Sciurti 2018 [PMID 30561391](https://pubmed.ncbi.nlm.nih.gov/30561391/); Luckett 2026 [PMID 42671571](https://pubmed.ncbi.nlm.nih.gov/42671571/); Lekić 2026 [PMID 42620571](https://pubmed.ncbi.nlm.nih.gov/42620571/); Bai 2026 [PMID 41724162](https://pubmed.ncbi.nlm.nih.gov/41724162/).

**Obrázky**

Autor, licencia a odkaz na zdroj sú pri každom obrázku; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
