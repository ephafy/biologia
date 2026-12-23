---
num: 17
title: Regulácia bunkového cyklu
part: Bunka
crumb: Regulácia cyklu
eyebrow: Bunka · povolenie na delenie
standfirst: Na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah stojí táto kapitola tam, kde sa z bunky môže stať nádor. Vysvetľuje, kto rozhodne, že sa bunka rozdelí. Kapitola ide podľa otázky, ktorú bunka rieši: či začať, či pokračovať a či pustiť chromozómy. Pred otázkami stojí dvojica bielkovín, ktorá cyklus poháňa, za nimi podmienky, ktoré deleniu kladie celé tkanivo.
deps: [→ 16.7 Vretienko a kinetochór](16_bunkovy_cyklus_mitoza#sec-16-7) · [→ 14.6 Receptor je enzým](14_signalizacia#sec-14-6) · [→ 12.2 Obal a lamina](12_jadro_jadierko#sec-12-2) · [→ 3.3 Skladanie, chaperóny a chybný tvar](03_bielkoviny_glycidy#sec-3-3)
next: [→ 18 Meióza, gametogenéza a oplodnenie](18_meioza_gametogeneza)
reviewed: —
stupen: A
rozsah_dovod: po audite úplnosti (20. 12. 2026) pribudli fakty z podkladov: podmienky prostredia, dva zásahy a onkogény podľa stupňa dráhy, zásah cytostatík, ďalšie signály na delenie a podiely buniek v tele
---

## 17.1 Tri otázky pred delením
<!-- rozsah: 265 -->

Bunka, ktorá sa delí bez povolenia, môže založiť nádor. Cyklus ([→ 16.1](16_bunkovy_cyklus_mitoza#sec-16-1)) preto na troch miestach čaká, kým sa nesplní podmienka.

> [!JADRO]
> **Cyklín + CDK** ženie cyklus dopredu. **Kontrolný bod** ho zastaví, kým bunka nemá odpoveď: začať? pokračovať? pustiť chromozómy?

Takému miestu sa hovorí **kontrolný bod** (kontrolný uzol). Každý sa pýta na niečo iné ([Obr. 17.1](#fig-regulacia-mapa)):

- **Začať?** Koncom fázy G1 sa zisťuje, či telo delenie žiada. Bez povolenia bunka odíde do pokoja, fázy **G0**.
- **Pokračovať?** Na DNA sa bunka pýta dvakrát: pred S fázou, či je bez zlomov, a koncom G2, či je už aj skopírovaná celá.
- **Pustiť chromozómy?** V metafáze sa zisťuje, či každý chromozóm drží vretienko.

![Obr. 17.1 — Mapa kapitoly: hore povolenie z tkaniva, v strede tri otázky a čo bunku pri každej zastaví, dole následok, keď kontrola zlyhá.](fig/fig-regulacia-mapa.svg)

Zapnúť cyklus je pozitívna regulácia, zastaviť ho negatívna. Spolu určia, či sa bunka rozdelí a ako často. To druhé závisí od toho, ako dlho čaká v G1 a v G0: cesta od začiatku S po koniec mitózy trvá bunke cicavca takmer vždy 12 až 24 hodín. Bunky skorého zárodku žaby nečakajú vôbec a delia sa veľmi rýchlo ([→ 16.3](16_bunkovy_cyklus_mitoza#sec-16-3)). V dospelom tele naopak väčšina buniek stojí ([→ 17.6](#sec-17-6)).

Ako dlho bunka čaká, určuje prostredie dvoma spôsobmi. Prvým sú podmienky: živiny, kyslík a teplota. Bez aminokyselín, z ktorých stavia aj enzýmy na kopírovanie DNA, bez kyslíka alebo v chlade ostane bunka v G1. Druhým je signál od iných buniek, bez ktorého dobré podmienky nestačia.

> [!POCUT]
> **Môžeš počuť** „kvalitatívna regulácia“ (či sa bunka delí) a „kvantitatívna“ (ako rýchlo). Vec platí a rýchlosť určuje hlavne dĺžka G1; tieto názvy sme však v učebniciach nenašli. Nepotvrdený je aj príklad epitelových buniek v kultúre s cyklom 17, alebo 180 hodín.

## 17.2 Cyklín kinázu zapne, štyri veci ju zastavia
<!-- rozsah: 510 -->

Cyklus poháňajú enzýmy, ktoré na bielkoviny pripájajú fosfát (fosforylácia). Najprv ich treba zapnúť, potom držať na uzde, kým nie je čas.

> [!JADRO]
> **CDK** ostáva, **cyklín** stúpa a klesá: **D** (G1) → **E** (do S) → **A** (S) → **B** (mitóza). Zastaví ju chýbajúci cyklín, fosfát z **Wee1**, **inhibítor** alebo rozklad cyklínu.

### 17.2.1 Každá fáza má svoj cyklín

Kináza závislá od cyklínu (*cyclin-dependent kinase*, **CDK**) je katalytická podjednotka: pripája fosfát, ale sama nepracuje. **Cyklín** je regulačná podjednotka. Keď sa naviaže, odkryje aktívne miesto kinázy; naplno ju zapne až fosfát, ktorý pridá kináza **CAK**. Množstvo CDK sa v cykle takmer nemení, cyklín sa vždy vyrobí a rozloží. O tom, kedy kináza pracuje, preto rozhoduje cyklín. Podľa tohto striedania dostal aj meno: Tim Hunt ho v roku 1983 videl hromadiť sa a miznúť v deliacich sa vajíčkach ježovky.

| Cyklín | CDK | Kedy | Čo tým bunka spustí |
| --- | --- | --- | --- |
| **D** | CDK4, CDK6 | v G1 | prijme povolenie začať |
| **E** | CDK2 | koniec G1 | vstup do S |
| **A** | CDK2, menej CDK1 | S a G2 | kopírovanie DNA |
| **B** | CDK1 | G2 a mitóza | vstup do mitózy |

V S fáze CDK2 spustí kopírovanie (replikáciu) na miestach, ktoré si bunka pripravila skoro v G1 ([→ 21.2](21_replikacia#sec-21-2)). Fosfát dostane aj DNA-polymeráza α, ktorá kopírovanie začína. Druhé kolo v tom istom cykle prísť nesmie. CDK preto vyradí bielkoviny Cdc6 a Mcm, ktoré miesta pripravujú, a tretiu, Cdt1, zablokuje **geminín**. Nové miesta vzniknú až po mitóze.

V mitóze pripojí CDK1 fosfát na lamíny, takže sa rozpadne lamina a jadrový obal ([→ 12.2](12_jadro_jadierko#sec-12-2)). Stratia ho až na konci mitózy, keď sa obal skladá znova. Fosfát dostane aj **kondenzín**, ktorý balí chromozómy, a histón H1; ten balenie len sprevádza ([→ 13.5](13_chromatin_chromozom#sec-13-5)).

> [!IMPORTANT]
> **[R] Revízia — MPF, SPF, p34 a cyklín A**
> Kedysi: mitózu spúšťa neznámy faktor **MPF**, kopírovanie faktor **SPF**; kinázu v MPF volali p34 alebo Cdc2 a cyklín A pokladali za mitotický. Dnes: MPF je cyklín B s CDK1, SPF je CDK s cyklínom E alebo A. Cyklín A pracuje v S a G2; cyklínom fázy G1 je D.

### 17.2.2 Čím sa kináza zastaví

CDK stojí, keď jej chýba cyklín alebo keď hotovej dvojici niečo bráni. Bunka má štyri možnosti:

1. **Cyklín nevyrobí.** Cyklín D vzniká len po signáli zvonku ([→ 17.3](#sec-17-3)).
2. **Pridá brzdiaci fosfát.** Kináza **Wee1** ním drží vypnutú dvojicu cyklín B–CDK1. Fosfatáza **Cdc25** ho odstráni.
3. **Pridá inhibítor CDK.** Rodina **CIP/KIP** (**p21**, **p27**, p57) brzdí CDK2, CDK4 aj CDK6, rodina **INK4** (**p16**, p15, p18, p19) len CDK4 a CDK6.
4. **Cyklín rozloží.** Enzým ligáza naň pripojí reťazec **ubikvitínov**, značku, podľa ktorej ho rozstrihá **proteazóm** ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)). Cyklín E označí ligáza **SCF**, cyklín B ligáza **APC/C**. Rozložený cyklín sa nevráti, preto cyklus beží jedným smerom.

Cyklínu B pribúda postupne, a predsa sa mitóza začne naraz ([Obr. 17.2](#fig-cdk1-zapnutie)). Zapnutá CDK1 si totiž pomáha sama: zapína Cdc25, ktorá zapína ju, a vypína Wee1, ktorá ju brzdí. Stačí uvoľniť niekoľko dvojíc a celá zásoba sa pridá. Tie prvé uvoľní Cdc25, ktorú zrejme zapne iná kináza, Plk1.

![Obr. 17.2 — Prečo sa mitóza začne naraz: zapnutá CDK1 podporí fosfatázu, ktorá ju zapína, a vypne kinázu, ktorá ju brzdí. Vľavo hore miesto, kde zasiahne zlom DNA.](fig/fig-cdk1-zapnutie.svg)

> [!POZOR]
> **Dve p21.** Inhibítor p21 (gén *CDKN1A*) a bielkovina Ras, ktorú niektoré práce píšu p21Ras, sú dve rôzne bielkoviny.

## 17.3 Začať? Gény S fázy drží Rb
<!-- rozsah: 475 -->

V G1 bunka čaká na **mitogén**, signál z okolia, ktorý spúšťa delenie. Kým nepríde, gény potrebné pre S fázu drží vypnuté bielkovina **Rb**.

> [!JADRO]
> Mitogén → cyklín D–CDK4/6 → fosfát na **Rb** → voľný **E2F** → cyklín E–CDK2 → ďalší fosfát na Rb (⟳). Kruh sa preklopí = **reštrikčný bod**.

Rb (gén *RB1*, 13q14) viaže v jadre transkripčný faktor **E2F** a tým mu bráni zapnúť gény. S fosfátom ho neudrží:

```chain
mitogén → dráha Ras–MAPK → transkripčné faktory Myc a AP-1 → gén cyklínu D → cyklín D–CDK4/6 → fosfát na Rb → voľný E2F → gény cyklínu E, cyklínu A a kopírovania DNA → **S fáza**
```

Dráhu Ras–MAPK opisuje [→ 14.6](14_signalizacia#sec-14-6). Keď sa niektorý jej stupeň zapne natrvalo, bunka sa delí aj bez mitogénu. Gén, ktorý to spôsobí, je **onkogén**: môže niesť rastový faktor (*SIS*, *INT2*), receptor (*ERBB*), Ras, kinázu vnútri bunky (*SRC*, *ABL*) aj transkripčný faktor (*MYC*, *FOS*, *JUN*) ([→ 44.2](44_onkogeny_supresory#sec-44-2)).

Cyklín E zapne CDK2, tá pripojí na Rb ďalší fosfát a uvoľní sa ďalší E2F. E2F navyše zapína vlastný gén. Kruh sa poháňa sám (⟳, [Obr. 17.3](#fig-kruh-rb-e2f)). Keď mitogén chýba, hromadí sa inhibítor p27 a bunka odíde do G0. Bez séra, v ktorom sú mitogény, zastanú všetky bunky kultúry v tom istom mieste cyklu (**synchronizácia**). Lymfocyty z krvi naopak uvedie do delenia **fytohemaglutinín**, aby sa dal vyšetriť karyotyp ([→ 39.2](39_karyotyp#sec-39-2)); rovnako pôsobí iná rastlinná bielkovina, **konkanavalín A**. Čím sa líši kultúra, klon a orgánová kultúra, opisuje [→ 1.5](01_bunka#sec-1-5).

![Obr. 17.3 — Kruh Rb a E2F. Vľavo ho mitogén roztočí, dole je bod zvratu. Sivé rámčeky ukazujú, kto ktorý krok zastaví a čo Rb vyradí.](fig/fig-kruh-rb-e2f.svg)

**Bod zvratu =** **reštrikčný bod** koncom G1. Pred ním E2F bez mitogénu zhasne, za ním sa kruh udrží sám a bunka vstúpi do S. Kvasinka má podobné miesto, **Štart**; rozhodujú pri ňom aj živiny a veľkosť bunky. **Čo sa stane, keď zlyhá:** bez Rb je E2F stále voľný a bunka na povolenie nečaká. Tak sa začína retinoblastóm. Vypadnúť musia obe alely *RB1*: pri dedičnej forme príde jedna chybná už gamétou, druhú vyradí somatická mutácia v bunke sietnice ([→ 44.5](44_onkogeny_supresory#sec-44-5)). Podobný účinok má nadbytok cyklínu D1 alebo strata p16; oboje je v nádoroch časté.

> [!IMPORTANT]
> **[R] Revízia — bod, z ktorého niet návratu**
> Kedysi: za reštrikčným bodom bunka cyklus vždy dokončí. Dnes (od roku 2023): keď mitogén zmizne, vráti sa do pokoja aj zo S alebo G2, ak sa nestihne rozdeliť. CDK4/6 totiž potrebuje po celý cyklus. Reštrikčný bod teda rozhodne len o vstupe do S.

> [!KLINIKA]
> **Liek, ktorý nedovolí fosfát na Rb.** Palbociklib, ribociklib a abemaciklib blokujú CDK4/6 a nádorová bunka ostane v G1. Podávajú sa s hormónovou liečbou pri pokročilom karcinóme prsníka, ktorý má hormónové receptory a nemá HER2; delenie takého nádoru zrýchľuje **estradiol**. Nádor, ktorý Rb stratil, na ne prestane reagovať. Palbociklib a ribociklib často spôsobia neutropéniu, lebo zastavia aj predchodcov neutrofilov; po vysadení sa rýchlo upraví. Pri abemaciklibe je častejšia hnačka.

> [!KLINIKA]
> **Vírus, ktorý vyradí Rb aj p53.** Urobia to bielkoviny E7 a E6 ľudského papilomavírusu (HPV). S jeho vysokorizikovými typmi súvisí vyše 90 % karcinómov krčka maternice ([→ 45.4.1](45_onkogenne_virusy#sub-45-4-1)).

## 17.4 Pokračovať? Len s celou DNA
<!-- rozsah: 600 -->

So zlomom v DNA bunka nesmie začať ani kopírovanie, ani mitózu. Zastaví sa preto pred S fázou alebo pred mitózou, zakaždým inak.

> [!JADRO]
> Zlom → **ATM**, **ATR**. Pred S: **p53** stúpne → **p21** zastaví CDK2. Pred mitózou: **Cdc25** je vypnutá → CDK1 čaká. Potom oprava, alebo apoptóza.

Poškodenie ohlásia dve kinázy. **ATM** reaguje na zlom oboch vlákien a zapne kinázu **Chk2**. **ATR** reaguje na obnažené jedno vlákno, napríklad keď kopírovanie uviazne, a zapne **Chk1**.

### 17.4.1 Pred S fázou: p53 a MDM2

Bielkovina **p53** (gén *TP53*, 17p13.1) je transkripčný faktor. Koľko jej v bunke je, určuje rozklad: ligáza **MDM2** na ňu pripája ubikvitín a proteazóm ju rozloží, preto jej zdravá bunka má málo. Zlom rozklad pribrzdí. ATM pripojí na p53 fosfát, MDM2 sa naviaže slabšie a p53 sa hromadí. Čo urobí, závisí od rozsahu škody:

```fork
Škoda sa dá opraviť | p53 zapne gén inhibítora **p21** → CDK2 stojí → bunka čaká pred S fázou a DNA opraví ([→ 36.5.1](36_reparacia#sub-36-5-1))
Škoda je priveľká | p53 zapne gény **PUMA**, **NOXA** a **BAX** → **apoptóza** ([→ 46.2.2](46_apoptoza_nekroza#sub-46-2-2))
```

p53 zapne aj gén *MDM2*, teda bielkovinu, ktorá ju odstraňuje. Kým je na p53 fosfát, MDM2 je proti nej slabá. Po oprave fosfát zmizne, nahromadená MDM2 p53 odstráni a cyklus pokračuje (⟳, [Obr. 17.4](#fig-kruh-p53-mdm2)). Je to záporná spätná väzba.

![Obr. 17.4 — p53 zapína gén MDM2 a MDM2 p53 odstraňuje. Fosfát tento kruh preruší, kým DNA nie je opravená.](fig/fig-kruh-p53-mdm2.svg)

Hladina p53 stúpne aj bez zlomu, keď MDM2 niečo zadrží. Pri priveľkom signáli z Ras alebo Myc je to bielkovina **ARF**. Keď stojí výroba ribozómov, sú to ich nepoužité bielkoviny ([→ 12.6](12_jadro_jadierko#sec-12-6)). Napokon p53 zastaví aj bunku, ktorej sa delením priveľmi skrátili teloméry, lebo obnažený koniec chromozómu vyzerá ako zlom ([→ 13.3](13_chromatin_chromozom#sec-13-3)).

> [!POZOR]
> **p53 gén *BCL2* nezapína, ale tlmí.** Bielkovina Bcl-2 apoptóze bráni, rovnako ako jej príbuzná CED-9 u hlístice *Caenorhabditis elegans* ([→ 46.2.1](46_apoptoza_nekroza#sub-46-2-1)).

### 17.4.2 Pred mitózou: Cdc25

Chk1 a Chk2 pripoja fosfát na Cdc25 a vypnú ju. Na dvojici cyklín B–CDK1 ostane brzdiaci fosfát a mitóza sa nezačne. To isté spôsobí DNA, ktorá ešte nie je skopírovaná celá. Po oprave signál zhasne a bunka pokračuje.

> [!LAB]
> **Prietoková cytometria** zmeria, koľko má bunka DNA: v G1 jednu dávku (2C), v G2 a mitóze dve (4C, [→ 16.2](16_bunkovy_cyklus_mitoza#sec-16-2)). Kde sa bunky hromadia, tam cyklus stojí ([Obr. 17.5](#fig-cytometria)).

![Obr. 17.5 — Koľko DNA majú bunky kultúry (schéma, nie meranie). Zastavenie pred S fázou nahromadí bunky pri 2C, zastavenie pred mitózou pri 4C.](fig/fig-cytometria.svg)

### 17.4.3 Keď kontrola chýba

Bez kontroly sa zlom neopraví, ale rozmnoží: bunka ho skopíruje a dostanú ho dcérske bunky. Po ožiarení, ktoré DNA láme, sa bunka bez p53 pred S fázou nezastaví a ťažšie zanikne apoptózou. *TP53* je najčastejšie mutovaný gén ľudských nádorov, zmenený je asi v polovici z nich. Mutácia väčšinou vymení jednu aminokyselinu, často v časti, ktorou p53 sadá na DNA. p53 pracuje vo štvorici, preto chybná molekula vyradí aj zdravé. V nádore sa hromadí, hoci nepracuje: gén *MDM2* nezapne a pred zvyšnou MDM2 ju chránia chaperóny ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)). Liposarkóm naopak máva *TP53* v poriadku, ale veľa kópií génu *MDM2*, a zdravá p53 sa rozloží. V hrubom čreve je strata p53 jeden z viacerých zásahov: obvykle jej predchádza zmena *APC* a *KRAS*, pridáva sa strata *DCC* a zmenená metylácia DNA ([→ 44.7](44_onkogeny_supresory#sec-44-7)).

Kontrola pred mitózou p53 nepotrebuje, preto od nej nádor bez p53 závisí. Inhibítory Wee1, ktoré ju vyradia, sa zatiaľ len skúšajú.

> [!KLINIKA]
> **Ataxia-teleangiektázia.** Keď chýbajú obe funkčné alely *ATM*, zlom nemá kto ohlásiť a bunka sa pred delením nezastaví, preto je pre chorých nebezpečné aj ionizujúce žiarenie. Karta choroby: [→ 36.7.3](36_reparacia#sub-36-7-3).

> [!KLINIKA]
> **Li–Fraumeniho syndróm.** Zdedená mutácia *TP53*, dedičnosť dominantná. Nádory prsníka, kostí, mäkkých tkanív, mozgu a kôry nadobličiek, polovica z nich pred 40. rokom. Celoživotné riziko pri klasickej forme: ženy asi 90 %, muži asi 70 %. Ožarovaniu sa lekár podľa možnosti vyhne, raz za rok sa robí magnetická rezonancia celého tela. Karta: [→ 44.8.4](44_onkogeny_supresory#sub-44-8-4).

## 17.5 Pustiť chromozómy? Až po poslednom
<!-- rozsah: 370 -->

Sesterské chromatídy sa smú rozísť, až keď vretienko drží všetky chromozómy. Potom stačí zapnúť jednu ligázu a tá zároveň ukončí mitózu.

> [!JADRO]
> Voľný kinetochór → **Mad2** drží **APC/C** vypnutú. Pripojí sa posledný → APC/C → rozklad **sekurínu** a cyklínu B → **separáza** prestrihne kohezín.

Chromatídy spája kohezín ([→ 13.5](13_chromatin_chromozom#sec-13-5)). Prestrihne ho enzým **separáza**, dovtedy ju blokuje **sekurín**. Kým je čo len jeden kinetochór bez mikrotubulov ([→ 16.7](16_bunkovy_cyklus_mitoza#sec-16-7)), viaže sa naň bielkovina **Mad2** a zadrží bielkovinu **Cdc20**, bez ktorej sa APC/C nezapne. To je **kontrolný bod vretienka**; jediný voľný kinetochór oddiali anafázu aj o hodiny.

```chain
pripojí sa posledný kinetochór → signál z Mad2 zhasne → Cdc20 zapne APC/C → sekurín a cyklín B dostanú ubikvitín → proteazóm ich rozloží → separáza prestrihne kohezín a CDK1 stíchne → **anafáza a koniec mitózy**
```

APC/C pracuje ďalej aj po mitóze a v skorej G1 rozkladá cyklín B. Nová bunka preto začína s malou aktivitou CDK. Či sa rozdelí znova, rozhodne mitogén, a to aj ten, ktorý dostala ešte materská bunka.

Vlastnú kontrolu má aj cytokinéza: keď v deliacej rovine uviazne nerozdelený chromatín, kináza Aurora B oddiali posledný strih (**abscisný kontrolný bod**). Následok chyby závisí od kroku:

- **Chromozómy sa rozídu priskoro** → jedna bunka má chromozóm navyše, druhej chýba (**aneuploidia**, [→ 41.3](41_aneuploidie#sec-41-3)).
- **Cytokinéza zlyhá** → ostane jedna bunka so štyrmi sadami, teda **tetraploidná**, často s viacerými jadrami ([→ 16.8](16_bunkovy_cyklus_mitoza#sec-16-8)). V nádore to býva medzikrok k aneuploidii.

Viac sád (polyploidia) môže byť aj súčasťou zrenia. Megakaryocyt mitózu začne, ale nedokončí (**endomitóza**), a ostane mu jedno veľké laločnaté jadro ([Obr. 17.6](#fig-17-6)). Obrovská bunka trofoblastu v placente mitózu vynechá (**endoreduplikácia**). V pokuse sa delenie zastaví naschvál: kolchicín v rastline a tlak alebo teplo v oplodnenom vajíčku ryby dajú organizmus so štyrmi sadami.

![Obr. 17.6 — Uprostred megakaryocyt v nátere kostnej drene. Jadro má jedno, laločnaté a oveľa väčšie než jadrá okolitých buniek: DNA sa skopírovala viackrát, bunka sa nerozdelila.](img/megakaryocyt-kostna-dren.jpg "Animalculist · Wikimedia Commons · CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Megakaryocyte_in_bone_marrow.jpg | fw=420")

> [!KLINIKA]
> **Cytostatiká zastavia bunku v kontrolnom bode.** Sú to lieky, ktoré nádorovú bunku zabijú alebo jej zabránia deliť sa. Paklitaxel a vinkristín pokazia vretienko ([→ 16.7](16_bunkovy_cyklus_mitoza#sec-16-7)), APC/C ostane vypnutá a bunka stojí v mitóze, kým nezanikne. Niektorá z mitózy vykĺzne bez rozdelenia, ostane tetraploidná a liečbu môže prežiť. Doxorubicín poškodí DNA, a tak bunku zastaví pred mitózou ([→ 17.4](#sec-17-4)).

> [!KLINIKA]
> **Mozaiková pestrá aneuploidia.** Vzácna recesívna porucha génu *BUB1B*; jeho bielkovina BubR1 patrí ku kontrolnému bodu vretienka. Bunky jedného človeka majú rôzne chybné počty chromozómov a hrozia mu nádory.

## 17.6 Prečo väčšina buniek tela stojí
<!-- rozsah: 590 -->

Počet buniek v tkanive určuje ich delenie a zánik ([→ 46.2](46_apoptoza_nekroza#sec-46-2)). Väčšina buniek s jadrom je pritom v G0; stále sa delia len bunky, ktoré tkanivo dopĺňajú, napríklad v kostnej dreni, pokožke a semenníku ([→ 18.8](18_meioza_gametogeneza#sec-18-8)). Bunka stojí z troch príčin: chýba jej výbava na delenie, signál alebo miesto.

> [!JADRO]
> Bunke, ktorá stojí, chýba **výbava** (vypnuté gény cyklínov), **signál** (mitogén) alebo **miesto** (susedia, podklad). Výbava sa nevráti, signál a miesto áno. Nádorová bunka sa delí aj bez nich.

| Čo chýba | Príklad | V akom stave je cyklus | Čo bunku rozbehne |
| --- | --- | --- | --- |
| Výbava | neurón | gény cyklínov a CDK sú natrvalo vypnuté | žiadny bežný signál |
| Signál | pečeňová bunka | G0, gény sa dajú zapnúť | poškodenie pečene |
| Miesto | fibroblast v plnej miske | G0, málo cyklínu D a veľa p27 | voľné miesto, čerstvé médium |

**Výbava.** Neurón nemá čo zapnúť. Z krviniek sa zrelý erytrocyt ani neutrofil nedelí a pribúdajú len delením predchodcov v kostnej dreni; lymfocyt sa po podnete deliť vie.

> [!POCUT]
> **Môžeš počuť**, že v G0 je 90 % buniek tela, 5–10 % sa delí a 5–10 % je natrvalo zrelých. Podľa počtu to nesedí: asi 84 % buniek tela sú erytrocyty bez jadra. Podiely medzi bunkami s jadrom sme nepotvrdili.

**Signál.** Pečeňová bunka výbavu má a po poškodení pečene sa do cyklu vráti. Skupiny buniek podľa návratu z G0 porovnáva [→ 16.3](16_bunkovy_cyklus_mitoza#sec-16-3). Signály sa líšia tým, odkiaľ k bunke prídu ([→ 14.1](14_signalizacia#sec-14-1)):

- **Od nej samej.** T-lymfocyt, ktorý rozpoznal antigén, si **interleukín 2** vyrobí sám a po ňom sa delí. Vydá aj **interleukín 3**, ten však množí predchodcov krviniek v kostnej dreni.
- **Z okolia.** **PDGF** uvoľnia doštičky priamo v zrazenine, a tak sa fibroblasty delia tam, kde je rana. Po **EGF** (epidermálny rastový faktor) sa delia keratinocyty a epitel ranu uzavrie. **NGF** (nervový rastový faktor) vydáva tkanivo, do ktorého neurón vedie. Neurón sa po ňom nedelí, ale prežije a jeho výbežky rastú.
- **Krvou.** **Erytropoetín** vyrába hlavne oblička, keď má málo kyslíka; odpovedia naň predchodcovia erytrocytov v kostnej dreni. **Rastový hormón** (somatotropín) z hypofýzy pôsobí na rast hlavne cez pečeň: tá po ňom vydá **IGF-1** (somatomedín C), ktorý podporuje rast a delenie buniek v mnohých tkanivách. Krvou chodia aj steroidné hormóny a delenie menia podľa bunky. Estrogény, ako estradiol, množia epitel maternice, progesterón jeho delenie tlmí. Testosterón množí satelitové bunky svalu. Glukokortikoidy zadržia mnohé bunky v G1; mineralokortikoid aldosterón delenie niekde podporí, inde stlmí.

Názov **rastový faktor** majú mitogény aj **faktory prežitia**, ktoré ako NGF delenie nespúšťajú, len bránia apoptóze.

> [!KLINIKA]
> **Anémia pri chorobe obličiek.** Poškodená oblička vyrába málo erytropoetínu, preto pribúda málo erytrocytov. Liečba hormón nahradí alebo zvýši jeho vlastnú tvorbu.

> [!POZOR]
> **Mitogén neznamená cAMP.** Najčastejšia cesta vedie cez tyrozínkinázu a Ras, tak pôsobí napríklad EGF ([→ 14.6](14_signalizacia#sec-14-6)). Rastový hormón zapne pripojenú kinázu JAK, nie G proteín. cAMP delenie podporuje v štítnej žľaze (hormón TSH), v iných bunkách ho tlmí.

**Miesto.** Bunka sa potrebuje držať podkladu. Bez neho ostane stáť v G1 (**závislosť od prichytenia**) a epitelová bunka po odtrhnutí dokonca zahynie apoptózou (**anoikis**). Prichytené bunky sa delia, kým nepokryjú celú misku (**kontaktná inhibícia**). Dotyk susedov totiž vyradí **YAP**, ktorý pomáha zapínať gény delenia, ubudne cyklínu D a pribudne p27. V hustej vrstve si navyše odoberajú mitogény, preto ich rozbehne aj čerstvé médium.

Rana zmení signál aj miesto naraz:

```chain
rana → doštičky v zrazenine uvoľnia PDGF → fibroblast opustí G0 a vyrobí cyklín D → delí sa → bunky ranu vyplnia a dotknú sa → cyklínu D ubudne, p27 pribudne → **fibroblast sa vráti do G0**
```

Nádorová bunka nečaká na nič z toho: delí sa bez mitogénu, v plnej miske aj bez prichytenia, preto sa nádorové línie ľahko kultivujú ([→ 1.5](01_bunka#sec-1-5)). Ako taká bunka vznikne, vysvetľuje [→ 44.1](44_onkogeny_supresory#sec-44-1).

## 17.7 Súhrn a rýchle rozlíšenie
<!-- rozsah: 90 -->

Kontrolné body sa líšia tým, na čo čakajú a čo pritom držia vypnuté.

| Otázka | Kde | Na čo sa čaká | Čo stojí | Keď kontrola zlyhá |
| --- | --- | --- | --- | --- |
| Začať? | koniec G1 | mitogén, voľné miesto | E2F, drží ho Rb | delenie bez povolenia, retinoblastóm |
| Pokračovať? (pred S) | koniec G1 | DNA bez zlomu | CDK2, drží ju p21 | Li–Fraumeniho syndróm |
| Pokračovať? (pred mitózou) | koniec G2 | DNA celá a skopírovaná | CDK1, drží ju Wee1, lebo Cdc25 je vypnutá | zlomy v dcérskych bunkách |
| Pustiť chromozómy? | metafáza | posledný kinetochór | APC/C, drží ju Mad2 | aneuploidia |

## 17.8 Otázky na zopakovanie

```quiz
? CDK je v bunke počas cyklu približne rovnako veľa. Prečo teda nepracuje stále?
= Sama nie je aktívna, potrebuje cyklín, a toho množstvo stúpa a klesá. Hotovú dvojicu navyše môže držať brzdiaci fosfát z Wee1 alebo inhibítor, napríklad p21 a p27. Keď ligáza označí cyklín ubikvitínom, proteazóm ho rozloží a kináza stíchne. [→ 17.2](#sec-17-2)
? Mutácia drží Ras zapnutý aj bez rastového faktora. Prečo sa bunka začne deliť a čím sa môže zastaviť?
= Signál z Ras ide cez MAP kinázy na gén cyklínu D, CDK4/6 pripojí fosfát na Rb a E2F sa uvoľní, akoby mitogén prišiel. Priveľký signál však zapne ARF, ktorá zadrží MDM2. p53 stúpne a delenie zastaví. Nádor preto často potrebuje stratiť aj p53. [→ 17.3](#sec-17-3) · [→ 17.4](#sec-17-4) · [→ 14.6](14_signalizacia#sec-14-6)
@ fig-kruh-rb-e2f
? Prípad: žena s karcinómom prsníka užívala palbociklib a nádor po čase začal znova rásť. V novej vzorke chýba Rb. Prečo liek prestal účinkovať?
= Palbociklib bráni tomu, aby Rb dostala fosfát, a tak drží E2F vypnutý. Keď Rb chýba, niet čo držať: E2F je voľný stále a bunka vstúpi do S aj s vypnutou CDK4/6. [→ 17.3](#sec-17-3)
@ fig-kruh-rb-e2f
? Prečo bývajú jadrá nádorových buniek plné p53, hoci táto p53 nepracuje?
= Zdravá p53 zapína gén *MDM2*, teda bielkovinu, ktorá ju odstraňuje. Mutovaná p53 na DNA nesadne, MDM2 nepribudne a pred tou, ktorá ostala, ju chránia chaperóny. Veľké množstvo tu neznamená silnú ochranu. [→ 17.4](#sec-17-4)
@ fig-kruh-p53-mdm2
? Prípad: žena má v 31 rokoch karcinóm prsníka, jej brat mal v 12 rokoch osteosarkóm. Ktorý gén treba vyšetriť a prečo na tom záleží pri voľbe liečby?
= *TP53*. Nádory v mladom veku a tieto typy v jednej rodine svedčia pre Li–Fraumeniho syndróm. Bunky takého človeka po ožiarení horšie zastavia cyklus a ťažšie zaniknú, preto sa lekár ožarovaniu podľa možnosti vyhne: mohlo by spôsobiť ďalší nádor. [→ 17.4](#sec-17-4)
? Ľudská bunka má na vretienku pripojených 45 zo 46 chromozómov. Prečo anafáza nezačne, keď je takmer všetko hotové?
= Rozhoduje voľný kinetochór, nie počet pripojených. Viaže Mad2, tá blokuje APC/C, sekurín ostane a separáza kohezín neprestrihne. Keby anafáza začala, jedna bunka by mala chromozóm navyše a druhej by chýbal. [→ 17.5](#sec-17-5)
? Neurón ani pečeňová bunka sa bežne nedelia. Prečo sa po poškodení obnoví pečeň, ale nie mozgová kôra?
= Obe sú v G0, ale v inom. Pečeňová bunka si gény cyklínov a CDK zachovala a po poškodení ich znova zapne. Neurón ich má natrvalo vypnuté, signál nemá čo spustiť. [→ 17.6](#sec-17-6)
? Prečo sa pri vstupe do mitózy rozpadne jadrový obal práve vtedy, keď sa balia chromozómy?
= Oba deje spustí tá istá kináza. CDK1 pripojí fosfát na lamíny, lamina sa rozpadne, a zároveň na kondenzín, ktorý balí DNA. Celá zásoba CDK1 sa pritom zapne takmer naraz, lebo si sama zapína Cdc25 a vypína Wee1. [→ 17.2](#sec-17-2) · [→ 12.2](12_jadro_jadierko#sec-12-2)
@ fig-cdk1-zapnutie
```

## 17.9 Zdroje

**Učebnice (kontrola faktov)**

- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd., New York: Garland Science, 2002 – An Overview of the Cell Cycle ([NBK26869](https://www.ncbi.nlm.nih.gov/books/NBK26869/)), Components of the Cell-Cycle Control System ([NBK26824](https://www.ncbi.nlm.nih.gov/books/NBK26824/)), Intracellular Control of Cell-Cycle Events ([NBK26856](https://www.ncbi.nlm.nih.gov/books/NBK26856/)), Extracellular Control of Cell Division, Cell Growth, and Apoptosis ([NBK26877](https://www.ncbi.nlm.nih.gov/books/NBK26877/)), Programmed Cell Death ([NBK26873](https://www.ncbi.nlm.nih.gov/books/NBK26873/)), Renewal by Multipotent Stem Cells: Blood Cell Formation ([NBK26919](https://www.ncbi.nlm.nih.gov/books/NBK26919/)); vety k otázkam.
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd., Sunderland (MA): Sinauer Associates, 2000 – The Eukaryotic Cell Cycle ([NBK9876](https://www.ncbi.nlm.nih.gov/books/NBK9876/)), Regulators of Cell Cycle Progression ([NBK9962](https://www.ncbi.nlm.nih.gov/books/NBK9962/)), Oncogenes ([NBK9840](https://www.ncbi.nlm.nih.gov/books/NBK9840/)), Tumor Suppressor Genes ([NBK9894](https://www.ncbi.nlm.nih.gov/books/NBK9894/)); vety k otázkam.
- Janeway CA Jr, Travers P, Walport M a kol.: *Immunobiology*, 5. vyd., New York: Garland Science, 2001 – oddiel 8-9 o interleukíne 2 ([NBK27118](https://www.ncbi.nlm.nih.gov/books/NBK27118/)); vety k otázkam.

**Databázy, odporúčania a prehľady**

- GeneReviews: Schneider K, Zelley K, Nichols KE a kol.: Li-Fraumeni Syndrome, 2025, [NBK1311](https://www.ncbi.nlm.nih.gov/books/NBK1311/); Veenhuis S, van Os N, Weemaes C a kol.: Ataxia-Telangiectasia, 2026, [NBK26468](https://www.ncbi.nlm.nih.gov/books/NBK26468/); Retinoblastoma, [NBK1452](https://www.ncbi.nlm.nih.gov/books/NBK1452/) (jedna veta). StatPearls: Brinkman JE, Tariq MA, Leavitt L a kol.: Physiology, Growth Hormone, 2023, [NBK482141](https://www.ncbi.nlm.nih.gov/books/NBK482141/) (archivované); Middlebrook I, Schoener B: Anabolic Steroid Toxicity, 2022 (abstrakt). National Cancer Institute: [Chemotherapy to Treat Cancer](https://www.cancer.gov/about-cancer/treatment/types/chemotherapy) (vety k otázkam).
- Cyklíny a CDK: Rata S, Suarez Peredo Rodriguez MF, Joseph S a kol.: *Curr Biol* 2018;28:3824–3832 (abstrakt); Touati SA: *Chromosome Res* 2026;34:5 (abstrakt); Bisteau X, Paternot S, Colleoni B a kol.: *PLoS Genet* 2013;9:e1003546 (abstrakt); Mitra J, Enders GH, Azizkhan-Clifford J a kol.: *Cell Cycle* 2006;5:661–666 (abstrakt); Carbonaro-Hall D, Williams R, Wu L a kol.: *Oncogene* 1993;8:1649–1659 (abstrakt); You J, Bird RC: *J Cell Physiol* 1995;164:424–433 (abstrakt); Tsurumi C, Shimizu Y, Tanaka K: *Nihon Rinsho* 1996;54:861–869 (abstrakt); Silva VC, Cassimeris L: *Mol Biol Cell* 2013;24:3819–3831 (abstrakt; Plk1 a Cdc25).
- Čo CDK mení: Voitenleitner C, Rehfuess C, Hilmes M a kol.: *Mol Cell Biol* 1999;19:646–656 (abstrakt); Zhang H, Su W, Jiang X a kol.: *Sci China Life Sci* 2025;68:2420–2430 (abstrakt); Chaffee BR, Shang F, Chang ML a kol.: *Development* 2014;141:3388–3398 (abstrakt); Shintomi K, Tane S, Masahara-Negishi Y a kol.: *PNAS Nexus* 2026;5:pgag218 (abstrakt); Kochanova NY a kol.: bioRxiv 2025, [doi:10.1101/2025.07.16.665228](https://doi.org/10.1101/2025.07.16.665228) (preprint, abstrakt).
- Inhibítory CDK: Roy A, Banerjee S: *J Cell Physiol* 2015;230:504–509 (abstrakt); Yukimoto H, Miyamoto T, Kiyono T a kol.: *Biochem Biophys Res Commun* 2020;527:716–722 (abstrakt); Lin P, Qian J, Huang CC a kol.: *BMC Cancer* 2024;24:71 (abstrakt; názov p21Ras).
- Reštrikčný bod, Rb a E2F: Pardee AB: *Proc Natl Acad Sci USA* 1974;71:1286–1290 (abstrakt); Yao G, Lee TJ, Mori S a kol.: *Nat Cell Biol* 2008;10:476–482 (abstrakt); Zhang T: *Sci Signal* 2013;6:pe37 (abstrakt); Cornwell JA, Crncec A, Afifi MM a kol.: *Nature* 2023;619:363–370 (abstrakt), [doi:10.1038/s41586-023-06274-3](https://doi.org/10.1038/s41586-023-06274-3); Okamura Y, Yamamoto T, Tsukui R a kol.: *Int J Mol Sci* 2021;22:12153 (abstrakt); Moser J, Miller I, Carter D a kol.: *Proc Natl Acad Sci USA* 2018;115:E8219–E8227 (abstrakt); Min M, Rong Y, Tian C a kol.: *Science* 2020;368:1261–1265 (abstrakt).
- Inhibítory CDK4/6: Moscetti L, Barbieri E, Zattarin E a kol.: *ESMO Real World Data Digit Oncol* 2025;8:100154 (abstrakt); Finn RS, Rugo HS, Cortes J a kol.: *Target Oncol* 2025;20:917–936 (abstrakt); Morrar D, Ross D, Razavi P a kol.: *Breast Cancer Res Treat* 2026;216:36 (abstrakt); Spring LM, Zangardi ML, Moy B a kol.: *Oncologist* 2017;22:1039–1048 (abstrakt); Eggersmann TK, Degenhardt T, Gluz O a kol.: *BioDrugs* 2019;33:125–135 (abstrakt).
- Podmienky prostredia: Saqcena M, Menon D, Patel D a kol.: *PLoS One* 2013;8:e74157 (abstrakt); Love NK, Keshavan N, Lewis R a kol.: *Development* 2014;141:697–706 (abstrakt); Gardner LB, Li Q, Park MS a kol.: *J Biol Chem* 2001;276:7919–7926 (abstrakt); Hubbi ME, Gilkes DM, Hu H a kol.: *Proc Natl Acad Sci USA* 2014;111:E3325–E3334 (abstrakt); Kaufmann H, Mazur X, Fussenegger M a kol.: *Biotechnol Bioeng* 1999;63:573–582 (abstrakt); Fox SR, Tan HK, Tan MC a kol.: *Biotechnol Appl Biochem* 2005;41:255–264 (abstrakt).
- Onkogény a dva zásahy: Funa K, Uramoto H: *Acta Biochim Pol* 2003;50:647–658 (abstrakt; *SIS* a PDGF); Antoine M, Daum M, Köhl R a kol.: *Cell Growth Differ* 2000;11:593–605 (abstrakt; *INT2*); Muller AJ, Young JC, Pendergast AM a kol.: *Mol Cell Biol* 1991;11:1785–1792 (abstrakt; *ABL*); Abu-Amero KK, Kondkar AA, Almontashiri NAM a kol.: *Genes (Basel)* 2025;16:1031 (abstrakt; *RB1*).
- HPV: Ranasinghe V, McMillan N: *Crit Rev Oncol Hematol* 2026;229:105731 (abstrakt); Kumar N, Kumar RR, Singh A a kol.: *BMB Rep* 2026;59:466–473 (abstrakt).
- Poškodená DNA a p53: Smith J, Tho LM, Xu N a kol.: *Adv Cancer Res* 2010;108:73–112 (abstrakt); Karakostis K, Vadivel Gnanasundram S, López I a kol.: *J Mol Cell Biol* 2019;11:187–199 (abstrakt); Meek DW, Hupp TR: *Semin Cancer Biol* 2010;20:19–28 (abstrakt); Hsieh FS, Nguyen DPM, Heltberg MS a kol.: *Cell Syst* 2024;15:1018–1032 (abstrakt); Hao Q, Chen J, Lu H a kol.: *J Mol Cell Biol* 2023;14:mjac074 (abstrakt); Wu Y, Mehew JW, Heckman CA a kol.: *Oncogene* 2001;20:240–251 (abstrakt); Lu M, Xia L, Chutake Y a kol.: *Leukemia* 2026, [doi:10.1038/s41375-026-03163-2](https://doi.org/10.1038/s41375-026-03163-2) (abstrakt); Maity A, McKenna WG, Muschel RJ: *Radiother Oncol* 1994;31:1–13 (abstrakt); Treré D a kol.: *Oncol Rev* 2025;19:1740261 (abstrakt).
- *TP53* a *MDM2* v nádoroch: Ng JY, Talaulikar D: *Pathology* 2026;58:507–524 (abstrakt); Rodriguez L, Timofeev O, Stiewe T a kol.: *Genet Med* 2026, [doi:10.1016/j.gim.2026.102811](https://doi.org/10.1016/j.gim.2026.102811) (abstrakt); Moses R, Indeglia A, Levine AS a kol.: *Mol Cancer Res* 2026;24:723–736 (abstrakt); Zawacka JE: *Int J Mol Sci* 2026;27:5725 (abstrakt); Das S: *Adv Radiat Oncol* 2020;5:250–259 (abstrakt); Chen Y, Xie L, Guan X a kol.: *Cell Death Dis* 2026;17:920 (abstrakt); Li D, Marchenko ND, Schulz R a kol.: *Mol Cancer Res* 2011;9:577–588 (abstrakt); Schulz-Heddergott R, Moll UM: *Cancers (Basel)* 2018;10:188 (abstrakt).
- Karcinóm hrubého čreva a CED-9: Marvalim C, Chan DKH: *Hum Genomics* 2025;19:146 (abstrakt); Gharib E, Robichaud GA: *Int J Mol Sci* 2024;25:9463 (abstrakt); Hamilton SR: *Cancer* 1992;69:1589–1591 (abstrakt); Francisco I, Albuquerque C, Lage P a kol.: *Fam Cancer* 2011;10:623–631 (abstrakt); Gutierrez-Angulo M, Ayala-Madrigal ML, Moreno-Ortiz JM a kol.: *Front Genet* 2023;14:1037406 (abstrakt); Tucker N, Reddien P, Hersh B a kol.: *Sci Adv* 2024;10:eadn0325 (abstrakt); Modi V, Sankararamakrishnan R: *Proteins* 2014;82:1035–1047 (abstrakt).
- Inhibítory Wee1 a sledovanie pri Li–Fraumeniho syndróme: Vuillemenot LA, Morales LG, Dragoi CM a kol.: *Nature* 2026;660:921–931 (abstrakt); Jia H, Dong M: *SAGE Open Med* 2026;14:20503121261489481 (abstrakt); Keymling MM, Kurz FT, Kuder TA a kol.: *Eur Radiol* 2026;36:2401–2412 (abstrakt).
- Prietoková cytometria a synchronizácia: Debes A, Rommel F, Breise M a kol.: *Klin Padiatr* 2002;214:223–229 (abstrakt); Yagcioglu S, Ersoy N, Demir K a kol.: *Reprod Domest Anim* 2023;58:1251–1260 (abstrakt).
- Kontrolný bod vretienka a cytokinéza: Collin P, Nashchekina O, Walker R a kol.: *Nat Cell Biol* 2013;15:1378–1385 (abstrakt); Fischer ES: *IUBMB Life* 2023;75:289–310 (abstrakt); Vázquez-Novelle MD, Sansregret L, Dick AE a kol.: *Curr Biol* 2014;24:638–645 (abstrakt); Glover J, Talledge N, McCullough J a kol.: *Nat Struct Mol Biol* 2026;33:1236–1251 (abstrakt); Petsalaki E, Zachos G: *Cells* 2021;10:3350 (abstrakt); Lens SMA, Medema RH: *Nat Rev Cancer* 2019;19:32–45 (abstrakt).
- Cytostatiká: Hu SY, Qian JX, Yang SY a kol.: *Clin Transl Med* 2023;13:e1210 (abstrakt); Kawaji A, Yuki R, Saito Y a kol.: *Biochem Biophys Res Commun* 2026;794:153045 (abstrakt); Jakhar R, Luijten MNH, Wong AXF a kol.: *Mol Cancer Res* 2018;16:1625–1640 (abstrakt); Tsuji K, Kikuchi E, Takashima Y a kol.: *Cell Cycle* 2023;22:1854–1864 (abstrakt); Gao M, Liu T, Li J a kol.: *Toxicol In Vitro* 2020;69:104971 (abstrakt); Robert M, Jakhar R, Au BV a kol.: bioRxiv 2024, [doi:10.1101/2024.03.29.586905](https://doi.org/10.1101/2024.03.29.586905) (preprint, abstrakt); Libalova H, Zavodna T, Margaryan H a kol.: *Toxicol In Vitro* 2024;94:105710 (abstrakt); Eren MK, Kartal NB, Pilevneli H: *Oncol Lett* 2021;21:479 (abstrakt).
- Pokusná tetraploidia: Jeong HY, Kim JA, Son HJ a kol.: *BMC Plant Biol* 2026;26:1308 (abstrakt); Tang W, Zheng J, Sun C a kol.: *BMC Plant Biol* 2026;26:486 (abstrakt); Fujimoto T, Sakao S, Oshima K a kol.: *Aquac Int* 2013;21:769–781 (abstrakt); Jiang Y, Xu W, Luo H a kol.: *Aquaculture* 2024;584:740636 (abstrakt).
- Viac sád chromozómov: Sakaue-Sawano A, Hoshida T, Yo M a kol.: *Development* 2013;140:4624–4632 (abstrakt); Lordier L, Pan J, Naim V a kol.: *Cell Cycle* 2012;11:4385–4389 (abstrakt); Zybina TG, Zybina EV: *Reprod Domest Anim* 2020;55:895–904 (abstrakt); García-Castillo H, Vásquez-Velásquez AI, Rivera H a kol.: *Am J Med Genet A* 2008;146A:1687–1695 (abstrakt); Pun R, Thapa A, Takafuji SR a kol.: *J Am Heart Assoc* 2025;14:e038286 (abstrakt).
- Signály pre delenie: Paul P, Choong C, Heinemann J a kol.: *Immunol Invest* 2025;54:589–603 (abstrakt); Ceci FM, Ferraguti G, Petrella C a kol.: *Curr Neuropharmacol* 2021;19:45–60 (abstrakt) a *Curr Med Chem* 2021;28:2943–2959 (abstrakt); Ferrero JM, Mograbi B, Bouriga R a kol.: *Cancers (Basel)* 2025;17:3875 (abstrakt); Macdougall IC: *Nephrol Dial Transplant* 2024;39:770–777 (abstrakt); Bonomini M, Vecchio LD, Minutolo R a kol.: *J Clin Med* 2026;15:7070 (abstrakt); Kohler S, Tschopp O, Sze L a kol.: *Gen Comp Endocrinol* 2013;188:282–287 (abstrakt); Lee HR, Hwang KA, Nam KH a kol.: *Chem Res Toxicol* 2014;27:834–842 (abstrakt).
- Ďalšie signály: Morris KR, Bean AG, Bruce MP a kol.: *J Interferon Cytokine Res* 2008;28:435–444 (abstrakt); Ruttanapattanakul J, Wikan N, Potikanond S a kol.: *Int J Mol Sci* 2023;24:12450 (abstrakt); Cheng Y, Li Y, Huang S a kol.: *Front Bioeng Biotechnol* 2020;8:742 (abstrakt); Chen B, Zhao L, Li X a kol.: *J Biol Chem* 2014;289:19556–19569 (abstrakt); Ekman M, Zhu B, Swärd K a kol.: *Auton Neurosci* 2017;205:41–49 (abstrakt); Haro MBT, Pazmiño G, Guevara-Aguirre J: *Growth Horm IGF Res* 2026;85:101723 (abstrakt); Unterberger CJ, Maklakova VI, Lazar M a kol.: *Endocrinology* 2022;163:bqac031 (abstrakt).
- Steroidné hormóny: Yang S, Thiel KW, Leslie KK: *Trends Endocrinol Metab* 2011;22:145–152 (abstrakt); Yoo JY, Kang HB, Broaddus RR a kol.: *BMC Cancer* 2018;18:605 (abstrakt); Kadi F: *Br J Pharmacol* 2008;154:522–528 (abstrakt); Cha HH, Cram EJ, Wang EC a kol.: *J Biol Chem* 1998;273:1998–2007 (abstrakt); Zhu XY, Liu YJ, Lu J a kol.: *J Steroid Biochem Mol Biol* 2004;92:375–382 (abstrakt); Gekle M, Mildenberger S: *Biomedicines* 2021;9:1117 (abstrakt); Nagata Y, Goto T, Teramoto Y a kol.: *Am J Cancer Res* 2024;14:696–708 (abstrakt).
- cAMP a delenie: Dremier S, Milenkovic M, Blancquaert S a kol.: *Endocrinology* 2007;148:4612–4622 (abstrakt); Kanno N, Lesage G, Phinizy JL a kol.: *Hepatology* 2002;35:1329–1340 (abstrakt).
- Hustota a prichytenie: Fan Y, Meyer T: *Cell Rep* 2021;36:109436 (abstrakt); Ferrick KR, Upadhya SW, Fan Y a kol.: *Commun Biol* 2026;9:340 (abstrakt); Ouyang H, Luong P, Frödin M a kol.: *Oncogene* 2020;39:5570–5587 (abstrakt); Zhong J, Qi X, Wu H a kol.: *J Biochem Mol Toxicol* 2026;40:e71167 (abstrakt).
- Počet buniek tela: Sender R, Fuchs S, Milo R: *PLoS Biol* 2016;14:e1002533, [doi:10.1371/journal.pbio.1002533](https://doi.org/10.1371/journal.pbio.1002533) (vety k otázkam); Culp-Hill R, Zheng C, Reisz JA a kol.: *Blood Adv* 2017;1:2776–2780 (abstrakt).
- Rastlinné lektíny: Van Kerckhove CW, Ceuppens JL, Vanderschueren-Lodeweyckx M a kol.: *Am J Dis Child* 1988;142:1089–1093 (abstrakt); Greenwood JH, Austin LL, Dobbins WO: *Gastroenterology* 1983;85:1023–1035 (abstrakt).
- Návrat z G0: Oliva-Vilarnau N, Beusch CM, Sabatier P a kol.: *Hepatology* 2024;79:1337–1351 (abstrakt); Syahirah R, Hsu AY, Deng Q: *J Leukoc Biol* 2022;111:1057–1068 (abstrakt); Marakhova I, Yurinskaya V, Aksenov N a kol.: *Sci Rep* 2019;9:16253 (abstrakt); Agarwal N, Rathi AK, Kapoor S a kol.: *J Cancer Res Ther* 2024;20:321–326 (abstrakt).

**Obrázky**

Schémy sú vlastné (CC BY-NC-SA 4.0). Autor, licencia a odkaz na zdroj fotografie sú pri nej; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
