---
num: 54
title: Génová terapia a GM v medicíne
part: Molekulové metódy a genetika v medicíne
crumb: Génová terapia
eyebrow: Zásah · gén ako liek
standfirst: Kapitola stojí na konci osi knihy, pri zásahu: liekom sa stáva nukleová kyselina. Delí sa podľa toho, na čo zásah mieri – na chybný gén samotného pacienta (čo sa v bunke zmení, čím sa tam gén dostane, kde sa bunka upraví, RNA lieky), na cudzí cieľ, proti ktorému geneticky upravený nástroj vyzbrojí imunitu (vakcíny, onkolytické vírusy, CAR-T), alebo na plod pred narodením.
deps: [→ 43.2 Z vírusu do chromozómu: retrovírus a provírus](43_mobilna_dna#sec-43-2) · [→ 50.7 Spojiť a preniesť: rekombinantná DNA in vitro](50_hybridizacia_restrikcia#sec-50-7) · [→ 25.2 Malé RNA: vodítko pre Argonaut](25_nekodujuce_rna#sec-25-2)
next: [→ 55 Editovanie genómu: CRISPR/Cas9](55_crispr)
reviewed: —
stupen: A
rozsah_dovod: kapitola je domovom princípu génovej terapie, vektorov, RNA liekov a genetických vakcín a k tomu vysvetľuje ex vivo a in vivo liečbu so schválenými príkladmi, onkolytické vírusy, CAR-T bunky a liečbu plodu – osem tém v jednej kapitole; pri 2 700 slovách by niektorá ostala len pojmom bez mechanizmu; po doplnení všetkého z podkladu (výroba vakcín, varovania FDA a EMA, ďalšie schválené lieky) ostáva nad stropom pre pokrytie podkladu; audit snímok 23. 12.: ASO proti onkogénom (oblimersen), ONYX-015 len odkazom
---

## 54.1 Východisko a mapa
<!-- rozsah: 130 -->

Liečba dedičnej choroby dlho len nahrádzala produkt génu: chýbajúci enzým, faktor zrážania či krv. **Génová terapia** zasahuje o krok skôr – do buniek pacienta vnesie funkčnú kópiu génu, alebo jeho gén či prepis upraví a vypne, takže bunka sama tvorí, čo jej chýba, a prestane tvoriť, čo škodí. Tie isté nástroje, rekombinantná DNA ([→ 50.7](50_hybridizacia_restrikcia#sec-50-7)) a vírus ako nosič ([→ 42.4](42_genetika_virusov#sec-42-4)), slúžia aj na výrobu vakcín a proti nádoru. Kapitola sa delí podľa cieľa zásahu (Obr. 54.1): vlastný chybný gén pacienta (54.2–54.5), cudzí cieľ – patogén alebo nádor (54.6, 54.7) – a plod (54.8).

> [!JADRO]
> Liekom je nukleová kyselina. **Vlastný gén:** čo zmeniť → čím dopraviť → kde upraviť; RNA lieky bez zmeny DNA. **Cudzí cieľ:** gén antigénu vo vakcíne, vírus a T-lymfocyt proti nádoru. **Plod:** liečba pred narodením.

![Obr. 54.1 — Mapa kapitoly podľa cieľa zásahu. Všimni si spodný rámček: všetky dnešné zásahy menia len somatické bunky.](fig/fig-genterapia-mapa.svg)

## 54.2 Čo sa v bunke zmení: štyri ciele
<!-- rozsah: 290 -->

Stratégiu určuje, ako choroba vznikla: či gén stratil funkciu, či jeho produkt škodí, alebo či sa chybný gén dá obísť príbuzným. Podľa toho má zásah štyri ciele.

> [!JADRO]
> Strata funkcie → **doplniť** gén. Škodlivý produkt → **utlmiť** mRNA. Chyba v DNA → **upraviť** ju alebo obísť príbuzným génom. Nová úloha bunky → **pridať** gén. Vždy len somatické bunky.

- **Doplniť.** Do buniek s nefunkčným génom sa vnesie jeho funkčná kópia. Hodí sa na recesívnu chorobu zo straty funkcie, napríklad na fenylketonúriu z nedostatku fenylalaninhydroxylázy ([→ 38.3.1](38_enzymopatie_farmakogenetika#sub-38-3-1)): zdravý je aj heterozygot s jednou funkčnou alelou ([→ 26.4.1](26_mendelizmus#sub-26-4-1)), preto netreba opraviť každú bunku ani obnoviť plnú aktivitu. Pri mutácii so ziskom funkcie alebo pri **dominantne negatívnej** bielkovine, ktorá pokazí aj normálnu ([→ 35.7.1](35_genove_mutacie#sub-35-7-1)), samotné doplnenie nepomôže, ba môže škodiť.
- **Utlmiť.** Škodlivý produkt zastaví RNA liek, ktorý mRNA rozloží alebo zablokuje (54.5).
- **Upraviť.** **Editácia genómu** opraví, vypne alebo vystrihne úsek DNA priamo v bunke. Upravený gén si ponechá vlastné regulačné úseky, doplnená kópia však môže pracovať priveľa alebo primálo. Upraviť sa dá aj iný gén: pri poruchách β-globínu sa znovu zapnú gény γ fetálneho hemoglobínu, ktoré sa pri prepnutí na dospelý hemoglobín vypli ([→ 37.2](37_hemoglobinopatie#sec-37-2), [→ 37.5](37_hemoglobinopatie#sec-37-5)); gény sa zapínajú v poradí embryonálny, fetálny, dospelý, ako ležia na chromozóme 11. Gény γ zapne aj liek hydroxyurea ([→ 37.6](37_hemoglobinopatie#sec-37-6)); úpravu génu ukazuje 54.4.1. Nástroj CRISPR/Cas9 vysvetľuje [→ 55.2.2 Vodiaca RNA](55_crispr#sub-55-2-2).
- **Pridať.** Bunka dostane nový gén a s ním novú úlohu, nie náhradu; hlavne proti cudziemu cieľu: T-lymfocyt receptor proti nádoru, vírus gén cytokínu (54.7).

Všetky schválené postupy menia **somatické bunky**: zmena ostane v pacientovi a deti ju nezdedia. **Zárodočná** génová terapia (pohlavné bunky, embryo) by sa preniesla na potomkov; pre nevyriešenú bezpečnosť a účinnosť aj pre etické námietky sa klinicky nepoužíva.

> [!IMPORTANT]
> **[R] Revízia — čo všetko je génová terapia**
> Kedysi: vniesť do bunky nový gén. Dnes: aj umlčať jeho mRNA alebo opraviť DNA na mieste, bez pridania génu.

> [!POCUT]
> **Samovražedné (suicídne) gény**, ktoré nádorovú bunku zahubia, vnesenie génov apoptózy do nádoru a gén aktivátora tkanivového plazminogénu pri infarkte; klinické použitie som v medzinárodných prameňoch nenašiel. Nenašiel som ani podiel normálnej aktivity, ktorý pri recesívnej chorobe stačí. Efekt polohy ako mechanizmus zapnutia fetálneho hemoglobínu ani percentá jeho úspešnosti som nenašiel; doložené je odstránenie represora BCL11A (54.4.1). V literatúre efekt polohy znamená vplyv miesta vloženia vektora na prepis génu.

## 54.3 Čím sa gén dostane do bunky: vektory
<!-- rozsah: 500 -->

Nukleová kyselina sama do väčšiny buniek preniká len zle, preto ju nesie **vektor** (nosič); vnesenie vírusom je **transdukcia**, nevírusovým nosičom **transfekcia**. Vektory sa delia podľa toho, či vložia gén do chromozómu: od toho závisí, ako dlho účinok vydrží, ktoré bunky ho zdedia a aké riziko nesie.

> [!JADRO]
> **Integrujúci** (retro-, lentivírus): gén v chromozóme → dedia ho dcérske bunky → riziko vloženia pri onkogéne. **Neintegrujúci** (AAV, adenovírus, HSV-1): episóm → vydrží v nedeliacich sa bunkách. **Nevírusové:** plazmid, LNP, elektroporácia.

Vírusový vektor nesie namiesto génov na množenie terapeutický gén: bunku nakazí raz a ďalej sa nemnoží. Kapsida (bielkovinový plášť vírusu) či lipidový obal určia, do ktorých buniek vstúpi; neintegrujúci vektor ostane v jadre ako episóm, kruhová DNA mimo chromozómu.

### 54.3.1 Integrujúce: retrovírus a lentivírus

Retrovírusový vektor, γ-retrovírusový aj lentivírusový (lentivektor), prepíše svoju RNA na DNA a integráza ju vloží do chromozómu ako provírus ([→ 43.2](43_mobilna_dna#sec-43-2)); terapeutický gén potom dostane každá dcérska bunka. Preto sa hodí pre krvotvorné kmeňové bunky, ktoré sa delia celý život.

Miesto vloženia sa však nedá vopred určiť. Po liečbe X-SCID ([→ 49.9.1](49_imunogenetika#sub-49-9-1)) γ-retrovírusovými vektormi dostalo päť z 20 detí leukémiu dva a viac rokov po liečbe: vektor sa vložil pri protoonkogéne *LMO2* a zapol ho. Je to **inzerčná mutagenéza**, známa z retrovírusov, ktoré vyvolávajú nádor ([→ 45.3](45_onkogenne_virusy#sec-45-3)). Lentivírusové vektory odvodené od HIV sú menej genotoxické, vnesú gén aj do pokojných, nedeliacich sa kmeňových buniek, a preto γ-retrovírusové nahradili. Bez rizika nie sú: pri Lyfgenii (54.4.1) FDA varuje pred nádorom krvotvorby a žiada celoživotné sledovanie.

### 54.3.2 Neintegrujúce: AAV a adenovírus

**AAV** (adeno-asociovaný vírus) je vírus bez obalu s jednovláknovou DNA, ktorý nevyvoláva žiadnu známu chorobu. Vektor nemá vlastné gény *rep* a *cap* (na množenie a stavbu kapsidy) a ostáva ako **episóm**: v neurónoch, svaloch či sietnici, ktoré sa nedelia, vydrží roky, v deliacej sa bunke sa riedi do potomstva, až sa stratí. Použitie určujú tri vlastnosti v poradí krokov, na ktorých môže liečba zlyhať: vojde sa gén, trafí vektor orgán, prežije imunitu pacienta.

- **Kapacita** patrí k najmenším spomedzi vírusových vektorov, asi 4,7 kb (podľa zdroja 4,5–5 kb); obrovský gén *DMD* sa nevojde, preto sa vnáša skrátený mikrodystrofín.
- **Sérotyp** kapsidy určuje, kam vektor vstúpi (tropizmus): AAV9 do mozgu a miechy, AAV5 do pečene, AAV2 do sietnice.
- **Protilátky** po prirodzenej nákaze má podľa sérotypu a populácie asi 30–70 % dospelých a môžu vektor zneškodniť. Imunitná odpoveď po prvej dávke zabráni ďalšiemu podaniu, liečba je jednorazová.

Väčšina sérotypov sa zachytí v pečeni, preto je najčastejším nežiaducim účinkom jej poškodenie (vzostup pečeňových enzýmov).

**Adenovírus** (dvojvláknová DNA) neintegruje, no silno dráždi imunitu, vstupuje do mnohých typov buniek a gén v nich pracuje krátko. Roku 1999 zomrel 18-ročný účastník štúdie, ktorá ním vnášala gén do pečene pri čiastočnom deficite ornitíntranskarbamoylázy, a génová terapia sa na roky spomalila. Neintegruje ani **HSV-1** (herpes simplex vírus 1).

### 54.3.3 Nevírusové nosiče

Nevírusové nosiče, väčšinou plazmidy ([→ 50.7](50_hybridizacia_restrikcia#sec-50-7)) alebo RNA, prenesú gén menej účinne, ale bez obmedzení vírusov. Delia sa podľa toho, čo prekoná membránu:

- **fyzikálna sila** – vpich nahej DNA (najlepšie do kostrového svalu), génové delo so zlatými čiastočkami obalenými DNA, **elektroporácia**, ktorou sa dnes vnášajú editačné nástroje do krvotvorných buniek mimo tela;
- **lipid alebo polymér** – katiónové polyméry, katiónové **lipozómy** ([→ 5.2.2](05_biomembrany#sub-5-2-2)) a **lipidové nanočastice** (LNP) s ionizovateľným lipidom, ktoré nesú siRNA aj mRNA;
- **receptor** – nosič sa naviaže na receptor a vstúpi s ním receptorovou endocytózou ([→ 10.2](10_endocytoza_lyzozomy#sec-10-2)): LNP s apolipoproteínom E aj RNA s cukrom GalNAc tak vstúpia do hepatocytu.

| | Retro- a lentivírus {zel} | AAV {fial} | Adenovírus {ruz} | Nevírusové {tyrk} |
| --- | --- | --- | --- | --- |
| Gén v bunke | v chromozóme, dedia ho dcérske bunky | episóm, drží sa v nedeliacich sa bunkách | episóm, krátko | plazmid v jadre, RNA v cytoplazme |
| Slabina | inzerčná mutagenéza | malá kapacita, protilátky, pečeň | silná imunitná reakcia | slabší prenos |
| Použitie | krvotvorné bunky a T-lymfocyty ex vivo | oko, pečeň, sval, CNS in vivo | vakcíny | siRNA do pečene, mRNA vakcíny |

> [!KLINIKA]
> **Protilátky pred AAV.** Pred liečbou sa vyšetria protilátky proti sérotypu vektora: Roctavian (AAV5) je v USA schválený len pre dospelých bez nich.

> [!POCUT]
> Pravidlo „herpesvírus pre nervový systém, adenovírus pre pľúca, retrovírus pre kostnú dreň“ a percentá prenosu pri nádoroch mozgu, vstup vektora cez klatrín, odber drene sternálnou punkciou: v medzinárodných prameňoch som ich nenašiel.

## 54.4 Kde sa bunka upraví: ex vivo a in vivo
<!-- rozsah: 440 -->

Druhé rozhodnutie je, kde sa bunky upravia. Kritériom je, či sa dajú odobrať a vrátiť: krvotvorné bunky a lymfocyty áno, neuróny, hepatocyty či sietnica nie.

> [!JADRO]
> **Ex vivo** (nepriamy prenos): odobrať → upraviť v kultúre → vrátiť; krvotvorné bunky, T-lymfocyty. **In vivo** (priamy prenos): vektor do orgánu alebo krvi; oko, pečeň, CNS, sval, nádor.

> [!POZOR]
> **Ex vivo nie je in vitro.** In vitro = len v skúmavke. Ex vivo je celý postup: bunky sa upravia in vitro a vrátia do tela.

### 54.4.1 Ex vivo: krvotvorné bunky von a späť

Ex vivo je nepriamy prenos; krvotvorné kmeňové bunky sa odoberú z drene či z krvi:

```chain
odber CD34+ buniek → vnesenie génu **retro- alebo lentivírusovým vektorom** alebo editácia po **elektroporácii** → **myeloablatívna** chemoterapia uvoľní miesto v dreni → infúzia upravených buniek → **dreň tvorí krv s opraveným génom**
```

- **ADA-SCID** (deficit adenozíndeaminázy): v septembri 1990 sa začala prvá klinická skúška génovej terapie – retrovírus vnášal gén *ADA* do T-lymfocytov dvoch detí. Dnes Strimvelis (EÚ 2016) upravuje vlastné CD34+ bunky chorým bez vhodného príbuzného darcu drene.
- **Metachromatická leukodystrofia** (gén *ARSA*; Libmeldy, EÚ 2020) zmení priebeh, ak sa podá pred prvými príznakmi, preto sa skúša novorodenecký skríning ([→ 53.7.1](53_metody_prenatalna_dg#sub-53-7-1)).
- **β-talasémia** a **kosáčiková choroba** ([→ 37.4.1](37_hemoglobinopatie#sub-37-4-1), [→ 37.3.1](37_hemoglobinopatie#sub-37-3-1)): Zynteglo (FDA 2022) a Lyfgenia (FDA 2023) dopĺňajú lentivírusovým vektorom gén β-globínu. Casgevy (FDA 2023, EÚ 2024, od 12 rokov), prvý schválený liek s CRISPR/Cas9, rozstrihne erytroidný zosilňovač génu *BCL11A*. Bielkoviny BCL11A, ktorá tlmí gény γ, potom v erytroidných bunkách ubudne a tie znova tvoria **fetálny hemoglobín** (HbF) namiesto chýbajúceho HbA či kosáčikového HbS.

> [!POZOR]
> **Zynteglo nie je CRISPR.** Zynteglo a Lyfgenia gén **pridávajú**, Casgevy **upravuje** DNA a zapína iný gén.

> [!KLINIKA]
> **Vlastné bunky, ale nie bez chemoterapie.** Talasémiu závislú od transfúzií predtým vyliečila len transplantácia od zhodného darcu ([→ 49.8.3](49_imunogenetika#sub-49-8-3)); génová terapia je cesta bez darcu, vysokodávkovú chemoterapiu však nevynechá.

### 54.4.2 In vivo: vektor do orgánu alebo krvi

In vivo je priamy prenos: vektor sa podá lokálne do orgánu, alebo do žily. Schválené lieky nižšie vnášajú gén vektorom AAV, pri nádore močového mechúra adenovírusom.

- **Oko.** Luxturna (FDA 2017, EÚ 2018) vnáša gén *RPE65* pod sietnicu, každé oko v iný deň, pri autozómovo recesívnej degenerácii sietnice; najťažšou formou je Leberova vrodená amauróza. Pomôže, len kým v sietnici ostali živé bunky.
- **Nervy a sval.** Zolgensma (FDA 2019, EÚ 2020) nesie v AAV9 do žily gén *SMN1* pri spinálnej svalovej atrofii. Najviac pomôže pred 6. mesiacom: chorobu zastaví, no stratené motorické neuróny nevráti. Stojí asi 2,1 mil. USD, podáva sa raz. FDA varuje pred akútnym zlyhaním pečene; pečeňové testy sa sledujú pred podaním a mesiace po ňom. Elevidys nesie mikrodystrofín pri Duchennovej dystrofii ([→ 35.7.2](35_genove_mutacie#sub-35-7-2)); FDA ho ponechala len pre chodiacich pacientov s varovaním pred zlyhaním pečene, EMA odporučila registráciu zamietnuť, lebo štúdia po 12 mesiacoch neukázala účinok na pohyblivosť.
- **Pečeň.** Hepatocyty po jednej infúzii tvoria chýbajúci faktor zrážania ([→ 30.6.1](30_dedicnost_pohlavie#sub-30-6-1)): Roctavian faktor VIII pri hemofílii A (EÚ 2022, FDA 2023), Hemgenix faktor IX pri hemofílii B (FDA 2022, EÚ 2023). Krvácaní ubudne na roky.
- **Močový mechúr.** Nadofaragén firadenovek (Adstiladrin, FDA december 2022) je nemnožiaci sa adenovírus typu 5 s génom interferónu α-2b. Raz za štvrťrok sa vleje do močového mechúra pri nádore nereagujúcom na BCG.

## 54.5 RNA lieky: zásah bez zmeny DNA
<!-- rozsah: 270 -->

RNA liek nemení genóm, pôsobí na mRNA; keď sa liek rozloží, účinok odznie, preto sa podáva opakovane. Delí sa podľa toho, čo s mRNA urobí.

> [!JADRO]
> **siRNA** → RISC rozstrihne mRNA (patisiran, givosiran). **ASO** → RNáza H mRNA rozloží, alebo zakryté miesto zmení zostrih (nusinersen). **mRNA** → bunka podľa nej prechodne tvorí bielkovinu. DNA ostáva.

```fork
Rozložiť | **siRNA** – krátka dvojvláknová RNA vstúpi do komplexu RISC; jeho nukleáza Argonaut 2 rozstrihne mRNA s doplnkovým poradím ([→ 25.2](25_nekodujuce_rna#sec-25-2)).
Zakryť | **ASO** (antisense oligonukleotid) – jednovláknový úsek sa spáruje s mRNA; RNáza H ju potom rozloží, alebo ASO miesto len zakryje a zastaví preklad či zmení zostrih.
Pridať | **mRNA** – bunka podľa nej prechodne vyrába bielkovinu; do genómu sa nevloží.
```

**Patisiran** (FDA 2018) bol prvý schválený liek zo siRNA. V LNP s apolipoproteínom E vstúpi do hepatocytu a utlmí tvorbu transtyretínu pri dedičnej transtyretínovej amyloidóze s polyneuropatiou (hATTR). **Givosiran** nesie GalNAc a v pečeni umlčí gén *ALAS1*, čím zníži kyselinu aminolevulovú a porfobilinogén pri akútnej hepatálnej porfýrii ([→ 19.2.1](19_vonkajsie_prostredie#sub-19-2-1)). Podľa prehľadov z roku 2026 schválila FDA osem liekov zo siRNA: patisiran a sedem s GalNAc (fitusiran, givosiran, inclisiran, lumasiran, vutrisiran, nedosiran, plozasiran).

**Nusinersen** (USA 2016, prvá liečba spinálnej svalovej atrofie) je ASO, ktorý sa opakovane vstrekuje do likvoru. Takmer zhodný gén *SMN2* má v exóne 7 tichú zámenu, pre ktorú spliceozóm tento exón väčšinou vynechá ([→ 22.4.2](22_transkripcia#sub-22-4-2)). Nusinersen zakryje tlmič zostrihu ISS-N1 v intróne 7, exón ostane a pribudne funkčnej bielkoviny SMN. Zmenou zostrihu pomáhajú ASO aj pri ťažkej forme Duchennovej dystrofie.

ASO sa skúšali aj proti mRNA onkogénov, aby zastavili množenie nádorových buniek. ASO proti mRNA *MYC* brzdí delenie buniek v kultúre; **oblimersen**, ASO proti mRNA *BCL2* ([→ 44.2](44_onkogeny_supresory#sec-44-2)), sa ako prvý protinádorový ASO dostal do pokročilých klinických skúšok, no v skúške fázy III neuspel.

> [!POCUT]
> **„Metóda lepiacej pásky“** (zábrana množenia chorých buniek) – pod týmto názvom sme ju nenašli. Ak ide o zablokovanie mRNA, zodpovedá jej ASO, ktorý sa na mRNA naviaže a jej preklad zastaví.

**mRNA** slúži najmä vo vakcínach (54.6); skúša sa aj na náhradu bielkovín, liečbu nádorov a dopravu editačných nástrojov.

> [!KLINIKA]
> **SMA – tri spôsoby zásahu.** Zolgensma doplní *SMN1* raz (DNA), nusinersen opakovane mení zostrih *SMN2* (RNA), risdiplam – malá molekula, nie nukleová kyselina ani génová terapia – tiež mení zostrih *SMN2*. Čím skôr liečba začne, tým viac motorických neurónov zachráni.

## 54.6 Vakcíny: gén antigénu namiesto patogénu
<!-- rozsah: 300 -->

Vakcína má imunite ukázať antigén bez choroby. Genetická úprava to robí štyrmi spôsobmi, ktoré sa líšia tým, kde antigén vznikne: vo výrobnej bunke, alebo v bunke očkovaného podľa génu z vírusového vektora, podľa mRNA či podľa plazmidu (Obr. 54.2). Prvé tri sa používajú, DNA vakcína sa zatiaľ skúša.

> [!JADRO]
> **Rekombinantná:** kvasinka vyrobí antigén → vo vakcíne len bielkovina (HBsAg, VLP z L1). **Vektorová:** nemnožiaci sa adenovírus nesie gén antigénu. **mRNA v LNP:** antigén vyrobí bunka očkovaného, mRNA sa rozloží. **DNA:** gén antigénu na plazmide.

![Obr. 54.2 — Štyri genetické vakcíny podľa toho, kto vyrobí antigén. Všimni si, že okrem rekombinantnej je výrobňou vždy bunka očkovaného.](fig/fig-vakciny-antigen.svg)

**Rekombinantná podjednotková vakcína.** Gén povrchového antigénu vírusu hepatitídy B (HBsAg) sa vloží do kvasinky *Saccharomyces cerevisiae*, ktorá antigén vyrába. Pri HPV sa 360 kópií hlavného kapsidového proteínu L1 samo poskladá do **VLP** – prázdnej kapsidy bez DNA, ktorá chráni len proti typom HPV, ktorých L1 obsahuje. Geneticky upravená je výrobná kvasinka, nie vakcína.

**Vektorová vakcína.** Adenovírus, ktorý sa nemnoží, nesie gén antigénu; bunka očkovaného podľa neho antigén vyrobí a ukáže imunite. Proti COVID-19 to bol šimpanzí adenovírus ChAdOx1 a ľudský Ad26, oba s génom bielkoviny spike. Výnimkou je Ervebo proti ebole: vírus vezikulárnej stomatitídy s glykoproteínom vírusu Ebola, ktorý sa množiť môže.

**mRNA vakcína.** mRNA s kódom antigénu je zabalená do LNP a bunka podľa nej antigén prechodne vyrába. Prekážkou bolo, že mRNA pripravená in vitro bola nestála a dráždila dendritické bunky k zápalu. Upravené bázy zápal takmer odstránia (Karikó a Weissman, Nobelova cena 2023); Comirnaty a Spikevax obsahujú N1-metylpseudouridín. Individuálna mRNA vakcína podľa mutácií nádoru pacienta sa skúša pri adenokarcinóme pankreasu (autogén cevumeran, fáza I).

Výroba sa líši tým, kde zložka vakcíny vznikne.

| Výroba | Rekombinantná {zel} | Vektorová {fial} | mRNA {tyrk} |
| --- | --- | --- | --- |
| Čo sa vloží | gén HBsAg do kvasinky | gén antigénu do adenovírusu bez génu E1 | gén antigénu do plazmidu |
| Kde vznikne | kvasinka vyrobí antigén, bunky sa rozbijú | v bunkách HEK293, ktoré gén E1 dodajú | bez buniek: RNA polymeráza prepíše plazmid (in vitro transkripcia) |
| Čo ostane vo vakcíne | vyčistená bielkovina | vyčistený vektor | mRNA v LNP z ionizovateľného lipidu, fosfolipidu, cholesterolu a lipidu s polyetylénglykolom (PEG) |

**DNA vakcína** nesie gén antigénu na plazmide, ktorý sa vpraví do svalu, napríklad elektroporáciou; dvojvláknová DNA pritom sama pôsobí ako adjuvans.

> [!KLINIKA]
> **Očkovanie proti nádoru.** Rekombinantné vakcíny proti HBV a HPV bránia infekcii, z ktorej by mohol vzniknúť nádor pečene či krčka maternice ([→ 45.6](45_onkogenne_virusy#sec-45-6)).

> [!POCUT]
> Chrípková vakcína z bunky hmyzu nakazenej bakulovírusom; vakcína s dvoma adenovírusmi (Ad26 a Ad5); stiahnutie adenovírusových vakcín z trhu; trombóza s trombocytopéniou po nich (len jeden doklad); obchodné názvy Engerix-B, Gardasil 9, Cervarix, Flublok, Vaxzevria, Jcovden, Sputnik V; promótor T7 a fermentor pri výrobe.

## 54.7 Proti nádoru: vírus a lymfocyt
<!-- rozsah: 420 -->

Proti nádoru genetická úprava vyzbrojí dva nástroje, ktoré sa líšia tým, čo nádorovú bunku zabije: vírus, ktorý sa v nej rozmnoží, alebo T-lymfocyt, ktorý ju rozpozná novým receptorom. Poradie od vakcín (54.6) k lymfocytu sleduje, nakoľko zásah mení pacienta: vakcína jeho bunky trvalo nemení, vírus sa množí v nádore, lymfocyt je jeho upravená bunka. Hotové protilátky proti EGFR (cetuximab, panitumumab) génovou terapiou nie sú ([→ 52.6](52_fuzia_monoklonalne#sec-52-6)).

> [!JADRO]
> **Onkolytický vírus** sa množí v nádorovej bunke → lýza → nové virióny a antigény nádoru → imunita (T-VEC). **CAR-T:** vlastný T-lymfocyt + gén CAR → rozpozná CD19 či BCMA bez HLA → zabije; riziko CRS.

### 54.7.1 Onkolytický vírus: kruh, ktorý zastaví zdravá bunka

**Onkolytické vírusy** sa selektívne množia v nádorových bunkách a zabíjajú ich. Niektoré sú prirodzené, napríklad vírus newcastleskej choroby (NDV), iné geneticky upravené. **T-VEC** (talimogén laherparepvek) je HSV-1 bez génov *ICP34.5* a *ICP47* s vloženým génom **GM-CSF** (faktor stimulujúci kolónie granulocytov a makrofágov). Gén *ICP34.5* bráni nakazenej bunke vypnúť preklad. Vstrekuje sa do kožných, podkožných a uzlinových ložísk melanómu, ktoré sa nedajú odstrániť; FDA ho schválila 2015 ako prvý onkolytický vírus v USA. Trvalú odpoveď dosiahlo 16,3 % chorých oproti 2,1 % po samotnom GM-CSF. Skôr sa skúšal adenovírus ONYX-015, ktorý sa mal množiť len v bunke bez p53 ([→ 45.4.1](45_onkogenne_virusy#sub-45-4-1)).

Kruh sa poháňa sám (⟳, Obr. 54.3): vírus nakazí nádorovú bunku, namnoží sa, bunka praskne a nové virióny nakazia susedné nádorové bunky. Z rozpadnutých buniek sa uvoľnia antigény nádoru a GM-CSF privolá dendritické bunky, ktoré naučia T-lymfocyty napadnúť aj vzdialené ložiská.

![Obr. 54.3 — Onkolytický vírus ako kruh. Všimni si bod zvratu vpravo: v zdravej bunke sa upravený vírus nemnoží.](fig/fig-kruh-onkolyza.svg)

**Bod zvratu =** zdravá bunka: vypne preklad, takže vírus bez *ICP34.5* sa v nej nerozmnoží a kruh sa skončí. Keby sa množil aj v nej, z liečby by bola infekcia.

### 54.7.2 CAR-T: lymfocyt s novým receptorom

CAR-T je bunková imunoterapia. **CAR** (chimérický antigénový receptor) je umelý receptor poskladaný z častí rôznych molekúl (Obr. 54.4): navonok **scFv** – jednoreťazcový variabilný fragment protilátky, ktorý viaže antigén ([→ 49.2](49_imunogenetika#sec-49-2)); pánt a transmembránová časť (napríklad z CD8); vnútri kostimulačná doména a signálna doména CD3ζ z receptora T-lymfocytu ([→ 49.6](49_imunogenetika#sec-49-6)). Antigén rozpozná priamo, bez HLA. Generácie sa líšia tým, čo bunke pridajú: prvá nemá kostimulačnú doménu, druhá jednu (CD28 alebo 4-1BB, ako schválené lieky), tretia dve; štvrtá („pancierovaná“) navyše vylučuje prozápalové molekuly.

![Obr. 54.4 — Stavba CAR v membráne T-lymfocytu. Všimni si, že časť nad membránou pochádza z protilátky a časť pod ňou z receptora T-lymfocytu.](fig/fig-car-stavba.svg)

```chain
leukaferéza (odber T-lymfocytov) → **lentivírusový vektor** vnesie gén CAR, bunky sa namnožia → **lymfodeplécia** fludarabínom a cyklofosfamidom → infúzia → **CAR-T bunka nájde antigén a nádorovú bunku zabije**
```

Ciele: **CD19** na B-bunkách – akútna lymfoblastová leukémia z B-prekurzorov do 25 rokov (refraktérna či v druhom a ďalšom relapse) a veľkobunkový B-lymfóm (tisagenlecleucel, Kymriah, so 4-1BB; axikabtagén ciloleucel s CD28); **BCMA** (antigén dozrievania B-buniek) pri mnohopočetnom myelóme (idekabtagén vikleucel, ciltakabtagén autoleucel).

> [!KLINIKA]
> **Po infúzii CAR-T.** Aktivované bunky uvoľnia cytokíny: hrozí **syndróm uvoľnenia cytokínov** (CRS) a neurotoxicita (ICANS), stupňujú sa podľa konsenzu ASTCT. Kľúčovým mediátorom CRS je IL-6, preto sa CRS lieči tocilizumabom (antagonista IL-6), neurotoxicita najmä kortikosteroidmi (dexametazón). FDA požaduje pri všetkých CAR-T liekoch varovanie pred T-bunkovými malignitami vrátane lymfómov nesúcich CAR.

> [!POCUT]
> Gén CAR vnesený transpozónom (Sleeping Beauty) namiesto vírusu; CAR-T pri folikulovom a plášťovom lymfóme a obchodné názvy Yescarta, Tecartus, Abecma, Carvykti; onkolytický reovírus, enterovírus a vírus osýpok. Doklad som nenašiel.

## 54.8 Plod: liečba pred narodením
<!-- rozsah: 260 -->

Liečba plodu (fetálna terapia) sa delí podľa toho, ako sa k nemu dostane: liekom cez placentu (konzervatívna liečba), priamym zásahom do plodu (transfúzia, chirurgická operácia), alebo génom či enzýmom (zatiaľ len v pokusoch a skúškach). Vždy predpokladá presnú prenatálnu diagnózu: ultrazvuk (nuchálna translucencia, nosová kosť), DNA placenty v krvi matky či odber buniek plodu ([→ 53.4.1](53_metody_prenatalna_dg#sub-53-4-1), [→ 53.5](53_metody_prenatalna_dg#sec-53-5)).

> [!JADRO]
> **Cez placentu:** liek matke (digoxín, flekainid pri tachykardii plodu). **Priamo:** transfúzia do plodu, operácia (myelomeningokéla, bránicová hernia). **Génom alebo enzýmom:** in utero len predklinicky či v skúške.

- **Cez placentu.** Liek podaný matke prejde k plodu. Pri tachykardii plodu bol prvou voľbou digoxín, sám však v jednom súbore previedol na normálny rytmus len 32 % plodov; flekainid prechádza placentou lepšie a pri hydrope plodu (opuchu plodu pri zlyhávaní srdca) častejšie obnoví rytmus.
- **Priamo do plodu.** Výraznú anémiu plodu pri aloimunizácii RhD (protilátky matky proti RhD-pozitívnym krvinkám plodu) lieči **intrauterinná transfúzia**; zákrok je invazívny a riziko straty plodu je najvyššie pred 20. týždňom. Operácia **myelomeningokély** (rázštepu chrbtice s vyhrezenou miechou) pred 26. týždňom znížila podiel detí, ktoré zomreli alebo potrebovali skrat mozgovomiechového moku (68 % oproti 98 %), a zlepšila motoriku v 30 mesiacoch – za cenu predčasného pôrodu okolo 34. týždňa a rizika pre maternicu. Pri ťažkej **vrodenej bránicovej hernii** pľúca nedorastú (hypoplázia); balónik dočasne uzavrie priedušnicu plodu (FETO) a podporí ich rast – prežilo 40 % detí oproti 15 % bez zákroku. Pri stredne ťažkej forme FETO prežitie významne nezlepšil.
- **Génom alebo enzýmom.** Génová terapia in utero napravila na dlho metabolizmus pokusných zvierat; úprava CRISPR v plode je len v predklinickom výskume. V klinickej skúške je podávanie enzýmu plodu pri infantilnej Pompeho chorobe ([→ 10.8](10_endocytoza_lyzozomy#sec-10-8)).

> [!POZOR]
> **HbF nie je fetálna terapia.** Casgevy zapína fetálny hemoglobín po narodení, v bunkách upravených ex vivo (54.4.1). „Fetálny“ tu opisuje hemoglobín, nie pacienta.

> [!KLINIKA]
> **Dvaja pacienti.** Riziko operácie plodu nesie aj matka, hoci sama z nej prospech nemá; zákrok sa preto volí len tam, kde prínos pre dieťa riziko prevýši.

> [!POCUT]
> Železo matke ako liečba plodu: doložené som našiel len to, že placenta plodu dodáva železo aj od chudokrvnej matky; anémiu plodu lieči transfúzia.

## 54.9 Súhrn a rýchle rozlíšenie
<!-- rozsah: 90 -->

Súhrn sleduje mapu z 54.1.

| Zásah | Čo sa vnáša | Kam a ako | Trvanie | Príklad |
| --- | --- | --- | --- | --- |
| doplnenie génu ex vivo | gén v retro- či lentivektore | krvotvorné bunky, späť infúziou | celoživotne, gén v chromozóme | Strimvelis, Zynteglo |
| doplnenie génu in vivo | gén v AAV | oko, pečeň, nervy | roky v nedeliacich sa bunkách | Luxturna, Zolgensma |
| editácia | CRISPR/Cas9 | krvotvorné bunky ex vivo | celoživotne | Casgevy |
| RNA liek | siRNA, ASO | pečeň, likvor | kým sa nerozloží, opakovať | patisiran, nusinersen |
| vakcína | antigén, jeho gén alebo mRNA | bunka očkovaného či výrobná kvasinka | antigén prechodne | HBV, ChAdOx1, Comirnaty |
| proti nádoru | upravený vírus, CAR-T bunky | ložisko, krv | kým sa množia | T-VEC, Kymriah |

## 54.10 Otázky na zopakovanie

```quiz
? Prečo γ-retrovírusový vektor pri X-SCID mohol vyvolať leukémiu, kým AAV také riziko takmer nemá?
= Retrovírus vloží gén do chromozómu na nepredvídateľné miesto; pri *LMO2* vložený vektor tento protoonkogén zapol a z bunky vyrástol leukemický klon. AAV ostáva ako episóm mimo chromozómu. [→ 54.3.1](#sub-54-3-1), [→ 45.3](45_onkogenne_virusy#sec-45-3)
? Prečo sa AAV vektor podáva len raz a prečo sa pred liečbou vyšetrujú protilátky?
= Kapsidu rozpozná imunita: protilátky z prirodzenej nákazy (30–70 % dospelých) vektor zneškodnia a po prvej dávke vznikne odpoveď, ktorá ďalšiu dávku nedovolí. [→ 54.3.2](#sub-54-3-2)
? Prečo doplnenie funkčného génu nepomôže pri osteogenesis imperfecta so zámenou glycínu v kolagéne?
= Zmenený reťazec pokazí aj normálny v trojzávitnici (dominantne negatívny účinok); pridaná normálna kópia chybnú bielkovinu neodstráni. Treba ju utlmiť alebo gén upraviť. [→ 54.2](#sec-54-2), [→ 35.7.1](35_genove_mutacie#sub-35-7-1)
? Prečo Zolgensma pomôže najviac pred 6. mesiacom a prečo vydrží roky, hoci vektor neintegruje?
= Motorické neuróny, ktoré už zanikli, gén nevráti; tie, ktoré žijú, sa nedelia, takže episóm sa v nich neriedi. [→ 54.4.2](#sub-54-4-2), [→ 54.3.2](#sub-54-3-2)
? Prečo sa nusinersen podáva opakovane, kým Zolgensma raz?
= Nusinersen je ASO, mení zostrih mRNA *SMN2*; keď sa rozloží, účinok odznie. Zolgensma vnesie gén *SMN1*, ktorý v nedeliacich sa neurónoch ostáva. [→ 54.5](#sec-54-5)
? Prípad: 14-ročný chlapec s kosáčikovou chorobou má opakované vazookluzívne krízy a nemá HLA-zhodného súrodenca. Čo mu ponúka génová terapia a čo ho pri nej čaká?
= Ex vivo úpravu vlastných krvotvorných buniek: doplnenie génu β-globínu lentivektorom, alebo editáciu zosilňovača *BCL11A*, ktorá zapne HbF (Casgevy od 12 rokov). Darcu netreba, myeloablatívnu chemoterapiu áno. [→ 54.4.1](#sub-54-4-1), [→ 49.8.3](49_imunogenetika#sub-49-8-3)
? Prečo onkolytický vírus nezničí zdravé tkanivo a načo T-VEC nesie gén GM-CSF?
= Upravený vírus sa množí len v nádorových bunkách, v zdravej sa kruh zastaví. GM-CSF privolá dendritické bunky k antigénom z rozpadnutých buniek, a tak imunita napadne aj vzdialené ložiská. [→ 54.7.1](#sub-54-7-1)
@ fig-kruh-onkolyza
? Prečo CAR-T bunka rozpozná nádorovú bunku aj vtedy, keď nádor neukazuje antigén na HLA, a prečo sa CRS lieči blokádou IL-6?
= Antigén viaže scFv z protilátky priamo na povrchu bunky, bez HLA. Aktivované bunky uvoľnia cytokíny a IL-6 je kľúčovým mediátorom zápalu, preto pomôže tocilizumab. [→ 54.7.2](#sub-54-7-2), [→ 49.2](49_imunogenetika#sec-49-2)
@ fig-car-stavba
```

## 54.11 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Noebels JL a kol. (ed.): *Jasper's Basic Mechanisms of the Epilepsies*, 5. vyd., New York: Oxford University Press, 2024 – kap. 76 Gene Therapy for Epilepsy (vybrané odseky o stratégiách a vektoroch). [NBK609899](https://www.ncbi.nlm.nih.gov/books/NBK609899/)
- *Madame Curie Bioscience Database*, Austin (TX): Landes Bioscience, 2000 – Immunogene Therapy with Nonviral Vectors. [NBK6462](https://www.ncbi.nlm.nih.gov/books/NBK6462/)
- Chabannon C, Bonini C: Structure of and Signalling Through Chimeric Antigen Receptor. In: *The EBMT/EHA CAR-T Cell Handbook*, Cham: Springer, 2022 (abstrakt). [PMID 36122078](https://pubmed.ncbi.nlm.nih.gov/36122078/)

**Databázy, odporúčania a prehľady**

- NHGRI: [Talking Glossary – Gene Therapy](https://www.genome.gov/genetics-glossary/Gene-Therapy); MedlinePlus Genetics: [What is gene therapy?](https://medlineplus.gov/genetics/understanding/therapy/genetherapy/)
- Kohn DB, Chen YY, Spencer MJ: Successes and challenges in clinical gene therapy. *Gene Ther* 2023;30:738–746. [PMC10678346](https://pmc.ncbi.nlm.nih.gov/articles/PMC10678346/)
- GeneReviews (NCBI Bookshelf): [Spinal Muscular Atrophy (NBK1352)](https://www.ncbi.nlm.nih.gov/books/NBK1352/); [RPE65-Related Retinal Degeneration (NBK549574)](https://www.ncbi.nlm.nih.gov/books/NBK549574/); [Phenylalanine Hydroxylase Deficiency (NBK1504)](https://www.ncbi.nlm.nih.gov/books/NBK1504/)
- StatPearls (NCBI Bookshelf): [Small Interfering RNA (siRNA) Therapy (NBK580472)](https://www.ncbi.nlm.nih.gov/books/NBK580472/); [Treatment of Cutaneous Malignancies, 2025 (NBK614161)](https://www.ncbi.nlm.nih.gov/books/NBK614161/)
- CDA-AMC: Exagamglogene autotemcel (Casgevy), 2025. [NBK616630](https://www.ncbi.nlm.nih.gov/books/NBK616630/)
- EMA, verejné hodnotiace správy (EPAR): [Strimvelis](https://www.ema.europa.eu/en/medicines/human/EPAR/strimvelis); [Libmeldy](https://www.ema.europa.eu/en/medicines/human/EPAR/libmeldy); [Casgevy](https://www.ema.europa.eu/en/medicines/human/EPAR/casgevy); [Luxturna](https://www.ema.europa.eu/en/medicines/human/EPAR/luxturna); [Zolgensma](https://www.ema.europa.eu/en/medicines/human/EPAR/zolgensma); [Elevidys](https://www.ema.europa.eu/en/medicines/human/EPAR/elevidys); [Roctavian](https://www.ema.europa.eu/en/medicines/human/EPAR/roctavian); [Hemgenix](https://www.ema.europa.eu/en/medicines/human/EPAR/hemgenix)
- FDA: [Casgevy a Lyfgenia, 2023](https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease); [Zynteglo](https://www.fda.gov/vaccines-blood-biologics/zynteglo); [Luxturna](https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/luxturna); [Zolgensma, 2019](https://www.fda.gov/news-events/press-announcements/fda-approves-innovative-gene-therapy-treat-pediatric-patients-spinal-muscular-atrophy-rare-disease); [Elevidys](https://www.fda.gov/vaccines-blood-biologics/tissue-tissue-products/elevidys); [Roctavian, 2023](https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapy-adults-severe-hemophilia); [Hemgenix](https://www.fda.gov/vaccines-blood-biologics/vaccines/hemgenix); [Imlygic](https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/imlygic-talimogene-laherparepvec); [Kymriah](https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/kymriah-tisagenlecleucel)
- Nobelova cena za fyziológiu alebo medicínu 2023 – [tlačová správa](https://www.nobelprize.org/prizes/medicine/2023/press-release/)
- Stratégie, zárodočná línia a fetálny hemoglobín (abstrakty): Wu a kol.: *Biomark Res* 2024;12:99, [PMID 39232780](https://pubmed.ncbi.nlm.nih.gov/39232780/); Nayerossadat N a kol.: *Adv Biomed Res* 2012;1:27, [PMID 23210086](https://pubmed.ncbi.nlm.nih.gov/23210086/); Smith KR: *Arch Med Res* 2003;34:247, [PMID 12957520](https://pubmed.ncbi.nlm.nih.gov/12957520/); Tang, Xu: *Mol Cell Biochem* 2020;474:73, [PMID 32696132](https://pubmed.ncbi.nlm.nih.gov/32696132/); Massih a kol.: *Prenat Diagn* 2026, [PMID 43066560](https://pubmed.ncbi.nlm.nih.gov/43066560/); Liu N a kol.: *Cell* 2018;173:430, [PMID 29606353](https://pubmed.ncbi.nlm.nih.gov/29606353/); Métais a kol.: *Blood Adv* 2019;3:3379, [PMID 31698466](https://pubmed.ncbi.nlm.nih.gov/31698466/); Alotaibi a kol.: *Int J Mol Sci* 2026;27:1203, [PMID 41683631](https://pubmed.ncbi.nlm.nih.gov/41683631/); Alvarez-Ortega a kol.: *J Hematol* 2026;15:225, [PMID 43042442](https://pubmed.ncbi.nlm.nih.gov/43042442/); Dai a kol.: *Am J Hematol* 2017;92:1177, [PMID 28776729](https://pubmed.ncbi.nlm.nih.gov/28776729/); Molokie a kol.: *Semin Hematol* 2021;58:10, [PMID 33509438](https://pubmed.ncbi.nlm.nih.gov/33509438/); Wen a kol.: *iScience* 2026;29:117519, [PMID 42774508](https://pubmed.ncbi.nlm.nih.gov/42774508/)
- Vektory a ich riziká (abstrakty): Williams, Baum: *Science* 2003;302:400, [PMID 14563994](https://pubmed.ncbi.nlm.nih.gov/14563994/); Yamada a kol.: *Retrovirology* 2009;6:79, [PMID 19725963](https://pubmed.ncbi.nlm.nih.gov/19725963/); Treanor a kol.: *Blood* 2011;117:5453, [PMID 21427293](https://pubmed.ncbi.nlm.nih.gov/21427293/); Mostoslavsky: *Methods Mol Biol* 2021;2185:299, [PMID 33165856](https://pubmed.ncbi.nlm.nih.gov/33165856/); Muravyeva, Smirnikhina: *Int J Mol Sci* 2024;25:12461, [PMID 39596526](https://pubmed.ncbi.nlm.nih.gov/39596526/); Thacker a kol.: *Expert Rev Vaccines* 2009;8:761, [PMID 19485756](https://pubmed.ncbi.nlm.nih.gov/19485756/); *Science* 2000;290:2225, [PMID 11188706](https://pubmed.ncbi.nlm.nih.gov/11188706/); Yang a kol.: *Biotechnol Lett* 2026;48:27, [PMID 41621039](https://pubmed.ncbi.nlm.nih.gov/41621039/); Sánchez-Gutierrez a kol.: *Front Med* 2026;13:1925844, [PMID 42840478](https://pubmed.ncbi.nlm.nih.gov/42840478/); Zahedipour a kol.: *Curr Res Transl Med* 2025;73:103545, [PMID 41075357](https://pubmed.ncbi.nlm.nih.gov/41075357/); van der Loo a kol.: *Gene Ther* 2012;19:872, [PMID 22551777](https://pubmed.ncbi.nlm.nih.gov/22551777/); Rans, England: *Ann Allergy Asthma Immunol* 2009, [PMID 19492655](https://pubmed.ncbi.nlm.nih.gov/19492655/); Arumugam a kol.: *Mol Ther* 2007;15:1863, [PMID 17622240](https://pubmed.ncbi.nlm.nih.gov/17622240/); Bouquet a kol.: *Gene Ther* 2026, [PMID 42901945](https://pubmed.ncbi.nlm.nih.gov/42901945/); Parra a kol.: *Gene Ther* 2026;33:156, [PMID 41820593](https://pubmed.ncbi.nlm.nih.gov/41820593/)
- Ex vivo a in vivo (abstrakty): Blaese a kol.: *Science* 1995;270:475, [PMID 7570001](https://pubmed.ncbi.nlm.nih.gov/7570001/); High KA: *Trans Am Clin Climatol Assoc* 2009;120:331, [PMID 19768188](https://pubmed.ncbi.nlm.nih.gov/19768188/); Kohn DB: *Curr Opin Biotechnol* 2019;60:39, [PMID 30599357](https://pubmed.ncbi.nlm.nih.gov/30599357/); Onodera a kol.: *Blood* 1998;91:30, [PMID 9414266](https://pubmed.ncbi.nlm.nih.gov/9414266/); Hoggatt J: *Cell* 2016;166:263, [PMID 27419862](https://pubmed.ncbi.nlm.nih.gov/27419862/); Laugwitz L a kol.: *Orphanet J Rare Dis* 2026;21:345, [PMID 42834411](https://pubmed.ncbi.nlm.nih.gov/42834411/); Papaioannou I a kol.: *Int J Exp Pathol* 2023;104:154, [PMID 37177842](https://pubmed.ncbi.nlm.nih.gov/37177842/); Locatelli F a kol.: *Nat Med* 2026, [PMID 43187780](https://pubmed.ncbi.nlm.nih.gov/43187780/); Maguire AM a kol.: *Ophthalmology* 2021;128:1460, [PMID 33798654](https://pubmed.ncbi.nlm.nih.gov/33798654/); Garrison LP a kol.: *J Manag Care Spec Pharm* 2021;27:674, [PMID 33908277](https://pubmed.ncbi.nlm.nih.gov/33908277/); Mendell JR a kol.: *Neurol Ther* 2026;15:3757, [PMID 42944976](https://pubmed.ncbi.nlm.nih.gov/42944976/); Leavitt AD a kol.: *Res Pract Thromb Haemost* 2026;10:103416, [PMID 42064204](https://pubmed.ncbi.nlm.nih.gov/42064204/); Raheja P a kol.: *Res Pract Thromb Haemost* 2026;10:103321, [PMID 41624239](https://pubmed.ncbi.nlm.nih.gov/41624239/); Inoue K a kol.: *Int J Urol* 2026;33:e70745, [PMID 43155453](https://pubmed.ncbi.nlm.nih.gov/43155453/); Pinton: *Cancers* 2025;17:3631, [PMID 41300998](https://pubmed.ncbi.nlm.nih.gov/41300998/); Steinmetz a kol.: *Expert Opin Biol Ther* 2025;25:149, [PMID 39779686](https://pubmed.ncbi.nlm.nih.gov/39779686/); Mitra a kol.: *Eur Urol* 2022;81:223, [PMID 34933753](https://pubmed.ncbi.nlm.nih.gov/34933753/)
- RNA lieky (abstrakty): Aartsma-Rus a kol.: *Mol Ther* 2009;17:548, [PMID 18813282](https://pubmed.ncbi.nlm.nih.gov/18813282/); Kuroda, Yokota: *Biomolecules* 2026;16:794, [PMID 42352260](https://pubmed.ncbi.nlm.nih.gov/42352260/); Miralles a kol.: *Cell Death Dis* 2026;17:869, [PMID 42443163](https://pubmed.ncbi.nlm.nih.gov/42443163/); Singh a kol.: *RNA Biol* 2026;23:1, [PMID 42149739](https://pubmed.ncbi.nlm.nih.gov/42149739/); Matesanz, Finkel: *J Neuromuscul Dis* 2026;13:190, [PMID 41137787](https://pubmed.ncbi.nlm.nih.gov/41137787/); Mercuri a kol.: *Nat Rev Neurol* 2026;22:549, [PMID 42310398](https://pubmed.ncbi.nlm.nih.gov/42310398/); Jiang a kol.: *Chin Med J* 2026;139:1633, [PMID 42036903](https://pubmed.ncbi.nlm.nih.gov/42036903/); An: *J Clin Pharmacol* 2024;64:45, [PMID 37589246](https://pubmed.ncbi.nlm.nih.gov/37589246/); Xiao B a kol.: *Mol Ther Nucleic Acids* 2025;36:102437, [PMID 39897581](https://pubmed.ncbi.nlm.nih.gov/39897581/); Li Z a kol.: *Nucleic Acid Ther* 2026;36:23, [PMID 41274662](https://pubmed.ncbi.nlm.nih.gov/41274662/); Chen a kol.: *Theranostics* 2027;17:199, [PMID 43106763](https://pubmed.ncbi.nlm.nih.gov/43106763/); Yanhui a kol.: *Nanomedicine* 2026;21:2861, [PMID 42852493](https://pubmed.ncbi.nlm.nih.gov/42852493/); Fazoli a kol.: *Drugs Context* 2024, [PMID 39188988](https://pubmed.ncbi.nlm.nih.gov/39188988/); Fan a kol.: *Mol Ther Nucleic Acids* 2026;37:102936, [PMID 42112102](https://pubmed.ncbi.nlm.nih.gov/42112102/); Ousey a kol.: *J Clin Pharmacol* 2026, [PMID 42003054](https://pubmed.ncbi.nlm.nih.gov/42003054/); Stauffer a kol.: *Mol Genet Metab* 2026;149:110279, [PMID 42804985](https://pubmed.ncbi.nlm.nih.gov/42804985/)
- Vakcíny (abstrakty): Adoga a kol.: *J Infect Dev Ctries* 2010, [PMID 21252452](https://pubmed.ncbi.nlm.nih.gov/21252452/); Hadiji-Abbes a kol.: *Protein Expr Purif* 2025, [PMID 40588194](https://pubmed.ncbi.nlm.nih.gov/40588194/); Yang a kol.: *Virol J* 2026, [PMID 41629999](https://pubmed.ncbi.nlm.nih.gov/41629999/); Schiller a kol.: *Lancet Microbe* 2026, [PMID 42140214](https://pubmed.ncbi.nlm.nih.gov/42140214/); Bettina a kol.: *Vaccine* 2026, [PMID 42155243](https://pubmed.ncbi.nlm.nih.gov/42155243/); Kim a kol.: *Biosens Bioelectron* 2022, [PMID 35151942](https://pubmed.ncbi.nlm.nih.gov/35151942/); Schmidt a kol.: *Infection* 2023, [PMID 37067754](https://pubmed.ncbi.nlm.nih.gov/37067754/); van der Neut Kolfschoten a kol.: *J Thromb Haemost* 2024, [PMID 38159648](https://pubmed.ncbi.nlm.nih.gov/38159648/); Cross a kol.: *Nat Commun* 2020, [PMID 32719371](https://pubmed.ncbi.nlm.nih.gov/32719371/); Azizi a kol.: *Vaccines* 2023, [PMID 37243081](https://pubmed.ncbi.nlm.nih.gov/37243081/); Pardi, Weissman: *Methods Mol Biol* 2017, [PMID 27987145](https://pubmed.ncbi.nlm.nih.gov/27987145/); Inagaki: *J Dev Biol* 2023, [PMID 38535481](https://pubmed.ncbi.nlm.nih.gov/38535481/); Naderi Sohi a kol.: *Vaccines* 2021, [PMID 34579244](https://pubmed.ncbi.nlm.nih.gov/34579244/); Lim a kol.: *Pharmaceutics* 2020, [PMID 31906277](https://pubmed.ncbi.nlm.nih.gov/31906277/); Coban a kol.: *Curr Gene Ther* 2011, [PMID 22023477](https://pubmed.ncbi.nlm.nih.gov/22023477/); de Lima a kol.: *Vaccines* 2023 (názov), [PMID 38140266](https://pubmed.ncbi.nlm.nih.gov/38140266/); Hadiji-Abbes a kol.: *J Virol Methods* 2013;187:132, [PMID 23059550](https://pubmed.ncbi.nlm.nih.gov/23059550/); Elahi a kol.: *Viruses* 2023;15:2152, [PMID 38005830](https://pubmed.ncbi.nlm.nih.gov/38005830/); Nie a kol.: *J Pharm Sci* 2024;113:1168, [PMID 38447668](https://pubmed.ncbi.nlm.nih.gov/38447668/); Kaiser a kol.: *Vaccine* 2025;55:127022, [PMID 40120438](https://pubmed.ncbi.nlm.nih.gov/40120438/); Chen SP a kol.: *ACS Bio Med Chem Au* 2025;5:154, [PMID 39990935](https://pubmed.ncbi.nlm.nih.gov/39990935/); Luo a kol.: *Vaccines* 2026;14:918, [PMID 43083748](https://pubmed.ncbi.nlm.nih.gov/43083748/); Demircan a kol.: *Int J Mol Sci* 2026;27:8163, [PMID 42794593](https://pubmed.ncbi.nlm.nih.gov/42794593/)
- Onkolytické vírusy a CAR-T (abstrakty): Tan, Yap: *Anticancer Agents Med Chem* 2026, [PMID 40329730](https://pubmed.ncbi.nlm.nih.gov/40329730/); Zheng a kol.: *Vaccines* 2025, [PMID 40872965](https://pubmed.ncbi.nlm.nih.gov/40872965/); Harrington a kol.: *Onco Targets Ther* 2016, [PMID 27895500](https://pubmed.ncbi.nlm.nih.gov/27895500/); Schirrmacher: *Expert Opin Biol Ther* 2015, [PMID 26436571](https://pubmed.ncbi.nlm.nih.gov/26436571/); Muthuvel a kol.: *Front Immunol* 2025, [PMID 40416968](https://pubmed.ncbi.nlm.nih.gov/40416968/); Yu a kol.: *J Immunother Cancer* 2025, [PMID 40730421](https://pubmed.ncbi.nlm.nih.gov/40730421/); Machado a kol.: *Bioengineered* 2023, [PMID 37978838](https://pubmed.ncbi.nlm.nih.gov/37978838/); George a kol.: *BMJ Open* 2020, [PMID 32041862](https://pubmed.ncbi.nlm.nih.gov/32041862/); Ben Valid, Shouval: *Curr Opin Oncol* 2025, [PMID 41029962](https://pubmed.ncbi.nlm.nih.gov/41029962/); Herrera a kol.: *Nat Commun* 2026, [PMID 42901918](https://pubmed.ncbi.nlm.nih.gov/42901918/); Quagliariello a kol.: *JACC CardioOncol* 2026, [PMID 43196484](https://pubmed.ncbi.nlm.nih.gov/43196484/); Parizat a kol.: *Cytotherapy* 2026, [PMID 42854614](https://pubmed.ncbi.nlm.nih.gov/42854614/); Gomez-Llobell a kol.: *Transplant Cell Ther* 2026, [PMID 42178058](https://pubmed.ncbi.nlm.nih.gov/42178058/); Farid a kol.: *J Hematol Oncol* 2026, [PMID 43035762](https://pubmed.ncbi.nlm.nih.gov/43035762/); Peroni a kol.: *Crit Rev Oncol Hematol* 2026, [PMID 43057499](https://pubmed.ncbi.nlm.nih.gov/43057499/); Zhou a kol.: *Cancer Lett* 2024, [PMID 38925363](https://pubmed.ncbi.nlm.nih.gov/38925363/); Bouziana, Bouzianas: *Int J Mol Sci* 2024, [PMID 39273462](https://pubmed.ncbi.nlm.nih.gov/39273462/); Lussignol a kol.: *J Virol* 2013;87:859, [PMID 23115300](https://pubmed.ncbi.nlm.nih.gov/23115300/); Zhang a kol.: *FEBS Lett* 2008;582:171, [PMID 18068675](https://pubmed.ncbi.nlm.nih.gov/18068675/); Li Y a kol.: *J Biol Chem* 2011;286:24785, [PMID 21622569](https://pubmed.ncbi.nlm.nih.gov/21622569/); Shen a kol.: *Melanoma Res* 2025;35:60, [PMID 39787519](https://pubmed.ncbi.nlm.nih.gov/39787519/); Keane a kol.: *Mol Ther* 2026;34:2189, [PMID 41520177](https://pubmed.ncbi.nlm.nih.gov/41520177/); Liu W a kol.: *Front Immunol* 2024;15:1433075, [PMID 39290710](https://pubmed.ncbi.nlm.nih.gov/39290710/); Frigault a kol.: *Transplant Cell Ther* 2026;32:1560, [PMID 42537846](https://pubmed.ncbi.nlm.nih.gov/42537846/)
- Fetálna liečba (abstrakty): Smeets RMA a kol.: *Heart Rhythm* 2025;22:3020, [PMID 40412599](https://pubmed.ncbi.nlm.nih.gov/40412599/); Papaioannou E a kol.: *Cureus* 2026, [PMID 42997248](https://pubmed.ncbi.nlm.nih.gov/42997248/); Santhakumar S a kol.: *Blood Cells Mol Dis* 2023;99:102727, [PMID 36725474](https://pubmed.ncbi.nlm.nih.gov/36725474/); Valentini B a kol.: *Pregnancy* 2025, [PMID 42597218](https://pubmed.ncbi.nlm.nih.gov/42597218/); Aykut S a kol.: *J Clin Med* 2026, [PMID 42739828](https://pubmed.ncbi.nlm.nih.gov/42739828/); Adzick NS a kol.: *N Engl J Med* 2011;364:993, [PMID 21306277](https://pubmed.ncbi.nlm.nih.gov/21306277/); de Oliveira Manduca Palmiero H: *Childs Nerv Syst* 2025, [PMID 41342964](https://pubmed.ncbi.nlm.nih.gov/41342964/); Reynolds E a kol.: *Semin Pediatr Surg* 2026, [PMID 42580958](https://pubmed.ncbi.nlm.nih.gov/42580958/); Van der Veeken L a kol.: *Gynecol Surg* 2018;15:9, [PMID 29770109](https://pubmed.ncbi.nlm.nih.gov/29770109/); Deprest JA a kol.: *N Engl J Med* 2021;385:107 a 385:119, [PMID 34106556](https://pubmed.ncbi.nlm.nih.gov/34106556/), [PMID 34106555](https://pubmed.ncbi.nlm.nih.gov/34106555/); Choi HJ a kol.: *Neoreviews* 2025, [PMID 41319976](https://pubmed.ncbi.nlm.nih.gov/41319976/); Colella P: *Mol Diagn Ther* 2024;28:703, [PMID 39134822](https://pubmed.ncbi.nlm.nih.gov/39134822/); Masiarz A a kol.: *Med Sci Monit* 2026, [PMID 42743100](https://pubmed.ncbi.nlm.nih.gov/42743100/); Oczkowska W a kol.: *Int J Mol Sci* 2026, [PMID 43092009](https://pubmed.ncbi.nlm.nih.gov/43092009/); Cudjoe E a kol.: *Clin Ther* 2026, [PMID 42225517](https://pubmed.ncbi.nlm.nih.gov/42225517/)
- Antisense proti onkogénom (abstrakty): Advani PP a kol., *Expert Opin Drug Metab Toxicol* 2011;7:765 [PMID 21521129](https://pubmed.ncbi.nlm.nih.gov/21521129/); Rom J a kol., *Ann Oncol* 2009;20:1829 [PMID 19605509](https://pubmed.ncbi.nlm.nih.gov/19605509/); Kashyap D a kol., *J Am Chem Soc* 2025;147:29478 [PMID 40758869](https://pubmed.ncbi.nlm.nih.gov/40758869/); Kanayasu-Toyoda T a kol., *Biochem Pharmacol* 2003;66:133 [PMID 12818373](https://pubmed.ncbi.nlm.nih.gov/12818373/); Liu Y a kol. 2004;20:745 (abstrakt v Europe PMC, bez PMID; ASO proti c-myc v lymfocytoch týmusu potkana).

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
