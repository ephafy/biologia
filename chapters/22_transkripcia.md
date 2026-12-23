---
num: 22
title: Transkripcia a úpravy mRNA
part: Tok genetickej informácie
crumb: Transkripcia
eyebrow: Tok genetickej informácie · prepis génu
standfirst: Na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah stojí kapitola pri molekule: ako bunka z génu urobí RNA a koľko jej urobí. Ide po troch úlohách, ktoré bunka s génom rieši v čase za sebou: prepísať ho (začať, predĺžiť, skončiť), z prepisu urobiť zrelú mRNA a rozhodnúť, kedy a koľko sa prepíše – u baktérie operónom, u eukaryota kombináciou faktorov.
deps: [→ 4.4 RNA](04_nukleove_kyseliny_geny#sec-4-4) · [→ 4.6 Gén: stavba a produkt](04_nukleove_kyseliny_geny#sec-4-6) · [→ 13.6 Otvorený a zatvorený chromatín](13_chromatin_chromozom#sec-13-6)
next: [→ 23 Genetický kód, tRNA a translácia](23_translacia)
reviewed: —
stupen: A
rozsah_dovod: pokrytie podkladu – po audite úplnosti pribudli výpočty dĺžky génu a počtu génov, požiadavky RNA-polymerázy, úlohy podjednotiek a ďalšie heslá snímok; audit snímok 23. 12.: centrálna dogma a výnimky, prekrývajúce sa gény (φX174)
---

## 22.1 Prepis: jedno vlákno ako predloha
<!-- rozsah: 310 -->

Gén sám nepracuje, pracuje až jeho kópia v RNA. **Transkripcia** (prepis, angl. *transcription*) je syntéza RNA podľa poradia báz v DNA. Z mRNA ribozóm preloží bielkovinu ([→ 23.4](23_translacia#sec-23-4)). Molekuly rRNA a tRNA sa neprekladajú; pôsobia ako RNA a pri preklade pomáhajú – rRNA tvorí ribozóm, tRNA nesie aminokyseliny ([→ 4.4](04_nukleove_kyseliny_geny#sec-4-4)).

Tento smer pomenoval F. Crick **centrálna dogma molekulovej biológie** (angl. *central dogma*): DNA sa kopíruje replikáciou ([→ 21.1](21_replikacia#sec-21-1)), z DNA sa prepíše RNA a z RNA sa preloží bielkovina. Dogma zakazuje jediný smer – poradie, ktoré raz prešlo do bielkoviny, sa už nedostane späť do nukleovej kyseliny ani do inej bielkoviny. Medzi nukleovými kyselinami ide informácia aj inak: retrovírus prepíše svoju RNA do DNA **reverznou transkripciou** ([→ 43.2](43_mobilna_dna#sec-43-2)) a RNA-vírus kopíruje RNA podľa RNA ([→ 42.4.2](42_genetika_virusov#sub-42-4-2)). Za výnimku sa pokladá aj prión ([→ 3.3](03_bielkoviny_glycidy#sec-3-3)), ten však prenáša tvar bielkoviny, nie poradie aminokyselín.

> [!JADRO]
> **Templát** = jedno vlákno, čítané 3′→5′; RNA rastie 5′→3′ a má poradie **kódujúceho vlákna** (U namiesto T). Dogma: DNA → RNA → bielkovina, z bielkoviny nikdy späť. Tri úlohy: prepísať → upraviť → rozhodnúť koľko.

Predlohou je vždy len jedno vlákno – **templátové vlákno** (nekódujúce, angl. *template strand*). RNA-polymeráza ho číta od 3′ k 5′ koncu a RNA predlžuje od 5′ k 3′, takže nový reťazec je k nemu komplementárny a antiparalelný. Druhé, **kódujúce vlákno**, má rovnaké poradie báz ako RNA, len s tymínom namiesto uracilu. Ktoré vlákno je templátom, určí promótor svojou polohou a smerom; susedné gény môžu mať templát na rôznych vláknach ([→ 4.6](04_nukleove_kyseliny_geny#sec-4-6)). Prvá prepísaná báza má číslo +1, úseky pred ňou ležia **proti prúdu** (angl. *upstream*, záporné čísla), za ňou **po prúde** (*downstream*).

> [!KVANT]
> **Zadanie:** Kódujúce vlákno je 5′-ATGGCACGTTAA-3′. Aký je templát a mRNA? Koľko nukleotidov mRNA najmenej kóduje bielkovinu s 300 aminokyselinami? **Postup:** templát je komplementárny a antiparalelný; mRNA má poradie kódujúceho vlákna s U; aminokyselinu kóduje trojica báz a na konci je trojica stop ([→ 23.2](23_translacia#sec-23-2)). **Výsledok:** templát 3′-TACCGTGCAATT-5′, mRNA 5′-AUGGCACGUUAA-3′; 300 × 3 + 3 = 903 nt. **Prečo to tak vychádza:** polymeráza pridáva bázy len na 3′ koniec RNA, templát preto číta od jeho 3′ konca.

> [!KVANT]
> **Zadanie:** Bielkovina má 520 aminokyselín. Aký dlhý je úsek DNA, ktorý ju kóduje – v pároch báz a v nanometroch? Koľko takých génov by najviac zakódoval genóm s 7 500 pármi báz? **Postup:** kodón má 3 nukleotidy a na konci pribudne stop kodón; v B-DNA pripadá na pár báz 0,34 nm; genóm sa vydelí dĺžkou kódujúceho úseku. Ak zadanie dá namiesto počtu aminokyselín relatívnu molekulovú hmotnosť (Mr) bielkoviny, najprv ju vydeľ zadanou priemernou Mr aminokyseliny. **Výsledok:** 520 × 3 + 3 = 1 563 párov báz; 1 563 × 0,34 nm ≈ 531 nm (≈ 0,53 µm); 7 500 : 1 563 ≈ 4,8, teda najviac 4 také gény. **Prečo to tak vychádza:** je to horná hranica. Skutočný gén je dlhší o promótor a nepreložené konce (UTR), u eukaryota aj o intróny a regulačné úseky ([→ 22.4](#sec-22-4)), takže génov sa zmestí menej. Odhad neplatí pri **prekrývajúcich sa génoch**: fág φX174 má v 5 386 nukleotidoch 11 génov, lebo niektoré úseky sa čítajú v dvoch čítacích rámcoch ([→ 23.2.2](23_translacia#sub-23-2-2); gén E leží celý v géne D). Rovnako si môžeš odhadnúť genóm mitochondrie ([→ 11.3](11_mitochondrie#sec-11-3)).

## 22.2 Začať: polymeráza musí nájsť promótor
<!-- rozsah: 460 -->

**Promótor** je úsek DNA tesne pred prvou prepísanou bázou, na ktorý sadne RNA-polymeráza; určí, kde a ktorým smerom prepis začne. Polymeráza ho sama nerozozná. Delenie ide podľa toho, kto jej ho ukáže: u baktérie podjednotka σ, u eukaryota všeobecné transkripčné faktory. Na rozdiel od DNA-polymerázy RNA-polymeráza **nepotrebuje primer**.

> [!JADRO]
> Baktéria: jedna polymeráza, **σ** číta −35 a −10. Eukaryot: tri polymerázy; Pol II privedie na **TATA** box TFIID s ďalšími faktormi, TFIIH otvorí DNA (ATP) a fosforyluje CTD.

### 22.2.1 Baktéria: σ číta promótor

Baktéria prepisuje všetky gény jednou RNA-polymerázou. Jej **jadro** (angl. *core*) tvorí päť podjednotiek s rôznou úlohou. Skladanie začnú dve α, ktoré sa spoja N-koncami; ich C-konce potom viažu prvok UP promótora (asi −40 až −60) a dotýkajú sa ich aktivátory ([→ 22.5](#sec-22-5)). β a β′ tvoria klepeto s iónom Mg²⁺ v aktívnom centre a β aj kanál pre DNA a RNA. ω pomáha zložiť β′ ako chaperón. Jadro vie RNA predlžovať, no na DNA sa drží voľne a kdekoľvek. Až s podjednotkou **σ** (sigma) vzniká **holoenzým**, ktorý promótor nájde. σ je rodina: hlavná σ70 obsluhuje gény bežného rastu, iné σ zapnú gény pri strese.

Promótor baktérie tvoria dva šesťnukleotidové úseky pomenované podľa vzdialenosti od +1: **úsek −35** (konsenzová sekvencia TTGACA) a **úsek −10** (konsenzová TATAAT, **Pribnowov box**). Na úsek −35 holoenzým nasadne. Úsek −10 je z párov A–T, ktoré držia len dve vodíkové väzby, a tu sa DNA otvorí: vznikne otvorený komplex s bublinou asi od −11 po +5.

### 22.2.2 Eukaryot: tri polymerázy a všeobecné faktory

Jadro eukaryota delí gény medzi tri RNA-polymerázy podľa produktu; mitochondria má štvrtú ([→ 11.3](11_mitochondrie#sec-11-3)).

| Polymeráza | Čo prepisuje | Súvislosť |
| --- | --- | --- |
| Pol I | rRNA 28S, 18S a 5,8S zo spoločného prekurzora 45S | prekurzor sa strihá a upravuje v jadierku ([→ 12.5](12_jadro_jadierko#sec-12-5)) |
| Pol II | mRNA, časť malých jadrových RNA (snRNA) | cieľ α-amanitínu |
| Pol III | tRNA, 5S rRNA, snRNA U6, 7SL RNA | prekurzor tRNA sa strihá a upravuje ([→ 23.3](23_translacia#sec-23-3)) |
| mitochondriová (POLRMT) | mtDNA | podobá sa polymeráze baktérií |

Pol II pomáhajú **všeobecné transkripčné faktory** TFIIA, TFIIB, TFIID, TFIIE, TFIIF a TFIIH, ktoré sa na **jadrovom promótore** zložia do **preiniciačného komplexu**. Jadrový promótor má **TATA box** (starší názov Goldbergov–Hognessov box) asi 25–30 nukleotidov pred +1 (náprotivok úseku −10) alebo **iniciátor** (Inr) na +1; mnohé ľudské promótory TATA nemajú a sú bohaté na GC. Do 100 párov báz pred TATA boxom môžu ležať **CAAT box** (CCAAT), ktorý viažu viaceré faktory, napríklad CTF/NF-I, a **GC box** (GGGCGG), na ktorý sadá aktivátor Sp1 ([→ 22.6](#sec-22-6)). Skladanie začína faktor TFIID: bielkovina TBP s najmenej 12 pridruženými faktormi (TAF), ktoré pomáhajú viazať TATA box a pri promótore bez neho rozpoznajú Inr ([Obr. 22.1](#fig-iniciacia)). V pokuse sa ďalšie faktory pridávajú v poradí reťaze nižšie; v bunke časť z nich príde naraz s polymerázou.

```chain
TFIID (podjednotka TBP) sadne na TATA a ohne DNA → TFIIA ho stabilizuje → TFIIB ako most k polymeráze → Pol II s TFIIF → TFIIE a TFIIH → **TFIIH otvorí DNA a fosforyluje chvost Pol II (CTD) → Pol II opustí promótor**
```

> [!MECH]
> TFIIH robí dve veci. Podjednotka XPB štiepi ATP a tou energiou otvorí DNA okolo +1; baktéria to zvládne bez ATP. Kináza TFIIH fosforyluje **CTD**, chvost z opakovaných krátkych úsekov na najväčšej podjednotke Pol II. Fosforylovaný chvost pustí faktory promótora a naloží enzýmy úprav RNA ([→ 22.4](#sec-22-4)).

![Obr. 22.1 — Začiatok prepisu u baktérie a u eukaryota. Kto ukáže polymeráze promótor (σ, TFIID) a kde sa míňa ATP.](fig/fig-iniciacia.svg)

> [!POCUT]
> **Môžeš počuť**, že RNA začína ATP alebo GTP; doklad sme nenašli.

## 22.3 Predĺžiť a skončiť
<!-- rozsah: 400 -->

Po **iniciácii** ostáva reťazec predĺžiť (**elongácia**) a na správnom mieste pustiť (**terminácia**). Základná chémia predlžovania je u baktérie aj eukaryota rovnaká, koniec nie: každá skupina rozpoznáva iný signál.

> [!JADRO]
> **Bublina** putuje po DNA: NTP → RNA + pyrofosfát. Koniec: baktéria **vlásenka** + rad U alebo **Rho**; Pol II štiepenie pri signáli poly(A) a XRN2. Jedy zasiahnu enzým (rifampicín, α-amanitín) alebo templát (aktinomycín D).

### 22.3.1 Predlžovanie

Nová RNA rastie len na 3′ konci: pribudne vždy ribonukleotid komplementárny k báze templátu, ktorý prichádza ako trifosfát (NTP); odštiepi sa z neho pyrofosfát a zvyšok sa naviaže **fosfodiesterovou väzbou**. Polymeráza k tomu potrebuje templát, štyri NTP (ATP, GTP, CTP, UTP) a ión Mg²⁺ v aktívnom centre; primer nie ([→ 22.2](#sec-22-2)). Opravuje sa len skromne: po chybnom nukleotide cúvne a odštiepi ho, no presnosť DNA-polymerázy ani zďaleka nedosiahne. Chyba v RNA poškodí len jednu z mnohých kópií a do génu sa nezapíše; preto bunka menšiu presnosť znesie. V **transkripčnej bubline** ostáva krátky úsek RNA spárovaný s templátom (hybrid RNA–DNA); za enzýmom sa RNA uvoľní a dvojzávitnica sa znova spojí. Rozbeh býva neúspešný: polymeráza opakovane urobí a pustí krátke kúsky RNA (**abortívna iniciácia**). Asi po desiatich nukleotidoch sa σ uvoľní, jadro pokračuje samo a σ môže priviesť ďalšie jadro. Ten istý gén naraz prepisuje veľa polymeráz za sebou.

### 22.3.2 Koniec prepisu

Baktéria pozná dva typy **terminátora**. Pri **vnútornom ukončení** (nezávislom od Rho) sa súmerný úsek bohatý na GC zloží v RNA do **vlásenky**, ktorá enzým pribrzdí, a hneď za ňou nasleduje rad U. Páry U–A držia hybrid slabo, RNA sa vyšmykne a polymeráza odpadne. Pri ukončení **závislom od Rho** sa kruhová helikáza Rho zo šiestich podjednotiek, poháňaná ATP, posúva po RNA k polymeráze a vytlačí ju. Na bakteriálnu mRNA nasadajú ribozómy, kým sa ešte predlžuje.

Pol II prepíše **signál poly(A)** (AAUAAA); bielkoviny CPSF a CstF, ktoré prináša CTD polymerázy, RNA za signálom prestrihnú a na nový 3′ koniec pribudne chvost ([→ 22.4](#sec-22-4)). Polymeráza ešte stovky nukleotidov pokračuje. RNA za miestom strihu už nemá čiapočku; rozkladá ju exonukleáza **XRN2**, dobehne polymerázu a podľa modelu „torpéda“ ju zhodí z DNA.

> [!POZOR]
> **Terminátor nie je stop kodón.** Stop kodón ukončuje preklad na ribozóme ([→ 23.4](23_translacia#sec-23-4)) a v mRNA leží pred jej koncom. Prepis končí až za ním – pri vlásenke, Rho alebo signáli poly(A).

### 22.3.3 Jedy a lieky, ktoré prepis zastavia

Prepis sa dá zastaviť na enzýme, kde látka rozlíši bakteriálnu polymerázu od ľudskej, alebo na templáte, kde zasiahne obe.

| Látka | Cieľ | Následok |
| --- | --- | --- |
| rifampicín | β-podjednotka polymerázy baktérie | RNA sa nepredĺži za 2.–3. väzbu; liek tuberkulózy |
| α-amanitín | Pol II (aj Pol III) človeka | nová mRNA nevzniká; jed muchotrávky zelenej ([→ 19.3](19_vonkajsie_prostredie#sec-19-3)) |
| aktinomycín D (daktinomycín) | DNA – vsúva sa (interkaluje) na úsekoch GpC | polymerázy nepostúpia; liek Wilmsovho nádoru detí |

Bakteriálna β-podjednotka sa od ľudskej Pol II líši, preto rifampicín ľudské polymerázy nezasiahne.

> [!POCUT]
> **Môžeš počuť** aj o lomofungíne a etioníne ako brzdách prepisu ([→ 19.3](19_vonkajsie_prostredie#sec-19-3)). Lomofungín inhibuje čistenú RNA-polymerázu *E. coli* a viaže dvojmocné katióny (chelátor); druhý doklad je len čiastočný. Etionín tlmí syntézu RNA v pečeni; priamy účinok na polymerázu sme nedoložili.

## 22.4 Z prepisu mRNA: úpravy v jadre
<!-- rozsah: 640 -->

Bakteriálna mRNA je hotová, keď vznikne. Eukaryotický gén je samostatná jednotka s vlastným promótorom a jeho mRNA je spravidla **monocistrónová**. Jeho **primárny prepis** – pre-mRNA, staršie **hnRNA** (heterogénna jadrová RNA) – obaľujú bielkoviny hnRNP, najhojnejšie bielkoviny jadra okrem histónov; pomáhajú odlíšiť zrelú mRNA od odpadu spracovania. Prepis musí dostať ochranu na koncoch a stratiť intróny. Úpravy sa delia podľa časti molekuly: konce, vnútro, napokon výber verzie a kontrola pred exportom. Bežia už počas prepisu: fosforylovaný CTD Pol II podáva enzýmy čiapočky, zostrihu a 3′ konca priamo na vznikajúcu RNA. Dozrievajú aj prekurzory rRNA a tRNA ([→ 22.2](#sec-22-2)); táto sekcia sleduje mRNA.

> [!JADRO]
> pre-mRNA → **čiapočka** (5′) + **poly(A)** (3′) + **zostrih** (intrón odíde ako laso) → kontrola (EJC, NMD) → export. Alternatívny zostrih: jeden gén → viac bielkovín (≈ 95 % génov s viacerými exónmi).

### 22.4.1 Konce: čiapočka a chvost

**Čiapočka** (angl. *cap*) vzniká, kým je RNA ešte krátka: na 5′ koniec sa obrátene pridá GTP, väzba 5′–5′ cez tri fosfáty spojí dva nukleotidy a guanín sa metyluje na **7-metylguanozín**. Čiapočka označí molekulu ako mRNA, chráni ju pred exonukleázou od 5′ konca, v jadre cez komplex viažuci čiapočku (CBC) pomáha exportu a v cytoplazme cez faktor začiatku prekladu eIF4E privedie mRNA k ribozómu.

**Polyadenylácia** spracuje 3′ koniec. Komplex CPSF rozpozná signál AAUAAA, za ktorým leží úsek bohatý na GU; medzi nimi RNA prestrihne a **poly(A)-polymeráza** bez templátu pridá asi 200–250 adenínových nukleotidov – v géne zapísané nie sú. Chvost viaže bielkoviny PABP; v cytoplazme sa skracuje (v ľudských bunkách na desiatky nukleotidov) a jeho skrátenie začína rozpad mRNA. Rozpad urýchľujú aj úseky bohaté na AU v **3′ nepreloženej oblasti** (3′ UTR; 5′ UTR leží pred štartom).

> [!POCUT]
> **Môžeš počuť** o čiapočkách cap 0, cap 1 a cap 2 (cap 1 a 2 majú navyše 2′-O-metyláciu prvého, resp. aj druhého nukleotidu) a o pomere RNA a bielkovín v hnRNP asi 20 : 80; doklady sme nenašli.

### 22.4.2 Zostrih

**Zostrih** (angl. *splicing*) vystrihne intróny a spojí exóny; robí ho **spliceozóm**. Ten rozpozná tri signály: **5′ miesto** (intrón začína GU), **3′ miesto** (končí AG, pred ním polypyrimidínový úsek) a **vetviaci bod** s adenínom vnútri intrónu ([Obr. 22.2](#fig-zostrih)). Chémiu tvoria dve **transesterifikácie**. Najprv 2′-OH vetviaceho adenínu napadne 5′ miesto: exón 1 sa uvoľní a začiatok intrónu sa pripojí na adenín – vznikne **laso** (angl. *lariat*). Potom 3′-OH exónu 1 napadne 3′ miesto, exóny sa spoja a laso odíde.

Spliceozóm tvorí päť malých jadrových RNA (snRNA U1, U2, U4, U5, U6) s bielkovinami (snRNP). U1 sa párovaním báz prichytí na 5′ miesto, U2 na vetviaci bod; pomocník U2AF sedí na polypyrimidínovom úseku a AG. Vstúpi hotový komplex U4/U6·U5, U6 sa od U4 odpojí, vytlačí U1 a s U2 vytvorí katalytické centrum; U5 drží exóny pri sebe. Že zostrih vie katalyzovať samotná RNA (**ribozým**), ukázal **samozostrih** intrónu v prekurzore rRNA nálevníka *Tetrahymena*.

> [!POZOR]
> **Kto strihá.** U1 a U4 len pripravujú: U1 označí 5′ miesto, U4 sa od U6 odpojí pred reakciou. Katalytické jadro tvoria U2 a U6 (s U5).

![Obr. 22.2 — Zostrih dvoma transesterifikáciami. Signály intrónu, miesta U1 a U2 a laso, ktoré odíde.](fig/fig-zostrih.svg)

### 22.4.3 Jeden gén, viac mRNA – a kontrola pred exportom

**Alternatívny zostrih** spojí z tej istej pre-mRNA rôzne exóny ([Obr. 22.3](#fig-alt-zostrih)). Typy sa líšia hranicou, ktorá sa mení: vynechaný exón, iné 5′ miesto, iné 3′ miesto, ponechaný intrón, dvojica exónov, z ktorej sa použije jeden. Tkanivo tak z jedného génu vyrobí inú bielkovinu: C-bunky štítnej žľazy kalcitonín, neuróny CGRP; B-lymfocyt výberom miesta poly(A) a zostrihu membránový alebo vylučovaný ťažký reťazec protilátky.

![Obr. 22.3 — Päť typov alternatívneho zostrihu. Ktorý úsek sa raz použije a raz nie a aká mRNA z toho vznikne.](fig/fig-alt-zostrih.svg)

> [!IMPORTANT]
> **[R] Ako často sa zostrih strieda**
> Kedysi (učebnice okolo roku 2000): alternatívny zostrih má asi 60 % ľudských génov. Dnes: merania celého transkriptómu ho nachádzajú pri asi 95 % génov s viac než jedným exónom.

Pred odchodom z jadra bunka mRNA kontroluje. Pri zostrihu ostane na hranici exónov komplex **EJC**; ak leží predčasný stop kodón pred niektorým EJC, spustí sa rozklad mRNA – **NMD** (angl. *nonsense-mediated decay*). Zrelú mRNA vyvezie jadrovým pórom ([→ 12.4](12_jadro_jadierko#sec-12-4)) receptor NXF1 s komplexom TREX.

> [!KLINIKA]
> **Zostrih v chorobe a v liečbe.** Podstatná časť chorobných variantov narúša zostrih (odhady sa podľa metódy líšia); pri β-talasémii patrí k najčastejším IVS1-110 G>A v prvom intróne *HBB* ([→ 37.4.1](37_hemoglobinopatie#sub-37-4-1)). Pri spinálnej svalovej atrofii gén *SMN2* väčšinou vynecháva exón 7. Antisense oligonukleotid nusinersen zakryje tlmič ISS-N1 v intróne 7, exón 7 sa vráti a pribudne plnej bielkoviny SMN; zostrih *SMN2* upravuje aj perorálny risdiplam ([→ 54.5](54_genova_terapia#sec-54-5)).

## 22.5 Baktéria: operón ako vypínač
<!-- rozsah: 400 -->

Baktéria rozhoduje o množstve prepisu najmä pri promótore: gény jednej dráhy majú spoločný promótor a jeden prepínač. Taký celok je **operón** – gény prepisované spolu do jednej **polycistrónovej** mRNA, z ktorej ribozóm prekladá každú bielkovinu od jej vlastného štartu. Model navrhli F. Jacob a J. Monod (1961) na operóne lac baktérie *E. coli*, ktorý dá enzýmy na laktózu, len keď ich treba.

> [!JADRO]
> Operón **lac**: **represor** na **operátore** ⊣ prepis; **alolaktóza** represor zhodí (indukcia); **cAMP–CAP** zosilní prepis bez glukózy. Slučka: viac permeázy → viac alolaktózy ⟳.

Operón lac má tri štruktúrne gény: *lacZ* (β-galaktozidáza štiepi laktózu), *lacY* (permeáza vpúšťa laktózu s H⁺) a *lacA* (transacetyláza s neistou úlohou). Pred nimi leží promótor a **operátor**. Regulačný gén *lacI* má vlastný promótor a represor tvorí stále. Represor (tetramér) sadne na operátor, zachytí aj pomocný operátor a ohne DNA do slučky; polymeráza neprejde. To je **negatívna kontrola**: produkt regulačného génu prepis vypína.

**Indukcia.** Laktózu, ktorá vnikne do bunky, β-galaktozidáza čiastočne premení na **alolaktózu**; tá zmení tvar represora a represor pustí operátor. Lenže bez permeázy laktóza nevnikne a bez prepisu permeáza nevznikne ([Obr. 22.4](#fig-kruh-lac)). Kruh odštartuje presakovanie: represor občas pustí jeden operátor, takže pár molekúl permeázy a β-galaktozidázy je v bunke aj bez laktózy. Prvá alolaktóza uvoľní ďalšie operátory, viac prepisu dá viac permeázy a vnikne viac laktózy ⟳. **Bod zvratu** je podľa tohto výkladu chvíľa, keď alolaktóza obsadí toľko represorov, že permeázy pribúda rýchlejšie, než ubúda; odvtedy sa operón zapína sám. Keď sa laktóza minie, represor sa vráti a prepis stíchne.

![Obr. 22.4 — Spätná väzba operónu lac. Presakovanie dá prvú permeázu, alolaktóza zhodí represor a kruh sa roztočí; glukóza ho brzdí cez cAMP–CAP.](fig/fig-kruh-lac.svg)

**Glukóza** je lepší zdroj energie. Keď jej ubúda, stúpne v bunke **cAMP**, naviaže sa na aktivátor **CAP** (CRP) a komplex sadne pred promótor a pritiahne polymerázu – **pozitívna kontrola**. Glukóza navyše bráni vstupu laktózy; jej prevaha operón tlmí – **katabolická represia**. Operón sa teda silno prepisuje len pri laktóze bez glukózy; s oboma cukrami slabo, bez laktózy len bazálne.

**Mutanty** ukázali, čo pôsobí na diaľku. Bez represora (*lacI*⁻) sa prepisuje stále; zdravá druhá kópia *lacI* riadenie vráti, lebo represor je voľná bielkovina (pôsobí v **trans**) – mutácia je recesívna. Operátor, ktorý represor neviaže (*lacO*ᶜ), nechá stále prepisovať len gény tej istej molekuly DNA – pôsobí v **cis** a je dominantný.

> [!POCUT]
> **Môžeš počuť**, že medzi génmi baktérie je len málo nekódujúcej DNA; doklad sme nezískali.

> [!POZOR]
> **Induktor nie je laktóza**, ale alolaktóza, ktorú z nej vyrobí β-galaktozidáza; starší výklad to zjednodušuje. V laboratóriu operón zapína IPTG, ktorý bunka nerozloží.

> [!KLINIKA]
> **Indukovateľná rezistencia.** β-laktamázu AmpC baktérie *Enterobacter* zapína regulátor AmpR; cefalosporíny 3. generácie vyberú mutanty, ktoré ju tvoria stále, a liečba zlyhá.

## 22.6 Eukaryot: kombinácia faktorov na diaľku
<!-- rozsah: 380 -->

Bunky jedného tela majú rovnakú DNA a líšia sa tým, ktoré gény prepisujú. Eukaryot nerozhoduje jedným prepínačom, ale súčtom mnohých faktorov, ktoré sedia aj ďaleko od génu. Regulačné prvky sa delia podľa vzdialenosti od génu a podľa toho, či prepis zosilnia, alebo stlmia.

> [!JADRO]
> Blízke prvky (TATA, CAAT, GC) + vzdialené (**zosilňovač**, **tlmič**) → slučka DNA → mediátor → Pol II. **Izolátor** (CTCF) vymedzí, kam zosilňovač dosiahne. Kombinácia ≈ 1 600 faktorov → tkanivová špecifickosť.

**Blízke (proximálne) prvky** sedia pri promótore ([→ 22.2](#sec-22-2)). **Zosilňovač** (angl. *enhancer*) je zhluk väzbových miest pre aktivátory a pôsobí aj z vyše 10 000 párov báz: DNA sa ohne do slučky a aktivátor sa cez mediátor dotkne Pol II. Miesto, kam sadá represor, je **tlmič** (angl. *silencer*); represor nepustí aktivátor na DNA alebo vlastnou doménou brzdí aparát. **Izolátor** (angl. *insulator*), hranica s bielkovinou CTCF, spolu s kohezínom vymedzí slučku (topologicky asociovanú doménu, TAD), v ktorej sa zosilňovač s promótorom stretne ([→ 13.5](13_chromatin_chromozom#sec-13-5)); zosilňovač za hranicou slučky na promótor nedosiahne. Aktivátory privolajú aj enzýmy, ktoré acetylujú históny a chromatín uvoľnia ([→ 13.6](13_chromatin_chromozom#sec-13-6)); dlhodobo gén umlčí metylácia CpG pri promótore ([→ 24.2](24_epigenetika#sec-24-2)).

Človek má asi 1 600 transkripčných faktorov s doménou na väzbu DNA. Gén odpovedá na ich **kombináciu**: zosilňovač z viacerých prvkov zapne gén len v bunke, kde sú všetky potrebné faktory, napríklad zosilňovač imunoglobulínu v B-lymfocyte. Oct-1 je vo väčšine buniek, Oct-2 v B-lymfocytoch.

Signál zvonka sa k faktoru dostane štyrmi cestami; delia sa podľa toho, čo prenesie signál z receptora na transkripčný faktor.

| Cesta | Signál | Faktor a cieľ |
| --- | --- | --- |
| priamo – receptor je sám faktor | steroidný hormón (glukokortikoid) | receptor s hormónom prejde z cytoplazmy do jadra a sadne na regulačný prvok |
| druhý posol a kináza | hormóny cez cAMP | proteínkináza A zapne CREB ([→ 14.5](14_signalizacia#sec-14-5)) |
| kaskáda kináz z receptora | rastové faktory | Sap-1a so SRF na sérovom prvku génu *c-fos*; AP-1 (dimér Fos a Jun) |
| kináza pri receptore a latentný faktor | cytokíny | kináza JAK fosforyluje STAT, ten vstúpi do jadra |

```chain
rastový faktor alebo cytokín → receptory sa spoja do diméru a aktivujú → kinázy fosforylujú faktor → faktor sadne na regulačný prvok → **prepis cieľových génov**
```

Pri steroidnom hormóne prepis klesne, keď hormón zmizne. Fos a Jun drží v AP-1 pokope leucínový zips. Signálom je aj živina – u baktérie glukóza cez cAMP ([→ 22.5](#sec-22-5)). Po prepise mení množstvo bielkoviny ešte zostrih, export a rozpad mRNA ([→ 22.4](#sec-22-4)), malé RNA ([→ 25.2](25_nekodujuce_rna#sec-25-2)) a preklad.

> [!KLINIKA]
> **Choroba a liek v regulačnom úseku.** Zámena v TATA boxe *HBB* oslabí väzbu TBP a vznikne β⁺-talasémia. Mutácia promótora *TERT* vytvorí miesto pre faktor GABP a nádorová bunka si zapne telomerázu. Exa-cel, prvá schválená liečba CRISPR (2023), preruší v krvotvorných bunkách väzbové miesto GATA1 v zosilňovači *BCL11A*; represora ubudne, γ-globín sa znova prepisuje a stúpne fetálny hemoglobín ([→ 55.3 Zlom oboch vlákien](55_crispr#sec-55-3)).

## 22.7 Súhrn a rýchle rozlíšenie
<!-- rozsah: 110 -->

Baktéria a eukaryot po troch úlohách vedľa seba.

| Úloha | Baktéria {zel} | Eukaryot {fial} |
| --- | --- | --- |
| Kde | v cytoplazme | v jadre; preklad v cytoplazme |
| Kto prepisuje | jedna polymeráza; promótor nájde σ | Pol I, II, III a mitochondriová; promótor nájdu všeobecné faktory |
| Promótor | úseky −35 a −10 (TATAAT) | TATA (25–30 nt pred +1) alebo Inr; CAAT, GC; zosilňovače na diaľku |
| Otvorenie DNA | bez ATP | TFIIH, ATP |
| Koniec prepisu | vlásenka + rad U alebo Rho | štiepenie pri signáli poly(A), XRN2 |
| mRNA | hneď hotová, polycistrónová; preklad počas prepisu | čiapočka, chvost, zostrih, export; spravidla monocistrónová |
| Riadenie | operón: represor, induktor, cAMP–CAP | kombinácia faktorov, chromatín, ďalšie úrovne po prepise |

## 22.8 Otázky na zopakovanie

```quiz
? Prečo potrebuje bakteriálna polymeráza podjednotku σ, keď jej jadro vie RNA predlžovať?
= Jadro sa drží DNA voľne a kdekoľvek; až σ rozpozná úseky −35 a −10, takže prepis začne na promótore a správnym smerom. Asi po desiatich nukleotidoch sa σ uvoľní a jadro pokračuje samo. [→ 22.2](#sec-22-2) · [→ 22.3](#sec-22-3)
@ fig-iniciacia
? Prečo sa dá mRNA prečítať priamo z kódujúceho vlákna, hoci polymeráza číta templát?
= RNA je komplementárna a antiparalelná k templátu, rovnako ako kódujúce vlákno. Obe preto majú rovnaké poradie báz, RNA len s uracilom namiesto tymínu. [→ 22.1](#sec-22-1)
? Prečo rifampicín lieči tuberkulózu, kým α-amanitín zabíja človeka, hoci oba zastavia RNA-polymerázu?
= Rifampicín sa viaže na β-podjednotku bakteriálnej polymerázy, ktorá sa od ľudskej Pol II líši; α-amanitín zasiahne práve ľudskú Pol II, takže nevzniká nová mRNA. [→ 22.3](#sec-22-3) · [→ 19.3](19_vonkajsie_prostredie#sec-19-3)
? Prečo intrón odíde ako laso a nie ako rovný kúsok RNA?
= V prvej transesterifikácii napadne 5′ miesto 2′-OH adenínu vo vetviacom bode, nie voľný koniec. Začiatok intrónu sa tak pripojí dovnútra intrónu a vznikne slučka s chvostom; v druhom kroku sa exóny spoja a laso sa uvoľní. [→ 22.4](#sec-22-4)
@ fig-zostrih
? Prečo *E. coli* v médiu s glukózou aj laktózou prepisuje operón lac len slabo?
= Laktóza cez alolaktózu represor odstráni, no pri dostatku glukózy je málo cAMP a CAP nepritiahne polymerázu; glukóza navyše bráni vstupu laktózy. [→ 22.5](#sec-22-5)
@ fig-kruh-lac
? Prečo je mutácia *lacI*⁻ recesívna, kým *lacO*ᶜ je dominantná?
= Represor je voľná bielkovina, ktorú dodá aj druhá kópia génu (trans). Operátor pôsobí len na gény tej istej molekuly DNA (cis), takže chybný operátor nič nenahradí. [→ 22.5](#sec-22-5)
? Dieťa má β-talasémiu, no čítanie kódujúcich úsekov *HBB* nič nenašlo. Kde hľadať príčinu a prečo?
= Množstvo globínu závisí aj od promótora (TATA box, väzba TBP) a od správneho zostrihu (varianty v intrónoch, napr. IVS1-110). Tieto úseky čítanie kódujúcich exónov nezachytí. [→ 22.6](#sec-22-6) · [→ 22.4](#sec-22-4) · [→ 4.6](04_nukleove_kyseliny_geny#sec-4-6)
? Prečo nusinersen pomôže pri spinálnej svalovej atrofii, hoci nemení DNA?
= Zakryje tlmič zostrihu v intróne 7 génu *SMN2*; spliceozóm potom ponechá exón 7 a vznikne viac plnej bielkoviny SMN. [→ 22.4](#sec-22-4)
```

## 22.9 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Alberts B, Johnson A, Lewis J a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science, 2002 – From DNA to RNA; kap. 7 Control of Gene Expression (NCBI Bookshelf, [NBK26887](https://www.ncbi.nlm.nih.gov/books/NBK26887/), [NBK26872](https://www.ncbi.nlm.nih.gov/books/NBK26872/), [NBK26885](https://www.ncbi.nlm.nih.gov/books/NBK26885/)).
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. Sunderland: Sinauer, 2000 – kap. 6 a 7 (NCBI Bookshelf, [NBK9850](https://www.ncbi.nlm.nih.gov/books/NBK9850/), [NBK9935](https://www.ncbi.nlm.nih.gov/books/NBK9935/), [NBK9904](https://www.ncbi.nlm.nih.gov/books/NBK9904/), [NBK9864](https://www.ncbi.nlm.nih.gov/books/NBK9864/), [NBK9924](https://www.ncbi.nlm.nih.gov/books/NBK9924/)).
- Brown TA: *Genomes*, 2. vyd. Oxford: Wiley-Liss, 2002 – promótory (NCBI Bookshelf, [NBK21115](https://www.ncbi.nlm.nih.gov/books/NBK21115/)).
- Cooper GM: *The Cell: A Molecular Approach*, 2. vyd. – The Role of Messenger RNA; RNA Viruses and Reverse Transcription (NCBI Bookshelf, [NBK9842](https://www.ncbi.nlm.nih.gov/books/NBK9842/)).
- Mattick J, Amaral P: *RNA, the Epicenter of Genetic Information*. Boca Raton: CRC Press, 2022 (NCBI Bookshelf, [NBK595937](https://www.ncbi.nlm.nih.gov/books/NBK595937/)).

**Databázy, odporúčania a prehľady**

- StatPearls: Biochemistry, RNA Polymerase (2023), [NBK545212](https://www.ncbi.nlm.nih.gov/books/NBK545212/); Sanganeria T, Bordoni B: Genetics, Inducible Operon (2022), [NBK564361](https://www.ncbi.nlm.nih.gov/books/NBK564361/); Amatoxin Mushroom Toxicity (2026), [NBK431052](https://www.ncbi.nlm.nih.gov/books/NBK431052/); Rifampin, [NBK557488](https://www.ncbi.nlm.nih.gov/books/NBK557488/); Enterobacter Infections (2025), [NBK559296](https://www.ncbi.nlm.nih.gov/books/NBK559296/).
- GeneReviews: Spinal Muscular Atrophy, [NBK1352](https://www.ncbi.nlm.nih.gov/books/NBK1352/); Beta-Thalassemia, [NBK1426](https://www.ncbi.nlm.nih.gov/books/NBK1426/).
- Endotext: Calcitonin, [NBK279023](https://www.ncbi.nlm.nih.gov/books/NBK279023/); CDA-AMC: Exagamglogene Autotemcel (Casgevy), 2025, [NBK616630](https://www.ncbi.nlm.nih.gov/books/NBK616630/); WormBook: Operons in *C. elegans*, [NBK293639](https://www.ncbi.nlm.nih.gov/books/NBK293639/).
- Promótor a začiatok prepisu (abstrakty): Shimada T a kol.: *PLoS One* 2014;9:e90447, [PMID 24603758](https://pubmed.ncbi.nlm.nih.gov/24603758/); Kozakai T a kol.: *J Bacteriol* 2020;202:e00540-19, [PMID 31964699](https://pubmed.ncbi.nlm.nih.gov/31964699/); Mandal PK a kol.: *Nucleic Acids Res* 2016;44:5936–43, [PMID 27137886](https://pubmed.ncbi.nlm.nih.gov/27137886/); Thomas MC, Chiang CM: *Crit Rev Biochem Mol Biol* 2006;41:105–78, [PMID 16858867](https://pubmed.ncbi.nlm.nih.gov/16858867/); Tomko EJ, Galburt EA: *Methods* 2019;159–160:35–44, [PMID 30898685](https://pubmed.ncbi.nlm.nih.gov/30898685/); Lin YC a kol.: *Nat Struct Mol Biol* 2005;12:603–7, [PMID 15937491](https://pubmed.ncbi.nlm.nih.gov/15937491/); Yang C a kol.: *Gene* 2007;389:52–65, [PMID 17123746](https://pubmed.ncbi.nlm.nih.gov/17123746/); Sun a kol.: *Int J Mol Sci* 2025;26:5852, [PMID 40565315](https://pubmed.ncbi.nlm.nih.gov/40565315/); Sharkey a kol.: *J Biol Chem* 2026;302:113611, [PMID 42810682](https://pubmed.ncbi.nlm.nih.gov/42810682/).
- Koniec prepisu a inhibítory (abstrakty): Do TD a kol.: *RNA* 2025;31:1207–34, [PMID 40461252](https://pubmed.ncbi.nlm.nih.gov/40461252/); Jain S a kol.: *Biochem J* 2025;482:103–17, [PMID 39761332](https://pubmed.ncbi.nlm.nih.gov/39761332/); Dikunova a kol.: *Structure* 2025;33:300–10, [PMID 39657659](https://pubmed.ncbi.nlm.nih.gov/39657659/); Wang C a kol.: *Science* 2020;369:1359–65, [PMID 32820061](https://pubmed.ncbi.nlm.nih.gov/32820061/); Zhao a kol.: *ACS Meas Sci Au* 2026;6:196–203, [PMID 41727368](https://pubmed.ncbi.nlm.nih.gov/41727368/); Langholz B a kol., 2011, [PMID 21671362](https://pubmed.ncbi.nlm.nih.gov/21671362/); Ruet A a kol.: *Biochemistry* 1975;14:4651–8, [PMID 1101954](https://pubmed.ncbi.nlm.nih.gov/1101954/).
- Úpravy RNA (abstrakty): Appel a kol.: *Nat Commun* 2023, [PMID 36631525](https://pubmed.ncbi.nlm.nih.gov/36631525/); Sun Y a kol.: *Transcription* 2020, [PMID 32522085](https://pubmed.ncbi.nlm.nih.gov/32522085/); Kühn U a kol.: *J Biol Chem* 2009, [PMID 19509282](https://pubmed.ncbi.nlm.nih.gov/19509282/); Chang H a kol.: *Mol Cell* 2014, [PMID 24582499](https://pubmed.ncbi.nlm.nih.gov/24582499/); Kralovicova J a kol.: *Nucleic Acids Res* 2015;43:3747–63, [PMID 25779042](https://pubmed.ncbi.nlm.nih.gov/25779042/); Kuwata R a kol.: *J Virol* 2011;85:6185–96, [PMID 21507977](https://pubmed.ncbi.nlm.nih.gov/21507977/); Smathers CM, Robart AR: *BBA Gene Regul Mech* 2019, [PMID 31202783](https://pubmed.ncbi.nlm.nih.gov/31202783/); Pan Q a kol.: *Nat Genet* 2008, [PMID 18978789](https://pubmed.ncbi.nlm.nih.gov/18978789/); Kjer-Hansen P, Weatheritt RJ: *Nat Struct Mol Biol* 2023, [PMID 38036695](https://pubmed.ncbi.nlm.nih.gov/38036695/); Basera A a kol.: *Front Oncol* 2025;15:1712170, [PMID 41551143](https://pubmed.ncbi.nlm.nih.gov/41551143/); Saha a kol.: *Front Pharmacol* 2025, [PMID 41190030](https://pubmed.ncbi.nlm.nih.gov/41190030/); Fusby a kol.: *Mol Cell Biol* 2016, [PMID 26527620](https://pubmed.ncbi.nlm.nih.gov/26527620/); Mercier a kol.: *J Mol Biol* 2026, [PMID 42107878](https://pubmed.ncbi.nlm.nih.gov/42107878/); Williams a kol.: *Mol Cell* 2025, [PMID 39753105](https://pubmed.ncbi.nlm.nih.gov/39753105/); Piovesan A a kol.: *Database* 2016, [PMID 28025344](https://pubmed.ncbi.nlm.nih.gov/28025344/); Khalizeva a kol.: *EMBO J* 2026, [PMID 41957211](https://pubmed.ncbi.nlm.nih.gov/41957211/).
- Choroby zostrihu (abstrakty): Kernohan KD a kol.: *Hum Mutat* 2017, [PMID 28251733](https://pubmed.ncbi.nlm.nih.gov/28251733/); Gowda, Harish: *Neurogenetics* 2026, [PMID 42799960](https://pubmed.ncbi.nlm.nih.gov/42799960/); Hardouin G a kol.: *Blood* 2023, [PMID 36508706](https://pubmed.ncbi.nlm.nih.gov/36508706/); Ottesen a kol.: *NAR Mol Med* 2026, [PMID 41551726](https://pubmed.ncbi.nlm.nih.gov/41551726/).
- Centrálna dogma a prekrývajúce sa gény: Cobb M: 60 years ago, Francis Crick changed the logic of biology. *PLoS Biol* 2017;15:e2003243, [doi:10.1371/journal.pbio.2003243](https://doi.org/10.1371/journal.pbio.2003243) (celý text); abstrakty: Takeuchi N, Kaneko K: *Philos Trans R Soc B* 2025;380:20240296, [PMID 41035325](https://pubmed.ncbi.nlm.nih.gov/41035325/); Grădinaru AC: *Life* 2026;16:79, [PMID 41598234](https://pubmed.ncbi.nlm.nih.gov/41598234/); Sanger F a kol.: *Nature* 1977;265:687–95, [PMID 870828](https://pubmed.ncbi.nlm.nih.gov/870828/); Jaschke PR a kol.: *Virology* 2012;434:278–84, [PMID 23079106](https://pubmed.ncbi.nlm.nih.gov/23079106/); Smith HO a kol.: *PNAS* 2003;100:15440–5, [PMID 14657399](https://pubmed.ncbi.nlm.nih.gov/14657399/); Bläsi U a kol.: *J Bacteriol* 1990;172:5617–23, [PMID 2145264](https://pubmed.ncbi.nlm.nih.gov/2145264/); Wright BW a kol.: *Nat Rev Genet* 2022;23:154–68, [PMID 34611352](https://pubmed.ncbi.nlm.nih.gov/34611352/).
- Operón (abstrakty): English, Gayet, Collins: *Annu Rev Biochem* 2021, [PMID 33784178](https://pubmed.ncbi.nlm.nih.gov/33784178/); Gatti-Lafranconi P a kol.: *Microb Cell Fact* 2013, [PMID 23834731](https://pubmed.ncbi.nlm.nih.gov/23834731/); Choi PJ a kol.: *Science* 2008, [PMID 18927393](https://pubmed.ncbi.nlm.nih.gov/18927393/); Goodson KA a kol.: *J Phys Chem B* 2013, [PMID 23406418](https://pubmed.ncbi.nlm.nih.gov/23406418/); Watanabe a kol.: *Antibiotics* 2025, [PMID 40868019](https://pubmed.ncbi.nlm.nih.gov/40868019/).
- Regulácia u eukaryotov (abstrakty): Larsen a kol.: *Sci Adv* 2026, [PMID 42993847](https://pubmed.ncbi.nlm.nih.gov/42993847/); Zhenilo S a kol.: *Biochimie* 2003;85:715–8, [PMID 14505828](https://pubmed.ncbi.nlm.nih.gov/14505828/); Wu L a kol.: *Cancer Cell Int* 2014;14:114, [PMID 25493072](https://pubmed.ncbi.nlm.nih.gov/25493072/); Dalton S, Treisman R: *Cell* 1992;68:597–612, [PMID 1339307](https://pubmed.ncbi.nlm.nih.gov/1339307/); Clarkson RW a kol.: *Mol Endocrinol* 1999;13:619–31, [PMID 10194767](https://pubmed.ncbi.nlm.nih.gov/10194767/); Ryder K a kol.: *PNAS* 1989;86:1500–3, [PMID 2493644](https://pubmed.ncbi.nlm.nih.gov/2493644/); Song a kol.: *Blood Adv* 2025;9:3159–69, [PMID 40197981](https://pubmed.ncbi.nlm.nih.gov/40197981/); Stevers a kol.: *Mol Cell* 2025;85:2337–54, [PMID 40513567](https://pubmed.ncbi.nlm.nih.gov/40513567/); Frangoul H a kol.: *N Engl J Med* 2024, [PMID 38661449](https://pubmed.ncbi.nlm.nih.gov/38661449/); Huang: *Soc Sci Med* 2026, [PMID 42925849](https://pubmed.ncbi.nlm.nih.gov/42925849/).

**Obrázky**

Všetky štyri schémy sú vlastné (CC BY-NC-SA 4.0), kreslené z faktov; súhrn je v registri `ZDROJE-OBRAZKOV.md`.
