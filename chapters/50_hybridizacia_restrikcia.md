---
num: 50
title: Hybridizačné metódy, reštrikcia a rekombinantná DNA
part: Molekulové metódy a genetika v medicíne
crumb: Hybridizácia a reštrikcia
eyebrow: Metódy · strihnúť, roztriediť, nájsť
standfirst: Kapitola stojí na konci osi knihy, pri dôkaze a zásahu: ako DNA rozstrihnúť na presnom mieste, roztriediť jej kúsky podľa dĺžky, nájsť medzi nimi hľadaný úsek a zložiť z kúskov novú molekulu. Sekcie idú v poradí, v akom tieto úkony potrebuje laboratórny postup – od rezu cez gél a sondu po rekombinantnú DNA.
deps: [→ 4.3 Roztaviť a nájsť: denaturácia a hybridizácia](04_nukleove_kyseliny_geny#sec-4-3) · [→ 24.2 Metyl na cytozíne](24_epigenetika#sec-24-2) · [→ 39.5 Kde karyotyp prestane vidieť](39_karyotyp#sec-39-5)
next: [→ 51 PCR, klonovanie a sekvenovanie DNA](51_pcr_klonovanie_sekvenovanie)
reviewed: —
stupen: B
rozsah_dovod: kapitola je domovom elektroforézy, FISH, mikročipov a rekombinantnej DNA in vitro a k tomu vysvetľuje reštrikciu, sondu, blot a RFLP – osem tém v jednej kapitole stupňa B; pri 1 700 slovách by niektorá ostala len pojmom bez mechanizmu; doplnenie podľa porovnania, recenzie a auditu
---

## 50.1 Tri úkony s DNA
<!-- rozsah: 100 -->

V genómovej DNA sa jediný gén nedá uvidieť priamo; metódy kapitoly ho sprístupnia tromi úkonmi, z ktorých každý stojí na inej vlastnosti DNA – podľa nej sa kapitola delí.

> [!JADRO]
> **Strihnúť** (poradie báz → reštrikčný enzým) · **roztriediť** (záporný náboj a dĺžka → gél) · **nájsť** (komplementarita → sonda). Všetky tri = Southern blot, RFLP · len nájsť = FISH, čip · strihnúť + spojiť = rekombinantná DNA.

Nájsť znamená hybridizovať: po denaturácii, teda po rozdelení vlákien teplom, sa značená sonda pri renaturácii (opätovnom párovaní vlákien) spáruje s komplementárnym úsekom; presnosť určí odstup od teploty topenia (Tm) ([→ 4.3](04_nukleove_kyseliny_geny#sec-4-3)).

## 50.2 Strihnúť: reštrikčné endonukleázy
<!-- rozsah: 330 -->

Reštrikčná endonukleáza prečíta krátke poradie báz a preruší obe vlákna DNA; baktérie sa ňou bránia fágom.

> [!JADRO]
> Baktéria: **reštrikčný enzým** strihá cudziu DNA, **metyláza** chráni tie isté miesta vo vlastnej. **Typ II** strihá v mieste (zvyčajne 4–6 bp, palindróm) → vždy rovnaké fragmenty s **tupými** alebo **lepivými** koncami.

**Obrana baktérie.** Reštrikčný enzým a metyláza (DNA-metyltransferáza) poznajú to isté miesto. Metyláza naň vo vlastnom genóme prenesie metyl na adenín alebo cytozín, ako DNMT človeka zo S-adenozylmetionínu ([→ 24.2](24_epigenetika#sec-24-2)); enzým strihá len miesto bez metylu. DNA fága metyl spravidla nemá, a tak ju enzým rozloží skôr, než sa namnoží; bunka bez metylázy by rozložila vlastný chromozóm (⟳, [Obr. 50.1](#fig-kruh-restrikcia)).

![Obr. 50.1 — Reštrikčno-modifikačný systém ako kruh obrany; o osude DNA rozhodne metyl na rozpoznávacom mieste.](fig/fig-kruh-restrikcia.svg)

**Bod zvratu =** metyl na mieste v okamihu, keď ho enzým nájde. **Čo sa stane, keď zlyhá:** fág, ktorý metyl dostal alebo si nesie vlastnú metyltransferázu, rez obíde a jeho potomstvo sa v kmeni šíri – preto sa jav najprv nazval „hostiteľom riadená modifikácia“.

**Typy.** Z vyše 3 600 baktérií je opísaných vyše 43 600 enzýmov. Typ I strihá v náhodnej vzdialenosti od miesta, až ≈ 1 kb (kb = tisíc párov báz, bp), typ III v pevnej vzdialenosti 20–30 bp; typ II v mieste alebo tesne pri ňom, takže dáva vždy rovnaké fragmenty a z ich veľkostí sa dá zostaviť **reštrikčná mapa** (prvá: vírus SV40). Miesto má zvyčajne 4–6 bp a býva palindróm ([→ 4.2](04_nukleove_kyseliny_geny#sec-4-2)), napr. GAATTC pre EcoRI.

**Konce.** Rez oboch vlákien oproti sebe dá **tupé konce**; rezy posunuté o 2 alebo 4 nukleotidy nechajú jednovláknový presah, **lepivý koniec** – EcoRI a BamHI na 5′ konci (AATT, GATC), PstI na 3′ ([Obr. 50.2](#fig-restrikcia-konce)). Presahy od jedného enzýmu sú komplementárne, takže sa spárujú ktorékoľvek dva kúsky.

![Obr. 50.2 — EcoRI: rezy posunuté o štyri nukleotidy nechajú presah AATT; vpravo tupý rez; dole spárovanie presahov a ligáza.](fig/fig-restrikcia-konce.svg)

**Názov** udáva pôvodcu – skratku druhu (prvé písmeno rodu a dve písmená druhu), kmeň a rímskou číslicou poradie izolácie: EcoRI = *Escherichia coli*, kmeň RY13, prvý enzým z neho; Hin = *Haemophilus influenzae*, z ktorého roku 1970 pochádza HindII, prvý izolovaný enzým typu II.

> [!POZOR]
> **R v EcoRI neznamená rezistenciu**, ale kmeň RY13.

> [!KVANT]
> **Zadanie:** Koľko rezov urobí v 10 000 bp náhodnej DNA enzým so 4-bp a so 6-bp miestom? **Postup:** miesto dĺžky n má pravdepodobnosť (1/4)ⁿ: 10 000 / 256 ≈ 39, 10 000 / 4 096 ≈ 2. **Výsledok:** 39 proti 2. **Prečo to tak vychádza:** každá báza navyše zníži výskyt štvornásobne; zriedkavé miesto rozdelí chromozóm na veľké kusy.

## 50.3 Roztriediť: gélová elektroforéza
<!-- rozsah: 150 -->

Elektroforéza triedi nukleové kyseliny len podľa dĺžky, lebo každý nukleotid nesie jeden záporný náboj fosfátu.

> [!JADRO]
> Fosfáty → náboj úmerný dĺžke → DNA ide k **anóde**; gél brzdí dlhšie → kratšie putujú ďalej. **Agaróza** na väčšie, **polyakrylamid** na krátke fragmenty (rozlíši aj 1 nt). Dĺžku určí **marker**.

Pomer náboja k hmotnosti je pri každej dĺžke rovnaký, preto netreba SDS ako pri bielkovinách. Rozdiel v rýchlosti vytvorí až sieť gélu, ktorá brzdí dlhé molekuly viac; prispeje hustota gélu, tvar molekuly a napätie. Riedka agaróza má veľké póry a delí dlhé fragmenty; polyakrylamid s menšími pórmi delí krátke a rozlíši aj rozdiel jedného nukleotidu (nt). Molekuly veľké ako chromozómy oddelí až pulzné pole, ktoré striedavo mení smer.

> [!MORF]
> **Na géli:** v každej dráhe pásy, pás = veľa molekúl rovnakej dĺžky. Viditeľné sú až po farbení – etídiumbromid naviazaný na DNA svieti v UV svetle. Dĺžku udá **marker**, zmes kúskov známej veľkosti v susednej dráhe; dlhá DNA bez rezu dá šmuhu.

![Obr. 50.3 — Agarózový gél na UV transiluminátore. Etídiumbromid viazaný na DNA svieti; hľadaj rady svietiacich pásov, z ktorých každý je zhluk molekúl rovnakej dĺžky.](img/agarozovy-gel-uv.jpg "School of Natural Resources (Ann Arbor) · Wikimedia Commons · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Agarose_gel_with_UV_illumination_-_Ethidium_bromide_stained_DNA_glows_orange_(close-up).jpg | fw=520")

## 50.4 Nájsť na membráne: sonda a blot
<!-- rozsah: 280 -->

Sonda je jednovláknová nukleová kyselina so známym poradím a značkou; svoj komplementárny úsek nájde, aj keď ho bunka má v jedinej molekule. Metódy sa delia podľa toho, čo sa hľadá a v čom.

> [!JADRO]
> **Blot** = gél → replika na membráne → sonda → signál. **Southern** = DNA, **northern** = RNA, **western** = bielkovina a protilátka. Signál len v páse očakávanej dĺžky svedčí o tom, že sonda sadla špecificky.

**Prísnosť** (stringencia) určí, kam sonda sadne: nastaví sa teplotou a soľou. Tesne pod teplotou topenia (Tm) dokonalého hybridu vydrží len takmer úplná zhoda, a tak krátka oligonukleotidová sonda (sondy merajú od 15 do tisícov nt) odlíši aj zmenu jedinej bázy; voľnejšie podmienky pripustia príbuzné sekvencie.

**Značka.** Rádioaktívny ³²P, zabudovaný do sondy polymerázou, zachytí film (autorádiografia); dnes ho nahrádzajú fluorofóry, ktoré svietia priamo, a digoxigenín či biotín, ktoré zviditeľní protilátka alebo ligand. Signál v očakávanom mieste je pozitívny nález, jeho chýbanie negatívny.

**Blot.** V géli sú molekuly pre sondu neprístupné, preto sa prenesú na nitrocelulózu alebo nylon ako presná replika: viažu sa v tých istých polohách ako v géli a sonda v roztoku hybridizuje s denaturovanou, jednovláknovou DNA ([Obr. 50.4](#fig-blot-postup)). Gél je kontrolou: značka len v páse očakávanej dĺžky znamená, že sonda sa neviazala náhodne. Southern nájde úsek v natrávenej genómovej DNA, northern dĺžku a množstvo konkrétnej mRNA.

![Obr. 50.4 — Southern blot krok za krokom: rez, gél, replika na membráne, sonda, premytie a signál.](fig/fig-blot-postup.svg)

> [!POZOR]
> **Western nie je hybridizácia.** Bielkoviny z polyakrylamidového gélu prenesené na membránu nájde protilátka, nie sonda. Meno dostal podľa Southernovho blotu aj northern blotu.

Tabuľka ich radí podľa objektu hľadania: nukleová kyselina v géli, nukleová kyselina bez gélu, bielkovina.

| Metóda | Cieľ | Hľadá | Gél pred | Odpovie |
| --- | --- | --- | --- | --- |
| Southern | DNA po reštrikcii v géli | sonda | áno | úsek a jeho dĺžka |
| Northern | RNA v géli | sonda | áno | dĺžka a množstvo transkriptu |
| Dot blot | DNA alebo RNA nanesená v bode | sonda | nie | je sekvencia vo vzorke |
| Hybridizácia kolónií | DNA kolónií baktérií na filtri | sonda | nie | ktorá kolónia nesie gén |
| *In situ* | DNA v chromozóme, RNA v tkanive | sonda | nie | kde cieľ leží ([→ 50.6](#sec-50-6)) |
| Western | bielkovina v géli | protilátka | áno | bielkovina a jej veľkosť |

Pri hybridizácii kolónií sa kolónie odtlačia na nylónový filter, krátko narastú, fixujú sa a hybridizujú so značenou sondou, ktorá označí polohu hľadanej kolónie; každá kolónia je klon potomkov jednej bunky s tou istou vložkou ([→ 50.7](#sec-50-7)).

## 50.5 Rozdiel v dĺžke: RFLP a odtlačok DNA
<!-- rozsah: 220 -->

Keď sa dvaja ľudia líšia v reštrikčnom mieste alebo v počte opakovaní medzi miestami, ten istý enzým im dá fragmenty inej dĺžky, teda iné pásy.

> [!JADRO]
> Variant zruší alebo vytvorí miesto → iná dĺžka fragmentu → iný pás = **RFLP**. Iný počet opakovaní medzi miestami = **VNTR**, odtlačok DNA. Dnes oboje nahradila PCR a STR.

**RFLP** (polymorfizmus dĺžky reštrikčných fragmentov) navrhli roku 1980 Botstein a spolupracovníci ako značky väzbovej mapy človeka ([→ 29.5](29_vazba_genov#sec-29-5)). Ak variant ruší miesto sám, RFLP dokazuje mutáciu priamo: pri kosáčikovitej anémii zámena v 6. kodóne *HBB* ([→ 37.3.1](37_hemoglobinopatie#sub-37-3-1)) zničí miesto enzýmu MstII v kodónoch 5–7 a dva fragmenty normálnej alely (1,15 a 0,2 kb) splynú do jedného (1,35 kb).

> [!MORF]
> **Pásy so sondou pre *HBB* po MstII:** AA – 1,15 a 0,2 kb · AS – 1,35, 1,15 a 0,2 kb · SS – len 1,35 kb.

**Odtlačok DNA.** Alec Jeffreys roku 1985 hybridizoval minisatelitové sondy s úsekmi **VNTR**, tandemovými opakovaniami jednotky dlhej 7–35 a viac bp; viac opakovaní dá dlhší fragment, a tak má každý človek vlastný vzor pásov.

> [!IMPORTANT]
> **[R] Revízia — od Southernovho blotu k PCR**
> Kedysi sa diagnóza aj forenzná identita určovali reštrikciou a Southernovým blotom, zdĺhavo a z veľa DNA. Dnes diagnostika používa PCR (množenie úseku, [→ 51.2](51_pcr_klonovanie_sekvenovanie#sec-51-2)) a sekvenovanie, forenzná prax **STR** – jednotky 2–7 bp v úseku 50–350 bp, merané PCR a kapilárnou elektroforézou. Southernov blot sa na meranie dĺžky telomér používa dodnes.

> [!KLINIKA]
> **Hemofília A v rodine.** Kedysi ukázali značky RFLP a STR okolo génu *F8* (faktor VIII), ktorý chromozóm X v rodine nesie chybnú kópiu (väzbová analýza); podľa toho sa určilo nosičstvo žien aj stav plodu pri prenatálnej diagnostike. Dnes sa najprv hľadá inverzia intrónu 22, prítomná asi pri polovici ťažkých foriem, potom sa sekvenuje *F8*; väzbová analýza ostáva zálohou, keď priamy nález chýba alebo je priame vyšetrenie príliš drahé ([→ 30.6](30_dedicnost_pohlavie#sec-30-6)).

## 50.6 Nájsť bez gélu: FISH a mikročipy
<!-- rozsah: 230 -->

Keď nezáleží na dĺžke, ale na polohe úseku alebo počte jeho kópií, gél sa vynechá: sonda sa hybridizuje priamo na chromozómy, alebo tisíce sond čakajú na sklíčku.

> [!JADRO]
> **FISH**: fluorescenčná sonda na chromozóme alebo v jadre → poloha a počet kópií jedného cieľa. **Mikročip**: tisíce sond naraz → expresia génov, alebo pri **array CGH** počet kópií úsekov celého genómu.

**FISH** (fluorescenčná *in situ* hybridizácia) nechá na denaturovanú DNA buniek na sklíčku sadnúť fluorescenčnú sondu; nenaviazaná sa odmyje a signály sa spočítajú vo fluorescenčnom mikroskope ([→ 2.4](02_mikroskopia_preparaty#sec-2-4)). Sonda je **centromerová** (počet chromozómov), **celochromozómová** („vymaľuje“ chromozóm) alebo **lokusovo špecifická** (gén, mikrodelécia). Pracuje na metafáze aj v interfázovom jadre, takže nečaká na kultúru, no vidí len to, kam mieri ([→ 39.5](39_karyotyp#sec-39-5)). Hybridizácia *in situ* nájde aj RNA v bunkách tkaniva: tkanivo sa jemne fixuje, jeho DNA ostane dvojvláknová, a tak sonda sadne na RNA ([→ 50.4](#sec-50-4)).

![Obr. 50.5 — Interfázová FISH na jadrách lymfocytov (a–c: tri bunkové línie mozaiky XXY, XXXY, XXXXY). Zelené signály označujú chromozómy X (2, 3, 4), červený signál chromozóm Y; počet bodov sa počíta priamo v jadre bez delenia buniek.](img/fish-interfazova-xy.jpg "Dueñas-Arias JE a kol. (J Med Case Rep) · Wikimedia Commons · CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Fluorescence_in_situ_hybridization.jpg | fw=520")

> [!KLINIKA]
> **Hľadaný gén a jeho miesto.** FISH potvrdí v bunkách drene fúzny onkogén *BCR::ABL1* ([→ 40.6.2](40_chromozomove_aberacie#sub-40-6-2)). Pri Turnerovom syndróme s virilizáciou hľadá materiál Y, ktorý zvyšuje riziko gonadoblastómu ([→ 30.4](30_dedicnost_pohlavie#sec-30-4)).

**Mikročip** je sklíčko s tisíckami úsekov DNA, každý je sondou pre jeden gén alebo úsek. **Expresný čip** porovná dve vzorky: ich mRNA sa prepíše do cDNA (DNA kópia mRNA), jedna sa označí farbivom Cy3, druhá Cy5, hybridizujú sa spolu a skener zmeria pomer farieb v každom bode. **Array CGH** (komparatívna genómová hybridizácia) robí to isté s DNA pacienta a referenčnou DNA: chýbajúci úsek dá prevahu referenčnej farby, nadbytočný farby pacienta. Pri nevysvetlenom vývinovom postihnutí dieťaťa je podľa usmernení prvým testom ([→ 39.6](39_karyotyp#sec-39-6)).

> [!LAB]
> **Array CGH** zachytí stratu či zisk od desiatok kb, podľa platformy. Nevidí bodové mutácie, vyvážené translokácie, inverzie ani nízku mozaiku – počet kópií sa nemení alebo je zmena pod prahom.

## 50.7 Spojiť a preniesť: rekombinantná DNA in vitro
<!-- rozsah: 320 -->

Rekombinantná DNA spojí úseky z dvoch zdrojov do jednej molekuly, ktorú bunka množí ako vlastnú; stojí na tom, že lepivé konce od jedného enzýmu do seba zapadnú a ligáza ich zošije.

> [!JADRO]
> Vložka a vektor tým istým enzýmom → presahy sa spárujú → **ligáza** → prenos do bunky → **selekcia** markerom → klon, ktorý gén množí alebo vyjadrí.

```chain
izolácia DNA s génom a **vektora** (plazmid) → jeden enzým otvorí obe → presahy AATT sa spárujú → **DNA-ligáza** (ATP alebo NAD) vytvorí 2 fosfodiesterové väzby → transformácia baktérie → antibiotikum nechá rásť len bunky s plazmidom → **klon množí rekombinantnú DNA** → analýza klonu: vložku overí sonda alebo reštrikcia, produkt génu protilátka
```

**Ligáza** spája konce bez ohľadu na poradie báz, takže zošije aj úseky, ktoré sa v prírode nestretnú; lepivé konce spája ochotnejšie než tupé. V bunke uzatvára Okazakiho fragmenty a zlomy pri oprave ([→ 21.4](21_replikacia#sec-21-4), [→ 36.5](36_reparacia#sec-36-5)). Metódu zaviedli začiatkom 70. rokov Berg, Cohen a Boyer.

**Vektor** sa v hostiteľovi sám replikuje: plazmid (kruhová DNA mimo chromozómu baktérie), fág alebo vírus; klonovanie vo vektore opisuje [→ 51.5](51_pcr_klonovanie_sekvenovanie#sec-51-5).

**Prenos.** Spôsoby sa delia na fyzikálne, chemické a biologické podľa toho, čo dostane DNA cez membránu: sila, nosič alebo vektor. *E. coli* nie je prirodzene kompetentná, plazmid prijme až po umelej transformácii (prirodzenú opisuje [→ 43.4](43_mobilna_dna#sec-43-4)) – chemicky v chloride vápenatom s krátkym zahriatím alebo fyzikálne elektroporáciou, a aj tak len časť baktérií; fágový vektor bunku infikuje. Do živočíšnej bunky vnesie DNA fyzikálne elektroporácia (elektrický impulz otvorí prechodné póry), mikroinjekcia do jadra alebo zlaté častice „génovej pištole“, chemicky koprecipitát s fosforečnanom vápenatým alebo katiónové lipozómy, ktoré bunka pohltí endocytózou ([→ 10.2](10_endocytoza_lyzozomy#sec-10-2)), biologicky vírusový vektor – retrovírus vloží DNA do genómu. Rastlinné protoplasty sa ošetria elektroporáciou alebo polyetylénglykolom s Ca²⁺, celé bunky sa ostreľujú mikroprojektilmi. Vo väčšine buniek sa gén vyjadruje len prechodne, niekoľko dní; stabilne ho do genómu začlení len malý zlomok buniek.

> [!POZOR]
> **Konjugácia a transdukcia nie sú laboratórne kroky**, ale prirodzené cesty, ktorými si baktérie vymieňajú gény ([→ 43.4](43_mobilna_dna#sec-43-4)).

**Selekcia.** Na médiu s antibiotikom rastú len bunky s plazmidom. Vektor otvorený jedným enzýmom sa však môže zavrieť aj bez vložky; prázdny plazmid od rekombinantu odlíši **inzerčná inaktivácia** – vložka preruší gén markera. Plazmid pBR322 nesie gény rezistencie na ampicilín a tetracyklín; s vložkou v géne pre tetracyklín kolónia rastie na ampicilíne, ale na replike s tetracyklínom nie. Gén *lacZ′* kóduje časť β-galaktozidázy ([→ 22.5](22_transkripcia#sec-22-5)), funkčný enzým štiepi X-gal na modrý produkt; vložka gén preruší, a tak je rekombinantná kolónia biela.

> [!POCUT]
> Môžeš počuť selekciu pozitívnu (rastú len bunky s markerom), negatívnu (rekombinant stratí marker) a neutrálnu; ustálený význam „neutrálnej“ som v medzinárodných prameňoch nenašiel.

> [!KLINIKA]
> **Lieky z rekombinantnej DNA.** Inzulín sa kedysi získaval z pankreasu ošípaných a dobytka; rekombinantný ľudský schválila FDA roku 1982. Takto vzniká aj rastový hormón, erytropoetín, enzýmy na substitučnú liečbu Gaucherovej a Fabryho choroby ([→ 10.8](10_endocytoza_lyzozomy#sec-10-8)), spolu vyše 200 bielkovín; génovú terapiu opisuje [→ 54.1](54_genova_terapia#sec-54-1).

## 50.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 70 -->

Súhrn sleduje tri úkony z mapy a metódy, ktoré z nich vznikli.

| Metóda | Úkony | Čo meria | Čo nevidí |
| --- | --- | --- | --- |
| Southern, northern | strihnúť, roztriediť, nájsť | úsek DNA alebo RNA a jeho dĺžku | úsek bez sondy |
| RFLP | strihnúť, roztriediť, nájsť | variant meniaci dĺžku fragmentu | variant mimo miesta |
| FISH | nájsť v bunke | polohu a počet kópií cieľa | čo je mimo sondy |
| Array CGH | nájsť na čipe | stratu a zisk od desiatok kb (podľa platformy) | vyvážené prestavby, bodové mutácie |

## 50.9 Otázky na zopakovanie

```quiz
? Prečo reštrikčný enzým baktérie rozstrihne DNA fága, ale nie vlastný chromozóm, hoci je v ňom to isté miesto?
= Metyláza s rovnakým rozpoznávacím miestom označí miesta vlastného genómu metylom na A alebo C a metylované miesto enzým nestrihne. DNA fága metyl spravidla nemá. Bez metylázy by bunka rozložila sama seba. [→ 50.2](#sec-50-2)
? Prečo sa nukleové kyseliny v géli triedia len podľa dĺžky, kým bielkoviny treba najprv ošetriť SDS?
= Každý nukleotid nesie jeden záporný náboj fosfátu, takže pomer náboja a hmotnosti je pri všetkých dĺžkach rovnaký a rýchlosť určí len to, ako gél brzdí dlhšie molekuly. Bielkoviny majú náboj rôzny, vyrovná ho až SDS. [→ 50.3](#sec-50-3)
? Prečo Southern blot predchádza hybridizácii elektroforézou, hoci by sonda našla svoj úsek aj v roztoku?
= Gél dá každej molekule miesto podľa dĺžky; signál len v páse očakávanej veľkosti svedčí o tom, že sonda sadla špecificky, a dĺžka fragmentu sama nesie informáciu (RFLP). Pásy sa prenášajú na membránu, lebo v géli by sa sonda k DNA nedostala; na membráne ostanú v tých istých polohách. [→ 50.4](#sec-50-4)
? Prípad: obaja rodičia sú nosiči HbS. DNA plodu po štiepení MstII dá so sondou pre *HBB* jediný pás 1,35 kb. Aký je genotyp plodu a prečo?
= SS. Mutácia v kodóne 6 ruší miesto MstII na oboch alelách, takže fragmenty 1,15 a 0,2 kb nevzniknú a ostane len spojený 1,35 kb; nosič AS by mal všetky tri pásy. Dnes by sa vyšetrenie robilo PCR. [→ 50.5](#sec-50-5) · [→ 37.3.1](37_hemoglobinopatie#sub-37-3-1)
? Prečo array CGH nenájde vyváženú translokáciu, ktorú G-pruhovaný karyotyp vidí?
= Čip meria pomer kópií úsekov medzi pacientom a referenciou; pri vyváženej prestavbe sa nič nestratí ani nepribudne, zmení sa len poloha, ktorú ukáže iba obraz chromozómu. [→ 50.6](#sec-50-6) · [→ 39.5](39_karyotyp#sec-39-5)
? Prečo sa vektor aj vložka strihajú tým istým enzýmom a prečo po transformácii nasleduje antibiotikum?
= Rovnaký enzým nechá navzájom komplementárne presahy, ktoré sa spárujú a ligáza ich zošije. Transformácia zasiahne len malú časť buniek; antibiotikum nechá rásť len tie, ktoré dostali plazmid s génom rezistencie. [→ 50.7](#sec-50-7)
```

## 50.10 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Alberts B a kol.: *Molecular Biology of the Cell*, 4. vyd., 2002 – Isolating, Cloning, and Sequencing DNA ([NBK26837](https://www.ncbi.nlm.nih.gov/books/NBK26837/)); Studying Gene Expression and Function ([NBK26818](https://www.ncbi.nlm.nih.gov/books/NBK26818/)).
- Brown TA: *Genomes*, 2. vyd., 2002 – kap. 4.1 a 4.2 ([NBK21129](https://www.ncbi.nlm.nih.gov/books/NBK21129/)).
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd., 2000 – Gene Transfer in Plants and Animals ([NBK9919](https://www.ncbi.nlm.nih.gov/books/NBK9919/)).
- Kufe DW a kol.: *Holland-Frei Cancer Medicine*, 6. vyd., 2003 – Gene Cloning Mechanics ([NBK13974](https://www.ncbi.nlm.nih.gov/books/NBK13974/)); Nonviral Gene Delivery ([NBK12776](https://www.ncbi.nlm.nih.gov/books/NBK12776/)).
- Mattick J, Amaral P: *RNA, the Epicenter of Genetic Information*, 2022 – Recombinant DNA and Gene Cloning ([NBK595936](https://www.ncbi.nlm.nih.gov/books/NBK595936/)).
- Tettelin H, Medini D (ed.): *The Pangenome*, 2020 – kap. 2 ([NBK558814](https://www.ncbi.nlm.nih.gov/books/NBK558814/)).
- Anaya JM a kol. (ed.): *Autoimmunity: From Bench to Bedside*, 2013 – Cell-Based DNA Cloning ([NBK459462](https://www.ncbi.nlm.nih.gov/books/NBK459462/)).

**Databázy, odporúčania a prehľady**

- Nobelprize.org: [The Nobel Prize in Physiology or Medicine 1978 – Press release](https://www.nobelprize.org/prizes/medicine/1978/press-release/).
- MedlinePlus Genetics: [HBB gene](https://medlineplus.gov/genetics/gene/hbb/).
- *Reference Manual on Scientific Evidence*, 4. vyd., 2025 – Human DNA Identification Evidence ([NBK621610](https://www.ncbi.nlm.nih.gov/books/NBK621610/)).
- National Academies: *Supporting Responsible Innovation of Synthetic Cells*, 2026 ([NBK623594](https://www.ncbi.nlm.nih.gov/books/NBK623594/)).
- Silva M a kol.: European guidelines for constitutional cytogenomic analysis. *Eur J Hum Genet* 2019 ([PMC6303289](https://pmc.ncbi.nlm.nih.gov/articles/PMC6303289/)).
- Prehľady cytogenetiky: Human molecular cytogenetics: from cells to nucleotides. *Genet Mol Biol* 2014 ([PMC3983585](https://pmc.ncbi.nlm.nih.gov/articles/PMC3983585/)); Human interphase chromosomes. *Mol Cytogenet* 2010 ([PMC2830939](https://pmc.ncbi.nlm.nih.gov/articles/PMC2830939/)); Cancer cytogenetics: methodology revisited. *Ann Lab Med* 2014 ([PMC4215412](https://pmc.ncbi.nlm.nih.gov/articles/PMC4215412/)).
- Zubair M, Launico MV: Western Blot. *StatPearls* 2025 (abstrakt; [PMID 31194430](https://pubmed.ncbi.nlm.nih.gov/31194430/)).
- Miller DT a kol. (ACMG): *Am J Hum Genet* 2010;86:749–764 (abstrakt; [PMID 20466091](https://pubmed.ncbi.nlm.nih.gov/20466091/)).
- Sonda, stringencia, značky a elektroforéza (abstrakty): Kasai F a kol.: *Front Mol Neurosci* 2016;9:126 ([PMID 27920667](https://pubmed.ncbi.nlm.nih.gov/27920667/)); Nasef NA a kol.: *Anal Biochem* 2010;406:34–40 ([PMID 20615383](https://pubmed.ncbi.nlm.nih.gov/20615383/)); Dewar a kol.: *Curr Protoc* 2023;3:e823 ([PMID 37345986](https://pubmed.ncbi.nlm.nih.gov/37345986/)); Kim O: *J Vet Sci* 2004;5:71–73 ([PMID 15028888](https://pubmed.ncbi.nlm.nih.gov/15028888/)); Lee PY a kol.: *J Vis Exp* 2012 ([PMID 22546956](https://pubmed.ncbi.nlm.nih.gov/22546956/)); Croning a kol.: *BMC Genomics* 2010;11:74 ([PMID 20113467](https://pubmed.ncbi.nlm.nih.gov/20113467/)); Mendez a kol.: *Geroscience* 2026 ([PMID 41619133](https://pubmed.ncbi.nlm.nih.gov/41619133/)); Hudson TJ: *Curr Protoc Hum Genet* 2001 ([PMID 18428267](https://pubmed.ncbi.nlm.nih.gov/18428267/)).
- FISH a mikročipy (abstrakty): Hjalmar V: *Methods Mol Med* 2005;115:231 ([PMID 15998971](https://pubmed.ncbi.nlm.nih.gov/15998971/)); Cui C, Shu W, Li P: *Front Cell Dev Biol* 2016;4:89 ([PMID 27656642](https://pubmed.ncbi.nlm.nih.gov/27656642/)); Truong a kol.: *Prenat Diagn* 2003;23:146 ([PMID 12575023](https://pubmed.ncbi.nlm.nih.gov/12575023/)); Singh S a kol.: *Methods Mol Biol* 2011;730:219 ([PMID 21431645](https://pubmed.ncbi.nlm.nih.gov/21431645/)); Redon R, Fitzgerald T, Carter NP: *Methods Mol Biol* 2009;529:267 ([PMID 19381974](https://pubmed.ncbi.nlm.nih.gov/19381974/)); Lee a kol.: *Pediatr Neonatol* 2019;60:453 ([PMID 30581099](https://pubmed.ncbi.nlm.nih.gov/30581099/)); Greisman HA, Hoffman NG, Yi HS: *J Mol Diagn* 2011;13:621 ([PMID 21907824](https://pubmed.ncbi.nlm.nih.gov/21907824/)); Gan a kol.: *Mol Biotechnol* 2012;51:37 ([PMID 21769472](https://pubmed.ncbi.nlm.nih.gov/21769472/)); Almohlesy LS a kol.: *Mol Cytogenet* 2026;19:42 ([PMID 43188324](https://pubmed.ncbi.nlm.nih.gov/43188324/)); Shuai a kol.: *Front Endocrinol* 2026 ([PMID 42165018](https://pubmed.ncbi.nlm.nih.gov/42165018/)); Turk 1990 ([PMID 2161664](https://pubmed.ncbi.nlm.nih.gov/2161664/)).
- RFLP, HbS a odtlačok DNA (abstrakty): Botstein D a kol.: *Am J Hum Genet* 1980;32:314–331 ([PMID 6247908](https://pubmed.ncbi.nlm.nih.gov/6247908/)); Nakamura Y: *J Hum Genet* 2009;54:1–8 ([PMID 19158818](https://pubmed.ncbi.nlm.nih.gov/19158818/)); Chowdhury a kol.: *Ann Hematol* 2003;82:427–430 ([PMID 12768323](https://pubmed.ncbi.nlm.nih.gov/12768323/)); Chang JC, Kan YW: *Trans Assoc Am Physicians* 1982;95:71–78 ([PMID 6304979](https://pubmed.ncbi.nlm.nih.gov/6304979/)); Law a kol.: *Gene* 1984;28:153–158 ([PMID 6735178](https://pubmed.ncbi.nlm.nih.gov/6735178/)); Driscoll a kol.: *Am J Hum Genet* 1987;40:548–558 ([PMID 3035920](https://pubmed.ncbi.nlm.nih.gov/3035920/)); Saiki RK, Arnheim N, Erlich HA: *Biotechnology* 1985;3:1008–1012; Nybom H, Weising K, Rotter B: *Investig Genet* 2014;5:1 ([PMID 24386986](https://pubmed.ncbi.nlm.nih.gov/24386986/)); Tu a kol.: *Anal Bioanal Chem* 2018 ([PMID 29666912](https://pubmed.ncbi.nlm.nih.gov/29666912/)).
- Hemofília A, inverzie *F8* a nosičstvo (abstrakty): Primacakti F a kol.: *F1000Res* 2026 ([DOI 10.12688/f1000research.172839.1](https://doi.org/10.12688/f1000research.172839.1)); Martínez-Contreras RM a kol.: *Life (Basel)* 2024;14 ([PMID 39459632](https://pubmed.ncbi.nlm.nih.gov/39459632/)); Xu Y a kol.: *Turk J Haematol* 2026;43:324–331 ([PMID 42723912](https://pubmed.ncbi.nlm.nih.gov/42723912/)); Bugvi SM a kol.: *Blood Coagul Fibrinolysis* 2012;23:132–137 ([PMID 22270795](https://pubmed.ncbi.nlm.nih.gov/22270795/)).
- Rekombinantná DNA, prenos a lieky (abstrakty): Sands B, Brent R: *Curr Protoc Mol Biol* 2016 ([PMID 27152131](https://pubmed.ncbi.nlm.nih.gov/27152131/)); Hughes SS: *Isis* 2001 ([PMID 11810894](https://pubmed.ncbi.nlm.nih.gov/11810894/)); Yi D: *J Hist Biol* 2025;58:21–47 ([PMID 39966245](https://pubmed.ncbi.nlm.nih.gov/39966245/)); Alves a kol.: *Int J Pharm* 2017 ([PMID 28478279](https://pubmed.ncbi.nlm.nih.gov/28478279/)); Evens RP: *AAPS J* 2016 ([PMID 26475480](https://pubmed.ncbi.nlm.nih.gov/26475480/)); Kundnani a kol.: *Biomolecules* 2024;14:1563 ([PMID 39766270](https://pubmed.ncbi.nlm.nih.gov/39766270/)); Kakese Mukosa R a kol.: *Pathogens* 2023;13:30 ([PMID 38251337](https://pubmed.ncbi.nlm.nih.gov/38251337/)); Wen W a kol.: *J Vet Med Sci* 2024;86:1311–1318 ([PMID 39462604](https://pubmed.ncbi.nlm.nih.gov/39462604/)); Matsui I a kol.: *FEMS Microbiol Lett* 2026 ([PMID 43210269](https://pubmed.ncbi.nlm.nih.gov/43210269/)); Wang W a kol.: *Front Microbiol* 2022;13:972425 ([PMID 36118242](https://pubmed.ncbi.nlm.nih.gov/36118242/)); Chen X a kol.: *Angew Chem Int Ed* 2026 ([PMID 41766221](https://pubmed.ncbi.nlm.nih.gov/41766221/)); Lenders M, Brand E: *EClinicalMedicine* 2026;102:104375 ([PMID 43163472](https://pubmed.ncbi.nlm.nih.gov/43163472/)); Janssens M a kol.: *J Inherit Metab Dis* 2026;49:e70235 ([PMID 42622346](https://pubmed.ncbi.nlm.nih.gov/42622346/)); Chen J a kol.: *Molecules* 2026;31:1904 ([PMID 42280207](https://pubmed.ncbi.nlm.nih.gov/42280207/)); Merkushkin D a kol.: *Front Plant Sci* 2026;17:1976315 ([PMID 43151745](https://pubmed.ncbi.nlm.nih.gov/43151745/)).

**Obrázky**

Autor, licencia a odkaz na zdroj sú pri každom obrázku; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
