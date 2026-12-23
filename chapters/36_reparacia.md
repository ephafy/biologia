---
num: 36
title: Reparácia DNA a jej poruchy
part: Mutácie
crumb: Reparácia DNA
eyebrow: Mutácie · oprava DNA
standfirst: Medzi léziou a mutáciou stojí oprava. Opravné dráhy sú tu zoradené podľa toho, čo je v DNA poškodené a odkiaľ sa berie správna sekvencia – od jednej zmenenej bázy cez chybný pár po zlom oboch vlákien –, choroby podľa toho, či oprava chýba v každej bunke tela (obe alely), alebo až v nádore (zdedená jedna). Na osi knihy kapitola spája molekulu s poruchou a dôkazom.
deps: [→ 34.6 Lézia, alebo mutácia: rozhodne replikácia](34_mutacie_mutageny#sec-34-6) · [→ 21.3 Predĺžiť: primer, smer 5′→3′ a korektúra](21_replikacia#sec-21-3) · [→ 17.4 Pokračovať? Len s celou DNA](17_regulacia_cyklu#sec-17-4)
next: [→ 37 Hemoglobín a hemoglobinopatie](37_hemoglobinopatie)
reviewed: —
stupen: A
rozsah_dovod: doplnené fakty, ktoré kapitola nemala – skupiny xeroderma pigmentosum a ich gény, fázy kože, nádory a oko pri XP, prenatálna diagnostika, liečba Fanconiho anémie, polymerázy v NER, koniec homologickej rekombinácie a rozpletanie spojov, revízia podielov pri XP; audit snímok 23. 12.
---

## 36.1 Východisko a mapa
<!-- rozsah: 150 -->

Poškodenie DNA (**lézia**) ešte nie je mutácia: kým je v jednom vlákne, druhé nesie pôvodnú informáciu a **reparácia** (angl. *DNA repair*) podľa neho vráti pôvodný stav. Lézia sa najčastejšie stane mutáciou, keď ju predbehne replikácia ([→ 34.6](34_mutacie_mutageny#sec-34-6)); výnimkou je chybné spojenie zlomu ([→ 36.5.2](#sub-36-5-2)). Pôvod lézií – UV diméry, zlomy po žiarení – vysvetľuje [→ 34.4.1 Fyzikálne mutagény](34_mutacie_mutageny#sub-34-4-1). Čo UV urobí s tkanivom – neopravené diméry v koži vedú k nádorom kože, v oku UV zachytí rohovka a šošovka, takže sietnicu chránia, a germicídna lampa UVC dezinfikuje vzduch tak, že mikróbom indukuje diméry – ukazuje [→ 19.2.1](19_vonkajsie_prostredie#sub-19-2-1).

> [!JADRO]
> Lézia v jednom vlákne → oprava podľa druhého. Dráhu určuje **predloha**: nič, druhé vlákno, staré vlákno, sesterská chromatída. Choroba: chýbajú obe alely (syndróm), alebo jedna (nádory).

Dráhy sa delia podľa predlohy ([Obr. 36.1](#fig-reparacia-mapa)): priama oprava nepotrebuje nič (36.2), excízia berie druhé vlákno (36.3), oprava chybného páru staré vlákno (36.4), oprava zlomu sesterskú chromatídu alebo nič (36.5); čo oprava nestihne, replikácia obíde (36.6). Choroby sa delia podľa počtu chýbajúcich alel: obe (36.7), jedna (36.8).

![Obr. 36.1 — Mapa kapitoly. Hore lézia, v strede päť ciest podľa predlohy, dole dve skupiny chorôb podľa počtu chýbajúcich alel.](fig/fig-reparacia-mapa.svg)

> [!POZOR]
> **Reverzia nie je oprava.** Mutant, ktorý sa vráti k pôvodnému znaku, nemá opravenú DNA – vznikla v ňom druhá mutácia ([→ 35.5.2](35_genove_mutacie#sub-35-5-2)).

## 36.2 Vrátiť chemickú zmenu: priama reparácia
<!-- rozsah: 160 -->

Priama oprava nič nevystrihuje ani nedopisuje: enzým zruší chybnú chemickú väzbu priamo na mieste a kostra DNA ostane celá. U človeka je výnimkou – väčšinu poškodení rieši vystrihnutím.

> [!JADRO]
> **Fotolyáza**: svetlo → rozpojí **dimér**; baktéria áno, človek nie. **MGMT**: odstráni alkyl z O<sup>6</sup> guanínu. Bez predlohy, bez strihu.

**Fotoreaktivácia.** Človeku a ostatným placentálnym cicavcom chýba enzým **fotolyáza** (angl. *photolyase*), preto ich bunky odstránia UV dimér jedine excíziou nukleotidov ([→ 36.3.2](#sub-36-3-2)); keď chýba aj tá, vzniká xeroderma pigmentosum ([→ 36.7.1](#sub-36-7-1)). Fotolyázu majú mnohé baktérie, napríklad *Escherichia coli*, aj časť eukaryotov vrátane niektorých stavovcov. S flavínovým kofaktorom FAD využije energiu viditeľného svetla a rozštiepi väzby, ktorými UV spojilo dva susedné pyrimidíny do cyklobutánového diméru.

**Alkyl preč z guanínu.** Enzým **MGMT** (O<sup>6</sup>-metylguanín-DNA-metyltransferáza) odstráni metylovú alebo inú alkylovú skupinu z kyslíka v polohe 6 guanínu, aby sa guanín pri replikácii nepároval s tymínom. Alkyl prenesie na seba, tým sa natrvalo vyradí a bunka ho odbúra – je to samovražedný enzým. Iné miesto neopraví.

## 36.3 Vystrihnúť a dopísať: excízna reparácia
<!-- rozsah: 350 -->

Excízia (angl. *excision repair*) stavia na tom, že DNA má dve komplementárne vlákna: poškodené miesto sa z jedného vystrihne a polymeráza medzeru dopíše podľa druhého, neporušeného vlákna. Dve excízne dráhy sa líšia tým, čo rozpoznajú, a preto aj tým, koľko vystrihnú ([Obr. 36.2](#fig-excizia)).

> [!JADRO]
> Rozpoznať → vystrihnúť → **dopísať podľa druhého vlákna** → zalepiť ligázou. **BER**: jedna zmenená báza, glykozyláza. **NER**: deformujúca lézia (dimér), úsek 24–32 nt.

![Obr. 36.2 — Dve excízne dráhy. Líšia sa rozpoznaním a dĺžkou vystrihnutého úseku; predlohu a ligázu majú spoločné.](fig/fig-excizia.svg)

### 36.3.1 Jedna zmenená báza: BER

Excízia bázy (**BER**, angl. *base excision repair*) opravuje drobné zmeny bázy, ktoré dvojzávitnicu nedeformujú. **DNA-glykozyláza** vyklopí podozrivú bázu z dvojzávitnice a odštiepi ju od cukru; každá glykozyláza pozná jeden druh zmeny. Uracil, ktorý vznikne deamináciou cytozínu ([→ 34.3](34_mutacie_mutageny#sec-34-3)), odstráni uracil-DNA-glykozyláza (UNG). Ostane deoxyribóza bez bázy, **AP miesto**, ktoré vzniká aj samovoľnou stratou purínu (depurináciou), najčastejším poškodením DNA. **AP endonukleáza** (u človeka APE1) prestrihne kostru na 5′ strane, **polymeráza β** vloží jediný nukleotid a ligáza IIIα s pomocnou bielkovinou XRCC1 vlákno zalepí. Na oprave jednovláknových zlomov sa podieľa aj **PARP1**, ktorú využíva liečba nádorov s *BRCA* ([→ 36.8.2](#sub-36-8-2)). Mitochondriálna DNA bázu vymeniť vie, nukleotidovú excíziu nemá ([→ 11.3](11_mitochondrie#sec-11-3)).

### 36.3.2 Úsek, ktorý deformuje dvojzávitnicu: NER

Excízia nukleotidov (**NER**, angl. *nucleotide excision repair*) rozpoznáva tvar poškodeného úseku, nie konkrétnu bázu: hľadá miesto, kde je dvojzávitnica zdeformovaná. Preto jeden systém zvládne UV diméry, objemné adukty látok aj vnútrovláknové zosieťovanie a u človeka je jedinou cestou, ako sa zbaviť UV diméru.

```chain
**dimér** zdeformuje dvojzávitnicu → rozpozná ho XPC (dimér najprv DDB2) alebo zastavená RNA-polymeráza → **TFIIH** (XPB, XPD) rozvinie okolie → XPF strihne na 5′, XPG na 3′ strane → odíde úsek 24–32 nt → polymeráza δ, ε alebo κ dopíše podľa druhého vlákna → ligáza zalepí
```

Léziu nájdu dva spúšťače. Pri **globálnej oprave** (GG-NER) prehľadáva celý genóm bielkovina XPC. Pri **oprave viazanej na prepis** (TC-NER) narazí na léziu RNA-polymeráza a zastane; tak sa prednostne opraví templátové vlákno prepisovaných génov. V rekonštituovanej ľudskej sústave stačí šesť faktorov – XPA, RPA, XPC, TFIIH, XPF–ERCC1 a XPG –, väčšina nesie meno podľa xeroderma pigmentosum. Bez polymerázy κ opravujú myšie bunky výrazne menej. Porucha TC-NER (bielkoviny CSA, CSB) spôsobuje **Cockayneov syndróm**. Dopísanie krátkeho úseku mimo S fázy je neplánovaná syntéza DNA ([→ 16.2](16_bunkovy_cyklus_mitoza#sec-16-2)).

## 36.4 Chyba kopírovania: oprava chybného párovania
<!-- rozsah: 235 -->

Chybný pár z replikácie (angl. *mismatch*) tvoria dve normálne bázy, ktoré k sebe nepatria; oprava musí rozhodnúť, ktorá je zlá – vždy tá v novom vlákne. Väčšinu omylov odstráni už korektúra polymerázy ([→ 21.3](21_replikacia#sec-21-3)); čo jej ujde, zachytí **oprava chybného párovania** (**MMR**, angl. *mismatch repair*).

> [!JADRO]
> Chybný pár = dve normálne bázy. Rozhoduje, **ktoré vlákno je nové**: *E. coli* – nemetylované GATC, človek – zárez a PCNA. MutS nájde, nové vlákno zareže MutH (*E. coli*) alebo MutLα (človek), úsek sa vystrihne, polymeráza dopíše.

MMR úsek nového vlákna s chybou odstráni a dopíše podľa starého, čím zníži počet chýb replikácie ešte asi stonásobne. Značka nového vlákna sa líši:

| Krok | *E. coli* {zel} | Človek {fial} |
| --- | --- | --- |
| Čím sa pozná nové vlákno | GATC ešte nemetylovaný (Dam metyluje s oneskorením) | zárezy v novom vlákne, PCNA |
| Kto nájde chybný pár | MutS | MutSα (MSH2–MSH6), MutSβ (MSH2–MSH3) |
| Kto zareže nové vlákno | MutH pri nemetylovanom GATC | MutLα (MLH1–PMS2), zapne ho PCNA |
| Kto úsek vystrihne a obnoví | nukleáza, polymeráza, ligáza | EXO1 (5′→3′), polymeráza δ alebo ε, ligáza |

> [!POZOR]
> **MMR nie je podskupina excízie.** Vystrihuje a dopisuje podobne, ale opravuje chyby kopírovania, nie poškodenie mutagénom, a musí rozlíšiť staré a nové vlákno. Je to samostatná dráha s vlastnými génmi a chorobou ([→ 36.8.1](#sub-36-8-1)).

> [!POCUT]
> **Mutátorové gény.** Gény MMR môžeš počuť pod menom mutátorové, lebo ich strata zrýchli vznik mutácií. Termín v prameňoch kapitoly doslovne nie je; doložený je dôsledok – dedičný sklon k nádorom.

## 36.5 Zlom oboch vlákien: ohlásiť, zlepiť, alebo skopírovať
<!-- rozsah: 425 -->

Pri zlome oboch vlákien – po ionizujúcom žiarení či pri zrútenej vidlici – komplementárne vlákno nie je. Bunka zlom ohlási a zastaví cyklus; potom podľa fázy cyklu konce zlepí bez predlohy, alebo sekvenciu skopíruje zo sesterskej chromatídy ([Obr. 36.3](#fig-zlom-volba)).

> [!JADRO]
> Zlom → MRN → **ATM** → γH2AX, Chk2, p53 → cyklus stojí. G1: len **NHEJ** – zlepí konce, stratí nukleotidy. S, G2: aj **HR** – BRCA2 a RAD51 skopírujú sesterskú chromatídu presne; NHEJ beží ďalej.

![Obr. 36.3 — Zlom oboch vlákien. Ohlásenie je spoločné; cestu určí fáza cyklu, lebo v G1 sesterská chromatída ešte nie je.](fig/fig-zlom-volba.svg)

### 36.5.1 Ohlásiť: ATM

Konce zlomu zachytí komplex **MRN** (MRE11–RAD50–NBS1) a privolá kinázu **ATM**. Tá fosforyluje histón H2AX v okolí zlomu na seríne 139; vzniknutý **γH2AX** slúži v laboratóriu ako citlivý ukazovateľ zlomov. ATM ďalej zapne Chk2 a p53, ktoré zastavia cyklus a dajú čas na opravu ([→ 17.4.1](17_regulacia_cyklu#sub-17-4-1)). Jednovláknovú DNA pri uviaznutej vidlici ohlasuje príbuzná kináza **ATR** cez Chk1. ATM sama nič nestrihá ani nespája ([→ 36.7.3](#sub-36-7-3)).

### 36.5.2 Zlepiť: NHEJ

Nehomologické spájanie koncov (**NHEJ**, angl. *non-homologous end joining*) predlohu nepotrebuje. Na každý koniec sa navlečie prstenec **Ku70/80**, privolá kinázu DNA-PKcs a konce napokon spojí ligáza IV s XRCC4. Konce sa pred spojením upravia a odstránené nukleotidy sa nedoplnia, preto v mieste spoja zvyčajne ostane zmena: NHEJ je rýchle, ale chybové. Prevláda v G1, keď sesterská chromatída ešte neexistuje. Spája aj zámerné zlomy, ktoré pri prestavbe génov protilátok a receptorov T-lymfocytov urobí RAG1/2 ([→ 49.3.2](49_imunogenetika#sub-49-3-2)).

### 36.5.3 Skopírovať: homologická rekombinácia

Homologická rekombinácia (**HR**) obnoví sekvenciu presne, lebo ju prepíše z neporušenej rovnakej dvojzávitnice – sesterskej chromatídy. Tá existuje až od S fázy, preto HR beží v S a G2 a v G1 je potlačená. Nukleázy odbúrajú 5′ konce zlomu (riadi to aj **BRCA1**) a odhalia jednovláknové 3′ konce. **BRCA2** na ne nasadí **RAD51**, ktorý vlákno obalí a vsunie do sesterskej dvojzávitnice; vlákno sa spáruje s komplementárnym a druhé vytlačí do **D-slučky**. Polymeráza potom chýbajúci úsek dopíše podľa predlohy. Obe dvojzávitnice potom spájajú prekrížené vlákna, **Hollidayove štruktúry** (angl. *Holliday junctions*). Komplex BLM–TOP3A–RMI1–RMI2 ich **rozpletie** bez výmeny úsekov ([→ 36.7.4](#sub-36-7-4)); keď ich namiesto toho rozštiepia nukleázy, úseky sa môžu vymeniť. V meióze sa takto opravia zlomy, ktoré urobí SPO11, no podľa homológu – vzniká crossing-over ([→ 18.3](18_meioza_gametogeneza#sec-18-3)).

### 36.5.4 Spojené vlákna: zosieťovanie a dráha FA

**Zosieťovanie vlákien** (angl. *interstrand crosslink*, ICL) je kovalentný most medzi oboma vláknami: vlákna sa nedajú rozdeliť, a tak stojí replikácia aj prepis. Vytvárajú ho napríklad diepoxybután (DEB) a mitomycín C (MMC). Most rieši dráha FA; keď chýba, vzniká Fanconiho anémia ([→ 36.7.2](#sub-36-7-2)):

```chain
ICL zastaví replikačnú vidlicu → komplex FA → **monoubikvitinácia FANCD2–FANCI** → privolá bielkoviny opravy ICL a chráni vidlicu → nukleázy (lešenie SLX4) uvoľnia most z jedného vlákna → opravu dokončí **HR** (BRCA2, RAD51) → replikácia pokračuje
```

## 36.6 Keď oprava nestihne: tolerancia poškodenia
<!-- rozsah: 215 -->

Neopravená lézia zastaví replikačnú vidlicu. Tolerancia léziu neodstráni, len ju obíde a nechá na neskoršiu opravu; cesty sa líšia tým, či vložia správnu bázu.

> [!JADRO]
> Obísť, nie opraviť. **Polymeráza η**: cez dimér bez chyby, iné s chybami. Baktéria: medzeru zaplní rekombinácia; **SOS** – LexA sa rozštiepi, polymeráza V mutuje.

**Translézna syntéza.** Polymeráza **η** (gén *POLH*) číta cez cyklobutánový dimér a oproti diméru TT vloží správne bázy. Keď chýba, nastúpia chybujúce polymerázy a za dimérmi ostávajú mutácie – variant xeroderma pigmentosum ([→ 36.7.1](#sub-36-7-1)).

**Postreplikačná reparácia.** U *E. coli* replizóm léziu preskočí a oproti nej ostane jednovláknová medzera; zaplní ju rekombinácia s nepoškodenou sesterskou molekulou (dráha RecFOR s RecA). Lézia ostane, dcérska molekula je celá.

**Odpoveď SOS.** Pri rozsiahlom poškodení baktéria zapne naraz veľkú skupinu génov:

```chain
nadbytok jednovláknovej DNA → aktivovaný **RecA** → represor LexA sa sám rozštiepi → LexA sa odpojí od **SOS boxov** v promótoroch → prepis génov SOS: opravné bielkoviny, SulA zastaví delenie, polymeráza V obíde léziu s chybami
```

Polymeráza V (UmuD′<sub>2</sub>C) s RecA tvorí **mutazóm**; je sporné, či je mutagenéza, ktorú mutazóm spôsobuje, zmyslom odpovede SOS, alebo len jej cenou. Bielkoviny SOS sú jednou zo skupín **stresových bielkovín**; teplo vyvolá bielkoviny teplotného šoku (Hsp), chlad bielkoviny chladového šoku (Csp) a pri osmotickej záťaži bunka hromadí malé osmolyty, napríklad glycerol – nie bielkovinu ([→ 19.5](19_vonkajsie_prostredie#sec-19-5)).

> [!POZOR]
> **SOS box nie sú gény.** Je to krátky motív v promótore každého génu SOS, na ktorý sa viaže represor LexA. Kým LexA na ňom sedí, gén mlčí; rozštiepenie LexA uvoľní všetky naraz.

## 36.7 Chýbajú obe alely: syndrómy chromozómovej nestability
<!-- rozsah: 1075 -->

Jedna funkčná alela na opravu zvyčajne stačí: heterozygotní rodičia syndróm nemajú (nosiči *ATM* či *BRCA2* však majú vyššie riziko nádorov) a väčšina syndrómov sa dedí autozómovo recesívne, často pri príbuzných rodičoch ([→ 31.7.3](31_rodokmene#sub-31-7-3)). Oprava chýba v každej bunke, preto ochorenie začína v detstve a bunky sú precitlivené na činiteľa, ktorého poškodenie dráha opravuje; pri FA slúži precitlivenosť ako test (DEB, MMC). Pri FA, A-T a Bloomovom syndróme pribúdajú zlomy a prestavby chromozómov (**chromozómová nestabilita**), pri XP mutácie po UV; všetky vedú k skorým nádorom. Poradie chorôb sleduje dráhy 36.3–36.5: excízia, zosieťovanie, ohlásenie zlomu, rozpletanie spojov.

> [!JADRO]
> Obe alely → AR, od detstva. Dráha určí **precitlivenosť** (XP – UV, FA – DEB, MMC, A-T – ionizujúce žiarenie, Bloom – slnko); **dôkaz**: FA lámavosť (DEB, MMC), A-T AFP, gén, Bloom výmeny chromatíd. Nestabilita → nádory.

| | XP {zel} | FA {fial} | A-T {ruz} | Bloom {tyrk} |
| --- | --- | --- | --- | --- |
| Chýba | NER alebo polymeráza η | oprava zosieťovania | ohlásenie zlomu (ATM) | helikáza BLM |
| Precitlivenosť | UV | DEB, MMC | ionizujúce žiarenie | slnko |
| Dôkaz | klinika, gén | zlomy po DEB a MMC | AFP, gén *ATM* | výmeny chromatíd |

> [!KLINIKA]
> **Prenatálna diagnostika.** Pri AR dedičnosti je riziko pre ďalšie dieťa 25 %. Pri známom variante v rodine sa vyšetrí plod (bunky choriových klkov či plodovej vody) alebo zárodok pri umelom oplodnení; pri FA aj testom lámavosti ([→ 36.7.2](#sub-36-7-2)).

### 36.7.1 Xeroderma pigmentosum

Pri **xeroderma pigmentosum** (XP) chýba niektorá bielkovina NER alebo polymeráza η, takže UV diméry v koži ostávajú a menia sa na mutácie. Podľa chýbajúceho génu sa XP delí na sedem klasických **komplementačných skupín** A–G a **variant** XP-V bez polymerázy η. Najčastejšie sú XPA (30 % chorých), XPC (27 %), variant (23,5 %) a XPD (15 %). Výskyt je 1 : 1 000 000 v USA a Európe, 1 : 22 000 v Japonsku.

| Skupina | Gén | Lokus |
| --- | --- | --- |
| A | *XPA* | 9q22.33 |
| B | *ERCC3* (XPB) | 2q14.3 |
| C | *XPC* | 3p25.1 |
| D | *ERCC2* (XPD) | 19q13.32 |
| E | *DDB2* | 11p11.2 |
| F | *ERCC4* (XPF) | 16p13.12 |
| G | *ERCC5* (XPG) | 13q33.1 |
| V (variant) | *POLH* | 6p21.1 |

> [!IMPORTANT]
> **[R] Revízia — skupina E, podiely a výskyt XP**
> Staršie údaje – skupina E na chromozóme 15, porucha excízie u 80–90 % a variant u 10–20 % chorých, výskyt 1 : 250 000 – neplatia; *DDB2* leží na 11p11.2.

Zmeny kože v poradí, v akom pribúdajú:

| Fáza | Čo vidieť | Kedy |
| --- | --- | --- |
| spálenie, pehy | ťažké spálenie s pľuzgiermi po malej dávke slnka; pehovité pigmentácie tváre | pehy pred 2. rokom |
| chronické poškodenie | suchá koža, **poikiloderma** (škvrny, stenčenie, rozšírené cievky) | postupne pribúda |
| prekanceróza | **aktinické keratózy** | v mladom veku |
| nádory | Nemelanómové nádory kože vyše 10 000-krát a melanóm vyše 2 000-krát častejšie (do 20 rokov) | medián 9 a 22 rokov |

Nádory rastú na osvetlených miestach: tvár, pery, viečka, povrch oka, vlasatá časť hlavy, špička jazyka. Oko je postihnuté asi u 90 % chorých – fotofóbia, zápal rohovky a spojovky, zákal rohovky a nádory viečok, spojovky a rohovky. Asi štvrtina chorých má aj neurologické postihnutie.

<!-- foto: koža pri xeroderma pigmentosum (pehovité pigmentácie, poikiloderma), bez rozpoznateľnej tváre -->

> [!KLINIKA]
> **XP: ochrana pred UV je liečba.** Odev, krém s vysokým ochranným faktorom, okuliare pohlcujúce UV; aktinické keratózy sa zmrazia tekutým dusíkom. Súrodencov s oboma patogénnymi variantmi treba chrániť od detstva.

> [!POCUT]
> **XP a karyotyp.** Môžeš počuť, že XP sa dokazuje karyotypom. Pramene kapitoly opierajú diagnózu o kliniku, rodinu a dôkaz oboch alel.

> [!POCUT]
> **Štádiá XP.** Môžeš počuť o štyroch pomenovaných štádiách (erytém, poikiloderma, prekanceróza, nádor); pramene kapitoly opisujú len ich sled.

### 36.7.2 Fanconiho anémia

**Fanconiho anémia** (FA) je porucha opravy zosieťovania vlákien. Spôsobujú ju zmeny v 23 génoch: 21 s autozómovo recesívnou dedičnosťou, X-viazaný *FANCB* (asi 2 % chorých) a zriedka dominantná zmena *RAD51*. Medzi recesívnymi je aj *BRCA2* – takáto FA vedie asi u 80 % detí do 10 rokov k akútnej leukémii, väčšinou myeloidnej. Výskyt je 1 : 100 000 až 160 000; nosičom je v Severnej Amerike asi jeden zo 181 ľudí, v Izraeli jeden z 93. Staršie odhady (1 : 350 000 pôrodov, uvádzané dodnes) sú nižšie, lebo vznikli pred plošným hľadaním nosičov; v populáciách so zakladateľským variantom, napríklad u aškenázskych Židov či u bielych obyvateľov Južnej Afriky holandského pôvodu, je nosičov ešte viac.

Chorého ohrozujú tri veci, v poradí veku:

| Hrozba | Prečo | Kedy a ako často |
| --- | --- | --- |
| **Vrodené vady**: malý či chýbajúci palec alebo vretenná kosť, obličky, srdce, škvrny *café-au-lait*; oneskorený vývin | porucha embryonálneho vývinu | od narodenia; 60–75 % chorých (palce 35 %, obličky 20–25 %, vývin asi 10 %) |
| **Zlyhanie kostnej drene** s **pancytopéniou** (anémia, leukopénia, trombocytopénia) | kmeňové bunky krvotvorby hynú apoptózou po neopravenom poškodení | zvyčajne v prvom desaťročí |
| **Nádory**: myelodysplastický syndróm alebo akútna myeloidná leukémia, neskôr solídne nádory | chromozómová nestabilita | do 40 rokov u 35 % |

> [!LAB]
> **Test lámavosti.** Lymfocyty sa kultivujú s DEB a MMC; bunky FA majú oveľa viac zlomov chromozómov a radiálnych útvarov. Potvrdí ho gén.

> [!POCUT]
> **Cyklofosfamid, panmyelofibróza.** Môžeš počuť o precitlivenosti na cyklofosfamid, panmyelofibróze a pancytopénii u polovice chorých; pramene kapitoly dokladajú len DEB, MMC a zlyhanie drene s pancytopéniou.

> [!KLINIKA]
> **FA: liečba a dohľad.** Androgény prechodne zlepšia krvný obraz asi u polovice chorých, no zvyšujú riziko nádorov pečene. Zlyhanie drene vylieči jedine transplantácia krvotvorných buniek; ostatné tkanivá neopraví a riziko solídnych nádorov neodstráni. Celoživotný dohľad: krvný obraz každé 3–4 mesiace, oči, endokrinológ, nádory hlavy a krku. Bežné dávky chemoterapie sú ťažko toxické, zbytočné vyšetrenia žiarením sa vynechajú.

### 36.7.3 Ataxia-teleangiektázia

Pri **ataxii-teleangiektázii** (A-T, predtým Louis-Barovej syndróm) chýbajú obe funkčné alely *ATM*: zlom sa neohlási, cyklus sa nezastaví a oprava sa nekoordinuje. Choroba začína v detstve **mozočkovou ataxiou**, neskôr pribudnú extrapyramídové príznaky a neuropatia; **okulokutánne teleangiektázie** (rozšírené cievky spojovky a kože) až po rokoch. Hypoplázia týmusu znižuje počet T-lymfocytov a chýba najmä IgA a IgG; vázne aj prestavba génov protilátok a prepínanie ich tried ([→ 36.5.2](#sub-36-5-2)). Prvý nádor príde v mediáne v 12,5 roku, najčastejšie hematologický. Výskyt sa udáva 1 : 40 000 až 1 : 100 000; odhady siahajú až po 1 : 300 000.

> [!KLINIKA]
> **A-T: žiarenie.** Ionizujúce žiarenie (röntgen, gama) je pri A-T kontraindikované pre zvýšenú citlivosť, rádioterapia tiež. Kľúčový krvný ukazovateľ je zvýšený **α-fetoproteín** (AFP), diagnózu potvrdia obe alely *ATM*. Heterozygotní rodičia majú vyššie riziko rakoviny prsníka, pankreasu, prostaty a žalúdka.

> [!IMPORTANT]
> **[R] Revízia — FA a A-T nie sú poruchy excízie**
> Kedysi sa FA aj A-T radili k poruchám excíznej reparácie a A-T sa opisovala ako porucha tvorby p53. Dnes je FA poruchou opravy zosieťovania (dráha FANCD2) a A-T poruchou ohlásenia zlomu: p53 bunka vyrába, chýba však kináza ATM, ktorá ho po zlome zapne.

> [!POCUT]
> **A-T: karyotyp a IgE.** Môžeš počuť o diagnostike karyotypom a IgE; pramene kapitoly uvádzajú AFP, IgA, IgG a gén *ATM*.

### 36.7.4 Bloomov syndróm

Pri **Bloomovom syndróme** chýba **BLM**, helikáza z rodiny RecQ, ktorá rozvíja dvojzávitnicu. S TOP3A a RMI1–RMI2 rozpletá spoje po HR bez výmeny úsekov ([→ 36.5.3](#sub-36-5-3)); bez BLM sa spoje štiepia s výmenou, preto si sesterské chromatídy vymieňajú úseky asi desaťkrát častejšie a chromozómy sa viac lámu. Dieťa je malé pred narodením aj po ňom, slnko mu vyvolá červenú vyrážku na tvári, má poruchy imunity, inzulínovú rezistenciu a v mladom veku rôzne nádory.

> [!MORF]
> **Výmeny sesterských chromatíd** sa spočítajú v bunkách kultivovaných s BrdU. Pribúda ich aj pri poruche *RMI1*, *RMI2* či *TOP3A*, preto o diagnóze rozhoduje gén *BLM*.

## 36.8 Chýba jedna alela: dedičné nádory a slučka mutátora
<!-- rozsah: 370 -->

Pri Lynchovom syndróme a *BRCA1/2* sa zdedí jedna chybná alela; druhá na opravu stačí. Nádor vznikne až v bunke, ktorá stratí aj druhú – druhý zásah ([→ 44.5](44_onkogeny_supresory#sec-44-5)). Autozómovo dominantne sa teda dedí sklon, nie nádor; dieťa nosiča ho zdedí s pravdepodobnosťou 50 %.

> [!JADRO]
> Jedna alela → bunky v poriadku. **Druhý zásah** v bunke → oprava chýba → mutácie pribúdajú ⟳. Lynch: MMR, MSI-high. **BRCA1/2**: HR, PARP inhibítor.

![Obr. 36.4 — Slučka mutátora. Bod zvratu: jedna bunka stratí aj druhú alelu opravného génu.](fig/fig-kruh-mutator.svg)

**Bod zvratu =** strata druhej alely v jednej bunke. S každým delením potom pribúdajú neopravené chyby; keď zasiahnu gény rastu, klon sa delí rýchlejšie a chybuje viac (⟳, [Obr. 36.4](#fig-kruh-mutator)).

### 36.8.1 Lynchov syndróm

**Lynchov syndróm** spôsobuje zárodočná zmena jedného z génov MMR – *MLH1*, *MSH2*, *MSH6*, *PMS2* – alebo delécia konca génu *EPCAM*, ktorá umlčí susedný *MSH2*. Výskyt sa odhaduje asi na 1 : 280 až 1 : 600. Lynch stojí za asi 3 % rakovín hrubého čreva a 3–6 % rakovín endometria; nádory vznikajú aj vo vaječníku, žalúdku, tenkom čreve, močových a žlčových cestách. Nosiči *MLH1* a *MSH2* majú vyššie riziko než nosiči *MSH6* a *PMS2*. Nádor bez MMR nesie **mikrosatelitovú nestabilitu** (MSI-high), stopu neopravených chýb kopírovania, a dobre odpovedá na inhibítory imunitných kontrolných bodov.

> [!KLINIKA]
> **Lynch: od nádoru k rodine.** Nádor sa vyšetrí na MSI (PCR, sekvenovanie) a imunohistochémiou na stratu MLH1, MSH2, MSH6, PMS2. Asi 10–15 % všetkých kolorektálnych nádorov je MSI-high z metylácie promótora *MLH1* ([→ 24.6](24_epigenetika#sec-24-6)); proti Lynchovi tu hovorí metylácia alebo *BRAF* V600E, pri endometriu len metylácia. Syndróm potvrdí zárodočný variant.

### 36.8.2 BRCA1 a BRCA2

Zárodočná zmena *BRCA1* alebo *BRCA2* oslabí homologickú rekombináciu ([→ 36.5.3](#sub-36-5-3)) a podmieňuje **dedičný nádor prsníka a vaječníkov**. Nosičom je asi jeden zo 100–200 ľudí, podľa iného odhadu jeden zo 400. Do 70 rokov ochorie na rakovinu prsníka 55–72 % nosičiek *BRCA1* a 45–69 % nosičiek *BRCA2* (do 80 rokov 72 % a 69 %, [→ 26.7](26_mendelizmus#sec-26-7); v populácii 12 %), na rakovinu vaječníkov 39–44 % a 11–17 % (v populácii 1–2 %). Rakovinu prsníka má asi 2–8 % mužov s *BRCA2* (v populácii 0,1 %).

> [!KLINIKA]
> **Syntetická letalita.** PARP inhibítor (napr. olaparib) zablokuje opravu jednovláknových zlomov a uväzní PARP na DNA; pri replikácii z nich vzniknú zlomy oboch vlákien. Bunka s jednou funkčnou alelou ich opraví HR, nádorová bez *BRCA* zahynie. Olaparib sa používa pri rakovine vaječníkov, prsníka, pankreasu a prostaty. Rezistenciu prináša reverzná mutácia *BRCA* ([→ 35.5.2](35_genove_mutacie#sub-35-5-2)).

## 36.9 Súhrn a rýchle rozlíšenie
<!-- rozsah: 120 -->

Súhrn ide po mape z 36.1: poškodenie, predloha, porucha.

| Poškodenie | Dráha | Predloha | Kľúčové bielkoviny | Keď chýba |
| --- | --- | --- | --- | --- |
| dimér (baktéria), O<sup>6</sup>-alkylguanín | priama | žiadna | fotolyáza, MGMT | – |
| zmenená báza, AP miesto | BER | druhé vlákno | glykozyláza, APE1, polymeráza β | – |
| dimér, objemný adukt | NER | druhé vlákno | XPC, DDB2, TFIIH, XPF, XPG | XP, Cockayneov syndróm |
| chybný pár | MMR | staré vlákno | MSH2, MLH1–PMS2, EXO1 | Lynchov syndróm |
| zlom v G1 | NHEJ | žiadna | Ku70/80, DNA-PKcs, ligáza IV | – |
| zlom v S, G2 | HR | sesterská chromatída | BRCA1, BRCA2, RAD51 | nádor prsníka a vaječníkov |
| zosieťovanie | dráha FA | sesterská chromatída | FANCD2–FANCI | FA |
| spoje po HR | rozpletenie | – | BLM, TOP3A, RMI1–RMI2 | Bloomov syndróm |
| neohlásený zlom | signál | – | MRN, ATM | A-T |
| lézia pri vidlici | tolerancia | – | polymeráza η; RecA, LexA | XP-V |

## 36.10 Otázky na zopakovanie

```quiz
? Prečo BER vystrihne jediný nukleotid, kým NER úsek dlhý 24–32 nukleotidov?
= BER začína glykozylázou, ktorá pozná konkrétnu zmenenú bázu – stačí vymeniť ju. NER pozná len deformáciu dvojzávitnice, preto strihne s odstupom na oboch stranách a odstráni celý úsek. [→ 36.3](#sec-36-3)
@ fig-excizia
? Uracil z deaminovaného cytozínu sa opraví bez chyby, pár A = T po dvoch replikáciách už nie. Prečo?
= Uracil do DNA nepatrí: glykozyláza ho rozpozná a G v druhom vlákne ukáže, čo dopísať. Po dvoch replikáciách vznikne normálny pár A = T, ktorý žiadna dráha od pôvodného nerozlíši. [→ 34.6](34_mutacie_mutageny#sec-34-6) · [→ 36.3.1](#sub-36-3-1)
? Ako ľudská bunka pri MMR spozná, ktorá báza chybného páru je zlá?
= Chyba je vždy v novom vlákne. U človeka ho označujú zárezy, pri ktorých PCNA zapne endonukleázu MLH1–PMS2 práve na novom vlákne; u *E. coli* ho prezradí ešte nemetylované GATC. [→ 36.4](#sec-36-4)
? Prečo je oprava zlomu v G1 chybová, kým v S a G2 môže byť presná?
= V G1 ešte nie je sesterská chromatída, preto zlom opraví len NHEJ, ktoré konce zlepí bez predlohy a stratí pri tom nukleotidy. V S a G2 je predloha a HR ju skopíruje. [→ 36.5](#sec-36-5)
@ fig-zlom-volba
? Prečo je pri ataxii-teleangiektázii kontraindikované ionizujúce žiarenie, hoci ATM nič nevystrihuje ani nespája?
= ATM ohlasuje zlomy oboch vlákien; bez nej sa cyklus nezastaví ([→ 17.4](17_regulacia_cyklu#sec-17-4)) a oprava sa nekoordinuje, takže každý zlom zo žiarenia je pre bunky nebezpečnejší. [→ 36.5.1](#sub-36-5-1) · [→ 36.7.3](#sub-36-7-3)
? Prípad: šesťročné dievča má malý palec, škvrny café-au-lait a klesajú mu trombocyty; rodičia sú bratranec a sesternica. Čo vyšetriť a prečo?
= Podozrenie na Fanconiho anémiu: vrodené vady, začínajúce zlyhanie drene, AR dedičnosť a príbuzní rodičia. Lymfocyty s DEB a MMC – bunky bez opravy zosieťovania majú veľa zlomov a radiálnych útvarov; potvrdí gén. [→ 36.7.2](#sub-36-7-2)
? Prípad: muž (45 r.) má rakovinu hrubého čreva s MSI-high a stratou MSH2, jeho matka mala rakovinu endometria. Prečo ochorel až v dospelosti, hoci variant nesie každá bunka, a aké riziko majú jeho deti?
= Lynchov syndróm: zdedená jedna alela *MSH2*, druhá funguje, kým ju jedna bunka nestratí; potom mutácie pribúdajú čoraz rýchlejšie. Dedí sa autozómovo dominantne – každé dieťa zdedí variant s pravdepodobnosťou 50 %. [→ 36.8](#sec-36-8)
@ fig-kruh-mutator
? Prečo PARP inhibítor zabije nádorovú bunku nosičky *BRCA1*, ale nie jej zdravé bunky?
= Inhibítor premení jednovláknové zlomy na zlomy oboch vlákien. Zdravá bunka má jednu funkčnú alelu a opraví ich HR; nádorová stratila aj druhú alelu, HR nemá a zahynie – syntetická letalita. [→ 36.8.2](#sub-36-8-2)
```

## 36.11 Zdroje

**Učebnice (kontrola faktov)**

- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science, 2002 – kap. DNA Repair a DNA Replication Mechanisms. NCBI Bookshelf: [NBK26879](https://www.ncbi.nlm.nih.gov/books/NBK26879/), [NBK26850](https://www.ncbi.nlm.nih.gov/books/NBK26850/)
- Brown TA: *Genomes*, 2. vyd. Oxford: Wiley-Liss, 2002 – kap. 14 Mutation, Repair and Recombination. NCBI Bookshelf: [NBK21114](https://www.ncbi.nlm.nih.gov/books/NBK21114/)

**Databázy, odporúčania a prehľady**

- GeneReviews (NCBI Bookshelf): [Xeroderma Pigmentosum](https://www.ncbi.nlm.nih.gov/books/NBK1397/) · [Fanconi Anemia](https://www.ncbi.nlm.nih.gov/books/NBK1401/) · [Ataxia-Telangiectasia](https://www.ncbi.nlm.nih.gov/books/NBK26468/) · [Bloom Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1398/) · [Lynch Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1211/) · [BRCA1- and BRCA2-Associated Hereditary Breast and Ovarian Cancer](https://www.ncbi.nlm.nih.gov/books/NBK1247/)
- MedlinePlus Genetics: [Xeroderma pigmentosum](https://medlineplus.gov/genetics/condition/xeroderma-pigmentosum/) · [Fanconi anemia](https://medlineplus.gov/genetics/condition/fanconi-anemia/) · [Ataxia-telangiectasia](https://medlineplus.gov/genetics/condition/ataxia-telangiectasia/) · [Bloom syndrome](https://medlineplus.gov/genetics/condition/bloom-syndrome/) · [Lynch syndrome](https://medlineplus.gov/genetics/condition/lynch-syndrome/)
- Hassan a kol.: Fanconi Anemia. StatPearls, 2026. NCBI Bookshelf: [NBK559133](https://www.ncbi.nlm.nih.gov/books/NBK559133/) · [PMID 32644559](https://pubmed.ncbi.nlm.nih.gov/32644559/)
- MedlinePlus Genetics (gény): [XPA](https://medlineplus.gov/genetics/gene/xpa/) · [ERCC3](https://medlineplus.gov/genetics/gene/ercc3/) · [XPC](https://medlineplus.gov/genetics/gene/xpc/) · [ERCC2](https://medlineplus.gov/genetics/gene/ercc2/)
- National Cancer Institute: BRCA Gene Changes: Cancer Risk and Genetic Testing. [cancer.gov](https://www.cancer.gov/about-cancer/causes-prevention/genetics/brca-fact-sheet)
- Leung AK a kol.: Xeroderma pigmentosum: an updated review. *Drugs Context* 2022;11. [PMC9045481](https://pmc.ncbi.nlm.nih.gov/articles/PMC9045481/)
- Bradford PT a kol.: *J Med Genet* 2011;48:168 – nádory a neurologické postihnutie pri XP (kohorta NIH). [PMC3235003](https://pmc.ncbi.nlm.nih.gov/articles/PMC3235003/)
- Dualan R a kol.: *Genomics* 1995;29:62 – lokus *DDB2*. [PMID 8530102](https://pubmed.ncbi.nlm.nih.gov/8530102/) (abstrakt)
- Alter BP, Rosenberg PS: *Mol Syndromol* 2013;4:87 – telesné vady pri FA. [PMC3638782](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638782/) (abstrakt)
- Ivančan S, Jazbec J: *Front Pediatr* 2026;14:1909640 – 23 skupín FA. [PMID 43011244](https://pubmed.ncbi.nlm.nih.gov/43011244/) (abstrakt)
- Jurca A a kol.: *Rev Med Chir Soc Med Nat Iasi* 2014;118:1074; Yao CJ a kol.: *Pharmazie* 2013;68:5 – starší odhad výskytu FA. [PMID 25581972](https://pubmed.ncbi.nlm.nih.gov/25581972/) · [PMID 23444773](https://pubmed.ncbi.nlm.nih.gov/23444773/) (abstrakty)
- Kuchenbaecker KB a kol.: *JAMA* 2017;317:2402 – riziká nádorov pri *BRCA1/2* do 80 rokov. [PMID 28632866](https://pubmed.ncbi.nlm.nih.gov/28632866/) (abstrakt)
- Zhang W a kol.: *Structure* 2026 – kofaktory fotolyázy (FAD). [PMID 43186664](https://pubmed.ncbi.nlm.nih.gov/43186664/) (abstrakt)
- Peters-Wendisch P a kol.: *Appl Microbiol Biotechnol* 2026;110:378 – fotolyáza, FAD. [PMID 43181511](https://pubmed.ncbi.nlm.nih.gov/43181511/) (abstrakt)
- Chen YX a kol.: *World J Gastrointest Oncol* 2022;14:664 – MGMT ako samovražedný enzým. [PMC8919019](https://pmc.ncbi.nlm.nih.gov/articles/PMC8919019/)
- Murawska GM a kol.: *ACS Chem Biol* 2022;17:24 – odbúranie MGMT. [PMID 34982531](https://pubmed.ncbi.nlm.nih.gov/34982531/) (abstrakt)
- Kajitani GS a kol.: Photorepair of either CPD or 6-4PP DNA lesions in basal keratinocytes attenuates ultraviolet-induced skin effects in nucleotide excision repair deficient mice. *Front Immunol* 2022;13:800606. [doi:10.3389/fimmu.2022.800606](https://doi.org/10.3389/fimmu.2022.800606) (abstrakt)
- Lin YT a kol.: Genetic studies with a uracil DNA glycosylase biosensor support a role for mitochondrial UNG1 in nuclear uracil repair. *Nucleic Acids Res* 2026;54:gkag852. [doi:10.1093/nar/gkag852](https://doi.org/10.1093/nar/gkag852) (abstrakt)
- Cannan WJ a kol.: *J Biol Chem* 2017;292:5227 – ligáza IIIα a XRCC1 v BER. [PMID 28184006](https://pubmed.ncbi.nlm.nih.gov/28184006/) (abstrakt)
- Kose C a kol.: *Nucleic Acids Res* 2024;52:677 – minimálny systém NER. [PMID 37994737](https://pubmed.ncbi.nlm.nih.gov/37994737/) (abstrakt)
- Song J, Kemp MG, Choi JH: *Photochem Photobiol* 2017;93:192 – dĺžka vyštiepeného úseku NER. [PMID 27634428](https://pubmed.ncbi.nlm.nih.gov/27634428/) (abstrakt)
- Shivji MK a kol.: *Biochemistry* 1995;34:5011 – polymeráza δ a ε v NER. [PMID 7711023](https://pubmed.ncbi.nlm.nih.gov/7711023/) (abstrakt)
- Ogi T, Lehmann AR: *Nat Cell Biol* 2006;8:640 – polymeráza κ v NER. [PMID 16738703](https://pubmed.ncbi.nlm.nih.gov/16738703/) (abstrakt)
- Rebok A a kol.: *Chem Res Toxicol* 2025;38:1103 – polymeráza κ v NER. [PMID 40415311](https://pubmed.ncbi.nlm.nih.gov/40415311/) (abstrakt)
- Selby CP a kol.: *J Biol Chem* 2020;295:17374 – NER u eukaryotov. [PMID 33087442](https://pubmed.ncbi.nlm.nih.gov/33087442/) (abstrakt)
- Li a kol.: *Nature* 2026;652:1060 – TFIIH, XPF a XPG v NER. [PMID 41673165](https://pubmed.ncbi.nlm.nih.gov/41673165/) (abstrakt)
- Piscitelli a kol.: *Nucleic Acids Res* 2025;53:gkae1253 – PCNA a MLH1–PMS2. [PMID 39704127](https://pubmed.ncbi.nlm.nih.gov/39704127/) (abstrakt)
- Li a kol.: *Nucleic Acids Res* 2026;54:gkag696 – MutSα a MutSβ. [PMID 42444607](https://pubmed.ncbi.nlm.nih.gov/42444607/) (abstrakt)
- Putnam CD, Kolodner RD: Redundant mispair excision mechanisms in eukaryotic DNA mismatch repair. *Nucleus* 2026;17:2741514. [doi:10.1080/19491034.2026.2741514](https://doi.org/10.1080/19491034.2026.2741514) (abstrakt)
- Kabir MM a kol.: *Breast Cancer (Auckl)* 2026 – EXO1 v MMR. [doi:10.1177/11782234261491795](https://doi.org/10.1177/11782234261491795) (abstrakt)
- Ricciardiello a kol.: *Sci Rep* 2024;14:1117 – polymeráza η. [PMID 38212351](https://pubmed.ncbi.nlm.nih.gov/38212351/) (abstrakt)
- Sharma N a kol.: Post-replication gaps formed during slow growth. *PLoS Genet* 2026;22:e1012109. [doi:10.1371/journal.pgen.1012109](https://doi.org/10.1371/journal.pgen.1012109) (abstrakt)
- Laureti L a kol.: *PLoS Genet* 2022;18:e1010238 – RecFOR a medzery po replikácii. [PMC9203016](https://pmc.ncbi.nlm.nih.gov/articles/PMC9203016/)
- Butala M a kol.: *Nucleic Acids Res* 2011;39:6546 – RecA a sebaštiepenie LexA. [PMID 21576225](https://pubmed.ncbi.nlm.nih.gov/21576225/) (abstrakt)
- Sheng a kol.: *J Microbiol Biotechnol* 2021;31:912 – SOS box. [PMID 34024894](https://pubmed.ncbi.nlm.nih.gov/34024894/) (abstrakt)
- Lee JH, Paull TT: *Science* 2005 – MRN a ATM. [PMID 15790808](https://pubmed.ncbi.nlm.nih.gov/15790808/) (abstrakt)
- Kinner A a kol.: *Nucleic Acids Res* 2008 – γH2AX. [PMID 18772227](https://pubmed.ncbi.nlm.nih.gov/18772227/) (abstrakt)
- Passerini a kol.: *Int J Mol Sci* 2026 – ATM a ATR. [PMID 42884124](https://pubmed.ncbi.nlm.nih.gov/42884124/) (abstrakt)
- Gluza a kol.: *J Biol Chem* 2025 – Ku a DNA-PKcs v NHEJ. [PMID 40659092](https://pubmed.ncbi.nlm.nih.gov/40659092/) (abstrakt)
- Christie a kol.: *Front Cell Dev Biol* 2022 – RAG1/2 a NHEJ. [PMID 35573672](https://pubmed.ncbi.nlm.nih.gov/35573672/) (abstrakt)
- Tian a kol.: *Cell Rep* 2025 – výber dráhy podľa fázy cyklu. [PMID 40117291](https://pubmed.ncbi.nlm.nih.gov/40117291/) (abstrakt)
- Qin Z a kol.: R-loops and D-loops. *Cell Commun Signal* 2026;24:485. [doi:10.1186/s12964-026-03033-5](https://doi.org/10.1186/s12964-026-03033-5) (abstrakt)
- Cejka P a kol.: *Nat Struct Mol Biol* 2010;17:1377 – rozpletanie dvojitých Hollidayových štruktúr. [PMID 20935631](https://pubmed.ncbi.nlm.nih.gov/20935631/) (abstrakt)
- Ho JJ a kol.: *EMBO Rep* 2025;26:1290 – komplex BLM–TOP3A–RMI1–RMI2. [PMID 39870965](https://pubmed.ncbi.nlm.nih.gov/39870965/) (abstrakt)
- Qi a kol.: BRCA1/2 reversion mutations and cancer therapy resistance. *Biology* 2026. [PMID 42274517](https://pubmed.ncbi.nlm.nih.gov/42274517/) (abstrakt)
- Olazabal-Herrero a kol.: *Cell Rep* 2024 – FANCI–FANCD2. [PMID 38165804](https://pubmed.ncbi.nlm.nih.gov/38165804/) (abstrakt)
- Sipe a kol.: *Int J Mol Sci* 2022 – oprava ICL a zlomov pri FA. [PMID 35955545](https://pubmed.ncbi.nlm.nih.gov/35955545/) (abstrakt)
- Li a kol.: *Cancer Res* 2026 – PARP inhibítory. [PMID 42804161](https://pubmed.ncbi.nlm.nih.gov/42804161/) (abstrakt)
- Ouhajjou a kol.: *Front Cell Dev Biol* 2026 – syntetická letalita. [PMID 42745883](https://pubmed.ncbi.nlm.nih.gov/42745883/) (abstrakt)
- Skrzypczyk-Ostaszewicz A: *Drugs Today* 2022 – indikácie PARP inhibítorov. [PMID 35670707](https://pubmed.ncbi.nlm.nih.gov/35670707/) (abstrakt)

**Obrázky**

Schémy 36.1–36.4 sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
