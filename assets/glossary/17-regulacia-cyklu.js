/* Glosár — kap. 17 Regulácia bunkového cyklu; fakty z pracovne/17_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "kontrolny-bod", title: "Kontrolné body bunkového cyklu", kde: "17_regulacia_cyklu#sec-17-1",
  match: ["kontroln\\w* bod\\w*", "kontroln\\w* uz(?:ol|la|lu|le|lom|ly|lov|loch)"],
  short: "Miesta, kde cyklus čaká, kým sa nesplní podmienka: koniec G1, koniec G2 a metafáza.",
  body: "<ul><li><b>Začať?</b> — prišiel mitogén.</li><li><b>Pokračovať?</b> — DNA je pred S fázou bez zlomov a pred mitózou aj skopírovaná celá.</li><li><b>Pustiť chromozómy?</b> — každý chromozóm drží vretienko.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bunka bez kontroly chybu odovzdá dcérskym bunkám; tak vzniká aj nádor.</p>"
},
{
  id: "cdk", title: "CDK – kináza závislá od cyklínu", kde: "17_regulacia_cyklu#sec-17-2",
  match: ["kináz\\w* závisl\\w* od cyklínu"], csMatch: ["CDK", "CDK[246]", "CDK4/6"],
  short: "Katalytická podjednotka, ktorá pripája fosfát; sama nepracuje, zapne ju až cyklín.",
  body: "<ul><li><b>CDK4 a CDK6</b> — s cyklínom D, v G1.</li><li><b>CDK2</b> — s cyklínom E a A, vstup do S a kopírovanie DNA.</li><li><b>CDK1</b> — s cyklínom B, mitóza.</li></ul><p>Jej množstvo sa v cykle takmer nemení, mení sa množstvo cyklínu.</p>"
},
{
  id: "cyklin", title: "Cyklín", kde: "17_regulacia_cyklu#sec-17-2",
  match: ["cyklín(?:y|u|om|ov|och|mi)?"], csMatch: ["[Cc]yklín(?:y|u|om|ov)? [ABDE]1?"],
  short: "Regulačná podjednotka, bez ktorej CDK nepracuje; v každom cykle sa vyrobí a rozloží.",
  body: "<ul><li><b>D</b> — v G1, po signáli zvonku.</li><li><b>E</b> — koniec G1.</li><li><b>A</b> — S a G2.</li><li><b>B</b> — G2 a mitóza.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Nadbytok cyklínu D1 ženie delenie mnohých nádorov.</p>"
},
{
  id: "cdk1", title: "CDK1", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["CDK1", "Cdc2", "p34"],
  short: "Kináza, ktorá s cyklínom B spustí mitózu: fosfát od nej dostanú lamíny a kondenzín.",
  body: "<ul><li><b>Počas G2</b> — vypnutú ju drží brzdiaci fosfát z Wee1.</li><li><b>Vstup do mitózy</b> — fosfát odstráni Cdc25.</li><li><b>Koniec mitózy</b> — cyklín B sa rozloží, fosfatázy fosfát z lamínov odstránia a jadro sa znova zloží.</li></ul><p>Staršie názvy: Cdc2, p34.</p>"
},
{
  id: "cak", title: "CAK – kináza, ktorá zapína CDK", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["CAK"],
  short: "Kináza, ktorá na dvojicu cyklín–CDK pridá fosfát, a tým ju zapne naplno.",
  body: "<p>Je to CDK7 s cyklínom H; pracuje stále, preto cyklus neriadi.</p>"
},
{
  id: "mpf", title: "MPF – faktor vstupu do mitózy", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["MPF"],
  short: "Starší názov dvojice cyklín B a CDK1; najprv sa poznal len ako faktor cytoplazmy, ktorý spúšťa mitózu.",
  body: ""
},
{
  id: "spf", title: "SPF – faktor vstupu do S fázy", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["SPF"],
  short: "Starší názov CDK s cyklínom E alebo A, ktorá spúšťa kopírovanie DNA.",
  body: ""
},
{
  id: "wee1", title: "Wee1", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["Wee1"],
  short: "Kináza, ktorá na CDK1 pripojí brzdiaci fosfát, a tak drží bunku pred mitózou.",
  body: "<p>Jej inhibítory sa klinicky skúšajú pri nádoroch, ktoré stratili kontrolu pred S fázou.</p>"
},
{
  id: "cdc25", title: "Cdc25", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["Cdc25"],
  short: "Fosfatáza, ktorá z CDK1 odstráni brzdiaci fosfát a tým otvorí mitózu.",
  body: "<p>Prvé molekuly Cdc25 zrejme zapne kináza Plk1, ďalšie už zapnutá CDK1.</p><p class=\"chain\">zlom DNA → Chk1 a Chk2 → Cdc25 vypnutá → mitóza sa nezačne</p>"
},
{
  id: "inhibitory-cdk", title: "Inhibítory CDK", kde: "17_regulacia_cyklu#sec-17-2",
  match: ["inhibítor(?:y|om|u|ov|a)? CDK(?!4)"], csMatch: ["CIP/KIP", "INK4"],
  short: "Bielkoviny, ktoré sadnú na dvojicu cyklín–CDK a zastavia ju.",
  body: "<ul><li><b>CIP/KIP</b> — p21, p27, p57; brzdia CDK2, CDK4 aj CDK6.</li><li><b>INK4</b> — p15, p16, p18, p19; brzdia len CDK4 a CDK6.</li></ul>"
},
{
  id: "p21", title: "p21", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["p21"],
  short: "Inhibítor CDK, ktorého gén <i>CDKN1A</i> zapne p53 po poškodení DNA; bunka sa zastaví pred S fázou.",
  body: "<p>Bielkovina Ras, ktorú niektoré práce píšu p21Ras, je iná bielkovina.</p>"
},
{
  id: "p27", title: "p27", kde: "17_regulacia_cyklu#sec-17-3",
  match: [], csMatch: ["p27", "p57"],
  short: "Inhibítor CDK, ktorého pribúda, keď chýba mitogén alebo keď sa bunky dotýkajú; bunka potom odíde do G0.",
  body: ""
},
{
  id: "p16", title: "p16", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["p1[5689]"],
  short: "Inhibítor CDK4 a CDK6 z rodiny INK4 (gén <i>CDKN2A</i>); v nádoroch býva vyradený.",
  body: ""
},
{
  id: "scf", title: "SCF", kde: "17_regulacia_cyklu#sec-17-2",
  match: [], csMatch: ["SCF"],
  short: "Ligáza, ktorá na cyklín E pripojí reťazec ubikvitínov, aby ho rozložil proteazóm.",
  body: ""
},
{
  id: "apc-c", title: "APC/C", kde: "17_regulacia_cyklu#sec-17-5",
  match: [], csMatch: ["APC/C"],
  short: "Ligáza, ktorá ubikvitínom označí sekurín a cyklín B; tým pustí sesterské chromatídy a ukončí mitózu.",
  body: "<ul><li><b>Vypnutá</b> — drží ju Mad2, kým je čo len jeden kinetochór voľný.</li><li><b>Zapnutá</b> — pomocou Cdc20 po pripojení posledného.</li><li><b>Skorá G1</b> — pracuje ďalej, preto bunka začína s malou aktivitou CDK.</li></ul>"
},
{
  id: "mitogen", title: "Mitogén", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["mitogén(?:y|u|om|ov|e|och)?"],
  short: "Signál z okolia, ktorý bunku podnieti k deleniu; uvoľní brzdy fázy G1.",
  body: "<p class=\"chain\">mitogén → Ras–MAPK → cyklín D → fosfát na Rb → S fáza</p><p>Rastový faktor v užšom zmysle bunku zväčšuje, faktor prežitia bráni jej zániku.</p>"
},
{
  id: "rb", title: "Rb", kde: "17_regulacia_cyklu#sec-17-3",
  match: [], csMatch: ["Rb"],
  short: "Bielkovina génu <i>RB1</i> (13q14), ktorá v G1 drží faktor E2F, a tým vypnuté gény S fázy.",
  body: "<p class=\"chain\">cyklín D–CDK4/6 → fosfát na Rb → voľný E2F → S fáza</p><p class=\"why\"><b>Prečo to je dôležité.</b> Bez Rb bunka na povolenie nečaká: tak sa začína retinoblastóm a tak obíde nádor lieky proti CDK4/6.</p>"
},
{
  id: "e2f", title: "E2F", kde: "17_regulacia_cyklu#sec-17-3",
  match: [], csMatch: ["E2F"],
  short: "Transkripčný faktor, ktorý zapína gény cyklínu E, cyklínu A a kopírovania DNA; v G1 ho drží Rb.",
  body: "<p>Zapína aj vlastný gén, preto sa kruh po preklopení poháňa sám.</p>"
},
{
  id: "ap-1", title: "AP-1", kde: "17_regulacia_cyklu#sec-17-3",
  match: [], csMatch: ["AP-1"],
  short: "Transkripčný faktor, ktorý po mitogéne pomáha zapnúť gén cyklínu D1.",
  body: ""
},
{
  id: "restrikcny-bod", title: "Reštrikčný bod", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["reštrikčn\\w* bod\\w*"],
  short: "Miesto koncom G1, za ktorým sa kruh Rb a E2F udrží aj bez mitogénu a bunka vstúpi do S.",
  body: "<ul><li><b>Pred ním</b> — bez mitogénu E2F zhasne a bunka odíde do G0.</li><li><b>Za ním</b> — bunka mitogén na vstup do S nepotrebuje.</li></ul><p>Podľa merania z roku 2023 sa bunka bez mitogénu môže vrátiť do pokoja ešte aj zo S a G2.</p>"
},
{
  id: "start-kvasinka", title: "Štart", kde: "17_regulacia_cyklu#sec-17-3",
  match: [], csMatch: ["Štart"],
  short: "Miesto v G1 kvasinky, ktoré zodpovedá reštrikčnému bodu; rozhodujú pri ňom aj živiny a veľkosť bunky.",
  body: ""
},
{
  id: "inhibitory-cdk4-6", title: "Inhibítory CDK4/6", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["inhibítor\\w* CDK4/6", "palbociklib\\w*", "ribociklib\\w*", "abemaciklib\\w*"],
  short: "Lieky palbociklib, ribociklib a abemaciklib, ktoré nedovolia pripojiť fosfát na Rb a zastavia nádorovú bunku v G1.",
  body: "<ul><li><b>Použitie</b> — pokročilý karcinóm prsníka s hormónovými receptormi a bez HER2, spolu s hormónovou liečbou.</li><li><b>Nežiaduci účinok</b> — palbociklib a ribociklib hlavne neutropénia, rýchlo vratná; abemaciklib skôr hnačka.</li><li><b>Odolnosť</b> — nádor, ktorý stratil Rb.</li></ul>"
},
{
  id: "neutropenia", title: "Neutropénia", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["neutropéni\\w*"],
  short: "Málo neutrofilov v krvi; pri palbociklibe a ribociklibe preto, že sa dočasne nedelia ich predchodcovia.",
  body: ""
},
{
  id: "retinoblastom", title: "Retinoblastóm", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["retinoblastóm\\w*"],
  short: "Nádor sietnice, ktorý sa začína stratou Rb; bez nej je E2F stále voľný.",
  body: "<p>Vyradené musia byť obe alely <i>RB1</i>. Pri dedičnej forme je jedna chybná už v gaméte, druhú vyradí somatická mutácia.</p>"
},
{
  id: "hpv", title: "HPV – ľudský papilomavírus", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["ľudsk\\w* papilomavírus\\w*"], csMatch: ["HPV"],
  short: "Vírus, s ktorého vysokorizikovými typmi súvisí vyše 90 % karcinómov krčka maternice.",
  body: "<ul><li><b>E7</b> — vyradí Rb, bunka vstúpi do S bez povolenia.</li><li><b>E6</b> — vyradí p53, poškodená bunka sa nezastaví.</li></ul>"
},
{
  id: "atm", title: "ATM", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["ATM"],
  short: "Kináza, ktorá odpovie na zlom oboch vlákien DNA: zapne Chk2 a pripojí fosfát na p53.",
  body: "<p>Keď chýba, vznikne ataxia-teleangiektázia.</p>"
},
{
  id: "atr", title: "ATR", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["ATR"],
  short: "Kináza, ktorá odpovie na obnažené jedno vlákno DNA, napríklad keď kopírovanie uviazne; zapne Chk1.",
  body: ""
},
{
  id: "chk", title: "Chk1 a Chk2", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["Chk[12]", "CHK[12]"],
  short: "Kinázy, ktoré hlásenie o poškodenej DNA prenesú na Cdc25 a zastavia bunku pred mitózou.",
  body: "<ul><li><b>Chk1</b> — zapína ju ATR.</li><li><b>Chk2</b> — zapína ju ATM.</li></ul>"
},
{
  id: "p53", title: "p53", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["p53", "TP53"],
  short: "Transkripčný faktor (gén <i>TP53</i>, 17p13.1), ktorý po poškodení DNA cyklus zastaví alebo spustí apoptózu.",
  body: "<div class=\"fork\"><div><b>Škoda sa dá opraviť</b><br>p21 → CDK2 stojí → oprava</div><div><b>Škoda je priveľká</b><br>PUMA, NOXA, BAX → apoptóza</div></div><p>Zdravá bunka jej má málo, lebo ju MDM2 posiela na rozklad.</p><p class=\"why\"><b>Prečo to je dôležité.</b> <i>TP53</i> je najčastejšie mutovaný gén ľudských nádorov; zdedená mutácia spôsobuje Li–Fraumeniho syndróm.</p>"
},
{
  id: "mdm2", title: "MDM2", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["MDM2"],
  short: "Ligáza, ktorá na p53 pripája ubikvitín, a tým ju posiela na rozklad; jej gén zapína sama p53.",
  body: "<ul><li><b>Zlom DNA</b> — fosfát z ATM väzbu MDM2 oslabí, p53 sa hromadí.</li><li><b>Priveľký signál na delenie</b> — MDM2 zadrží bielkovina ARF.</li><li><b>Výroba ribozómov stojí</b> — MDM2 zablokujú voľné ribozómové bielkoviny L5 a L11.</li><li><b>Liposarkóm</b> — génu <i>MDM2</i> je veľa kópií, p53 je vyradená.</li></ul>"
},
{
  id: "puma-noxa-bax", title: "PUMA, NOXA a BAX", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["PUMA", "NOXA", "BAX"],
  short: "Bielkoviny, ktoré spúšťajú apoptózu; ich gény zapne p53, keď je poškodenie DNA priveľké.",
  body: ""
},
{
  id: "bcl-2", title: "Bcl-2", kde: "46_apoptoza_nekroza#sub-46-2-1",
  match: [], csMatch: ["Bcl-2", "BCL2"],
  short: "Bielkovina, ktorá apoptóze bráni; jej gén p53 tlmí.",
  body: ""
},
{
  id: "apoptoza", title: "Apoptóza", kde: "46_apoptoza_nekroza#sec-46-2",
  match: ["apoptóz\\w*"],
  short: "Riadený zánik bunky; spúšťa ho napríklad p53, keď sa poškodená DNA nedá opraviť.",
  body: "<p>Spolu s delením určuje, koľko buniek tkanivo má.</p>"
},
{
  id: "arf", title: "ARF", kde: "17_regulacia_cyklu#sec-17-4",
  match: [], csMatch: ["ARF"],
  short: "Bielkovina, ktorá pri priveľkom signáli z Ras alebo Myc zadrží MDM2; p53 potom stúpne a delenie zastaví.",
  body: ""
},
{
  id: "ataxia-teleangiektazia", title: "Ataxia-teleangiektázia", kde: "17_regulacia_cyklu#sec-17-4",
  match: ["ataxi\\w*-teleangiektázi\\w*"],
  short: "Autozómovo recesívna choroba, pri ktorej chýba kináza ATM a zlom DNA nemá kto ohlásiť.",
  body: "<ul><li><b>Prejav</b> — neistá chôdza, rozšírené drobné cievy na oku a koži, slabá imunita.</li><li><b>Riziko</b> — lymfómy a leukémie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Rádioterapia je kontraindikovaná, pacient je na žiarenie zvýšene citlivý.</p>"
},
{
  id: "li-fraumeni", title: "Li–Fraumeniho syndróm", kde: "17_regulacia_cyklu#sec-17-4",
  match: ["Li–Fraumeniho syndróm\\w*"],
  short: "Dominantne dedičný sklon k nádorom zo zdedenej mutácie <i>TP53</i>.",
  body: "<ul><li><b>Nádory</b> — prsník, kosti, mäkké tkanivá, mozog, kôra nadobličiek; polovica pred 40. rokom.</li><li><b>Celoživotné riziko</b> — pri klasickej forme ženy asi 90 %, muži asi 70 %.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Ožarovaniu sa lekár podľa možnosti vyhne, raz za rok sa robí magnetická rezonancia celého tela.</p>"
},
{
  id: "liposarkom", title: "Liposarkóm", kde: "17_regulacia_cyklu#sec-17-4",
  match: ["liposarkóm\\w*"],
  short: "Zhubný nádor tukového tkaniva; gén <i>MDM2</i> má často vo veľa kópiách, a tak p53 vyradí aj bez mutácie <i>TP53</i>.",
  body: ""
},
{
  id: "osteosarkom", title: "Osteosarkóm", kde: "17_regulacia_cyklu#sec-17-4",
  match: ["osteosarkóm\\w*"],
  short: "Zhubný nádor kosti; patrí k nádorom Li–Fraumeniho syndrómu.",
  body: ""
},
{
  id: "kontrolny-bod-vretienka", title: "Kontrolný bod vretienka", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["kontroln\\w* bod\\w* vretienka"],
  short: "Kontrola v metafáze: kým je čo len jeden kinetochór voľný, chromatídy sa nerozídu.",
  body: "<p class=\"chain\">voľný kinetochór → Mad2 → APC/C vypnutá → sekurín drží separázu</p><p class=\"why\"><b>Prečo to je dôležité.</b> Keď zlyhá, jedna bunka dostane chromozóm navyše a druhej chýba.</p>"
},
{
  id: "mad2", title: "Mad2", kde: "17_regulacia_cyklu#sec-17-5",
  match: [], csMatch: ["Mad2"],
  short: "Bielkovina, ktorá sa viaže na voľný kinetochór a zadrží Cdc20; APC/C preto ostane vypnutá.",
  body: ""
},
{
  id: "cdc20", title: "Cdc20", kde: "17_regulacia_cyklu#sec-17-5",
  match: [], csMatch: ["Cdc20"],
  short: "Bielkovina, ktorá zapne APC/C, keď sa pripojí posledný kinetochór.",
  body: ""
},
{
  id: "sekurin", title: "Sekurín", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["sekurín\\w*"],
  short: "Bielkovina, ktorá blokuje separázu, kým ju APC/C neoznačí na rozklad.",
  body: ""
},
{
  id: "separaza", title: "Separáza", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["separáz\\w*"],
  short: "Enzým, ktorý prestrihne kohezín, a tým uvoľní sesterské chromatídy do anafázy.",
  body: ""
},
{
  id: "abscisny-bod", title: "Abscisný kontrolný bod", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["abscisn\\w* kontroln\\w* bod\\w*"],
  short: "Kontrola na konci cytokinézy: keď medzi bunkami uviazne DNA, kináza Aurora B oddiali posledný strih.",
  body: ""
},
{
  id: "tetraploidia", title: "Tetraploidia", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["tetraploid\\w*"],
  short: "Štyri sady chromozómov namiesto dvoch, napríklad po nepodarenej cytokinéze.",
  body: "<p>V nádore býva medzikrokom k aneuploidii.</p>"
},
{
  id: "endomitoza", title: "Endomitóza", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["endomitóz\\w*"],
  short: "Mitóza, ktorá sa začne, ale nedokončí, takže v bunke pribudnú sady chromozómov; tak dozrieva megakaryocyt.",
  body: ""
},
{
  id: "endoreduplikacia", title: "Endoreduplikácia", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["endoreduplikáci\\w*"],
  short: "Kopírovanie DNA bez mitózy; takto rastie obrovská bunka trofoblastu v placente.",
  body: ""
},
{
  id: "mozaikova-aneuploidia", title: "Mozaiková pestrá aneuploidia", kde: "17_regulacia_cyklu#sec-17-5",
  match: ["mozaikov\\w* pestr\\w* aneuploidi\\w*"],
  short: "Vzácna recesívna porucha génu <i>BUB1B</i> pre kontrolný bod vretienka: bunky jedného človeka majú rôzne chybné počty chromozómov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zvyšuje sklon k nádorom.</p>"
},
{
  id: "rastovy-faktor", title: "Rastový faktor", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["rastov\\w* faktor\\w*"],
  short: "Spoločný názov signálov, ktoré bunku zväčšujú, nútia deliť sa alebo jej bránia zahynúť.",
  body: "<ul><li><b>Spustí delenie</b> — mitogén: PDGF v rane, erytropoetín pri tvorbe krvi, interleukín 2 pri T-lymfocytoch.</li><li><b>Bráni zániku</b> — faktor prežitia: NGF pri časti neurónov.</li><li><b>Podporí rast aj delenie</b> — IGF-1, ktorý pečeň vydá po rastovom hormóne.</li></ul>"
},
{
  id: "faktor-prezitia", title: "Faktor prežitia", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["faktor\\w* prežitia"],
  short: "Signál, ktorý bunke bráni zahynúť apoptózou, napríklad NGF pri neurónoch.",
  body: ""
},
{
  id: "ngf", title: "NGF – nervový rastový faktor", kde: "17_regulacia_cyklu#sec-17-6",
  match: [], csMatch: ["NGF"],
  short: "Faktor, ktorý vydáva cieľové tkanivo neurónu a drží ním časť neurónov pri živote; ich výbežky po ňom rastú, deliť sa nezačnú.",
  body: ""
},
{
  id: "pdgf", title: "PDGF – rastový faktor z doštičiek", kde: "17_regulacia_cyklu#sec-17-6",
  match: [], csMatch: ["PDGF"],
  short: "Mitogén, ktorý uvoľnia doštičky v zrazenine; fibroblasty sa po ňom delia a rana sa hojí.",
  body: ""
},
{
  id: "interleukin-2", title: "Interleukín 2", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["interleukín\\w* 2"],
  short: "Signál, ktorý si T-lymfocyt po rozpoznaní antigénu vyrobí sám a po ktorom sa delí.",
  body: ""
},
{
  id: "igf-1", title: "IGF-1 (somatomedín C)", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["somatomedín\\w*(?: C)?"], csMatch: ["IGF-1"],
  short: "Faktor, ktorý do krvi vydá pečeň po rastovom hormóne; podporuje rast a delenie buniek.",
  body: ""
},
{
  id: "rastovy-hormon", title: "Rastový hormón (somatotropín)", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["rastov\\w* hormón\\w*", "somatotropín\\w*"],
  short: "Hormón hypofýzy, ktorý pôsobí na rast hlavne cez IGF-1 z pečene.",
  body: ""
},
{
  id: "estradiol", title: "Estradiol", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["estradiol\\w*"],
  short: "Steroidný hormón zo skupiny estrogénov; zrýchľuje delenie nádoru prsníka, ktorý má jeho receptor.",
  body: ""
},
{
  id: "kontaktna-inhibicia", title: "Kontaktná inhibícia", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["kontaktn\\w* inhibíci\\w*"],
  short: "Normálne bunky sa prestanú deliť, keď pokryjú misku a dotýkajú sa.",
  body: "<p class=\"chain\">dotyk → YAP vyradený → menej cyklínu D, viac p27 → bunka odíde do G0</p><p class=\"why\"><b>Prečo to je dôležité.</b> Nádorové bunky túto zábranu nemajú.</p>"
},
{
  id: "yap", title: "YAP", kde: "17_regulacia_cyklu#sec-17-6",
  match: [], csMatch: ["YAP"],
  short: "Bielkovina, ktorá pomáha zapínať gény delenia; dotyk susedných buniek ju vyradí.",
  body: ""
},
{
  id: "zavislost-od-prichytenia", title: "Závislosť od prichytenia", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["závislos\\w* od prichytenia"],
  short: "Normálna bunka ostane stáť v G1, kým sa nemá čoho chytiť.",
  body: ""
},
{
  id: "anoikis", title: "Anoikis", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["anoikis"],
  short: "Apoptóza epitelovej bunky, ktorá sa odtrhla od podkladu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nádorová bunka jej unikne a prežije aj bez prichytenia.</p>"
},
{
  id: "synchronizacia", title: "Synchronizácia kultúry", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["synchronizáci\\w*"],
  short: "Zastavenie buniek kultúry v tom istom mieste cyklu, napríklad odobratím séra alebo plnou miskou.",
  body: ""
},
{
  id: "fytohemaglutinin", title: "Fytohemaglutinín", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["fytohemaglutinín\\w*"], csMatch: ["PHA"],
  short: "Rastlinný lektín (bielkovina, ktorá sa viaže na cukry); v kultúre vyvedie lymfocyty z G0 do delenia, preto sa používa pri vyšetrení karyotypu.",
  body: ""
},
{
  id: "konkanavalin-a", title: "Konkanavalín A", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["konkanavalín\\w*(?: A)?"],
  short: "Rastlinný lektín, po ktorom sa v kultúre delia T-lymfocyty, podobne ako po fytohemaglutiníne.",
  body: ""
},
{
  id: "interleukin-3", title: "Interleukín 3", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["interleukín\\w* 3"],
  short: "Signál aktivovaného T-lymfocytu, po ktorom sa v kostnej dreni množia predchodcovia krviniek.",
  body: ""
},
{
  id: "onkogen", title: "Onkogén", kde: "17_regulacia_cyklu#sec-17-3",
  match: ["onkogén(?:y|u|om|ov|e|och|mi)?"],
  short: "Gén, ktorý delenie bunky zapne natrvalo a tým ju môže zmeniť na nádorovú.",
  body: "<p>Vzniká z normálneho génu pre niektorý stupeň dráhy mitogénu:</p><ul><li><b>Rastový faktor</b> — <i>SIS</i> (dnes <i>PDGFB</i>), <i>INT2</i> (dnes <i>FGF3</i>).</li><li><b>Receptor</b> — <i>ERBB</i>.</li><li><b>Prenos vnútri bunky</b> — <i>RAS</i>, <i>SRC</i>, <i>ABL</i>.</li><li><b>Transkripčný faktor</b> — <i>MYC</i>, <i>FOS</i>, <i>JUN</i>.</li></ul>"
},
{
  id: "anemia-oblicky", title: "Anémia pri chorobe obličiek", kde: "17_regulacia_cyklu#sec-17-6",
  match: ["anémi\\w* pri chorobe obličiek"],
  short: "Málo erytrocytov preto, že poškodená oblička vyrába málo erytropoetínu.",
  body: "<p>Liečba hormón nahradí alebo zvýši jeho vlastnú tvorbu.</p>"
}
);
