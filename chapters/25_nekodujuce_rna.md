---
num: 25
title: Nekódujúce RNA a RNA interferencia
part: Tok genetickej informácie
crumb: Nekódujúce RNA
eyebrow: Tok genetickej informácie · RNA, ktorá sa neprekladá
standfirst: Na osi molekula → bunka → dedičnosť → porucha → dôkaz a zásah začína kapitola pri molekule a končí zásahom: RNA, ktorá sa neprekladá, riadi iné molekuly tak, že ich nájde párovaním báz. Triedi sa podľa partnera, ktorého privedie na cieľ – Argonaut na mRNA, enzým na inú RNA, komplex na chromatín –, potom nasledujú slučky s epigenetikou, choroby a spôsoby, ako sa RNA meria a umlčí.
deps: [→ 4.5 Genóm](04_nukleove_kyseliny_geny#sec-4-5) · [→ 22.4 Úpravy v jadre](22_transkripcia#sec-22-4) · [→ 24.3 Značky na chvostoch histónov](24_epigenetika#sec-24-3)
next: [→ 26 Mendelovská dedičnosť](26_mendelizmus)
reviewed: —
stupen: B
rozsah_dovod: pokrytie podkladu – po audite úplnosti pribudli epigenetika depresie, typy lncRNA, Tsix a metódy detekcie; audit snímok 23. 12.: Ran-GTP a TRBP pri miRNA, Pol III, typy a architektúra lncRNA, m6A na Xist, voľba X cez Tsix, epitranskriptóm v nádore, H19, CCAT2, MALAT1, dedičnosť a detský stres pri depresii, chlorid kobaltnatý
---

## 25.1 Východisko a mapa
<!-- rozsah: 140 -->

Gény pre bielkoviny tvoria asi 1 % ľudskej DNA ([→ 4.5 Genóm](04_nukleove_kyseliny_geny#sec-4-5)), prepisuje sa však oveľa väčšia časť. **Nekódujúca RNA** (ncRNA) sa neprekladá, je konečným produktom génu. Patria k nej aj tRNA a rRNA prekladu ([→ 23.1](23_translacia#sec-23-1)) a snRNA zostrihu ([→ 22.4](22_transkripcia#sec-22-4)); tu ide o regulačné ncRNA, malé alebo dlhé (dohodou nad 200 nukleotidov, nt). Kapitola ich triedi podľa toho, koho privedú na cieľ: **Argonaut** (bielkovinu nesúcu malú RNA) na mRNA ([→ 25.2](#sec-25-2)), enzým na inú RNA ([→ 25.3](#sec-25-3)) alebo komplex na chromatín ([→ 25.4](#sec-25-4)); dlhá RNA býva aj návnadou. Riadia delenie, vývin, imunitu, apoptózu aj signál Wnt.

> [!JADRO]
> **ncRNA** = RNA bez prekladu. Párovaním nájde cieľ a privedie naň Argonaut (mRNA), enzým (iná RNA) alebo komplex (chromatín).

![Obr. 25.1 — Mapa kapitoly. Hore tri partneri, ktorých ncRNA vedie na cieľ, pod nimi slučky s epigenetikou, choroby a laboratórium.](fig/fig-ncrna-mapa.svg)

## 25.2 Malé RNA: vodítko pre Argonaut
<!-- rozsah: 330 -->

**miRNA**, **siRNA** a **piRNA** robia to isté: krátke vlákno sa uloží do bielkoviny z rodiny **Argonaut** (AGO) a dovedie ju na párujúcu sa RNA. Líšia sa predlohou a presnosťou zásahu.

> [!JADRO]
> Malá RNA = adresa, Argonaut = výkonník. miRNA: čiastočné párovanie → menej prekladu; siRNA: úplné párovanie → rez; piRNA → transpozóny mlčia.

**miRNA** (mikroRNA) má 18–25 nt; človek ich má vyše tisíc. Jej gén leží v intróne génu pre bielkovinu alebo mimo génov; pri génoch medzi repetíciami Alu je sporný prepis RNA-polymerázou III.

```chain
gén miRNA → RNA-polymeráza II → pri-miRNA s vlásenkou → mikroprocesor Drosha + DGCR8 v jadre → pre-miRNA 65–70 nt → exportín 5 s Ran-GTP ([→ 12.4](12_jadro_jadierko#sec-12-4)) → Dicer s TRBP v cytoplazme → duplex ≈ 22 nt → vlákno do AGO (RISC) → **väzba na 3′UTR mRNA**
```

> [!MECH]
> **Drosha** aj **Dicer** sú RNázy III, strihajú dvojvláknovú RNA. V AGO ostane vlákno s menej stabilným 5′ koncom a tvorí s ním **RISC**. miRNA hľadá cieľ krátkym úsekom pri 5′ konci (angl. *seed*) a páruje sa len čiastočne: mRNA nereže, brzdí jej preklad a skracuje poly(A), až sa rozpadne. Krátky úsek sedí na mnoho mRNA, preto jedna miRNA tlmí skupinu génov.

**siRNA** (malá interferujúca RNA) vzniká z dlhej dvojvláknovej RNA (dsRNA) vírusu, transpozónu, pseudogénu či laboratória, ktorú Dicer nastrihá na 20–23 nt. Nesie ju **AGO2**, jediný zo štyroch Argonautov cicavcov, ktorý reže účinne; párovanie celou dĺžkou cieľ rozštiepi. **piRNA** (24–32 nt) vznikajú z dlhých prepisov zhlukov bez Droshy aj Diceru a viažu **PIWI**, podskupinu Argonautov. V zárodočnej línii tlmia transpozóny ([→ 43.5](43_mobilna_dna#sec-43-5)); myš bez PIWI nevytvorí spermie.

| | miRNA {zel} | siRNA {fial} | piRNA {tyrk} |
| --- | --- | --- | --- |
| Predloha | vlásenka vlastného génu | dlhá dsRNA | prepis zhluku |
| Strihá | Drosha, Dicer | Dicer | ani jeden |
| Partner | AGO | AGO2 | PIWI |
| Cieľ a výsledok | mnoho mRNA, menej prekladu | jedna mRNA, rez | transpozón mlčí |

> [!IMPORTANT]
> **[R] Nekódujúca DNA nie je odpad**
> Kedysi: bola zbytočná. Dnes: vznikajú z nej tisíce lncRNA a miRNA.

## 25.3 Úpravy RNA: snoRNA a epitranskriptóm
<!-- rozsah: 190 -->

Ďalšia ncRNA privedie enzým, ktorý chemicky upraví ribózu alebo bázu inej RNA.

> [!JADRO]
> **snoRNA** vedie enzým: C/D box → metyl na ribózu, H/ACA box → pseudouridín. Epitranskriptóm (m6A, inozín) mení stabilitu, zostrih a preklad.

**snoRNA** (malá jadierková RNA, 60–300 nt; hranica 200 nt je len dohoda) vzniká väčšinou z intrónov, človek ich má vyše 700. Rodina s **C/D boxom** privedie enzým metylujúci 2′-OH ribózy, rodina s **H/ACA boxom** enzým meniaci uridín na pseudouridín (Ψ) v rRNA jadierka ([→ 12.5](12_jadro_jadierko#sec-12-5)), tRNA a snRNA. Zhluk C/D snoRNA leží v imprintovanom úseku Praderovho–Williho syndrómu ([→ 24.5](24_epigenetika#sec-24-5)).

**Epitranskriptóm** = asi 170 úprav RNA po prepise. **m6A** (N6-metyladenozín) od metyltransferázy METTL3 mení stabilitu, zostrih, export a preklad mRNA aj vznik miRNA, riadi alternatívnu polyadenyláciu, cirkadiánne hodiny, preklad pri tepelnom šoku a deje v mozgu; nesú ho aj lncRNA. Akútnu myeloidnú leukémiu udržiava nadbytok METTL3 aj demetylázy **FTO**. **m5C** (5-metylcytozín) mení stabilitu a preklad, **m7G** (7-metylguanozín) tvorí čiapočku ([→ 22.4](22_transkripcia#sec-22-4)). **ADAR** mení v dsRNA adenozín na inozín (**editácia A→I**), a tým kódon aj vznik miRNA. Pripojenie niekoľkých uridínov (**uridylácia**) označí pre-let-7 na rozklad ([→ 25.5](#sec-25-5)).

> [!KLINIKA]
> RNA s 1-metylpseudouridínom dráždi receptor TLR7 vrodenej imunity slabšie, preto ho nesú mRNA vakcíny.

## 25.4 Dlhé RNA: lešenie, návnada a Xist
<!-- rozsah: 350 -->

**lncRNA** (dlhá nekódujúca RNA) má nad 200 nt a takmer nič nekóduje; prepisuje ju väčšinou RNA-polymeráza II, preto má čiapočku a poly(A); niektoré, napríklad 7SK a BC200, RNA-polymeráza III. Podľa polohy voči génu pre bielkovinu sú lncRNA sense (prekrývajú gén na tom istom vlákne), antisense (na opačnom vlákne), intrónové, intergénové (lincRNA, medzi génmi) a obojsmerné (od promótora génu opačným smerom); ďalej promótorové (tesne pred štartom génu) a pseudogénové. O funkcii rozhoduje, čo viaže:

> [!JADRO]
> **lncRNA** > 200 nt: lešenie (PRC2, DNMT1), návnada (miRNA), zosilňovač, oddiel jadra. **Xist** obalí X → PRC2 → H3K27me3 → X mlčí; Tsix ⊣ Xist.

- **Lešenie** privedie bielkoviny na chromatín. **HOTAIR** (2,2 kb) z lokusu *HOXC* umlčí *HOXD* na inom chromozóme: privedie PRC2, ktorý zapíše H3K27me3 ([→ 24.3](24_epigenetika#sec-24-3)), aj demetylázu LSD1. Iné lncRNA privedú DNMT1.
- **Návnada** vychytá miRNA ako špongia. Robí to lncRNA aj **circRNA**, kruhová RNA zo spätného zostrihu; pseudogénová RNA *PTENpg1* tak chráni mRNA supresora PTEN.
- **Zosilňovač** sám prepisuje **eRNA**, krátku RNA, ktorú potrebuje na činnosť ([→ 22.6](22_transkripcia#sec-22-6)).
- **Oddiel jadra:** NEAT1 je kostrou jadrových teliesok (paraspeckles), Xist obalí X a vytvorí oddiel s represormi.

Sekvencia lncRNA sa v evolúcii mení rýchlo, funkcia ostáva: Jpx človeka a myši sa nepodobajú, a predsa sa nahradia; Xist majú placentálne cicavce, vačkovcom X umlčí nepríbuzná **RSX**.

**Xist** (u myši 8 exónov a ≈ 17 kb, u človeka ≈ 19 kb) vyrovnáva dávku génov X medzi pohlaviami: u ženy obalí náhodne vybraný X, jediný X muža ostane aktívny ([→ 30.3 Dávka](30_dedicnost_pohlavie#sec-30-3)).

> [!MECH]
> Xist viaže vyše 80 bielkovín; Polycomb priberajú jej najkonzervovanejšie opakované úseky. Z H3K27 zmizne acetyl, pribudne H3K27me3 a k nemu H3K9me3 – X mlčí. Xist nesie aspoň 78 m6A od komplexu, ktorý privedie RBM15; či m6A umlčanie podporuje, alebo hlavne urýchli rozklad Xist, je sporné. Susedná **Jpx** Xist zapína. Ktorý X sa vypne, určí antisense RNA **Tsix**: na budúcom neaktívnom X stíchne a Xist sa uvoľní; myší X bez Tsix sa vypne vždy. Na aktívnom X tlmí Xist spolu s DNMT3A: promótor Xist sa metyluje a stráca acetyl, Tsix bráni RNA RepA priviesť PRC2 a jej prepis tam zanechá H3K36me3 namiesto H3K27me3. Presný mechanizmus je sporný.

> [!POCUT]
> Že umlčaný X stráca H3K4.

## 25.5 Slučky: ncRNA a epigenetika sa riadia navzájom
<!-- rozsah: 160 -->

ncRNA a epigenetické značky sa ovládajú oboma smermi; delenie ide podľa toho, kto koho tlmí.

> [!JADRO]
> Metylácia ⊣ gény miRNA (miR-34); miRNA ⊣ DNMT, TET. LIN28 ⊣ let-7 ⊣ LIN28 = spínač kmeňovej a diferencovanej bunky.

- **Epigenetika riadi miRNA.** Metylácia ostrova CpG či značky histónov umlčia gén miRNA ([→ 24.6](24_epigenetika#sec-24-6)). p53 zapína rodinu **miR-34**, ktorá brzdí Wnt signál, epitelovo-mezenchýmový prechod, delenie aj BCL2; v kolorektálnom karcinóme ju vypne strata p53 či hypermetylácia promótora.
- **miRNA riadi epigenetiku.** miRNA tlmia DNMT a demetylázy TET, a tak menia metyláciu; DNMT3A je predpovedaným cieľom miR-29a.
- **Spínač LIN28 a let-7.** Bielkovina **LIN28** sadne na slučku prekurzora let-7, zablokuje Droshu aj Dicer a pre-let-7 dá uridylovať. Zrelá **let-7** zas tlmí mRNA *LIN28* (⟳, Obr. 25.2).

![Obr. 25.2 — Spínač LIN28 a let-7. Každá strana tlmí druhú; prevaha let-7 je bod zvratu k diferencovanej bunke.](fig/fig-kruh-let7.svg)

**Bod zvratu =** signál diferenciácie zvýši let-7 alebo zníži LIN28; keď LIN28 začne klesať, kruh drží diferencovaný stav. Embryonálna kmeňová bunka pri-let-7 prepisuje, pri množstve LIN28 však zrelú let-7 nemá ([→ 48.6](48_kmenove_bunky_regeneracia#sec-48-6)).

## 25.6 Porucha: nádory a iné choroby
<!-- rozsah: 560 -->

Zmenená ncRNA škodí podľa toho, čo tlmila: ak brzdila supresor, nádor poháňa jej nadbytok (**onkomiR**); ak brzdila onkogén, jej strata (**supresorová miRNA**) ([→ 44.4](44_onkogeny_supresory#sec-44-4)).

> [!JADRO]
> OnkomiR (miR-21) ⊣ supresor. Strata miR-15a/16-1 → voľný BCL2 → CLL. Profil ncRNA → diagnóza, prognóza, liečba. Depresia: stres → metylácia, acetylácia, miRNA.

### 25.6.1 Nádory

Príklady miRNA sa delia podľa cieľa, ktorý tlmia: supresor, brzda apoptózy, onkogénna dráha, adhézia a pohyb; lncRNA podľa činnosti.

> [!KLINIKA]
> **Chronická lymfocytová leukémia (CLL).** Asi u polovice chorých chýba alebo klesá zhluk *miR-15a/miR-16-1* na 13q. Odpadne brzda antiapoptotického BCL2 ([→ 17.4](17_regulacia_cyklu#sec-17-4)) a B-lymfocyty neumierajú ([→ 46.2.2](46_apoptoza_nekroza#sub-46-2-2)).

- **Supresor.** OnkomiR **miR-21** (glióm, lymfóm, kolorektálny karcinóm) tlmí supresory PTEN a PDCD4 a chráni bunku pred apoptózou aj chemoterapiou; PTEN v glióme tlmí aj miR-26a. **miR-155** je onkomiR difúzneho veľkobunkového B-lymfómu, zhluk *mir-17-92* je zmnožený v pľúcnych nádoroch a B-lymfómoch.
- **Brzda apoptózy.** BCL2 tlmí miR-15a/16-1 (CLL) aj miR-34 ([→ 25.5](#sec-25-5)).
- **Onkogénna dráha.** **let-7** v nádoroch klesá, LIN28A a LIN28B pribúda; miR-143 a miR-145 klesajú napríklad v glioblastóme a karcinóme krčka maternice. Úloha závisí od tkaniva: **miR-125b** podporuje rast gliómu, v cievach nádoru však klesá.
- **Adhézia a pohyb.** **MetastamiR** riadi metastázovanie: v karcinóme prsníka ho spúšťa miR-10b. Rodina miR-200 tlmí ZEB1, faktor epitelovo-mezenchýmového prechodu; miR-21 a let-7i súvisia s metastázami kolorektálneho karcinómu, miR-200, miR-101 a miR-126 s karcinómom obličky a odpoveďou na chemoterapiu.

> [!IMPORTANT]
> let-7 je supresorová miRNA, nie onkogénna.

**HOTAIR** ako lešenie s EZH2, zložkou PRC2, poháňa delenie gliómu; supresor **MEG3** aktivuje p53. **H19** (zapína ho c-Myc, [→ 24.5](24_epigenetika#sec-24-5)) pribúda pri hypoxii a pomáha ju prežiť; ako prekurzor dá aj malú miR-675. Lokus *PVT1* vedľa *MYC* na 8q24 sa v nádoroch poháňaných MYC mení najčastejšie; v difúznom pontínnom glióme PVT1 stúpa a miR-34a klesá (súvislosť, nie mechanizmus). **CCAT2** z 8q24 podporuje rast, metastázy a chromozómovú nestabilitu karcinómu hrubého čreva. **MALAT1**, nazvaná podľa metastáz pľúcneho adenokarcinómu, riadi pohyb buniek a cez fosforyláciu faktorov SR aj alternatívny zostrih.

> [!KLINIKA]
> **Biomarker.** Nádor uvoľňuje miRNA vo vezikulách, stabilné v sére aj likvore; profil ncRNA pomáha diagnóze, prognóze a voľbe liečby.

### 25.6.2 Depresia: epigenetika a ncRNA

Depresia je podľa dvojčiat dedičná asi z 30–40 %, zvyšok tvorí prostredie, hlavne nepriazeň v detstve a dlhý stres. Monoamínovú, stresovú (os hypotalamus–hypofýza–nadoblička, HPA) aj zápalovú hypotézu spája epigenetika: stres zanechá značky na génoch odpovede na stres a plasticity. Nálezy (asociácie) sa triedia podľa toho, čo stres mení: DNA, históny, alebo RNA. U zvierat skorý a chronický stres mení metyláciu DNA aj acetyláciu histónov.

| Čo stres mení | Nález pri depresii | Dôsledok alebo výhrada |
| --- | --- | --- |
| DNA | po zlom zaobchádzaní v detstve vyššia metylácia promótora *NR3C1* (receptor glukokortikoidov) a *SLC6A4* (prenášač serotonínu); zmenená aj pri *FKBP5* a *MAOA* | v mozgu menej receptora; pri *SLC6A4* ťažší priebeh; malé súbory, zle sa opakujú |
| Históny | menej acetylu v hipokampe, porucha HDAC | slabší signál BDNF, horšia synaptická plasticita |
| RNA | iný profil miRNA (miR-16, miR-124, miR-132, miR-135a, miR-34c) aj lncRNA v krvi | miRNA riadia neuroplasticitu, neurotransmisiu a neurozápal |

Ako ukazovatele odpovede na liečbu sa skúmajú miR-1202, miR-223 a miR-146a.

> [!KLINIKA]
> **Výskum, nie test.** Mozog je nedostupný, meria sa krv, bukálne bunky či sliny, ktoré s ním súhlasia len čiastočne – napríklad metylácia *NR3C1* a *SLC6A4* v krvi 66 chorých pred liečbou a po dvoch týždňoch, s 66 zdravými ako kontrolou.

> [!POCUT]
> Že pri depresii pribúda H3K4me3 na promótoroch *SYN1* a *GDNF* a že miR-101-3p a miR-122-5p súvisia s depresiou a VEGF.

### 25.6.3 Imunita, infekcia a srdce

Profil miRNA sa mení aj pri **systémovom lupuse** (SLE; miR-155 v myšom modeli, miR-146a v regulačných T-lymfocytoch) a pri COVID-19 v srdci a krvi; antagomiR proti miR-181b-5p zmenšil infarkt myši. Inhibítor SGLT2 empagliflozín pri srdcovom zlyhaní so zachovanou ejekčnou frakciou a cukrovke upravuje profil miRNA v krvi (miR-126 ↓, miR-21 ↑). Hypoxiu v kultúre napodobní chlorid kobaltnatý: HIF-1α sa nerozloží ani pri dostatku kyslíka; pokus má kontrolu a liečené skupiny po 24 a 48 h.

> [!POCUT]
> Že MEG3 tlmí rast aj bez p53, že miRNA pri SLE a nádoroch (pečene, prostaty, vaječníkov) tlmia DNMT, že HOTAIR podporuje metastázy karcinómu prsníka, že empagliflozín chráni kardiomyocyty v hypoxii cez miRNA a že arónia mení H3K4me3, H3K9me3, miR-155, miR-210, miR-34a aj metyláciu *PTEN* a *TIMP3*.

## 25.7 Dôkaz a zásah: zmerať, umlčať, nahradiť
<!-- rozsah: 380 -->

Laboratórium ncRNA zmeria, alebo jej hladinu zmení: pridá, zablokuje či odbúra.

> [!JADRO]
> Zmerať: profil, dĺžku (Northern blot), množstvo (RT-qPCR), polohu (ISH). Zasiahnuť do RNA: rez (siRNA, shRNA), ASO, mimic, antagomiR, špongia; DNA ostáva.

Vzorkou je tkanivo alebo **tekutá biopsia** (krv, likvor, moč, sliny); metódy sa delia podľa toho, čo zistia.

- **Profil** tisícov RNA: mikročip je lacnejší, no zachytí len RNA s navrhnutou sondou; sekvenovanie nájde aj nové prepisy a má širší rozsah, dáta sú však náročné. Sekvenuje sa malá RNA alebo všetka RNA bez výberu poly(A), ktorý takmer polovica prepisov nemá.
- **Dĺžku** ukáže Northern blot ([→ 50.4](50_hybridizacia_restrikcia#sec-50-4)).
- **Množstvo** zmeria RT-qPCR ([→ 51.4.2](51_pcr_klonovanie_sekvenovanie#sub-51-4-2)), zlatý štandard, ktorý však stráca polohu v tkanive. Krátku miRNA prepíše do cDNA špecifickejšie primér s vlásenkou (angl. *stem-loop*).
- **Polohu** v bunke ukáže in situ hybridizácia, aj fluorescenčná (FISH).

> [!LAB]
> **SYBR Green** svieti na každej dsDNA, aj vedľajšieho produktu; sonda **TaqMan** s farbivom a zhášačom až vtedy, keď ju Taq na cieli rozštiepi.

RNA interferenciu objavili Fire a Mello (1998, Nobelova cena 2006): dsRNA umlčala zodpovedajúci gén hlísty *Caenorhabditis elegans*. Nástroje z nej:

- **siRNA** – syntetický duplex 21 nt s dvojnukleotidovými presahmi na 3′ koncoch.
- **shRNA** – vlásenka z vektora (aj AAV) s promótorom RNA-polymerázy III, z ktorej Dicer vystrihne siRNA; vektor ju tvorí stále, umlčanie trvá dlhšie.
- **ASO** (antisense oligonukleotid) – sadne na RNA a dá ju rozložiť **RNáze H**, alebo miesto zakryje a zastaví preklad či zmení zostrih.
- **miRNA terapia** – **mimic** dodá supresorovú miRNA, **antagomiR** blokuje onkomiR, **špongia** ju vychytá. Skúšku mimicu miR-34a (MRX34) zastavil vo fáze I syndróm uvoľnenia cytokínov.

![Obr. 25.3 — Zásahy podľa toho, čo urobia s RNA: pridať, zablokovať, odbúrať.](fig/fig-ncrna-zasahy.svg)

> [!POZOR]
> Umlčanie nemení genóm: siRNA, shRNA a ASO menia RNA. Knock-out a knock-in menia DNA, napríklad CRISPR/Cas9 ([→ 55.3](55_crispr#sec-55-3)).

> [!KLINIKA]
> **RNA lieky** ([→ 54.5](54_genova_terapia#sec-54-5)): patisiran (siRNA) tlmí transtyretín pri dedičnej amyloidóze, inklisiran (siRNA proti PCSK9) znižuje LDL ([→ 10.4](10_endocytoza_lyzozomy#sec-10-4)), nusinersen (ASO) mení zostrih *SMN2* pri spinálnej svalovej atrofii.

> [!POCUT]
> Maska (zakryje väzbové miesto miRNA na jednej mRNA), miravirsen (anti-miR-122) proti hepatitíde C, tkanivo ako zlatý štandard vzorky, mlieko a ctDNA v tekutej biopsii, morfolino ako ASO a liečba aterosklerózy či diabetu cez miRNA.

## 25.8 Súhrn a rýchle rozlíšenie
<!-- rozsah: 60 -->

Triedy v poradí mapy 25.1.

| Trieda | Dĺžka | Partner → cieľ | Výsledok | Klinika |
| --- | --- | --- | --- | --- |
| miRNA | ≈ 22 nt | AGO → 3′UTR mnohých mRNA | menej prekladu | CLL, onkomiR |
| siRNA | 20–23 nt | AGO2 → jedna mRNA | rez | patisiran |
| piRNA | 24–32 nt | PIWI → transpozón | ticho v zárodočnej línii | tvorba spermií |
| snoRNA | 60–300 nt | enzým → rRNA, tRNA | metyl, Ψ | Praderov–Williho syndróm |
| lncRNA | > 200 nt | PRC2, DNMT1, miRNA | lešenie, návnada | HOTAIR, MALAT1 |
| Xist | ≈ 17–19 kb | PRC2 → vlastný X | H3K27me3 | neaktívny X ([→ 30.3 Dávka](30_dedicnost_pohlavie#sec-30-3)) |

## 25.9 Otázky na zopakovanie

```quiz
? Prečo miRNA cieľovú mRNA väčšinou nereže, kým siRNA áno?
= miRNA sa páruje len krátkym úsekom pri 5′ konci, a tak AGO mRNA len zabrzdí a nechá rozpadnúť. siRNA sa páruje celou dĺžkou a AGO2 cieľ rozštiepi. [→ 25.2](#sec-25-2)
? Prečo embryonálna kmeňová bunka nemá zrelú let-7, hoci pri-let-7 prepisuje?
= LIN28 sedí na slučke prekurzora, blokuje Droshu aj Dicer a pre-let-7 dá uridylovať a rozložiť. Až keď signál diferenciácie zvýši prepis let-7 alebo zníži LIN28, let-7 dozreje a ďalej tlmí LIN28. [→ 25.5](#sec-25-5) @ fig-kruh-let7
? Prečo X, na ktorom sa prepisuje Tsix, ostane aktívny?
= Tsix je antisense k Xist a na tomto X ju tlmí: bráni väzbe RNA RepA na PRC2 a prepis Tsix zanechá nad promótorom Xist H3K36me3, takže H3K27me3 nevznikne. [→ 25.4](#sec-25-4)
? Prečo môže hypermetylácia promótora vyradiť supresorovú miRNA rovnako ako delécia?
= Na metylovaný ostrov CpG nesadnú faktory a gén miRNA sa neprepisuje, takže miRNA chýba ako pri strate úseku; tak mizne miR-34 v kolorektálnom karcinóme. [→ 24.6](24_epigenetika#sec-24-6) [→ 25.5](#sec-25-5)
? Prečo umlčanie génu cez siRNA nemení genóm, kým knock-out áno?
= siRNA s AGO2 reže mRNA v cytoplazme, gén v DNA ostáva rovnaký. Knock-out zmení samotnú DNA. [→ 25.7](#sec-25-7)
? Prípad: 67-ročný muž má priveľa lymfocytov v krvi, diagnóza je CLL a v B-lymfocytoch chýba úsek 13q. Prečo lymfocyty prežívajú?
= V úseku leží zhluk miR-15a/miR-16-1, ktorý tlmí BCL2. Bez neho BCL2 stúpne a brzdí apoptózu. [→ 25.6](#sec-25-6)
```

## 25.10 Zdroje

**Učebnice (kontrola faktov)** — len prečítané (CLAUDE.md §1.3)

- Mattick JS, Amaral PP: *RNA, the Epicenter of Genetic Information*. Boca Raton: CRC Press 2022, kap. 8, 12, 13, 16, 17 (NCBI Bookshelf [NBK595944](https://www.ncbi.nlm.nih.gov/books/NBK595944/), [NBK595941](https://www.ncbi.nlm.nih.gov/books/NBK595941/), [NBK595947](https://www.ncbi.nlm.nih.gov/books/NBK595947/), [NBK595927](https://www.ncbi.nlm.nih.gov/books/NBK595927/), [NBK595934](https://www.ncbi.nlm.nih.gov/books/NBK595934/)).
- Paro R, Grossniklaus U, Santoro R, Wutz A: *Introduction to Epigenetics*. Cham: Springer 2021, kap. 6 ([NBK585711](https://www.ncbi.nlm.nih.gov/books/NBK585711/)).
- Alberts B a kol.: *Molecular Biology of the Cell*, 4. vyd. New York: Garland Science 2002 – Isolating, Cloning, and Sequencing DNA ([NBK26837](https://www.ncbi.nlm.nih.gov/books/NBK26837/)).
- StemBook: The biogenesis of miRNAs and related small RNAs. Harvard Stem Cell Institute 2009 ([NBK27046](https://www.ncbi.nlm.nih.gov/books/NBK27046/)).
- Anaya JM a kol. (ed.): *Autoimmunity: From Bench to Bedside*. Bogotá: El Rosario University Press 2013 – RNA interferencia, Box 11, Real time PCR ([NBK459486](https://www.ncbi.nlm.nih.gov/books/NBK459486/), [NBK459456](https://www.ncbi.nlm.nih.gov/books/NBK459456/), [NBK459462](https://www.ncbi.nlm.nih.gov/books/NBK459462/)).
- *Madame Curie Bioscience Database*: MicroRNAs and the Progression of Colorectal Cancer ([NBK169229](https://www.ncbi.nlm.nih.gov/books/NBK169229/)).
- De Vleeschouwer S (ed.): *Glioblastoma*. Brisbane: Codon Publications 2017 – miRNA a lncRNA v glióme ([NBK469994](https://www.ncbi.nlm.nih.gov/books/NBK469994/)).
- Barber N, Ali A (ed.): *Urologic Cancers*. Brisbane: Exon Publications 2022 – MetastamiRs in Renal Cell Carcinoma ([NBK585971](https://www.ncbi.nlm.nih.gov/books/NBK585971/)).
- Lo DC, Hughes RE (ed.): *Neurobiology of Huntington's Disease*. Boca Raton: CRC Press 2011 – HD Therapeutics Based on RNA Interference ([NBK55988](https://www.ncbi.nlm.nih.gov/books/NBK55988/)).
- *Jasper's Basic Mechanisms of the Epilepsies*, 5. vyd. Oxford University Press 2024 – antisense oligonukleotidy, cirkulujúce ncRNA, epigenetika ([NBK609886](https://www.ncbi.nlm.nih.gov/books/NBK609886/), [NBK609852](https://www.ncbi.nlm.nih.gov/books/NBK609852/), [NBK609901](https://www.ncbi.nlm.nih.gov/books/NBK609901/)).
- *Antisense RNA Design, Delivery, and Analysis*. 2022 ([NBK584245](https://www.ncbi.nlm.nih.gov/books/NBK584245/)); *Ribosome Biogenesis: Methods and Protocols*. 2022 ([NBK586873](https://www.ncbi.nlm.nih.gov/books/NBK586873/)).
- Dwivedi Y (ed.): *The Neurobiological Basis of Suicide*. Boca Raton: CRC Press 2012, kap. 4 ([NBK107210](https://www.ncbi.nlm.nih.gov/books/NBK107210/)).

**Databázy, odporúčania a prehľady**

- Farhana A, Rahimi N: Biochemistry, RNA Structure. StatPearls 2026 ([NBK558999](https://www.ncbi.nlm.nih.gov/books/NBK558999/)).
- National Academies of Sciences, Engineering, and Medicine: *Charting a Future for Sequencing RNA and Its Modifications*. Washington DC 2024 ([NBK606048](https://www.ncbi.nlm.nih.gov/books/NBK606048/)).
- Bains N, Abdijadid S: Major Depressive Disorder. StatPearls ([NBK559078](https://www.ncbi.nlm.nih.gov/books/NBK559078/)).
- MedlinePlus Genetics: [What is noncoding DNA?](https://medlineplus.gov/genetics/understanding/basics/noncodingdna/)
- Nobelova cena za fyziológiu alebo medicínu: tlačové správy [2006](https://www.nobelprize.org/prizes/medicine/2006/press-release/) a [2024](https://www.nobelprize.org/prizes/medicine/2024/press-release/).
- Malé RNA (abstrakty): Meerson A: *Biomolecules* 2020 (PMID 32069948); Anleu Gil MX, Meyers BC: *Trends Genet* 2026 (PMID 41605766); Yu a kol.: *Int J Oncol* 2026 (PMID 42852637); Wang a kol.: *Rev Cardiovasc Med* 2026 (PMID 42534202).
- lncRNA a Xist (abstrakty): Bai a kol.: *J Cancer Res Clin Oncol* 2026;152:145 (PMID 42184042); Dhanoa JK a kol.: *J Anim Sci Technol* 2018 (PMID 30386629); Gonzalez SJ a kol.: *Noncoding RNA* 2026;12:4 (PMID 41718093); Angeloni A a kol.: *Nat Commun* 2026;17:7538 (PMID 42297797); preprinty bioRxiv 2026: Courtois A a kol. ([doi:10.64898/2026.07.01.735830](https://doi.org/10.64898/2026.07.01.735830)), Danga AK a kol. ([doi:10.64898/2026.09.18.752704](https://doi.org/10.64898/2026.09.18.752704)), Kanata E a kol. ([doi:10.64898/2026.07.22.737064](https://doi.org/10.64898/2026.07.22.737064)).
- Epigenetika a slučky (abstrakty): Koerner MV a kol.: *Epigenomes* 2019;3:7 (PMID 31354981); Santra M a kol.: *Cells* 2026;15:2071 (PMID 43082731).
- Choroby (abstrakty): Cimmino A: bioRxiv 2026, preprint ([doi:10.64898/2026.03.02.708996](https://doi.org/10.64898/2026.03.02.708996)); Zhang a kol.: *Blood Cancer J* 2024 (PMID 39438453); Joldes C a kol.: *Biomedicines* 2026;14:1904 (PMID 42792647); Javadi M a kol.: *Anticancer Agents Med Chem* 2026 (PMID 43075843); Zhao NN a kol.: *Anal Chem* 2026;98:34569 (PMID 43117223); Freire PP a kol.: *NPJ Syst Biol Appl* 2026;12:147 (PMID 42834098); Muafa HM: *J Cardiothorac Surg* 2026;21:847 (PMID 42934793); Wang Y a kol.: *PLoS One* 2026;21:e0361341 (PMID 43131205); Madrid KG a kol.: *Parasit Vectors* 2026;19:523 (PMID 43120599).
- RNA lieky (abstrakty): Ashkinadze a kol.: *Nucleic Acid Ther* 2026 (PMID 43023480); Matesanz, Finkel: *J Neuromuscul Dis* 2026 (PMID 41137787); Blaner a kol.: *Amyloid* 2026 (PMID 43147156); Falcão de Campos a kol.: *Muscle Nerve* 2026 (PMID 42745530); Olsavsky a kol.: *Naunyn Schmiedebergs Arch Pharmacol* 2026 (PMID 43161425); Ena J, Valls: *Clin Investig Arterioscler* 2026 (PMID 43126709).

- Xist, Tsix a typy lncRNA (abstrakty): AGO2 ako jediný účinný strihač (PMID 33122430); 1-metylpseudouridín a TLR7 (PMID 42780913); Zhao a kol.: *Science* 2008 (PMID 18974356); Ohhata a kol.: *Mol Cell Biol* 2015 (PMID 26370508); Do a kol.: *Stem Cells* 2008 (PMID 18757295); Hong a kol.: *Mamm Genome* 2000 (PMID 10723727); Chanwala a kol.: *Curr Opin Plant Biol* 2026 (PMID 41370911); Fan a kol.: *Mini Rev Med Chem* 2024 (PMID 38859780); Lozhkov a kol.: *Viruses* 2026 (PMID 41754574).
- Nádory a srdce – doplnok (abstrakty): Paithane a kol.: *Genes Dev* 2026 (PMID 42618324); Farooq a kol.: *J Pak Med Assoc* 2026 (PMID 42817679); Jodeiry Zaer a kol.: *Bioimpacts* 2024 (PMID 38938754); miR-143/145 v karcinóme krčka maternice (PMID 30446228); Shaik Syed Ali a kol.: *Mol Biol Rep* 2025 (PMID 40085362); Danyalpour a kol.: Research Square 2026, preprint ([doi:10.21203/rs.3.rs-11138582/v1](https://doi.org/10.21203/rs.3.rs-11138582/v1)); Mone a kol.: *J Pharmacol Exp Ther* 2023 (PMID 36549862); Madonna a kol.: *Geroscience* 2026 (PMID 42675314).
- Depresia (abstrakty): Jerusha a kol.: *Methods Enzymol* 2026 (PMID 42692757); Okan, Köse: *Dev Psychobiol* 2026 (PMID 42802518); Udalov a kol.: *Biology* 2026 (PMID 41823806); Mohan a kol.: *Int J Mol Sci* 2026 (PMID 42653320); Choudhary a kol.: *J Physiol Biochem* 2025 (PMID 39695016); Sulić a kol.: *Genes* 2025 (PMID 41465113); Sanwald a kol. 2026 (PMID 42303669).
- Metódy merania a zásah (abstrakty): Gao a kol.: *BMC Genomics* 2025 (PMID 40264021); Wang a kol.: *Gynecol Oncol* 2019 (PMID 30297273); Gluck a kol. 2016 (PMID 27852218); Sekovanić a kol.: *Br J Biomed Sci* 2025 (PMID 41425138); Konkoly a kol.: *Dent J* 2025 (PMID 41294518); Wu a kol.: *Appl Microbiol Biotechnol* 2017 (PMID 28314872); Jung a kol.: *Biosens Bioelectron* 2020 (PMID 32568699); Gebert a kol.: *Cell Commun Signal* 2023 (PMID 37946177); Generalov a kol.: *Pharmaceutics* 2026 (PMID 42076082); MRX34, fáza I (PMID 42766192).
- Doplnok z auditu snímok 23. 12. 2026 (abstrakty): biogenéza miRNA – Yi a kol.: *Genes Dev* 2003 (PMID 14681208); Lund a kol.: *Science* 2004 (PMID 14631048); Chendrimada a kol.: *Nature* 2005 (PMID 15973356); Haase a kol.: *EMBO Rep* 2005 (PMID 16142218); Borchert a kol.: *Nat Struct Mol Biol* 2006 (PMID 17099701); Bortolin-Cavaillé a kol.: *Nucleic Acids Res* 2009 (PMID 19339516); Dieci a kol.: *Trends Genet* 2007 (PMID 17977614); Sun a kol.: *Int J Mol Sci* 2025 (PMID 40565315). Epitranskriptóm – Fustin a kol.: *Cell* 2013 (PMID 24209618); Liu a kol.: *J Biol Chem* 2026 (PMID 42874925); Zhou a kol.: *Nature* 2015 (PMID 26458103); Meyer a kol.: *Cell* 2015 (PMID 26593424); Zhang a kol.: *Sci Adv* 2026 (PMID 42127188); Chen a kol.: *EMBO Rep* 2022 (PMID 36094741); Li a kol.: *Cancer Cell* 2017 (PMID 28017614); Barbieri a kol.: *Nature* 2017 (PMID 29186125). lncRNA a Xist – Preker a kol.: *Science* 2008 (PMID 19056938); He a kol.: *Theriogenology* 2026 (PMID 42066622); Clemson a kol.: *Mol Cell* 2009 (PMID 19217333); Sasaki a kol.: *PNAS* 2009 (PMID 19188602); Patil a kol.: *Nature* 2016 (PMID 27602518); Wei a kol.: *Nat Struct Mol Biol* 2025 (PMID 40926104); Nesterova a kol.: bioRxiv 2018, preprint ([doi:10.1101/477232](https://doi.org/10.1101/477232)); Lee, Lu: *Cell* 1999 (PMID 10520993); Luikenhuis a kol.: *Mol Cell Biol* 2001 (PMID 11713286); Lee: *Philos Trans R Soc B* 2003 (PMID 14511490). Nádory – Ma a kol.: *Nature* 2007 (PMID 17898713); Mondal a kol.: *Cancers* 2026 (PMID 42738253); Tavazoie a kol.: *Nature* 2008 (PMID 18185580); Cai, Cullen: *RNA* 2007 (PMID 17237358); Ortega a kol.: *Front Cell Dev Biol* 2026 (PMID 41890909); Matouk a kol.: *PLoS One* 2007 (PMID 17786216); Guo a kol.: *J Vis Exp* 2026 (PMID 42949218); Ling a kol.: *Genome Res* 2013 (PMID 23796952); Fathollahzadeh a kol.: *Cancer Cell Int* 2025 (PMID 41310609); Tripathi a kol.: *Mol Cell* 2010 (PMID 20797886); Paplekaj a kol.: *Brain* 2026 (PMID 41965120); Zhou a kol.: *J Biol Chem* 2007 (PMID 17569660). Depresia – Sullivan a kol.: *Am J Psychiatry* 2000 (PMID 11007705); Kendler a kol.: *Am J Psychiatry* 2006 (PMID 16390897); Zhang, Li: *Depress Anxiety* 2026 (PMID 42774931); Dai a kol.: *Front Pharmacol* 2026 (PMID 42828010); McGowan a kol.: *Nat Neurosci* 2009 (PMID 19234457); Perroud a kol.: *Transl Psychiatry* 2011 (PMID 22832351); Melas a kol.: *Int J Neuropsychopharmacol* 2013 (PMID 23449091); Kang a kol.: *Prog Neuropsychopharmacol Biol Psychiatry* 2013 (PMID 23333376); Koning a kol.: *Psychoneuroendocrinology* 2024 (PMID 39298801); Checknita a kol.: *J Neural Transm* 2018 (PMID 29600412); Braun a kol.: *Transl Psychiatry* 2019 (PMID 30705257); Hannon a kol.: *Epigenetics* 2015 (PMID 26457534); Bu a kol.: *Front Psychiatry* 2025 (PMID 40084057); Francis, Dwivedi: bioRxiv 2025, preprint ([doi:10.1101/2025.10.16.682876](https://doi.org/10.1101/2025.10.16.682876)); Cruceanu a kol.: *Int J Neuropsychopharmacol* 2013 (PMID 22571925); Uchida a kol.: *Neuron* 2011 (PMID 21262472). Hypoxia – Muñoz-Sánchez, Chánez-Cárdenas: *J Appl Toxicol* 2019 (PMID 30484873); Yuan a kol.: *J Biol Chem* 2003 (PMID 12606543).

**Obrázky**

Všetky schémy sú vlastné (CC BY-NC-SA 4.0); súhrn je v registri `ZDROJE-OBRAZKOV.md`.
