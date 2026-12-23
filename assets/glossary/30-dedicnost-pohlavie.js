/* Glosár — kap. 30 Dedičnosť viazaná na pohlavie a sex chromatín; fakty z pracovne/30_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "par2", title: "PAR2", kde: "30_dedicnost_pohlavie#sec-30-1",
  match: [], csMatch: ["PAR2"],
  short: "Menšia pseudoautozomálna oblasť na konci dlhých ramien X a Y (320 kb); gény PAR majú obe pohlavia dvakrát.",
  body: ""
},
{
  id: "hemizygot", title: "Hemizygot", kde: "30_dedicnost_pohlavie#sec-30-1",
  match: ["hemizygot\\w*"],
  short: "Jedinec s jednou kópiou génu, lebo druhý homológ chýba; muž je hemizygotný pre gény X, ktoré nemajú pár na Y.",
  body: "<p class=\"chain\">gén na X nemá pár na Y → muž má jednu kópiu → recesívna alela sa prejaví</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sú choroby XR u mužov oveľa častejšie než u žien.</p>"
},
{
  id: "sox9", title: "SOX9", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: [], csMatch: ["SOX9"],
  short: "Transkripčný faktor, ktorého prepis SRY v Sertoliho bunkách silno zvýši; spolu s FGF9 udržuje vývin semenníka.",
  body: ""
},
{
  id: "fgf9", title: "FGF9", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: [], csMatch: ["FGF9"],
  short: "Rastový faktor, ktorý sa pod vplyvom SRY zvýši spolu so SOX9; obaja sa navzájom posilňujú.",
  body: ""
},
{
  id: "wnt4-rspo1", title: "Wnt4 a RSPO1", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: [], csMatch: ["Wnt4", "RSPO1"],
  short: "Signály dráhy β-katenínu, ktoré potlačia SOX9 aj FGF9; bez SRY z nich vznikne vaječník.",
  body: ""
},
{
  id: "beta-katenin", title: "β-katenín", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["β-katenín\\w*"],
  short: "Bielkovina signálnej dráhy Wnt; v gonáde bez SRY potlačí SOX9 aj FGF9 a gonáda sa vyvinie na vaječník.",
  body: ""
},
{
  id: "androgeny", title: "Androgény", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["androgén\\w*"],
  short: "Mužské pohlavné hormóny; pôsobia cez androgénový receptor, preto bez funkčného receptora mužský vzhľad nevznikne.",
  body: ""
},
{
  id: "ar-gen", title: "AR (gén androgénového receptora)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["androgénov\\w* receptor\\w*"], csMatch: ["\\bAR\\b"],
  short: "Gén na X (Xq11–12) pre androgénový receptor; jeho strata dáva u ženy 46,XY úplnú necitlivosť na androgény.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pozor: skratka AR znamená pri dedičnosti autozómovo recesívnu, tu je to gén.</p>"
},
{
  id: "gonada", title: "Gonáda", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["gonád\\w*"],
  short: "Pôvodne neurčená pohlavná žľaza plodu; môže sa vyvinúť na semenník aj na vaječník.",
  body: ""
},
{
  id: "dsd", title: "Poruchy vývinu pohlavia (DSD)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["poruch\\w* vývinu pohlavia", "disorders? of sex development"], csMatch: ["DSD"],
  short: "Stavy, pri ktorých sa chromozómové, gonádové alebo anatomické pohlavie nezhodujú; triedia sa podľa karyotypu na DSD pohlavných chromozómov, 46,XY DSD a 46,XX DSD.",
  body: ""
},
{
  id: "swyerov-syndrom", title: "Swyerov syndróm", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["Swyerov\\w* syndróm\\w*", "úpln\\w* gonádov\\w* dysgenéz\\w*"],
  short: "Úplná gonádová dysgenéza 46,XY: semenník nevznikne, gonáda ostane vláknitým prúžkom bez hormónov a žena má maternicu, no puberta sama nepríde.",
  body: "<p class=\"chain\">SRY alebo iný gén dráhy nefunguje → nevzniknú Sertoliho bunky → chýba AMH aj testosterón → ženský vzhľad s maternicou</p><p class=\"why\"><b>Prečo to je dôležité.</b> Gonáda s materiálom Y sa môže zvrhnúť na nádor, preto sa odstraňuje; variant SRY má asi 15 % pacientok.</p>"
},
{
  id: "amh", title: "Anti-Müllerov hormón (AMH)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["anti-Müllerov\\w* hormón\\w*"], csMatch: ["AMH"],
  short: "Hormón Sertoliho buniek plodu, ktorý odstráni Müllerove vývody, základ maternice a vajíčkovodov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Maternica u človeka 46,XY prezradí, že semenník AMH netvoril; pri necitlivosti na androgény AMH pôsobí a maternica chýba.</p>"
},
{
  id: "mullerove-vyvody", title: "Müllerove vývody", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["Müllerov\\w* vývod\\w*", "Müllerov\\w* štruktúr\\w*"],
  short: "Párové embryové vývody, z ktorých vzniknú maternica, vajíčkovody a horná časť pošvy; bez AMH sa zachovajú.",
  body: ""
},
{
  id: "muz-46xx", title: "Muž 46,XX", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["mu\\w* 46,XX"],
  short: "Muž bez Y, ktorému semenník spustil gén SRY prenesený na X; má malé semenníky bez spermií, často gynekomastiu a normálny intelekt.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Chýbajú mu oblasti AZF z dlhého ramena Y, preto je neplodný; výskyt asi 1 z 20 000 mužov.</p>"
},
{
  id: "tdf", title: "Faktor určujúci semenník (TDF)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["faktor\\w* určujúc\\w* semenník"], csMatch: ["TDF"],
  short: "Starší názov hľadaného génu na Y, ktorý spúšťa vývin semenníka; ukázal sa ním gén SRY.",
  body: ""
},
{
  id: "ciastocna-dysgeneza", title: "Čiastočná gonádová dysgenéza", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["čiastočn\\w* gonádov\\w* dysgenéz\\w*"],
  short: "Semenník sa vyvinie len nedokonale a tvorí málo testosterónu aj AMH; genitálie sú atypické a časť Müllerových štruktúr ostáva.",
  body: ""
},
{
  id: "ais", title: "Necitlivosť na androgény (AIS)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["necitlivos\\w* na androgén\\w*"], csMatch: ["AIS"],
  short: "Stav 46,XY, pri ktorom zmenený androgénový receptor (gén AR na X) neodpovedá na testosterón; podľa zvyšnej činnosti receptora úplná (CAIS), čiastočná (PAIS) alebo ľahká.",
  body: "<p class=\"chain\">AR na X zmenený → semenníky tvoria testosterón aj AMH, ale tkanivá nereagujú → ženský alebo nedostatočne mužský vzhľad bez maternice</p>"
},
{
  id: "pais", title: "PAIS", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: [], csMatch: ["PAIS"],
  short: "Čiastočná necitlivosť na androgény: receptor prepustí časť signálu a genitálie sú od takmer ženských po takmer mužské.",
  body: ""
},
{
  id: "morris", title: "Morrisov syndróm", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["Morrisov\\w* syndróm\\w*"],
  short: "Eponym necitlivosti na androgény (staršie testikulárna feminizácia); nejde o dysgenézu gonád, semenníky sú vyvinuté.",
  body: ""
},
{
  id: "gonadektomia", title: "Gonadektómia", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["gonadektómi\\w*"],
  short: "Chirurgické odstránenie gonády; pri dysgenetickej gonáde s Y sa robí pre riziko nádoru.",
  body: ""
},
{
  id: "map3k1-nr5a1", title: "MAP3K1 a NR5A1", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: [], csMatch: ["MAP3K1", "NR5A1"],
  short: "Ďalšie gény dráhy vývinu semenníka; ich zmeny vysvetlia časť Swyerovho syndrómu bez zmeny SRY.",
  body: ""
},
{
  id: "ovotestikularna-dsd", title: "Ovotestikulárna DSD (pravý hermafroditizmus)", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["ovotestikulárn\\w* DSD", "ovotest(?:is|es|isu|isom)\\b", "prav\\w* hermafroditizm\\w*"],
  short: "Človek má tkanivo vaječníka aj semenníka – v jednej gonáde (ovotestis) alebo na každej strane inú gonádu; najčastejšie s karyotypom 46,XX, menej často 46,XY alebo chimérou 46,XX/46,XY.",
  body: ""
},
{
  id: "cais", title: "CAIS", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["úpln\\w* necitlivos\\w* na androgén\\w*"], csMatch: ["CAIS"],
  short: "Úplná necitlivosť na androgény: karyotyp 46,XY, semenníky v bruchu alebo slabinovom kanáli tvoria testosterón aj AMH, no receptor nefunguje – vzhľad je ženský, maternica chýba.",
  body: ""
},
{
  id: "cah-cyp21a2", title: "CYP21A2 a vrodená hyperplázia nadobličiek", kde: "30_dedicnost_pohlavie#sec-30-2",
  match: ["vroden\\w* hyperplázi\\w* nadobličiek"], csMatch: ["CYP21A2"],
  short: "Gén 21-hydroxylázy; jeho porucha vedie u dievčaťa 46,XX k atypickému vývinu genitálií.",
  body: ""
},
{
  id: "lyonizacia", title: "Inaktivácia X (lyonizácia)", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["inaktivác\\w* X", "lyonizáci\\w*", "X-inaktivác\\w*"],
  short: "Dej, ktorým sa v každej somatickej bunke ženy trvalo umlčí jeden X, aby žena mala rovnako veľa činných génov X ako muž.",
  body: "<p class=\"chain\">okolo implantácie sa v bunke vyberie jeden X → Xist ho obalí → Polycomb a metylácia ho udržia → dcérske bunky zdedia ten istý vypnutý X</p><p class=\"why\"><b>Prečo to je dôležité.</b> Žena je mozaika dvoch klonov, preto sa prenášačky chorôb XR môžu prejaviť.</p>"
},
{
  id: "lyonova", title: "Mary Lyonová", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["Lyonov\\w*"], csMatch: ["Lyonov\\w*"],
  short: "Britská genetička, ktorá roku 1961 navrhla, že sa v ženskom embryu jeden X náhodne inaktivuje.",
  body: ""
},
{
  id: "mozaika-x", title: "Mozaika buniek", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["mozaik\\w* dvoch klon\\w*", "mozaik\\w* \\w*\\s?klon\\w*"],
  short: "Tkanivo, v ktorom časť buniek má činný jeden X a časť druhý; škvrny srsti korytnačkovej mačky sú také klony.",
  body: ""
},
{
  id: "heteropyknoza", title: "Heteropyknóza", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["heteropyknóz\\w*"],
  short: "Zhustenie vypnutého X: ostáva zhustený aj vo fázach, v ktorých sú ostatné chromozómy rozvoľnené.",
  body: ""
},
{
  id: "epiblast", title: "Epiblast", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["epiblast\\w*"],
  short: "Časť skorého zárodku, z ktorej vznikne telo; u myši sa v ňom otcov X znovu zapne a každá bunka vyberie X náhodne.",
  body: ""
},
{
  id: "trofoblast", title: "Trofoblast", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["trofoblast\\w*"],
  short: "Vonkajšia vrstva skorého zárodku; u myši v nej ostáva umlčaný otcov X.",
  body: ""
},
{
  id: "blaschkove-linie", title: "Blaschkove línie", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["Blaschkov\\w* líni\\w*"],
  short: "Dráhy, po ktorých sa v koži šíria klony buniek; mozaika vypnutého X sa na koži ukáže v pásoch pozdĺž nich.",
  body: ""
},
{
  id: "hed", title: "X-viazaná hypohidrotická ektodermová dysplázia", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["hypohidrotick\\w* ektodermov\\w* dysplázi\\w*"], csMatch: ["HED"],
  short: "Choroba XR s poruchou potných žliaz; prenášačky majú žľazy činné a nečinné v pásoch.",
  body: ""
},
{
  id: "y-chromatin", title: "Y-chromatín", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: ["Y-chromatín\\w*", "Y-telies\\w*"],
  short: "Svetlý bod v jadre mužskej bunky po farbení chinakrínom: konštitutívny heterochromatín Yq12.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Dĺžka Yq12 sa medzi mužmi líši, preto sa Y-chromatín na určovanie pohlavia nehodí.</p>"
},
{
  id: "yq12", title: "Yq12", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: [], csMatch: ["Yq12"],
  short: "Pásmo na konci dlhého ramena Y tvorené konštitutívnym heterochromatínom.",
  body: ""
},
{
  id: "chinakrin", title: "Chinakrín", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: ["chinakrín\\w*"],
  short: "Fluorescenčné farbivo, ktoré zvýrazní pruhy chromozómov (Q-pruhy) a heterochromatín Yq12 aj v jadre interfázy.",
  body: ""
},
{
  id: "palicka-neutrofil", title: "Palička (drumstick)", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: ["paličk\\w*", "drumstick\\w*", "Davidsonov\\w* telies\\w*"],
  short: "Prívesok tvaru paličky na jadre neutrofilu žien, ktorý nesie vypnutý X; v krvnom nátere je to sex chromatín.",
  body: ""
},
{
  id: "barr-bertram", title: "Barr a Bertram", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: [], csMatch: ["Barr a Bertram\\w*", "Barra a Bertrama"],
  short: "Autori, ktorí roku 1949 opísali sex chromatín v jadrách samíc.",
  body: ""
},
{
  id: "klinefelter", title: "Klinefelterov syndróm", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: ["Klinefelter\\w*"],
  short: "Muž s karyotypom 47,XXY; má jedno Barrovo teliesko, no test steru ho nespoľahlivo zachytí.",
  body: ""
},
{
  id: "konduktorka", title: "Prenášačka (konduktorka)", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["prenášačk\\w*", "konduktork\\w*"],
  short: "Zdravá heterozygotná žena, ktorá nesie zmenenú alelu na jednom X a odovzdá ju polovici detí.",
  body: ""
},
{
  id: "xr", title: "XR", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["XR choroba", "choroby XR"], csMatch: ["XR"],
  short: "X-viazaná recesívna dedičnosť: muž s jednou zmenenou alelou je chorý, žena až s dvoma.",
  body: ""
},
{
  id: "xd", title: "XD", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: [], csMatch: ["XD"],
  short: "X-viazaná dominantná dedičnosť: stačí jedna zmenená kópia; ženy sú choré častejšie.",
  body: ""
},
{
  id: "holandricka", title: "Y-viazaná (holandrická) dedičnosť", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["holandrick\\w*", "Y-viazan\\w*"],
  short: "Gén na Y mimo PAR prejde z otca na všetkých synov a na žiadnu dcéru.",
  body: ""
},
{
  id: "znak-obmedzeny", title: "Znak obmedzený pohlavím", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["znak\\w* obmedzen\\w* pohlavím"],
  short: "Znak, ktorého gén leží na autozóme, no prejaví sa len u jedného pohlavia.",
  body: ""
},
{
  id: "znak-ovplyvneny", title: "Znak ovplyvnený pohlavím", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["znak\\w* ovplyvnen\\w* pohlavím"],
  short: "Znak s autozómovým génom, ktorý sa pri tom istom genotype prejaví u pohlaví rôzne často.",
  body: ""
},
{
  id: "hfe", title: "HFE (hemochromatóza)", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["hemochromatóz\\w*"], csMatch: ["HFE"],
  short: "Gén, pri ktorého recesívnej hemochromatóze je penetrancia nízka a klinicky ochorejú častejšie muži.",
  body: ""
},
{
  id: "phex", title: "PHEX a hypofosfatemická rachitída", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["hypofosfatemick\\w* rachitid\\w*"], csMatch: ["PHEX"],
  short: "X-viazaná dominantná choroba; kosti sú mäkké pre nízky fosfát, príčinou sú zmeny génu PHEX.",
  body: ""
},
{
  id: "incontinentia-pigmenti", title: "Incontinentia pigmenti", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["incontinenti\\w* pigmenti"], csMatch: ["IKBKG"],
  short: "XD choroba (gén IKBKG), pri ktorej sa väčšina mužských plodov potratí; zo živonarodených detí chorej matky je asi po tretine zdravých dcér, chorých dcér a zdravých synov.",
  body: ""
},
{
  id: "rett", title: "Rettov syndróm", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["Rettov\\w* syndróm\\w*"],
  short: "Ťažká porucha vývinu mozgu dievčat s mutáciou génu MECP2; vo vyše 99 % vzniká novou mutáciou.",
  body: ""
},
{
  id: "mecp2", title: "MECP2", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: [], csMatch: ["MECP2"],
  short: "Gén na X, ktorého zmena spôsobuje Rettov syndróm; chlapec s takou zmenou má ťažkú encefalopatiu od narodenia.",
  body: ""
},
{
  id: "azf-delecie", title: "Delécie AZF", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["delécie AZF"],
  short: "Strata oblastí AZF na Y: muž netvorí spermie alebo ich tvorí málo; väčšinou vznikne nanovo.",
  body: ""
},
{
  id: "hemofilia", title: "Hemofília", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["hemofíli\\w*"],
  short: "Skupina porúch zrážania krvi; hemofília A a B sú XR, hemofília C autozómová.",
  body: "<p class=\"chain\">zmenený F8 alebo F9 → chýba faktor VIII alebo IX → krv sa zráža pomaly → krvácanie do kĺbov</p><p class=\"why\"><b>Prečo to je dôležité.</b> Závažnosť určí zvyšná aktivita faktora: pod 1 % ťažká, 1–5 % stredná, 5–40 % ľahká.</p>"
},
{
  id: "f8", title: "F8 (faktor VIII)", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["faktor\\w* VIII"], csMatch: ["F8"],
  short: "Gén na X pre koagulačný faktor VIII; jeho zmena je príčinou hemofílie A.",
  body: ""
},
{
  id: "f9", title: "F9 (faktor IX)", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["faktor\\w* IX"], csMatch: ["F9"],
  short: "Gén na X pre koagulačný faktor IX; jeho zmena je príčinou hemofílie B.",
  body: ""
},
{
  id: "f11", title: "F11 (faktor XI)", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["faktor\\w* XI\\b"], csMatch: ["F11"],
  short: "Autozómový gén pre faktor XI; jeho deficit je hemofília C.",
  body: ""
},
{
  id: "vwf-gen", title: "VWF", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: [], csMatch: ["VWF"],
  short: "Autozómový gén von Willebrandovho faktora; jeho poruchy dávajú von Willebrandovu chorobu.",
  body: ""
},
{
  id: "hemartroza", title: "Hemartróza", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["hemartróz\\w*"],
  short: "Krvácanie do kĺbu; pri ťažkej hemofílii vznikne aj bez úrazu.",
  body: ""
},
{
  id: "inverzia-f8", title: "Inverzia intrónu 22 génu F8", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["inverzi\\w* intrónu 22"],
  short: "Prestavba, ktorá vzniká v spermatogenéze a spôsobí asi 43–45 % ťažkej hemofílie A.",
  body: ""
},
{
  id: "emicizumab", title: "Emicizumab", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["emicizumab\\w*"],
  short: "Podkožne podávaná protilátka, ktorá napodobňuje aktivovaný faktor VIII; používa sa pri hemofílii A.",
  body: ""
},
{
  id: "viktoria", title: "Kráľovná Viktória", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["kráľovn\\w* Viktóri\\w*"],
  short: "Prenášačka hemofílie B; jej potomkovia niesli variant F9 c.278-3A>G.",
  body: ""
},
{
  id: "opsin", title: "Opsín", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["opsín\\w*"],
  short: "Bielkovina čapíkov sietnice; tri typy opsínov dávajú videnie farieb a gény L a M ležia na X.",
  body: ""
},
{
  id: "opn1lw-mw", title: "OPN1LW a OPN1MW", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: [], csMatch: ["OPN1LW", "OPN1MW"],
  short: "Gény na X pre opsín dlhých (červená, L) a stredných vĺn (zelená, M); ich zmena dáva červeno-zelenú poruchu farbocitu.",
  body: ""
},
{
  id: "protan-deutan", title: "Protan a deutan", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["protan\\w*", "deutan\\w*", "deuteranomáli\\w*", "deuteranopi\\w*"],
  short: "Protan je porucha L-čapíkov (červená), deutan porucha M-čapíkov (zelená); anomália znamená oslabenie, opia chýbanie.",
  body: ""
},
{
  id: "dalton", title: "John Dalton", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["Dalton\\w*"], csMatch: ["Dalton\\w*"],
  short: "Chemik, ktorého uchované oko ukázalo podľa DNA deuteranopiu: chýbal mu opsín M.",
  body: ""
},
{
  id: "col4a", title: "COL4A3, COL4A4, COL4A5", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: [], csMatch: ["COL4A[345]"],
  short: "Gény reťazcov α3, α4 a α5 kolagénu IV; COL4A5 leží na X a spôsobuje asi 80–85 % Alportovho syndrómu.",
  body: ""
},
{
  id: "hematuria", title: "Hematúria", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["hematúri\\w*"],
  short: "Krv v moči; pri Alportovom syndróme mikroskopická, vidno ju len pod mikroskopom.",
  body: ""
},
{
  id: "proteinuria", title: "Proteinúria", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["proteinúri\\w*"],
  short: "Bielkovina v moči; pri Alportovom syndróme sa pridá neskôr po hematúrii.",
  body: ""
},
{
  id: "von-willebrandova-choroba", title: "Von Willebrandova choroba", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["Von Willebrandov\\w* chorob\\w*"],
  short: "Autozómová porucha von Willebrandovho faktora; typy 1, 2A, 2B a 2M sa dedia dominantne, 2N a 3 recesívne; faktor stabilizuje faktor VIII, preto sa 2N môže tváriť ako hemofília A.",
  body: ""
},
{
  id: "papanicolaou", title: "Papanicolaouova metóda", kde: "30_dedicnost_pohlavie#sec-30-4",
  match: ["Papanicolaou\\w*"], csMatch: ["Papanicolaou\\w*"],
  short: "Farbenie bunkových náterov, ktorým sa pri hodnotení sex chromatínu zviditeľní Barrovo teliesko; teliesko má aj u ženy len časť jadier (3–5 %).",
  body: ""
},
{
  id: "duchenne-becker", title: "Duchennova a Beckerova dystrofia", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["Duchennov\\w* a Beckerov\\w*", "Beckerov\\w*"],
  short: "Dve svalové dystrofie viazané na X; ich výklad je v inej kapitole.",
  body: ""
},
{
  id: "xic", title: "XIC (inaktivačné centrum X)", kde: "30_dedicnost_pohlavie#sec-30-3",
  match: ["inaktivačn\\w* centr\\w*"], csMatch: ["XIC"],
  short: "Úsek X s génom Xist; z centra vybraného X sa prepisuje RNA Xist, ktorá obalí len tento X a vypne ho.",
  body: ""
},
{
  id: "coffin-lowry", title: "Coffin-Lowryho syndróm", kde: "30_dedicnost_pohlavie#sec-30-5",
  match: ["Coffin-Lowr\\w*"], csMatch: ["RPS6KA3"],
  short: "Choroba viazaná na X, dominantná (gén RPS6KA3): muži majú ťažkú intelektovú poruchu, ženy od veľmi miernej po ťažkú.",
  body: ""
},
{
  id: "christmasova-choroba", title: "Christmasova choroba", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["Christmasov\\w* chorob\\w*"],
  short: "Iný názov hemofílie B, ktorej príčinou je chýbajúci koagulačný faktor IX.",
  body: ""
},
{
  id: "lesch-nyhan", title: "Lesch–Nyhanov syndróm", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["Lesch[–-]Nyhan\\w*"], csMatch: ["HPRT1"],
  short: "Choroba XR s chýbajúcim enzýmom recyklácie purínov (gén HPRT1): nadbytok kyseliny močovej, neurologická porucha a sebapoškodzovanie.",
  body: ""
},
{
  id: "x-hyper-igm", title: "X-viazaný syndróm hyper-IgM", kde: "30_dedicnost_pohlavie#sec-30-6",
  match: ["X-viazan\\w* syndróm\\w* hyper-IgM"], csMatch: ["CD40LG"],
  short: "Imunodeficiencia XR: T-lymfocyt bez ligandu CD40 (gén CD40LG) nedovolí B-lymfocytu prepnúť triedu protilátok, preto tvorí hlavne IgM.",
  body: ""
}
);
