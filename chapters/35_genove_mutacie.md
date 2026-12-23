---
num: 35
title: Génové mutácie
part: Mutácie
crumb: Génové mutácie
eyebrow: Mutácie · zmena jedného génu
standfirst: Zmena v jednom géne sa sleduje po smere toku informácie: čo sa stalo s nukleotidmi, čo z toho prečíta ribozóm a čo zostane z funkcie bielkoviny. Pribudnú dve otázky času – kedy sa mutácia prejaví a či sa vráti –, repetície, ktoré rastú z rodiča na dieťa, a dve choroby, pri ktorých typ mutácie predpovie závažnosť. Na osi knihy kapitola spája molekulu s poruchou.
deps: [→ 23.2 Kód: slovník trojíc](23_translacia#sec-23-2) · [→ 22.4 Z prepisu mRNA: úpravy v jadre](22_transkripcia#sec-22-4) · [→ 26.4 Heterozygot prezradí vzťah aliel](26_mendelizmus#sec-26-4)
next: [→ 36 Reparácia DNA a jej poruchy](36_reparacia)
reviewed: —
stupen: A
rozsah_dovod: doplnenie dôsledkov mutácie (mutácie miesta zostrihu, stratové mutácie, transpozón), mechanizmu Huntingtonovej choroby a myotonickej dystrofie 1 (kapitola ich dosiaľ len menovala) a vecné opravy čísel z recenzie; audit snímok 23. 12. (karta achondroplázie, domov podľa plánu)
---

## 35.1 Východisko a mapa
<!-- rozsah: 170 -->

**Génová mutácia** je trvalá zmena poradia nukleotidov v jednom géne; delenie mutácií podľa piatich osí (gametické či somatické, dominantné či recesívne, vitálne či letálne, génové, chromozómové či genómové, spontánne či indukované) má domov v [→ 34.2](34_mutacie_mutageny#sec-34-2), táto kapitola rozvádza génové. Na osi knihy stojí medzi molekulou a poruchou: zmena v DNA sa ukáže až na bielkovine, bunke a pacientovi. Kapitola ju sleduje tou istou cestou ([→ Obr. 35.1](#fig-genove-mapa)) – čo sa stalo s nukleotidmi (35.2), čo z toho prečíta ribozóm (35.3) a čo zostane z funkcie (35.4). Ďalšie vetvy: kedy sa mutácia prejaví a či sa vráti (35.5), repetície rastúce z rodiča na dieťa (35.6) a dve choroby, pri ktorých typ mutácie predpovie závažnosť (35.7).

> [!JADRO]
> **Génová mutácia** → zmenené kodóny → zmenená bielkovina → zmenená funkcia → znak. Typ zmeny v DNA predpovedá, čo zostane z funkcie.

Všetko stojí na pravidlách čítania: ribozóm berie mRNA po trojiciach od štartu AUG v jednom čítacom rámci, kód je degenerovaný (viac trojíc pre tú istú aminokyselinu) a 3 zo 64 trojíc znamenajú stop ([→ 23.2 Kód](23_translacia#sec-23-2)).

![Obr. 35.1 — Mapa kapitoly. Stredný rad ide po smere toku informácie, dolný pridáva čas, rastúce repetície a predpoveď závažnosti.](fig/fig-genove-mapa.svg)

## 35.2 Čo sa zmenilo v DNA
<!-- rozsah: 375 -->

Zmeny v DNA sa triedia podľa toho, čo sa v mieste zmeny stane s počtom nukleotidov: ostane rovnaký, stúpne, klesne, alebo sa úsek vymení za iný. Na tom istom delení stojí zápis variantov **HGVS** v genetických nálezoch (c. = kódujúca DNA, p. = bielkovina).

> [!JADRO]
> Počet nukleotidov rovnaký → substitúcia (tranzícia, transverzia); viac → inzercia, duplikácia; menej → delécia; úsek za úsek → delins, inverzia.

| Počet nukleotidov {w20} | Typ | Čo sa stane | Zápis HGVS |
| --- | --- | --- | --- |
| rovnaký | **substitúcia** | jeden nukleotid za iný | c.4375C>T |
| stúpne | **inzercia** | vloží sa jeden alebo viac nukleotidov | c.76_77insT |
| stúpne | **duplikácia** | úsek sa zopakuje hneď za sebou | c.4375_4385dup |
| klesne | **delécia** | stratí sa nukleotid až celý gén | c.76del |
| úsek za úsek | **delécia-inzercia** (delins) | na jednom mieste strata aj pridanie | c.76_78delinsGC |
| úsek za úsek | **inverzia** | úsek nahradí jeho reverzný komplement | g.1234_2345inv |

**Substitúcia** sa ďalej delí podľa druhu bázy. **Tranzícia** zamení purín za purín (A ↔ G) alebo pyrimidín za pyrimidín (C ↔ T), **transverzia** purín za pyrimidín alebo naopak. Každá báza má jednu možnú tranzíciu a dve transverzie, typov transverzií je teda dvakrát viac (8 oproti 4). V ľudskom genóme sú tranzície asi dvakrát častejšie, pomer Ti/Tv v celých genómoch vychádza ≈ 2. Hlavnou príčinou je metylovaný cytozín v dvojici CpG, ktorý stratou aminoskupiny prejde na tymín – vznikne tranzícia C → T ([→ 24.2](24_epigenetika#sec-24-2)). Pomer Ti/Tv slúži aj na kontrolu kvality sekvenovania. Zmenu jediného nukleotidu voláme **bodová mutácia**.

> [!POCUT]
> Že bodové mutácie sú najčastejším typom génovej mutácie. Tvrdenie je bežné, no spoľahlivé rozdelenie typov variantov podľa početnosti sme v prameňoch nenašli, preto ho neuvádzame ako fakt.

Inzercia a duplikácia sa spolu volajú aj **adícia** (pridanie nukleotidov). Nový úsek do génu prinesie aj **transpozón**, pohyblivý element genómu ([→ 4.5](04_nukleove_kyseliny_geny#sec-4-5)), ktorý gén preruší – z pohľadu sekvencie ide o inzerciu. Ak dĺžka vloženého úseku nie je násobkom troch, vznikne posun rámca a za ním skoro predčasný stop ([→ 35.3.2](#sub-35-3-2)); vložený úsek môže priniesť aj vlastný stop kodón.

> [!POCUT]
> Že zámena bázy na jednom vlákne sa volá „transpozícia“, na oboch komplementárnych vláknach „inverzia“ a obe sú druhmi substitúcie. Toto názvoslovie prečítané pramene nedokladajú; podľa HGVS je substitúcia len zámena jedného nukleotidu za jeden, inverzia úsek nahradený jeho reverzným komplementom (zápis *inv*) a transpozón mechanizmus, ktorým vzniká inzercia.

## 35.3 Čo prečíta ribozóm
<!-- rozsah: 545 -->

Ten istý typ zmeny v DNA môže bielkovinu nechať celú alebo zničiť; rozhodne, čo z mRNA prečíta ribozóm. Prvým kritériom je **čítací rámec**: kým sa počet nukleotidov zmení o násobok troch alebo sa nezmení, zmení sa najviac pár kodónov; ak nie, zmení sa všetko za miestom zmeny ([→ Obr. 35.2](#fig-mutacie-ramec)).

> [!JADRO]
> Rámec zachovaný → tichá (tá istá aminokyselina), missense (iná), nonsense (stop) alebo strata celej trojice. Rámec posunutý → za miestom zmeny iné aminokyseliny, skoro stop → NMD (ak stop nie je v poslednom exóne).

![Obr. 35.2 — Jedna krátka mRNA a štyri mutácie (vlastný príklad). Pri zachovanom rámci sa mení jeden kodón, posun rámca zmení všetky ďalšie.](fig/fig-mutacie-ramec.svg)

### 35.3.1 Rámec zachovaný: čo znamená nová trojica

Pri zmene v kódujúcom úseku rozhoduje, čo znamená nová trojica.

- **Tichá** (synonymná) **mutácia** dá trojicu pre tú istú aminokyselinu. Kód je degenerovaný a synonymné kodóny sa líšia najčastejšie treťou bázou: GAG aj GAA kódujú glutamát.
- **Missense** (zámenová) **mutácia** dá inú aminokyselinu. Vzorom je kosáčiková anémia: v 6. kodóne génu β-globínu (*HBB*) zmení transverzia A → T na kódujúcom vlákne DNA kodón GAG na GUG (v mRNA) a glutamát na valín (Glu6Val; v zápise HGVS p.Glu7Val), vznikne hemoglobín S ([→ 37.3](37_hemoglobinopatie#sec-37-3)).
- **Nonsense** (nezmyselná) **mutácia** zmení kodón aminokyseliny na stop, napríklad UGG na UGA, a bielkovina sa skráti.
- **Strata stop kodónu** (*stop-loss*) je opačná zmena: stop sa zmení na kodón aminokyseliny a bielkovina sa predĺži o úsek na C-konci.
- **Strata alebo pridanie celých trojíc** rámec nezmení, bielkovine len chýba alebo pribudne aminokyselina. Najčastejšia alela cystickej fibrózy, p.Phe508del (ΔF508), odstráni tri nukleotidy, a tým fenylalanín 508 z 1480 aminokyselín bielkoviny CFTR.

> [!POZOR]
> **Tichá ≠ missense bez viditeľného účinku.** Missense zámena, ktorá funkciu viditeľne nezmení, je stále missense, nie tichá. Tichá zmena zasa môže škodiť inak ([→ 35.3.3](#sub-35-3-3)).

### 35.3.2 Rámec posunutý: všetko ďalej iné

**Posun čítacieho rámca** (*frameshift*) vyvolá inzercia, delécia alebo duplikácia, ktorej dĺžka nie je násobkom troch. Ribozóm za miestom zmeny delí bázy do iných trojíc, všetky ďalšie aminokyseliny sú iné a v cudzom rámci rýchlo narazí na stop – v náhodnom poradí je ním asi každá 21. trojica (64 : 3). Nonsense mutácie aj väčšina posunov tak vytvoria **predčasný stop kodón**. mRNA s ním odbúra bunkový dohľad, **rozpad sprostredkovaný nezmyselným kodónom** (NMD, *nonsense-mediated decay*; [→ 22.4.3](22_transkripcia#sub-22-4-3)), skôr než by z nej vznikla skrátená bielkovina – ak stop leží viac ako ≈ 50–55 nukleotidov pred posledným spojom exónov. Stop v poslednom exóne dohľadu unikne a ribozóm vyrobí skrátenú bielkovinu. Pravidlo však vysvetľuje len asi polovicu rozdielov v tom, čo sa s takou mRNA stane.

Nonsense, posun rámca a delécia celého génu sú typické **stratové mutácie**: vznikne nulová alela (amorf, [→ 35.4](#sec-35-4)). Missense môže funkciu stratiť, zmeniť aj nechať.

> [!POZOR]
> **Posun rámca je spravidla, nie vždy horší ako strata trojice.** Posun tesne pred koncom génu zmení len posledné aminokyseliny a v poslednom exóne unikne NMD; strata jediného fenylalanínu (ΔF508) stačí na ťažkú chorobu.

### 35.3.3 Signály zostrihu

Aj zmena, ktorá aminokyselinu nemení alebo leží mimo kodónov, môže pokaziť bielkovinu, lebo pre-mRNA sa pred prekladom zostrihuje podľa signálov v sekvencii ([→ 22.4.2](22_transkripcia#sub-22-4-2)). Podľa pravidla GU–AG intrón začína GU a končí AG; **mutácie miesta zostrihu** tieto bázy zmenia. Následkom je vynechanie exónu, zadržanie intrónu alebo použitie iného miesta zostrihu, čo môže posunúť rámec alebo vniesť predčasný stop a mRNA potom podľahne NMD. Signály nesie aj samotný exón: zámena bázy môže zničiť zosilňovač zostrihu alebo vytvoriť nový a exón sa vystrihne zle alebo preskočí. Tichá zmena v géne *DKC1* takto vytvorila nový zosilňovač, chybne zostrihnutá mRNA podľahla NMD a chýbal dyskerín.

## 35.4 Čo zostane z funkcie
<!-- rozsah: 255 -->

Rovnaká zmena bielkoviny môže byť recesívna aj dominantná; rozhoduje, čo urobí s činnosťou génu. Alely sa preto triedia do piatich tried (Muller) podľa dvoch otázok: koľko činnosti zostane (nič, menej, viac) a či je to tá istá činnosť, nová, alebo namierená proti normálnej alele.

> [!JADRO]
> Strata funkcie → zvyčajne recesívna, polovica produktu stačí. Dominantná je, keď polovica nestačí (haploinsuficiencia), keď chybná bielkovina kazí normálnu (dominantne negatívny účinok) alebo keď funkcia pribudne.

| Trieda {w14} | Množstvo a druh činnosti | Dominancia | Príklad |
| --- | --- | --- | --- |
| amorf | žiadna – funkčný produkt nevznikne (nulová alela) | recesívna; pri haploinsuficiencii dominantná | nulová alela *COL1A1* |
| hypomorf | menej, tá istá činnosť | zvyčajne recesívna | skrátený dystrofín (Becker) |
| hypermorf | viac, tá istá činnosť | dominantná | nadmerne aktívny FGFR3 |
| neomorf | nová činnosť, ktorú normálna alela nemá; na množstve nezáleží | dominantná | mutantný huntingtín ([→ 35.6.1](#sub-35-6-1)) |
| antimorf | činnosť proti normálnej alele: mutantný produkt jej bráni | dominantne negatívna | zámena glycínu v kolagéne I |

Strata funkcie býva recesívna, lebo väčšina normálnych aliel je **haplosuficientná**: heterozygotovi stačí polovica produktu. Jedna chybná alela preto vyvolá chorobu len tromi cestami, ktoré rozoberá [→ 26.4.1](26_mendelizmus#sub-26-4-1): polovica produktu nestačí (**haploinsuficiencia**), chybná podjednotka pokazí komplex aj s normálnymi (**dominantne negatívny účinok**), alebo bielkovina pracuje priveľa či inak (**zisk funkcie**, takmer vždy dominantný). Príkladom zisku funkcie je **achondroplázia**: receptor FGFR3 je po zmene génu *FGFR3* nadmerne aktívny a brzdí rast kostí; asi 80 % chorých detí má novú mutáciu. Pri **Marfanovom syndróme** (*FBN1*, 15q21.1) pôsobí zmenený fibrilín-1, bielkovina mikrofibríl, dominantne negatívne, časť variantov aj haploinsuficienciou. Ďalšie postihnutie (kostra, oko, aorta, pľúcne poruchy), poradenstvo aj prenatálna diagnostika majú domov v [→ 34.8](34_mutacie_mutageny#sec-34-8).

```chain
c.1138G>A v *FGFR3* (p.Gly380Arg) → receptor signalizuje aj bez podnetu → **chondrocyty rastovej platničky sa menej delia a dozrievajú** → enchondrálna osifikácia sa spomalí → krátke dlhé kosti, normálny trup
```

> [!KLINIKA]
> **Achondroplázia.** Najčastejšia príčina neúmerne nízkeho vzrastu, asi 1 : 21 000 živonarodených (odhady 1 : 10 000–40 000). Zámenu G380R nesie takmer každý chorý (c.1138G>A asi 98 %, c.1138G>C asi 1 %). **Prejav:** končatiny skrátené najmä v proximálnych úsekoch (rizomélia), veľká hlava s vyklenutým čelom, plochý stred tváre, krátke prsty („trojzubec“), vybočené kolená; dospelý muž meria priemerne 130 cm, žena 122 cm, inteligencia je priemerná. **Riziko:** u dojčaťa útlak miechy úzkym foramen magnum (MRI, spánková polysomnografia), u dospelého stenóza chrbticového kanála. **Dedičnosť:** AD s úplnou penetranciou; asi 80 % je de novo, mutácia vzniká v spermatogenéze a jej riziko rastie s vekom otca ([→ 34.3](34_mutacie_mutageny#sec-34-3)). Homozygot (dvaja chorí rodičia, [→ 26.9](26_mendelizmus#sec-26-9)) má malý hrudník a väčšinou zomiera krátko po pôrode na zlyhanie dýchania; nová mutácia v rodokmeni: [→ 31.4.1](31_rodokmene#sub-31-4-1). **Dôkaz:** krátke končatiny plodu na bežnom ultrazvuku, po narodení klinický a röntgenový obraz, potvrdí cielené vyšetrenie kodónu 380 *FGFR3*. **Liečba:** vosoritid, analóg natriuretického peptidu typu C, tlmí signál FGFR3 a zrýchli rast až do uzavretia rastových platničiek.

## 35.5 Kedy sa prejaví a či sa vráti
<!-- rozsah: 350 -->

Fenotyp mutanta nemusí byť pevný; okrem mutácie oň rozhodujú dve veci: podmienky, v ktorých bunka žije (podmienené mutácie), a ďalšia mutácia, ktorá účinok prvej zruší (reverzia a supresia).

> [!JADRO]
> Podmienená mutácia sa prejaví len v reštrikčných podmienkach (teplota, živina). Reverzia vráti pôvodnú sekvenciu; supresia nechá prvú mutáciu a vyrovná ju druhá – v tom istom géne alebo v inom.

### 35.5.1 Podmienené mutácie: teplota a živina

**Podmienená mutácia** sa prejaví len za určitých podmienok. Pri **teplotne citlivej** (termosenzitívnej, *ts*) mutácii bielkovina s jednou zámenou aminokyseliny funguje pri **permisívnej teplote** a zlyhá pri **reštrikčnej**. Reštrikčná teplota býva vyššia, pri mutáciách citlivých na chlad (*cs*) nižšia. Genetici tak skúmajú gény, bez ktorých bunka neprežije: mutanta namnožia pri permisívnej teplote a funkciu vypnú zmenou teploty. Pri **auxotrofnej** (výživovo závislej) mutácii organizmus nevie vyrobiť látku potrebnú na rast, napríklad aminokyselinu, a rastie, len keď ju dostane v pôde.

> [!MORF]
> **Teplotne citlivý enzým na zvierati.** Siamská mačka má missense mutáciu tyrozinázy (*TYR*), ktorej enzým tvorí melanín len v chladnejšej koži: tmavé sú uši, tvár, labky a chvost, trup ostáva svetlý. Himalájsky králik nemá v koži teplejšej ako ≈ 25 °C aktívny enzým.

![Obr. 35.3 — Siamská mačka (hlava z boku): uši a tvár sú tmavé, trup svetlý. Hľadaj, kde sa srsť sfarbila, a pamätaj, že tmavnú chladnejšie časti tela.](img/siamska-macka.jpg "Thaifong · Wikimedia Commons · CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Modern_Seal_Point_Female.jpg")

### 35.5.2 Reverzia a supresia: druhá mutácia

**Reverzia** (spätná mutácia) vráti mutantovi pôvodný fenotyp. Pravá reverzia obnoví pôvodnú sekvenciu. Najpravdepodobnejšia je pri bodovej zmene, kde stačí opačná zámena tej istej bázy; po delécii väčšieho úseku sa pôvodná sekvencia nevráti. **Supresia** nechá prvú mutáciu na mieste a jej účinok vyrovná druhá mutácia inde – v tom istom géne (**intragénová**, napríklad inzercia, ktorá vráti rámec posunutý deléciou) alebo v inom géne (**intergénová**). Klasickou intergénovou supresiou je **supresorová tRNA**: prečíta stop kodón ako aminokyselinu a nonsense mutáciu preklenie.

> [!LAB]
> **Amesov test** stavia na reverzii: kmene *Salmonella typhimurium* s mutáciou v dráhe histidínu (his⁻) rastú na pôde bez histidínu, len ak spätne zmutujú na his⁺. Počet revertantných kolónií meria mutagenitu skúšanej látky ([→ 34.5](34_mutacie_mutageny#sec-34-5)).

> [!KLINIKA]
> **Reverzia v pacientovi.** Pri epidermolysis bullosa sa nájdu ostrovčeky kože bez pľuzgierov: spätná mutácia, druhá mutácia v géne alebo génová konverzia v nich obnovili funkciu (revertantný mozaicizmus). Supresorové tRNA prekonali nonsense mutáciu zatiaľ u myší; lieky na prečítanie stopu: [→ 23.5](23_translacia#sec-23-5).

## 35.6 Dynamické mutácie: repetícia, ktorá rastie
<!-- rozsah: 640 -->

**Dynamická mutácia** je opakovanie trojice nukleotidov (mikrosatelit, [→ 4.5](04_nukleove_kyseliny_geny#sec-4-5)), ktoré sa pri odovzdávaní potomkom predlžuje, takže sa mení z generácie na generáciu. Choroby sa delia podľa miesta repetície v géne: v kódujúcom úseku sa preloží do dlhého úseku jednej aminokyseliny, mimo neho mení prepis alebo RNA génu.

> [!JADRO]
> Repetícia nad prahom → nestabilná pri replikácii → dlhšia u potomka ⟳ → **anticipácia**. Kódujúca CAG → dlhý glutamínový úsek (Huntington); nekódujúca CGG → umlčaný gén (fragilné X); CTG → toxická RNA (DM1).

Prečo dlhá repetícia rastie ešte rýchlejšie, opisuje slučka ([→ Obr. 35.4](#fig-kruh-expanzia)). Krátka sa kopíruje verne. Nad prahom vytvára nezvyčajné štruktúry, na ktorých sa replikačná vidlica zastaví a polymeráza skĺzne; pridá opakovania a dlhšia alela je ešte nestabilnejšia, v zárodočnej línii aj v telových bunkách. Sklz polymerázy je však stále najmä model. **Bod zvratu** je prah dĺžky: pri *FMR1* repetíciu stabilizujú vložené trojice AGG a premutácia (od 55) sa pri ≈ 60 a viac opakovaniach ľahko predĺži na plnú mutáciu.

![Obr. 35.4 — Slučka dynamickej mutácie. Bod zvratu je prah dĺžky; nad ním každá kópia zvyšuje šancu na ďalšie predĺženie.](fig/fig-kruh-expanzia.svg)

Výsledkom je **anticipácia**: v ďalších generáciách choroba začína skôr a je ťažšia. U ktorého rodiča sa repetícia predlžuje, závisí od pohlavia: pri Huntingtonovej chorobe najmä u otca, pri fragilnom X vo vajíčkach matky; vrodenú formu myotonickej dystrofie 1 dieťa takmer vždy zdedí od matky.

| Choroba {w18} | Gén, repetícia, miesto | Normálne | Medzipásmo | Choroba |
| --- | --- | --- | --- | --- |
| Huntingtonova choroba | *HTT*, CAG, kódujúci úsek | ≤ 26 | 27–35 (nestabilné) | 36–39 neúplná, ≥ 40 úplná penetrancia |
| syndróm fragilného X | *FMR1*, CGG, 5′ UTR | ≈ 5–44 | 45–54 sivá zóna, 55–200 premutácia | > 200 a metylácia |
| myotonická dystrofia 1 | *DMPK*, CTG, nekódujúca oblasť | 5–34 | 35–49 premutácia | ≥ 50 |

Pri **myotonickej dystrofii 1** (DM1) leží repetícia CTG v nekódujúcej oblasti génu *DMPK*, preto sa do bielkoviny nepreloží. Predĺžená mRNA sa v bunke zhlukuje a viaže zostrihové bielkoviny (MBNL1, CUG-BP), takže sa pokazí zostrih mRNA mnohých iných génov; chorobu teda spôsobuje toxická RNA. Pri **Friedreichovej ataxii** leží repetícia GAA v intróne 1 génu *FXN* a choroba sa dedí autozómovo recesívne: vznikne, až keď sú predĺžené obe alely, a frataxínu je potom oveľa menej.

### 35.6.1 Huntingtonova choroba

**Huntingtonova choroba** (HD) je autozómovo dominantná neurodegeneratívna choroba z predĺženej repetície CAG v géne *HTT* (4p16.3). CAG kóduje glutamín, takže mutantný huntingtín nesie dlhý glutamínový úsek (polyQ). Predĺžený huntingtín sa štiepi na menšie toxické fragmenty, ktoré sa zhlukujú a hromadia v neurónoch. Ide o zisk funkcie, preto stačí jedna alela (neomorf, [→ 35.4](#sec-35-4)). Choroba začína zvyčajne medzi 30. a 50. rokom trojicou porúch: mimovoľné trhavé pohyby (chorea), úpadok myslenia a psychické a povahové zmeny. Pred 20. rokom začína juvenilná forma (1–15 % chorých), pri ktorej má alela zvyčajne viac ako 55 CAG. V populáciách európskeho pôvodu postihne asi 10 zo 100 000 ľudí, celosvetovo menej.

> [!KLINIKA]
> **HD v rodine.** Každé dieťa chorého má riziko 50 %. Diagnózu potvrdí počet CAG v DNA. Pri 36–39 CAG nositeľ nemusí ochorieť ([→ 26.7](26_mendelizmus#sec-26-7)). Alela s 27–35 CAG chorobu spravidla nespôsobí (pri 34–35 CAG výnimočne s príznakmi), ale je nestabilná a u otca sa môže predĺžiť do chorobného pásma.

### 35.6.2 Syndróm fragilného X

**Syndróm fragilného X** (FXS) vzniká, keď repetícia CGG v 5′ nepreloženej oblasti génu *FMR1* na chromozóme X presiahne 200 opakovaní. Plná mutácia sa hypermetyluje ([→ 24.2](24_epigenetika#sec-24-2)), gén sa prestane prepisovať a chýba bielkovina FMRP, ktorá v neurónoch riadi tvorbu iných bielkovín a vývin synapsií. Muži mávajú ľahké až stredné mentálne postihnutie, poruchy správania, dlhú úzku tvár a po puberte zväčšené semenníky; poruchu autistického spektra má 50–70 % chorých. Ženy ochorejú zriedkavejšie a miernejšie, lebo v časti buniek je aktívny X s normálnou alelou ([→ 30.3](30_dedicnost_pohlavie#sec-30-3)). FXS má asi 14–25 na 100 000 mužov, ženy približne o polovicu menej (znížená penetrancia). Názov dalo **fragilné miesto FRAXA**: v bunkách pestovaných s nedostatkom folátu sa v mieste repetície ukáže zúženie alebo medzera chromozómu.

> [!KLINIKA]
> **Premutácia (55–200 CGG)** FXS nespôsobí, ale má vlastné choroby: predčasné zlyhanie vaječníkov (FXPOI, 20 % nositeliek oproti 1 % v populácii) a neskorý tras s ataxiou (FXTAS), častejšie u mužov. Matka ju vo vajíčku môže predĺžiť na plnú mutáciu; otec ju odovzdá všetkým dcéram, synom nie.

## 35.7 Predpovedať závažnosť z typu mutácie
<!-- rozsah: 640 -->

Dve choroby ukazujú, že typ mutácie predpovedá priebeh: pri osteogenesis imperfecta rozhodne, či vznikne menej bielkoviny, alebo zlá bielkovina, pri dystrofinopatiách, či sa zachová čítací rámec.

> [!JADRO]
> OI: nulová alela → polovica dobrého kolagénu → ľahká forma; zámena glycínu → chybný reťazec v trojzávitnici → dominantne negatívne → ťažká. Dystrofín: rámec posunutý → Duchenne; zachovaný → Becker.

### 35.7.1 Osteogenesis imperfecta: menej kolagénu, alebo zlý kolagén

**Osteogenesis imperfecta** (OI) je skupina chorôb so zlomeninami pri malom alebo žiadnom úraze. V západných krajinách má 80–85 % chorých heterozygotný variant v géne *COL1A1* (17q21.33) alebo *COL1A2* (7q21.3) pre reťazce α1 a α2 **kolagénu I** a dedí sa autozómovo dominantne. Molekula kolagénu I je trojzávitnica z dvoch reťazcov α1 a jedného α2, ktorá sa zbalí len vďaka glycínu na každom treťom mieste (Gly-X-Y): je najmenší a v osi trojzávitnice sa iná aminokyselina nezmestí ([→ 3.4](03_bielkoviny_glycidy#sec-3-4)).

- **Menej kolagénu.** Nonsense, posun rámca alebo chyba zostrihu dajú predčasný stop a nestabilnú mRNA ([→ 35.3](#sec-35-3)). Alela je nulová, bunka vylúči polovicu normálneho kolagénu (haploinsuficiencia) a vznikne ľahká, neznetvorujúca forma s modrými sklérami (kedysi typ I).
- **Zlý kolagén.** Najčastejšie varianty zamenia glycín v trojzávitnici za väčšiu aminokyselinu. Chybný reťazec sa zabuduje a pokazí molekulu i s normálnymi reťazcami ([→ Obr. 35.5](#fig-kolagen-dn)); bunka ju často odbúra celú (*procollagen suicide*). Tento dominantne negatívny účinok dáva ťažšie formy: perinatálne letálnu, progresívne deformujúcu a variabilnú s normálnymi sklérami (kedysi typy II, III a IV).

```chain
zámena glycínu v *COL1A1* → chybný α1 v trojzávitnici → ¾ molekúl chybných (časť odbúraná) → **menej a horší kolagén I v kosti → zlomeniny**
```

> [!KVANT]
> **Zadanie:** Heterozygot má zámenu glycínu v jednej alele *COL1A1*, obe alely sa prepisujú rovnako. Aká časť molekúl kolagénu I bude chybná – a pri zámene v *COL1A2*?
> **Postup:** Molekula má dva reťazce α1, každý chybný s pravdepodobnosťou ½; oba dobré: ½ · ½ = ¼.
> **Výsledok:** ¾ molekúl nesie chybný α1. Pri *COL1A2* (jeden α2 v molekule) je chybná ½; pri nulovej alele sú všetky dobré, len ich je polovica.
> **Prečo:** dominantne negatívny účinok rastie s počtom kópií reťazca v komplexe, haploinsuficiencia mení len množstvo.

![Obr. 35.5 — Kolagén I pri dvoch typoch mutácie. Nulová alela zníži množstvo, zámena glycínu pokazí tri štvrtiny molekúl.](fig/fig-kolagen-dn.svg)

Okrem zlomenín pribudnú modré skléry, nízky vzrast, porucha zubov (dentinogenesis imperfecta) a v dospelosti porucha sluchu (21–32 % podľa formy). Prevalencia je asi 6–7 na 100 000. Menšina foriem je autozómovo recesívna (*CRTAP*, *P3H1*, *PPIB* a ďalšie gény) alebo viazaná na X; typov je najmenej 23 z variantov vo viac ako 20 génoch.

> [!IMPORTANT]
> Pôvodné Sillenceho číslovanie poznalo štyri typy OI, všetky z kolagénu I a dominantné. Dnes sa formy z *COL1A1*/*COL1A2* pomenúvajú podľa priebehu (neznetvorujúca, perinatálne letálna, progresívne deformujúca, variabilná) a vedľa nich stoja recesívne formy z génov, ktoré kolagén skladajú alebo upravujú.

> [!KLINIKA]
> **OI, alebo týranie?** Pri viacerých zlomeninách dieťaťa je týranie oveľa častejšie a modré skléry nerozhodnú – majú ich aj zdravé dojčatá do ≈ 18 mesiacov. Rozhodne klinický a röntgenový obraz a sekvenovanie *COL1A1* a *COL1A2*. Liečba: bisfosfonáty (tlmia rozklad kosti osteoklastmi), intramedulárne klince, rehabilitácia.

> [!KLINIKA]
> **Poradenstvo pri OI.** Ťažké formy sú takmer vždy nová mutácia, a predsa sa u súrodenca opakujú asi v 1–3 %, aj keď sa variant v krvi rodičov nenašiel: rodič môže mať variant v časti pohlavných buniek (mozaicizmus až u 16 % rodičov).

### 35.7.2 Duchennova a Beckerova dystrofia: rámec rozhodne

Gén *DMD* na Xp21 je najväčší známy gén človeka (79 exónov, ≈ 2,4 Mb). Kóduje **dystrofín** (427 kDa), ktorý vo svalovom vlákne pripája aktín k membráne ([→ 15.3](15_cytoskelet#sec-15-3)). Obe choroby sú X-viazané recesívne ([→ 30.5](30_dedicnost_pohlavie#sec-30-5)) a spolu postihnú 1 z 3 500–5 000 novorodených chlapcov; 70–80 % mutácií sú delécie a duplikácie exónov, asi tretina vzniká nanovo. Rozhoduje **pravidlo čítacieho rámca**. Delécia, ktorá rámec posunie, syntézu dystrofínu zastaví: **Duchennova dystrofia** so slabosťou od 2.–3. roku, najmä v proximálnych svaloch nôh, a so stratou chôdze v ranom dospievaní. Delécia celých trojíc rámec zachová a kratší, čiastočne funkčný dystrofín dá **Beckerovu dystrofiu** s neskorším a pomalším priebehom. Pravidlo platí asi pre 85–88 % delécií; kardiomyopatia hrozí pri oboch od dospievania.

> [!KLINIKA]
> **Chlapec so slabosťou.** Najprv kreatínkináza v sére, potom analýza delécií a duplikácií *DMD* (zachytí 78 %) a sekvenovanie. Liečba: kortikosteroidy (prednizón, deflazakort, vamorolón); pri vhodnej delécii **preskočenie exónu** – antisense oligonukleotid (eteplirsen, exón 51) obnoví rámec mRNA, takže sval vyrobí kratší, čiastočne funkčný dystrofín. Prenášačky bývajú bez príznakov, niektoré majú slabosť či kardiomyopatiu.

## 35.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 105 -->

Súhrn ide po tej istej mape ako 35.1, od zmeny v DNA po priebeh choroby.

| Otázka | Možnosti | Čo rozhodne | Príklad |
| --- | --- | --- | --- |
| Čo sa zmenilo v DNA? | substitúcia, inzercia, duplikácia, delécia, delins, inverzia | počet nukleotidov | GAG → GTG |
| Čo prečíta ribozóm? | tichá, missense, nonsense, posun rámca, strata trojice, zostrih | rámec, nový kodón, signál zostrihu | HbS, ΔF508 |
| Čo zostane z funkcie? | amorf, hypomorf, hypermorf, neomorf, antimorf | stačí polovica? | OI, achondroplázia |
| Kedy sa prejaví? | podmienená (*ts*, *cs*, auxotrofná) | prostredie | siamská mačka |
| Vráti sa? | reverzia, supresia | druhá mutácia | supresorová tRNA |
| Zmení sa v rodine? | dynamická (CAG, CGG, CTG, GAA) | dĺžka nad prahom | HD, FXS |

## 35.9 Otázky na zopakovanie

```quiz
? Prečo vloženie jedného nukleotidu na začiatok génu poškodí bielkovinu viac než zámena jednej bázy?
= Ribozóm číta trojice od AUG bez medzier. Vložený nukleotid posunie rámec, všetky ďalšie kodóny sú iné a v cudzom rámci skoro príde stop (3 zo 64 trojíc); mRNA s predčasným stopom odbúra NMD, ak stop nie je v poslednom exóne. Zámena zmení najviac jeden kodón. [→ 35.3](#sec-35-3) · [→ 23.2](23_translacia#sec-23-2)
@ fig-mutacie-ramec
? Prečo môže tichá mutácia spôsobiť chorobu?
= Exón nesie aj signály zostrihu. Zámena, ktorá nezmení aminokyselinu, môže vytvoriť alebo zničiť zosilňovač zostrihu; exón sa vystrihne zle, vznikne predčasný stop a mRNA odbúra NMD (príklad *DKC1*). [→ 35.3.3](#sub-35-3-3) · [→ 22.4](22_transkripcia#sec-22-4)
? Prečo sú tranzície v genóme asi dvakrát častejšie ako transverzie, hoci možných transverzií je dvakrát viac?
= Metylovaný cytozín v CpG stratou aminoskupiny prejde na tymín, čo je tranzícia C → T; takých zmien je veľa a ťahajú pomer Ti/Tv k ≈ 2. [→ 35.2](#sec-35-2) · [→ 24.2](24_epigenetika#sec-24-2)
? Prečo je strata funkcie väčšinou recesívna, ale zámena glycínu v kolagéne I dominantná?
= Väčšine génov stačí polovica produktu (haplosuficiencia). Chybný reťazec α1 sa však zabuduje do trojzávitnice a pokazí ¾ molekúl aj s normálnymi reťazcami – dominantne negatívny účinok. [→ 35.4](#sec-35-4) · [→ 35.7.1](#sub-35-7-1)
@ fig-kolagen-dn
? Prípad: Zdraví rodičia majú dieťa s perinatálne letálnou OI a novým variantom *COL1A1*, ktorý v ich krvi nie je. Je riziko pre ďalšie dieťa nulové?
= Nie, asi 1–3 %. Rodič môže mať variant len v časti pohlavných buniek (gonadálny mozaicizmus), ktorý vyšetrenie krvi neodhalí. [→ 35.7.1](#sub-35-7-1)
? Prípad: Chlapec A má deléciu exónov *DMD* dlhú spolu 200 nukleotidov, chlapec B 201 nukleotidov. Ktorý z nich bude mať pravdepodobne ľahší priebeh a prečo?
= Chlapec B: 201 je násobok troch, rámec sa zachová a vznikne kratší, čiastočne funkčný dystrofín (Becker). U chlapca A sa rámec posunie a dystrofín nevznikne (Duchenne). Pravidlo platí pre 85–88 % delécií. [→ 35.7.2](#sub-35-7-2)
? Prečo môže zdravý otec s 35 opakovaniami CAG v *HTT* mať syna s Huntingtonovou chorobou?
= Alela s 27–35 CAG chorobu spravidla nespôsobí, ale je nestabilná a pri prenose od otca sa môže predĺžiť; syn môže dostať 36 a viac. [→ 35.6.1](#sub-35-6-1)
@ fig-kruh-expanzia
? Prečo môže mať žena s premutáciou *FMR1* syna so syndrómom fragilného X, kým muž s premutáciou nie?
= Premutácia sa predlžuje na plnú mutáciu v bunkách, z ktorých vznikajú vajíčka. Otec dáva synovi chromozóm Y, nie X; dcéram odovzdá premutáciu. [→ 35.6.2](#sub-35-6-2) · [→ 30.5](30_dedicnost_pohlavie#sec-30-5)
```

## 35.10 Zdroje

**Učebnice (kontrola faktov)**

- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. Sunderland: Sinauer Associates, 2000 – The Extracellular Matrix. [NCBI Bookshelf NBK9874](https://www.ncbi.nlm.nih.gov/books/NBK9874/)
- Nickle T, Barrette-Ng I: *Online Open Genetics* (LibreTexts) – 3.03 Biochemical Basis of Dominance; 4.02 Mutations due to Transposable Elements; 4.04 Types of Mutations; 4.05 Some Mutations May Not Have Detectable Phenotypes; 4.07 Example of Human Mutations. [bio.libretexts.org](https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_%28Nickle_and_Barrette-Ng%29)

**Databázy, odporúčania a prehľady**

- GeneReviews (NCBI Bookshelf): [COL1A1/COL1A2 Osteogenesis Imperfecta](https://www.ncbi.nlm.nih.gov/books/NBK1295/); [Huntington Disease](https://www.ncbi.nlm.nih.gov/books/NBK1305/); [FMR1 Disorders](https://www.ncbi.nlm.nih.gov/books/NBK1384/); [Myotonic Dystrophy Type 1](https://www.ncbi.nlm.nih.gov/books/NBK1165/); [Friedreich Ataxia](https://www.ncbi.nlm.nih.gov/books/NBK1281/); [Dystrophinopathies](https://www.ncbi.nlm.nih.gov/books/NBK1119/); [Achondroplasia](https://www.ncbi.nlm.nih.gov/books/NBK1152/); [FBN1-Related Marfan Syndrome](https://www.ncbi.nlm.nih.gov/books/NBK1335/).
- StatPearls (NCBI Bookshelf): [Osteogenesis Imperfecta](https://www.ncbi.nlm.nih.gov/books/NBK536957/); [Huntington Disease](https://www.ncbi.nlm.nih.gov/books/NBK559166/); [Duchenne Muscular Dystrophy](https://www.ncbi.nlm.nih.gov/books/NBK482346/); Chamarthi a kol.: [Achondroplasia](https://www.ncbi.nlm.nih.gov/books/NBK559263/).
- MedlinePlus Genetics: [What kinds of gene variants are possible?](https://medlineplus.gov/genetics/understanding/mutationsanddisorders/possiblemutations/); gény *CFTR*, *HBB*, *FMR1*, *FXN*, *DMD*; choroby Huntington disease, fragile X syndrome, Duchenne and Becker muscular dystrophy, osteogenesis imperfecta, achondroplasia, Marfan syndrome, myotonic dystrophy.
- NHGRI Talking Glossary: [Missense Mutation](https://www.genome.gov/genetics-glossary/Missense-Mutation), [Nonsense Mutation](https://www.genome.gov/genetics-glossary/Nonsense-Mutation), [Frameshift Mutation](https://www.genome.gov/genetics-glossary/Frameshift-Mutation).
- HGVS Nomenclature: [simple variants](https://hgvs-nomenclature.org/stable/background/simple/), [inversion](https://hgvs-nomenclature.org/stable/recommendations/DNA/inversion/).
- Typy zmien a Ti/Tv (abstrakty): Kurt IC a kol.: *Nat Biotechnol* 2021;39:41–46; Babbitt GA, Cotter CR: *Genome Biol Evol* 2011;3:15–22; Zar G a kol.: *PLoS One* 2019;14:e0217747; Ramos-Almodóvar F a kol.: *Proc Natl Acad Sci USA* 2026;123:e2516368123; Guo M a kol.: *Genomics* 2019;111:950–957; Kim HM a kol.: *GigaScience* 2021;10:giab014; Mallick S, Singh B: medRxiv 2026 (preprint).
- NMD a zostrih (abstrakty): Marszałek M a kol.: *Mol Biol Evol* 2026;43:msag219; Gouhier T a kol.: *Nat Commun* 2026;17:5333; Gaysinskaya V a kol.: *Chest* 2020;158:2449–2457; Nielsen KB a kol.: *Am J Hum Genet* 2007;80:416–432; Symoens S a kol.: *Hum Mutat* 2014;35:1330; Xu a kol.: medRxiv 2025 (preprint); Egab a kol.: bioRxiv 2026 (preprint); Li Y, Yuan Y: *Mutat Res Rev Mutat Res* 2017;773:263–273; Shiraishi Y a kol.: *Genome Res* 2018;28:1111–1125; Yoon JG a kol.: *Nucleic Acids Res* 2026;54:gkag031; Pansa AC a kol.: *Am J Med Genet A* 2025;197:e64185.
- HbS (abstrakty): Ikolo B a kol.: *Biomedicines* 2026;14:1649; George A a kol.: *Front Genome Ed* 2022;4:1085111; Pace BS a kol.: *Br J Haematol* 2021;194:240–251; Gupta R a kol.: *Biomedicines* 2026;14:1500.
- Strata a zisk funkcie (abstrakty): Yokota S a kol.: *HGG Adv* 2026;7:100578; Ezer S a kol.: *J Med Genet* 2025;62:682–692; Șerban RC a kol.: *Children (Basel)* 2026;13:1121; Fedotova I a kol.: *Mol Genet Genomic Med* 2026;14:e70367; Rushton AR: *J R Coll Physicians Edinb* 2013;43:11.
- Podmienené mutácie (abstrakty): Bayro-Kaiser V, Nelson N: *Front Plant Sci* 2020;11:562985; Vijayaraghavan T a kol.: *PNAS Nexus* 2023;2:pgad114; Ashton TM a kol.: *Mol Cell Biol* 2011;31:1921–1933; Lu Q, Inouye M: *J Bacteriol* 1998;180:5243–5246; Ayyagari R a kol.: *Mol Cell Biol* 1995;15:4420–4429; Pherribo GJ, Taga ME: *ISME J* 2023;17:1785–1788; Koga A a kol.: *Genome* 2020;63:275–279; Lyons LA a kol.: *Anim Genet* 2005;36:119–126; Bychkova E a kol.: *Gene* 2021;769:145212; Kidson SH, Fabian BC: *J Exp Zool* 1981;215:91–97.
- Reverzia, supresia, Amesov test (abstrakty): Ito K a kol.: *J Bacteriol* 1991;173:1492–1501; Schoepp RJ, Johnston RE: *J Gen Virol* 1993;74:1691–1695; Pasmooij AM a kol.: *Am J Hum Genet* 2005;77:727–740; Gross M a kol.: *Cytogenet Genome Res* 2002;98:126–135; Meyer-Mueller C a kol.: *Biomedicines* 2022;10:114; Yamamoto H a kol.: *Mol Ther Nucleic Acids* 2026;37:103110; Wang J a kol.: *Nature* 2022;604:343–348; Samiei M a kol.: *Adv Pharm Bull* 2015; Cha JH a kol.: *Toxicol Res* 2021.
- Dynamické mutácie (abstrakty): Gomes-Pereira M a kol.: *Hum Mol Genet* 2001;10:845; Guler GD a kol.: *Front Mol Neurosci* 2018;11:138; Yudkin D a kol.: *Hum Mol Genet* 2014;23:2940–2952; Hayward BE, Usdin K: *Genes (Basel)* 2021;12:1633; Hunter J a kol.: *Am J Med Genet A* 2014;164A:1648–1658; Marlborough M a kol.: *J Neurodev Disord* 2021;13:28.
- Dystrofín a kolagén (abstrakty): Naruse a kol.: *Ann Neurol* 2026;99:223; Amthor a kol.: *Arch Pediatr* 2025; Zhytnik L a kol.: *Clin Transl Sci* 2020;13:960–971; Micha D a kol.: *Biochem Biophys Res Commun* 2020;521:310–317; Prockop DJ a kol.: *Am J Med Genet* 1989; Khillan JS a kol.: *J Biol Chem* 1991; Lund AM a kol.: *Acta Paediatr* 1997; Cohen-Solal L a kol.: *Hum Genet* 1991; Ma YL a kol.: *Front Pediatr* 2022;10:985878; Nedelcu M a kol.: *Eur J Paediatr Neurol* 2025;59:23–30; Wang XQ a kol.: *World J Pediatr* 2026;22:982–1011.

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0). Autor, licencia a odkaz na zdroj sú pri každom obrázku; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
