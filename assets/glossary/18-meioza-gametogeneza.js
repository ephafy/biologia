/* Glosár — kap. 18 Meióza, gametogenéza a oplodnenie; fakty z pracovne/18_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "gameta", title: "Gaméta (pohlavná bunka)", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["gamét\\w*", "pohlavn\\w* bun(?:ka|ky|ke|ku|kou|iek|kách|kami)"],
  short: "Vajíčko alebo spermia: haploidná bunka, ktorá pri oplodnení splynie s druhou.",
  body: "<ul><li><b>Vajíčko</b> — nesie zásoby pre zárodok.</li><li><b>Spermia</b> — nesie jadro, akrozóm a bičík.</li></ul>"
},
{
  id: "diploidny", title: "Diploidný (2n)", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["diploid\\w*"], csMatch: ["2n"],
  short: "Má dve sady chromozómov, jednu od matky a jednu od otca; telová bunka človeka 46.",
  body: "<p>Ploidia neráta DNA: po S fáze je bunka stále 2n, hoci má 4C.</p>"
},
{
  id: "haploidny", title: "Haploidný (n)", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["haploid\\w*"], csMatch: ["1n"],
  short: "Má jednu sadu chromozómov, z každého páru jeden; gaméta človeka 23.",
  body: "<p>Haploidná je už bunka po meióze I, hoci každý jej chromozóm má ešte dve chromatídy.</p>"
},
{
  id: "homologicke", title: "Homologické chromozómy (homológy)", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["homológ(?:y|ov|om|mi|och|u)?", "homologick\\w* chromozóm\\w*"],
  short: "Dva chromozómy toho istého páru: nesú tie isté gény, ale alely sa môžu líšiť. Jeden pochádza od matky, druhý od otca.",
  body: "<p>V mitóze idú každý svojou cestou, v meióze I sa spárujú a potom rozídu.</p>"
},
{
  id: "nehomologicke", title: "Nehomologické chromozómy", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["nehomologick\\w*(?: chromozóm\\w*)?"],
  short: "Chromozómy z rôznych párov: nesú odlišné gény a v meióze I sa spolu nepárujú.",
  body: ""
},
{
  id: "meioza", title: "Meióza", kde: "18_meioza_gametogeneza#sec-18-2",
  match: ["meióz(?:a|y|e|u|ou)"],
  short: "Dvojité delenie zárodočnej bunky po jedinej S fáze; z jednej diploidnej bunky štyri haploidné.",
  body: "<p class=\"chain\">S fáza → meióza I: homológy → meióza II: sesterské chromatídy</p><p class=\"why\"><b>Prečo to je dôležité.</b> Keď sa chromozómy nerozídu, gaméta má iný počet a zárodok trizómiu alebo monozómiu.</p>"
},
{
  id: "zarodocna-linia", title: "Zárodočná línia", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["zárodočn\\w* (?:líni\\w*|bun\\w*)"],
  short: "Bunky, z ktorých vznikajú gaméty; len ony vstupujú do meiózy.",
  body: "<p>Zmenu DNA v tejto línii môže zdediť dieťa, v telovej bunke nie.</p>"
},
{
  id: "gametogeneza", title: "Gametogenéza", kde: "18_meioza_gametogeneza#sec-18-1",
  match: ["gametogenéz\\w*"],
  short: "Vznik gamét: množenie zárodočných buniek mitózou, meióza a dozretie.",
  body: "<ul><li><b>Oogenéza</b> — vajíčko.</li><li><b>Spermatogenéza</b> — spermia.</li></ul>"
},
{
  id: "meioza-1", title: "Meióza I (redukčné delenie)", kde: "18_meioza_gametogeneza#sec-18-2",
  match: ["redukčn\\w*(?:, heterotypick\\w*)? deleni\\w*"], csMatch: ["[Mm]eióz\\w+ I(?!I)"],
  short: "Prvé meiotické delenie: rozídu sa homológy a počet sád klesne z 2n na n.",
  body: "<p>Starší názov je heterotypické delenie. Sesterské chromatídy ostávajú spolu.</p>"
},
{
  id: "meioza-2", title: "Meióza II (ekvačné delenie)", kde: "18_meioza_gametogeneza#sec-18-2",
  match: ["ekvačn\\w*(?:, homeotypick\\w*)? deleni\\w*"], csMatch: ["[Mm]eióz\\w+ II"],
  short: "Druhé meiotické delenie: rozídu sa sesterské chromatídy, počet sád ostane n.",
  body: "<p>Starší názov je homeotypické delenie. DNA sa pred ním nekopíruje.</p>"
},
{
  id: "interkineza", title: "Interkinéza", kde: "18_meioza_gametogeneza#sec-18-2",
  match: ["interkinéz\\w*"],
  short: "Medzera medzi meiózou I a II bez kopírovania DNA; v semenníku človeka asi 6 hodín.",
  body: ""
},
{
  id: "crossing-over", title: "Crossing-over", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["crossing-over\\w*"],
  short: "Vzájomná výmena úsekov medzi nesesterskými chromatídami dvoch homológov v profáze I.",
  body: "<ul><li><b>Mechanicky</b> — vznikne chiazma, ktorá drží pár do anafázy I.</li><li><b>Geneticky</b> — vzniknú nové kombinácie alel.</li></ul>"
},
{
  id: "chiazma", title: "Chiazma", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["chiaz(?:ma|my|me|mu|mou|iem)"],
  short: "Miesto crossing-overu viditeľné ako prekríženie; drží homológy pri sebe, kým ich vretienko napína.",
  body: "<p>Pár bez chiazmy sa rozíde náhodne.</p>"
},
{
  id: "spo11", title: "SPO11", kde: "18_meioza_gametogeneza#sec-18-3",
  match: [], csMatch: ["SPO11"],
  short: "Enzým, ktorý v meióze zámerne pretne obe vlákna DNA; z opravy zlomu vznikne crossing-over.",
  body: ""
},
{
  id: "prdm9", title: "PRDM9", kde: "18_meioza_gametogeneza#sec-18-3",
  match: [], csMatch: ["PRDM9"],
  short: "Bielkovina, ktorá označí históny v horúcich miestach; tam potom SPO11 najčastejšie pretne DNA.",
  body: ""
},
{
  id: "synaptonemalny-komplex", title: "Synaptonemálny komplex", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["synaptonemáln\\w* komplex\\w*"],
  short: "Bielkovinová stavba, ktorá v profáze I zopne osi dvoch homológov s odstupom asi 100 nm.",
  body: "<ul><li><b>Bočný prvok</b> — na osi každého homológu.</li><li><b>Centrálny prvok</b> — v strede.</li><li><b>Priečne vlákna</b> — spájajú ich.</li></ul>"
},
{
  id: "bocny-prvok", title: "Bočný prvok", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["bočn\\w* prv\\w*"],
  short: "Časť synaptonemálneho komplexu na osi každého homológu.",
  body: ""
},
{
  id: "centralny-prvok", title: "Centrálny prvok", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["centráln\\w* prv\\w*"],
  short: "Stredová časť synaptonemálneho komplexu medzi dvoma homológmi.",
  body: ""
},
{
  id: "priecne-vlakna", title: "Priečne vlákna", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["priečn\\w* vlák\\w*"],
  short: "Bielkoviny synaptonemálneho komplexu, ktoré pripínajú bočné prvky k centrálnemu.",
  body: ""
},
{
  id: "leptoten", title: "Leptotén", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["leptotén\\w*"],
  short: "Prvé štádium profázy I: chromozómy sú tenké vlákna s koncami na jadrovom obale a homológy sa ešte len hľadajú.",
  body: ""
},
{
  id: "zygoten", title: "Zygotén", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["zygotén\\w*"],
  short: "Druhé štádium profázy I: synaptonemálny komplex sa začína skladať a homológy sa spájajú (synapsia).",
  body: ""
},
{
  id: "pachyten", title: "Pachytén", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["pachytén\\w*"],
  short: "Tretie štádium profázy I: homológy sú zopnuté po celej dĺžke a dokončuje sa crossing-over.",
  body: ""
},
{
  id: "diploten", title: "Diplotén", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["diplotén\\w*"],
  short: "Štvrté štádium profázy I: synaptonemálny komplex zaniká a homológy držia len chiazmy.",
  body: "<p>V ňom oocyt čaká až desaťročia (diktyotén).</p>"
},
{
  id: "diakineza", title: "Diakinéza", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["diakinéz\\w*"],
  short: "Posledné štádium profázy I: chromozómy sú najviac zbalené a potom zmizne jadrový obal.",
  body: ""
},
{
  id: "synapsia", title: "Synapsia homológov", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["synapsi\\w*"],
  short: "Zopnutie homológov synaptonemálnym komplexom; začína sa v zygoténe.",
  body: ""
},
{
  id: "rekombinacny-uzlik", title: "Rekombinačný uzlík", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["rekombinačn\\w* uzlík\\w*"],
  short: "Skupina enzýmov na synaptonemálnom komplexe; v pachyténe dokončí crossing-over.",
  body: ""
},
{
  id: "bivalent", title: "Bivalent (tetráda)", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["bivalent\\w*", "tetrád\\w*"],
  short: "Pár spojených homológov so štyrmi chromatídami v profáze a metafáze I.",
  body: ""
},
{
  id: "chromomera", title: "Chromoméra", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["chromomér\\w*"],
  short: "Zhustené miesto na vlákne chromozómu v profáze I; pod mikroskopom uzlík.",
  body: "<p>Ich počet pomáha rozlíšiť chromozómy v pachyténe.</p>"
},
{
  id: "interferencia-co", title: "Interferencia crossing-overov", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["interferenci(?:a|e|u|ou)"],
  short: "Jav, pri ktorom v susedstve jednej výmeny vznikne druhá zriedka; výmeny sú preto rozostúpené.",
  body: ""
},
{
  id: "par1", title: "PAR1 (pseudoautozomálna oblasť)", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["pseudoautozomáln\\w* oblas\\w*"], csMatch: ["PAR1"],
  short: "Zhodný koniec X a Y s 2,7 milióna párov báz; prebehne v ňom povinná výmena, ktorá ich v mužskej meióze spojí.",
  body: ""
},
{
  id: "xy-teliesko", title: "XY teliesko", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["XY telies\\w*"],
  short: "Zbalené nespárované časti X a Y v spermatocyte; ich gény sú v pachyténe vypnuté.",
  body: ""
},
{
  id: "sugosin", title: "Šugošín", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["šugošín\\w*"],
  short: "Bielkovina, ktorá pri centromére chráni kohezín pred separázou, aby sesterské chromatídy ostali v meióze I spolu.",
  body: ""
},
{
  id: "terminalizacia", title: "Terminalizácia chiaziem", kde: "18_meioza_gametogeneza#sec-18-3",
  match: ["terminalizáci\\w*"],
  short: "Staršia predstava, že sa chiazmy v diakinéze posúvajú ku koncom chromozómov; u myši ani u kobylky sa nepotvrdila.",
  body: ""
},
{
  id: "nezavisla-segregacia", title: "Nezávislá segregácia chromozómov", kde: "18_meioza_gametogeneza#sec-18-4",
  match: ["nezávisl\\w* segregáci\\w*"],
  short: "Páry homológov sa v metafáze I natočia náhodne a nezávisle od seba, preto majú gaméty rôzne zmesi chromozómov po matke a po otcovi.",
  body: "<p>Z n párov 2<sup>n</sup> kombinácií, u človeka asi 8,4 milióna.</p>"
},
{
  id: "sry", title: "SRY", kde: "18_meioza_gametogeneza#sec-18-4",
  match: [], csMatch: ["SRY"],
  short: "Gén na chromozóme Y, ktorý spúšťa vývin semenníka; leží tesne pri PAR1.",
  body: "<p>Keď pri výmene v otcovej meióze prejde na X, vznikne muž s karyotypom 46,XX.</p>"
},
{
  id: "muz-xx", title: "Muž s karyotypom 46,XX", kde: "18_meioza_gametogeneza#sec-18-4",
  match: ["mu(?:ž|žov|ža) (?:s karyotypom 46,)?XX"],
  short: "Muž s dvoma X, najčastejšie preto, že jedno z nich nesie SRY z otcovho Y; semenníky má, spermie nie.",
  body: ""
},
{
  id: "nondisjunkcia", title: "Nondisjunkcia", kde: "18_meioza_gametogeneza#sec-18-5",
  match: ["nondisjunkci\\w*"],
  short: "Zlyhanie rozchodu homológov alebo sesterských chromatíd v anafáze; gaméty majú chromozóm navyše alebo im chýba.",
  body: "<ul><li><b>V meióze I</b> — chybné sú všetky štyri gaméty.</li><li><b>V meióze II</b> — chybné sú dve zo štyroch.</li></ul>"
},
{
  id: "trizomia", title: "Trizómia", kde: "18_meioza_gametogeneza#sec-18-5",
  match: ["trizómi(?:a|e|u|ou|í|i)(?! 21)"],
  short: "Tri kópie jedného chromozómu namiesto dvoch; vznikne, keď gaméta prinesie chromozóm navyše.",
  body: ""
},
{
  id: "trizomia-21", title: "Trizómia 21", kde: "18_meioza_gametogeneza#sec-18-5",
  match: ["trizómi\\w* 21"],
  short: "Tri kópie chromozómu 21, najčastejšia príčina Downovho syndrómu; chromozóm navyše pochádza asi v 90 % od matky.",
  body: ""
},
{
  id: "monozomia", title: "Monozómia", kde: "18_meioza_gametogeneza#sec-18-5",
  match: ["monozómi\\w*"],
  short: "Jedna kópia chromozómu namiesto dvoch; vznikne, keď v gaméte chromozóm chýbal.",
  body: ""
},
{
  id: "pgc", title: "Primordiálne pohlavné bunky", kde: "18_meioza_gametogeneza#sec-18-6",
  match: ["primordiáln\\w* pohlavn\\w* bun\\w*"],
  short: "Najskoršie bunky zárodočnej línie; vzniknú mimo pohlavných žliaz, doputujú do ich základov a mitózou sa množia.",
  body: ""
},
{
  id: "oogeneza", title: "Oogenéza", kde: "18_meioza_gametogeneza#sec-18-6",
  match: ["oogenéz\\w*"],
  short: "Vznik vajíčka. Meióza sa začne v plode a zastane dvakrát: v diploténe a v metafáze II.",
  body: "<p class=\"chain\">oogónia → primárny oocyt → sekundárny oocyt → vajíčko</p>"
},
{
  id: "spermatocytogeneza", title: "Spermatocytogenéza", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermatocytogenéz\\w*"],
  short: "Prvá časť spermatogenézy: zo spermatogónie vznikne delením spermatida.",
  body: "<p>Časť autorov tak volá len mitózy spermatogónií. Druhá časť, spermiogenéza, už je bez delenia.</p>"
},
{
  id: "spermatogeneza", title: "Spermatogenéza", kde: "18_meioza_gametogeneza#sec-18-6",
  match: ["spermatogenéz\\w*"],
  short: "Vznik spermií v semenotvorných kanálikoch; od puberty nepretržite, jedna spermia asi 74 dní.",
  body: "<p class=\"chain\">spermatogónia → spermatocyt → spermatida → spermia</p>"
},
{
  id: "oogonia", title: "Oogónia", kde: "18_meioza_gametogeneza#sec-18-6",
  match: ["oogóni\\w*"],
  short: "Ženská zárodočná bunka, ktorá sa mitózou množí len v plode; vstupom do meiózy sa z nej stane primárny oocyt.",
  body: ""
},
{
  id: "spermatogonia", title: "Spermatogónia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermatogóni\\w*"],
  short: "Mužská zárodočná bunka pri stene kanálika; delí sa mitózou a dopĺňa zásobu.",
  body: "<ul><li><b>Typ A</b> — delí sa ďalej.</li><li><b>Typ B</b> — vstúpi do meiózy.</li></ul>"
},
{
  id: "oocyt", title: "Oocyt", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["oocyt\\w*"],
  short: "Ženská zárodočná bunka v meióze.",
  body: "<ul><li><b>Primárny</b> — pred koncom meiózy I, 2n a 4C.</li><li><b>Sekundárny</b> — po meióze I, n a 2C; ten sa uvoľní pri ovulácii.</li></ul>"
},
{
  id: "spermatocyt", title: "Spermatocyt", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermatocyt\\w*"],
  short: "Mužská zárodočná bunka v meióze.",
  body: "<ul><li><b>Primárny</b> — v meióze I, 2n a 4C.</li><li><b>Sekundárny</b> — po nej, n a 2C; za hodiny prejde do meiózy II.</li></ul>"
},
{
  id: "polove-teliesko", title: "Pólové teliesko", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["pólov\\w* telies\\w*"],
  short: "Malá bunka, ktorá vznikne pri nerovnomernom delení oocytu; má chromozómy, ale málo cytoplazmy, a zanikne.",
  body: "<ul><li><b>Prvé</b> — pred ovuláciou, po meióze I.</li><li><b>Druhé</b> — po vstupe spermie, po meióze II.</li></ul>"
},
{
  id: "biopsia-polov", title: "Biopsia pólového telieska", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["biopsi\\w* pólov\\w* telies\\w*"],
  short: "Odber prvého alebo druhého pólového telieska; z jeho chromozómov sa odvodí, čo ostalo v oocyte.",
  body: ""
},
{
  id: "diktyoten", title: "Diktyotén", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["diktyotén\\w*"],
  short: "Pokojové štádium, v ktorom oocyt stojí v diploténe od plodu až do ovulácie, najdlhšie asi 50 rokov.",
  body: ""
},
{
  id: "folikul", title: "Folikul vaječníka", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["folikul(?:y|u|e|ov|och|mi|om)?"],
  short: "Oocyt s vrstvami granulózových buniek v kôre vaječníka.",
  body: "<p class=\"chain\">primordiálny → primárny → sekundárny → Graafov → žlté teliesko</p>"
},
{
  id: "primordialny-folikul", title: "Primordiálny folikul", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["primordiáln\\w* folikul\\w*"],
  short: "Najmenší folikul: oocyt v diploténe s jednou vrstvou buniek; tvorí zásobu vaječníka.",
  body: ""
},
{
  id: "graafov", title: "Graafov folikul", kde: "18_meioza_gametogeneza#sec-18-7",
  match: [], csMatch: ["Graafov\\w*(?: folikul\\w*)?"],
  short: "Zrelý folikul s dutinou vyplnenou tekutinou; pri ovulácii praskne a uvoľní oocyt.",
  body: ""
},
{
  id: "granulozove", title: "Granulózové bunky", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["granulózov\\w* bun\\w*"],
  short: "Bunky folikulu okolo oocytu; pod vplyvom FSH tvoria estradiol.",
  body: ""
},
{
  id: "theka", title: "Théka folikulu", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["thék(?:a|y|e|u|ou)"],
  short: "Vonkajší obal rastúceho folikulu okolo granulózových buniek.",
  body: "<p>Vnútorná vrstva má receptory LH a tvorí androgény.</p>"
},
{
  id: "atrezia", title: "Atrézia folikulov", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["atrézi\\w*"],
  short: "Zánik folikulu pred ovuláciou; takto sa stratí väčšina oocytov.",
  body: ""
},
{
  id: "ovulacia", title: "Ovulácia", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["ovuláci\\w*"],
  short: "Prasknutie zrelého folikulu a uvoľnenie sekundárneho oocytu, asi 36 hodín po vlne LH.",
  body: ""
},
{
  id: "lh", title: "LH (luteinizačný hormón)", kde: "18_meioza_gametogeneza#sec-18-7",
  match: [], csMatch: ["LH"],
  short: "Hormón hypofýzy.",
  body: "<ul><li><b>Žena</b> — vlna LH uvoľní oocyt z diploténu a vyvolá ovuláciu.</li><li><b>Muž</b> — podnieti Leydigove bunky k tvorbe testosterónu.</li></ul>"
},
{
  id: "fsh", title: "FSH (folikuly stimulujúci hormón)", kde: "18_meioza_gametogeneza#sec-18-7",
  match: [], csMatch: ["FSH"],
  short: "Hormón hypofýzy.",
  body: "<ul><li><b>Žena</b> — podporuje rast folikulov a tvorbu estradiolu.</li><li><b>Muž</b> — pôsobí na Sertoliho bunky.</li></ul>"
},
{
  id: "inhibin", title: "Inhibín", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["inhibín\\w*"],
  short: "Hormón granulózových a Sertoliho buniek, ktorý v hypofýze tlmí výdaj FSH.",
  body: "<p>Vo folikulárnej fáze tak s estradiolom spôsobí, že slabšie folikuly zaniknú a jeden prevládne.</p>"
},
{
  id: "endometrium", title: "Endometrium", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["endometri\\w*"],
  short: "Sliznica maternice; mení sa podľa hormónov vaječníka.",
  body: "<ul><li><b>Menštruačná fáza</b> — bez progesterónu sa odlúči.</li><li><b>Proliferačná fáza</b> — rastie vplyvom estradiolu.</li><li><b>Sekrečná fáza</b> — progesterón ju pripraví na zárodok.</li></ul>"
},
{
  id: "proliferacna-faza", title: "Proliferačná fáza endometria", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["proliferačn\\w* fáz\\w*"],
  short: "Rast sliznice maternice vplyvom estradiolu, od konca menštruácie po ovuláciu.",
  body: ""
},
{
  id: "sekrecna-faza", title: "Sekrečná fáza endometria", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["sekrečn\\w* fáz\\w*"],
  short: "Obdobie po ovulácii, keď progesterón žltého telieska pripravuje sliznicu maternice na zárodok.",
  body: ""
},
{
  id: "gnrh", title: "GnRH", kde: "18_meioza_gametogeneza#sec-18-6",
  match: [], csMatch: ["GnRH"],
  short: "Hormón hypotalamu, ktorý spúšťa výdaj FSH a LH z hypofýzy.",
  body: ""
},
{
  id: "csf-faktor", title: "CSF (cytostatický faktor)", kde: "18_meioza_gametogeneza#sec-18-7",
  match: [], csMatch: ["CSF"],
  short: "Činiteľ, ktorý v oocyte blokuje APC/C a drží ho v metafáze II, kým nepríde vápnik po vstupe spermie.",
  body: ""
},
{
  id: "biele-teliesko", title: "Biele teliesko", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["biel\\w* telies\\w*"],
  short: "Jazva vo vaječníku, ktorá ostane po žltom teliesku, keď k oplodneniu nedošlo.",
  body: ""
},
{
  id: "menopauza", title: "Menopauza", kde: "18_meioza_gametogeneza#sec-18-7",
  match: ["menopauz\\w*"],
  short: "Koniec cyklov, keď sa minú folikuly; medián 51 rokov. Hladiny FSH a LH stúpnu.",
  body: ""
},
{
  id: "semenotvorny-kanalik", title: "Semenotvorný kanálik", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["semenotvorn\\w* kanálik\\w*"],
  short: "Kanálik semenníka, v ktorého stene vznikajú spermie; dozrievajúce bunky sa posúvajú k jeho dutine.",
  body: ""
},
{
  id: "spermatida", title: "Spermatida", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermatid\\w*"],
  short: "Haploidná bunka po meióze II; bez ďalšieho delenia sa prestavia na spermiu.",
  body: ""
},
{
  id: "spermiogeneza", title: "Spermiogenéza (spermiohistogenéza)", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermiogenéz\\w*", "spermiohistogenéz\\w*"],
  short: "Prestavba spermatidy na spermiu: vyrastie bičík, jadro sa zhustí, vznikne akrozóm a odstráni sa cytoplazma.",
  body: ""
},
{
  id: "spermia", title: "Spermia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermi(?:a|e|u|ou|í|ám|ách|ami|i)"],
  short: "Mužská gaméta.",
  body: "<ul><li><b>Hlavička</b> — jadro a akrozóm.</li><li><b>Krčok</b> — dve centrioly.</li><li><b>Stredná časť</b> — mitochondrie.</li><li><b>Bičík</b> — pohyb.</li></ul>"
},
{
  id: "protamin", title: "Protamíny", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["protamín\\w*"],
  short: "Malé zásadité bielkoviny, ktoré v jadre spermie nahradia históny a DNA tesne zbalia.",
  body: ""
},
{
  id: "sertoliho", title: "Sertoliho bunky", kde: "18_meioza_gametogeneza#sec-18-8",
  match: [], csMatch: ["Sertoli\\w*(?: bun\\w*)?"],
  short: "Bunky v stene semenotvorného kanálika; vyživujú zárodočné bunky, pohltia zvyšky cytoplazmy a tvoria hematotestikulárnu bariéru.",
  body: "<p>Riadi ich FSH a testosterón.</p>"
},
{
  id: "hematotestikularna", title: "Hematotestikulárna bariéra", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["hematotestikulárn\\w* bariér\\w*"],
  short: "Pevné spoje medzi Sertoliho bunkami; oddeľujú dozrievajúce spermie od imunitného systému.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Spermie vznikajú až od puberty, imunitný systém by ich považoval za cudzie.</p>"
},
{
  id: "spermiogram", title: "Spermiogram", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["spermiogram\\w*"],
  short: "Vyšetrenie ejakulátu: koncentrácia, pohyblivosť a tvar spermií.",
  body: "<p>Dolné hranice: 16 miliónov v ml, 30 % s pohybom vpred, 4 % normálneho tvaru.</p>"
},
{
  id: "oligozoospermia", title: "Oligozoospermia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["oligozoospermi\\w*"],
  short: "Málo spermií v ejakuláte.",
  body: ""
},
{
  id: "astenozoospermia", title: "Astenozoospermia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["astenozoospermi\\w*"],
  short: "Priveľa spermií stojí alebo sa nepohybuje vpred; jednou z príčin je porucha riasiniek.",
  body: ""
},
{
  id: "teratozoospermia", title: "Teratozoospermia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["teratozoospermi\\w*"],
  short: "Priveľa spermií má chybný tvar hlavičky, krčka alebo bičíka.",
  body: ""
},
{
  id: "azoospermia", title: "Azoospermia", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["azoospermi\\w*"],
  short: "V ejakuláte nie sú žiadne spermie; asi 1 % mužov.",
  body: "<ul><li><b>Obštrukčná</b> — prekážka vo vývodoch.</li><li><b>Neobštrukčná</b> — porucha tvorby.</li></ul>"
},
{
  id: "azf", title: "AZF", kde: "18_meioza_gametogeneza#sec-18-8",
  match: [], csMatch: ["AZF[abc]?"],
  short: "Oblasť chromozómu Y potrebná na tvorbu spermií; jej mikrodelécia spôsobuje azoospermiu a zdedí ju každý syn.",
  body: ""
},
{
  id: "kryptorchizmus", title: "Kryptorchizmus", kde: "18_meioza_gametogeneza#sec-18-8",
  match: ["kryptorchizm\\w*", "nezostúpen\\w* semenník\\w*"],
  short: "Semenník nezostúpil do mieška. Vo vyššej teplote sa spermie netvoria a riziko nádoru je zvýšené.",
  body: "<p>Operuje sa medzi 6. a 18. mesiacom.</p>"
},
{
  id: "oplodnenie", title: "Oplodnenie", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["oplodnen(?:ie|ia|iu|ím|í)"],
  short: "Splynutie spermie a oocytu do zygoty, ktorá má znova dve sady chromozómov.",
  body: "<p class=\"chain\">kapacitácia → akrozómová reakcia → splynutie membrán → vlna vápnika → prvojadrá</p>"
},
{
  id: "zygota", title: "Zygota", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["zygot\\w*"],
  short: "Prvá bunka nového jedinca, vznikne oplodnením; má 46 chromozómov.",
  body: ""
},
{
  id: "kapacitacia", title: "Kapacitácia", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["kapacitáci\\w*"],
  short: "Dozretie spermie v ženských pohlavných cestách, asi 5 až 6 hodín; až potom vie oplodniť.",
  body: "<p>Z membrány odíde cholesterol, dnu ľahšie prejde vápnik a bičík kmitá silnejšie.</p>"
},
{
  id: "catsper", title: "CatSper", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["CatSper"],
  short: "Vápnikový kanál v bičíku spermie; vápnik, ktorý ním vojde, zosilní kmitanie.",
  body: ""
},
{
  id: "kumulus", title: "Kumulus", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["kumulus\\w*", "kumul(?:u|e|om)"],
  short: "Folikulové bunky v hyaluronane, ktoré obklopujú ovulovaný oocyt.",
  body: ""
},
{
  id: "corona-radiata", title: "Corona radiata", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["coron(?:a|y|u|ou) radiat\\w*"],
  short: "Vrstva folikulových buniek, ktorá leží hneď na zone pellucide a s oocytom odíde pri ovulácii.",
  body: ""
},
{
  id: "zona-pellucida", title: "Zona pellucida", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["zon(?:a|y|e|u|ou) pellucid\\w*"], csMatch: ["ZP[1-4]"],
  short: "Glykoproteínový obal oocytu zo ZP1 až ZP4; spermia cezeň prejde po akrozómovej reakcii.",
  body: "<p>Viaže hlavne spermie vlastného druhu. Po prvej spermii stvrdne a ďalšie neprepustí.</p>"
},
{
  id: "akrozomova-reakcia", title: "Akrozómová reakcia", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["akrozómov\\w* reakci\\w*"],
  short: "Exocytóza akrozómu: vylejú sa enzýmy, ktoré pomôžu cez zonu, a na povrchu sa odkryje IZUMO1.",
  body: ""
},
{
  id: "izumo1", title: "IZUMO1", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["IZUMO1"],
  short: "Bielkovina spermie, ktorá sa po akrozómovej reakcii naviaže na JUNO na oocyte.",
  body: ""
},
{
  id: "juno", title: "JUNO", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["JUNO"],
  short: "Receptor na membráne oocytu, ktorý zachytí IZUMO1 spermie.",
  body: ""
},
{
  id: "cd9", title: "CD9", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["CD9"],
  short: "Bielkovina membrány oocytu potrebná na splynutie so spermiou.",
  body: ""
},
{
  id: "plcz", title: "PLCζ (fosfolipáza C zeta)", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["PLCζ"],
  short: "Enzým, ktorý do oocytu prinesie spermia; vytvorí IP₃ a ten uvoľní vápnik z ER.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Keď spermii chýba, oocyt sa neaktivuje ani po vstreknutí spermie.</p>"
},
{
  id: "kortikalne-granuly", title: "Kortikálne granuly", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["kortikáln\\w* granul\\w*"],
  short: "Mechúriky pod membránou oocytu; po vlne vápnika sa vylejú a ich ovastacín zavrie zonu.",
  body: ""
},
{
  id: "ovastacin", title: "Ovastacín", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["ovastacín\\w*"],
  short: "Enzým z kortikálnych granúl, ktorý štiepi ZP2; ďalšia spermia sa potom nenaviaže.",
  body: ""
},
{
  id: "polyspermia", title: "Polyspermia", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["polyspermi\\w*"],
  short: "Vstup viac než jednej spermie do oocytu; zygota má priveľa chromozómov aj centriol.",
  body: "<p>Bráni jej uzavretie zony a blok na membráne oocytu.</p>"
},
{
  id: "prvojadro", title: "Prvojadro (pronukleus)", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["prvojad\\w*", "pronukle\\w*"],
  short: "Jadro s chromozómami jedného rodiča v oplodnenom vajíčku; u cicavcov s druhým nesplynie.",
  body: ""
},
{
  id: "ootida", title: "Ootida", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["ootid\\w*"],
  short: "Vajíčko po dokončení meiózy II; jeho vlastné chromozómy sú už v jedinej sade.",
  body: ""
},
{
  id: "triploidia", title: "Triploidia", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["triploid\\w*"],
  short: "Tri sady chromozómov, u človeka 69; po dvoch spermiách alebo so sadou navyše od matky (digýnia).",
  body: "<p>Vývin sa zvyčajne zastaví.</p>"
},
{
  id: "digynia", title: "Digýnia", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["digýni\\w*"],
  short: "Triploidia so sadou navyše od matky, najčastejšie po chybe v meióze II.",
  body: ""
},
{
  id: "ciastocna-mola", title: "Čiastočná mola", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["čiastočn\\w* mol\\w*"],
  short: "Chybné tehotenstvo s triploidným zárodkom, ktorý má sadu navyše od otca: z druhej spermie alebo zo zdvojenej sady.",
  body: ""
},
{
  id: "icsi", title: "ICSI", kde: "18_meioza_gametogeneza#sec-18-9",
  match: [], csMatch: ["ICSI"],
  short: "Vstreknutie jednej spermie priamo do oocytu pri ťažkej poruche spermií.",
  body: "<p>Obíde zonu aj splynutie membrán. Deléciu AZF tak zdedí každý syn.</p>"
},
{
  id: "mimomaternicova", title: "Mimomaternicová gravidita", kde: "18_meioza_gametogeneza#sec-18-9",
  match: ["mimomaternicov\\w* gravidit\\w*"],
  short: "Zárodok sa uhniezdi mimo maternice, asi v 97 % vo vajíčkovode.",
  body: ""
}
);
