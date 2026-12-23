/* Glosár — kap. 13 Chromatín, históny a chromozóm; fakty z pracovne/13_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "chromatin", title: "Chromatín", kde: "13_chromatin_chromozom#sec-13-1",
  match: ["chromatín\\w*"],
  short: "DNA spolu s bielkovinami: históny ju navíjajú, nehistónové bielkoviny skladajú do slučiek.",
  body: "<ul><li><b>Zloženie</b> — DNA, históny a nehistónové bielkoviny, každej zložky približne rovnaká hmotnosť.</li><li><b>Euchromatín</b> — voľný, jeho gény sa dajú čítať.</li><li><b>Heterochromatín</b> — hustý, jeho gény zväčša mlčia.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> V interfáze ho lamina viaže k okraju jadra; pri delení sa zbalí do chromozómov.</p>"
},
{
  id: "chromozom", title: "Chromozóm", kde: "13_chromatin_chromozom#sec-13-1",
  match: ["chromozóm\\w*"],
  short: "Jedna molekula DNA aj s bielkovinami, ktoré ju zbaľujú, držia a pomáhajú čítať.",
  body: "<ul><li><b>Medzi deleniami</b> — rozvoľnený, jednotlivo ho nevidno.</li><li><b>V mitóze</b> — zbalený; po skopírovaní DNA z dvoch sesterských chromatíd.</li><li><b>Eukaryot</b> — potrebuje počiatky replikácie, jednu centroméru a dve teloméry.</li></ul>"
},
{
  id: "chromatida", title: "Sesterské chromatídy", kde: "13_chromatin_chromozom#sec-13-1",
  match: ["(?:sestersk\\w* )?chromatíd\\w*"],
  short: "Dve rovnaké kópie jedného chromozómu po skopírovaní DNA; v každej je jedna molekula DNA.",
  body: "<p>Do delenia ich drží pri sebe kohezín, najdlhšie pri centromére.</p>"
},
{
  id: "nukleoid", title: "Nukleoid", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["nukleoid\\w*"],
  short: "Oblasť cytoplazmy prokaryota bez membrány, kde leží jeho DNA – zvyčajne jedna kruhová molekula.",
  body: "<ul><li><b>Superzávitnica</b> — gyráza závitnicu nedotočí.</li><li><b>Slučky</b> — DNA ohýbajú a spájajú bielkoviny nukleoidu, napríklad HU.</li><li><b>Ribozómy</b> — vnútri nukleoidu takmer nie sú.</li></ul>"
},
{
  id: "pociatok-replikacie", title: "Počiatok replikácie", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["počiat\\w* replikácie"],
  short: "Miesto, od ktorého sa začne kopírovať DNA.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Krátkemu kruhu baktérie stačí jeden; dlhý chromozóm eukaryota by sa z jediného kopíroval týždne, preto ich má veľa.</p>"
},
{
  id: "parabs", title: "Systém ParABS", kde: "13_chromatin_chromozom#sec-13-2",
  match: [], csMatch: ["ParABS", "ParB"],
  short: "Bielkoviny a miesta na DNA, ktoré pri delení baktérie rozdelia kópie chromozómu; bielkovina ParB sadá na miesta <i>parS</i>.",
  body: ""
},
{
  id: "gyraza", title: "Gyráza", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["gyráz\\w*"],
  short: "Bakteriálna topoizomeráza, ktorá s energiou ATP uberie závitnici závity (vnesie záporné nadzávity); DNA sa tým skrúti do superzávitnice.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Je cieľom fluorochinolónov.</p>"
},
{
  id: "fluorochinolony", title: "Fluorochinolóny", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["fluorochinolón\\w*", "chinolón\\w*"],
  short: "Antibiotiká, ktoré zasiahnu bakteriálnu gyrázu a topoizomerázu IV, takže baktéria nemôže kopírovať DNA.",
  body: ""
},
{
  id: "histonom-podobne", title: "Histónom podobné bielkoviny (HU)", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["histónom podobn\\w*"], csMatch: ["HU"],
  short: "Bielkoviny nukleoidu, ktoré ohýbajú a zbaľujú DNA baktérie; najhojnejšia je HU.",
  body: "<p>HU DNA ovíja ako histón, stavbou mu však podobná nie je.</p>"
},
{
  id: "centromera", title: "Centroméra", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["centromér\\w*"],
  short: "Zúžené miesto chromozómu (primárna konstrikcia), na ktorom sa zloží kinetochór a ktoré vretienko ťahá k pólu bunky.",
  body: "<ul><li><b>DNA</b> — u človeka tisíce kópií alfa-satelitu.</li><li><b>Značka</b> — o mieste rozhoduje variant histónu CENP-A, nie poradie báz.</li><li><b>Poloha</b> — delí chromatídu na ramená p a q.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Chromozóm smie mať len jednu; s dvoma ho vretienko ťahá na dve strany a trhá.</p>"
},
{
  id: "primarna-konstrikcia", title: "Primárna konstrikcia", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["primárn\\w* konstrikci\\w*"],
  short: "Zúženie metafázového chromozómu v mieste centroméry.",
  body: ""
},
{
  id: "alfa-satelit", title: "Alfa-satelitná DNA", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["alfa-satelit\\w*(?: DNA)?"],
  short: "Opakovanie v centromérach človeka s jednotkou 171 párov báz; v jednej centromére sú jeho tisíce kópií.",
  body: ""
},
{
  id: "cenp-a", title: "CENP-A", kde: "13_chromatin_chromozom#sec-13-2",
  match: [], csMatch: ["CENP-A"],
  short: "Variant histónu H3, ktorý označuje centroméru; kde je, tam sa zloží kinetochór.",
  body: ""
},
{
  id: "neocentromera", title: "Neocentroméra", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["neocentromér\\w*"],
  short: "Centroméra, ktorá vznikla na novom mieste chromozómu, aj keď tam nie je alfa-satelitná DNA.",
  body: ""
},
{
  id: "kinetochor", title: "Kinetochór", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["kinetochór\\w*"],
  short: "Súbor bielkovín na centromére, na ktorý sa pri delení viažu mikrotubuly vretienka.",
  body: "<p>Centroméra je úsek chromozómu, kinetochór sú bielkoviny na ňom.</p>"
},
{
  id: "genofor", title: "Genofor", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["genofor\\w*"],
  short: "Nosič génov; články tak volajú najmä DNA baktérie, mitochondrie alebo plastidu.",
  body: ""
},
{
  id: "plazmon", title: "Plazmón", kde: "13_chromatin_chromozom#sec-13-2",
  match: ["plazmón\\w*"],
  short: "Všetka DNA eukaryotickej bunky mimo jadra, teda v mitochondriách a u rastlín aj v plastidoch.",
  body: ""
},
{
  id: "telomery", title: "Teloméry", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["telomér\\w*"],
  short: "Konce chromozómu z opakovania TTAGGG a bielkovín, ktoré bránia, aby ich bunka opravila ako zlom.",
  body: "<ul><li><b>Dĺžka</b> — u človeka asi 3 až 15 tisíc párov báz podľa veku a tkaniva.</li><li><b>Ochrana</b> — T-slučka a shelterín.</li><li><b>Skracovanie</b> — pri každom delení, lebo koniec sa nedokopíruje; dopĺňa ho telomeráza.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Krátka teloméra bunku zastaví; keď sa bunka delí ďalej, konce sa spoja a chromozómy sa lámu.</p>"
},
{
  id: "t-slucka", title: "T-slučka", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["T-sluč(?:ka|ky|ke|ku|kou|iek)"],
  short: "Slučka na konci chromozómu: presahujúce vlákno teloméry sa vnorí späť do dvojzávitnice a koniec sa skryje.",
  body: ""
},
{
  id: "shelterin", title: "Shelterín", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["shelterín\\w*"],
  short: "Komplex bielkovín na opakovaní teloméry, ktorý bráni, aby bunka koniec chromozómu čítala ako zlom.",
  body: ""
},
{
  id: "bfb", title: "Cyklus zlom–fúzia–most (BFB)", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["cykl\\w* zlom–fúzia–most"], csMatch: ["BFB"],
  short: "Cyklus, v ktorom sa nechránené konce spoja, vretienko chromozóm s dvoma centromérami roztrhne a vzniknú nové nechránené konce.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Úseky sa pritom strácajú aj množia, v nádore vrátane onkogénov. Cyklus zastaví až nová teloméra na konci.</p>"
},
{
  id: "dicentricky-chromozom", title: "Dicentrický chromozóm", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["dicentrick\\w*(?: chromozóm\\w*)?"],
  short: "Chromozóm s dvoma centromérami; pri delení ho vretienko môže ťahať k obom pólom naraz a pretrhnúť.",
  body: ""
},
{
  id: "kruhovy-chromozom", title: "Kruhový chromozóm", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["kruhov\\w* chromozóm\\w*"],
  short: "Ľudský chromozóm, ktorý sa zlomil na dvoch miestach a ramená sa spojili do kruhu; pri delení je nestabilný.",
  body: "<p>Kruhový chromozóm baktérie je naopak jej normálna podoba.</p>"
},
{
  id: "dyskeratosis-congenita", title: "Dyskeratosis congenita", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["dyskeratos\\w* congenit\\w*"],
  short: "Choroba telomér: chybný gén ich údržby, veľmi krátke teloméry a riziko zlyhania kostnej drene.",
  body: "<ul><li><b>Znaky</b> — dystrofické nechty, sieťovitá pigmentácia krku, biele povlaky v ústach.</li><li><b>Riziká</b> — zlyhanie kostnej drene, pľúcna fibróza, nádory.</li><li><b>Vyšetrenie</b> — dĺžka telomér v lymfocytoch metódou flow-FISH.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dedičnosť závisí od génu: viazaná na X, autozomálne dominantná aj recesívna.</p>"
},
{
  id: "choroby-telomer", title: "Choroby telomér", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["chor(?:oby|ôb|obám|obách|obami) telomér"],
  short: "Choroby z chybnej údržby telomér; spoločným znakom sú veľmi krátke teloméry a poškodená kostná dreň, pľúca alebo koža.",
  body: ""
},
{
  id: "plucna-fibroza", title: "Pľúcna fibróza", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["pľúcn\\w* fibróz\\w*"],
  short: "Zjazvenie pľúc; môže byť prejavom chorôb telomér.",
  body: ""
},
{
  id: "keratinocyt", title: "Keratinocyt", kde: "13_chromatin_chromozom#sec-13-3",
  match: ["keratinocyt\\w*"],
  short: "Hlavná bunka pokožky; v kultúre jej teloméry strácajú asi 70 párov báz na jedno delenie.",
  body: ""
},
{
  id: "histony", title: "Históny", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["histón\\w*"],
  short: "Malé bielkoviny bohaté na lyzín a arginín, okolo ktorých je ovinutá DNA eukaryotov; kladným nábojom držia zápornú DNA.",
  body: "<ul><li><b>H2A, H2B, H3, H4</b> — po dvoch tvoria oktamér vnútri nukleozómu.</li><li><b>H1</b> — zvonka, tam kde DNA vstupuje a vystupuje.</li><li><b>Chvosty</b> — trčia von a enzýmy na ne pripájajú značky.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Majú ich aj archeóny, baktérie nie.</p>"
},
{
  id: "nukleozom", title: "Nukleozóm", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["nukleozóm\\w*"],
  short: "Základná jednotka chromatínu: oktamér histónov, 147 párov báz DNA okolo neho a spojovacia DNA.",
  body: "<ul><li><b>Opakovanie</b> — približne každých 200 párov báz.</li><li><b>Vlákno</b> — hrubé 10 až 11 nm, v elektrónovom mikroskope ako korálky na šnúre.</li><li><b>Kopírovanie DNA</b> — pred vidlicou sa rozoberie, za ňou zloží.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Nukleázy strihajú medzi nukleozómami: odtiaľ rebrík pri apoptóze a dĺžka voľnej DNA v krvi.</p>"
},
{
  id: "oktamer", title: "Histónový oktamér", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["oktamér\\w*"],
  short: "Osem histónov vnútri nukleozómu: po dva H2A, H2B, H3 a H4.",
  body: "<p>Najprv sa spoja dva páry H3–H4, potom sa pridajú dva páry H2A–H2B a DNA sa ovinie 1,65-krát doľava.</p>"
},
{
  id: "histon-h1", title: "Histón H1 (linkerový)", kde: "13_chromatin_chromozom#sec-13-4",
  match: [], csMatch: ["H1"],
  short: "Histón zvonka nukleozómu; sadá tam, kde DNA vstupuje a vystupuje, a mení jej smer.",
  body: "<p>Je väčší než ostatné históny a medzi druhmi sa líši viac. S ním je chránených 166 párov báz. Na DNA sa viaže silne kladným C-koncom.</p>"
},
{
  id: "histon-h3", title: "Históny H2A, H2B, H3 a H4", kde: "13_chromatin_chromozom#sec-13-4",
  match: [], csMatch: ["H2A", "H2B", "H3", "H4"],
  short: "Štyri históny vnútra nukleozómu so 102 až 135 aminokyselinami; v evolúcii sa takmer nemenia.",
  body: ""
},
{
  id: "histonovy-zahyb", title: "Histónový záhyb", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["histónov\\w* záhyb\\w*"],
  short: "Stred reťazca histónu: tri α-helixy spojené dvoma slučkami; ním sa do seba zapoja dva históny a držia ich hlavne hydrofóbne väzby.",
  body: ""
},
{
  id: "histonovy-chvost", title: "Histónový chvost", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["histónov\\w* chvost\\w*"],
  short: "Voľný N-koniec histónu, ktorý trčí z nukleozómu; enzýmy naň pripájajú malé skupiny a menia tým, čo sa z DNA číta.",
  body: ""
},
{
  id: "spojovacia-dna", title: "Spojovacia (linkerová) DNA", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["spojovac\\w*(?: \\(linkerov\\w*\\))? DNA", "linkerov\\w* DNA"],
  short: "Úsek DNA medzi dvoma oktamérmi, zväčša 50 až 80 párov báz; nechráni ho histón, preto ho nukleázy strihajú najľahšie.",
  body: ""
},
{
  id: "varianty-histonov", title: "Varianty histónov", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["variant\\w* histón\\w*"], csMatch: ["H3\\.3"],
  short: "Históny z iných génov, ktoré v nukleozóme nahradia bežný typ a označia miesto.",
  body: "<ul><li><b>CENP-A</b> — centroméra.</li><li><b>H3.3</b> — gény, ktoré sa práve čítajú.</li></ul>"
},
{
  id: "histonovy-chaperon", title: "Histónové chaperóny", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["histónov\\w* chaperón\\w*"],
  short: "Bielkoviny, ktoré držia voľné históny a zakryjú ich náboj, kým nesadnú na DNA.",
  body: ""
},
{
  id: "mikrokokova-nukleaza", title: "Mikrokoková nukleáza", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["mikrokokov\\w* nukleáz\\w*"],
  short: "Enzým, ktorý strihá DNA medzi nukleozómami; histón ju pred ním chráni.",
  body: "<p>Po krátkom štiepení ostanú úseky po asi 200 párov báz a ich násobky, po dlhom 147.</p>"
},
{
  id: "dna-rebrik", title: "Rebrík DNA", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["rebrík\\w*"],
  short: "Prúžky na géli po 180 až 200 párov báz; vzniknú, keď sa DNA pri apoptóze rozstrihá medzi nukleozómami.",
  body: ""
},
{
  id: "volna-dna", title: "Voľná DNA v krvi (cfDNA)", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["voľn\\w* DNA(?: v krvi)?"],
  short: "Krátke úseky DNA z odumretých buniek v krvnej plazme; najčastejší má 166 párov báz, toľko chráni oktamér s H1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Z DNA placenty sa skrínujú trizómie plodu; DNA z placenty aj z nádoru býva kratšia.</p>"
},
{
  id: "prenatalny-skrining", title: "Prenatálny skríning z krvi matky", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["prenatáln\\w* skríning\\w*"],
  short: "Hľadanie trizómií 13, 18 a 21 vo voľnej DNA, ktorá sa do krvi matky dostala z placenty; je to skríning, nie diagnóza.",
  body: ""
},
{
  id: "liekovy-lupus", title: "Liekový lupus", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["liekov\\w* lupus\\w*"],
  short: "Lupus vyvolaný liekom, napríklad hydralazínom alebo prokaínamidom; vyše 95 % chorých má protilátky proti histónom.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Protilátky proti histónom má aj do 80 % ľudí so systémovým lupusom, preto ich nález liekový lupus nedokazuje.</p>"
},
{
  id: "systemovy-lupus", title: "Systémový lupus", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["systémov\\w* lupus\\w*"],
  short: "Autoimunitná choroba s protilátkami proti zložkám jadra; protilátky proti histónom má až 80 % chorých.",
  body: ""
},
{
  id: "hydralazin", title: "Hydralazín a prokaínamid", kde: "13_chromatin_chromozom#sec-13-4",
  match: ["hydralazín\\w*", "prokaínamid\\w*"],
  short: "Lieky, po ktorých môžu vzniknúť protilátky proti histónom a liekový lupus.",
  body: ""
},
{
  id: "nehistonove-bielkoviny", title: "Nehistónové bielkoviny", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["nehistónov\\w*(?: bielkov\\w*)?"],
  short: "Všetky bielkoviny chromatínu okrem histónov; DNA skladajú do slučiek, rozpletajú, zatvárajú alebo uvoľňujú.",
  body: "<ul><li><b>Slučka</b> — kohezín a kondenzín ju vytvoria, CTCF určí jej koniec.</li><li><b>Rozpletenie</b> — topoizomeráza II.</li><li><b>Zatvorenie</b> — HP1, Polycomb.</li><li><b>Uvoľnenie</b> — HMG.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Staré meno „kyslé proteíny“ neplatí: niektoré sú bázické.</p>"
},
{
  id: "hmg", title: "HMG bielkoviny", kde: "13_chromatin_chromozom#sec-13-5",
  match: [], csMatch: ["HMG(?!-CoA)", "HMGA", "HMGB", "HMGN"],
  short: "Malá skupina nehistónových bielkovín (high mobility group), ktoré sa na DNA alebo nukleozóm viažu len dočasne.",
  body: "<ul><li><b>HMGA</b> — sadá na úseky bohaté na A a T.</li><li><b>HMGB</b> — DNA ohne.</li><li><b>HMGN</b> — rozvoľní nukleozómy.</li></ul>"
},
{
  id: "kohezin", title: "Kohezín", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["kohezín\\w*"],
  short: "Prstenec z bielkovín, ktorý v interfáze prevlieka vlákno do slučiek a po skopírovaní DNA drží sesterské chromatídy pri sebe.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Keď sa na DNA zle nakladá, vznikne syndróm Cornelie de Lange.</p>"
},
{
  id: "kondenzin", title: "Kondenzín", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["kondenzín\\w*"],
  short: "Prstenec z bielkovín, ktorý pred mitózou skladá chromatín do slučiek; poháňa ho ATP.",
  body: "<ul><li><b>Kondenzín II</b> — veľké slučky.</li><li><b>Kondenzín I</b> — menšie slučky v nich.</li></ul>"
},
{
  id: "topo-ii", title: "Topoizomeráza II", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["topoizomeráz\\w* II"],
  short: "Enzým, ktorý jednu dvojzávitnicu pretne, druhú cez ňu prevlečie a prvú spojí; tak rozpletie sesterské chromatídy.",
  body: ""
},
{
  id: "ctcf", title: "CTCF", kde: "13_chromatin_chromozom#sec-13-5",
  match: [], csMatch: ["CTCF"],
  short: "Bielkovina na DNA, ktorá zastaví kohezín; medzi dvoma takými zarážkami vznikne slučka.",
  body: ""
},
{
  id: "tad", title: "TAD", kde: "13_chromatin_chromozom#sec-13-5",
  match: [], csMatch: ["TAD"],
  short: "Úsek chromatínu medzi dvoma zarážkami CTCF, ktorého časti sa stretávajú najmä navzájom; zväčša je kratší než milión párov báz.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Určuje, ktorý regulačný úsek dosiahne na ktorý gén.</p>"
},
{
  id: "lesenie-chromozomu", title: "Lešenie (skafold) chromozómu", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["lešeni\\w*(?: \\(skafold\\))?", "skafold\\w*"],
  short: "Staršie meno pre os metafázového chromozómu, z ktorej vychádzajú slučky; sedí v nej kondenzín a topoizomeráza II.",
  body: ""
},
{
  id: "30nm-vlakno", title: "30-nm vlákno", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["30-nm vlákn\\w*"],
  short: "Pravidelne skrútené vlákno nukleozómov zo starších učebníc; v bunke sa nepotvrdilo, vidno tam neusporiadaný reťazec hrubý 5 až 24 nm.",
  body: ""
},
{
  id: "metafazovy-chromozom", title: "Metafázový chromozóm", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["metafázov\\w* chromozóm\\w*"],
  short: "Chromozóm v najzbalenejšom stave: dve sesterské chromatídy, DNA skrátená rádovo 10 000-krát.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Práve v metafáze sa chromozómy vyšetrujú pod mikroskopom.</p>"
},
{
  id: "karyotyp", title: "Karyotyp", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["karyotyp\\w*"],
  short: "Súbor chromozómov bunky; u človeka 46: 22 párov autozómov a jeden pár gonozómov.",
  body: "<p>Zisťuje sa z buniek zastavených v metafáze; chromozómy sa radia podľa veľkosti, pruhov a polohy centroméry.</p>"
},
{
  id: "idiogram", title: "Idiogram", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["idiogram\\w*"],
  short: "Nakreslená schéma karyotypu.",
  body: ""
},
{
  id: "autozom", title: "Autozóm", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["autozóm\\w*"],
  short: "Chromozóm, ktorý nie je pohlavný; človek má 22 párov.",
  body: ""
},
{
  id: "gonozom", title: "Gonozóm (pohlavný chromozóm)", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["gonozóm\\w*", "pohlavn\\w* chromozóm\\w*"],
  short: "Chromozóm X alebo Y; človek má jeden pár.",
  body: ""
},
{
  id: "ramena-chromozomu", title: "Ramená chromozómu p a q", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["(?:krátk\\w*|dlh\\w*) ram(?:eno|ena|ene|enom|ien|ená)"],
  short: "Časti chromatídy na dvoch stranách centroméry: krátke p a dlhé q.",
  body: ""
},
{
  id: "metacentricky-chromozom", title: "Metacentrický a submetacentrický chromozóm", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["(?:sub)?metacentrick\\w*"],
  short: "Tvar podľa polohy centroméry: metacentrický má ramená takmer rovnaké, submetacentrický krátke rameno o niečo kratšie.",
  body: "<p>Akrocentrický má krátke rameno veľmi malé.</p>"
},
{
  id: "kolchicin", title: "Kolchicín", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["kolchicín\\w*"],
  short: "Látka, ktorá zastaví delenie buniek v metafáze; používa sa pri príprave karyotypu.",
  body: ""
},
{
  id: "cornelia-de-lange", title: "Syndróm Cornelie de Lange", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["syndróm\\w* Cornelie de Lange", "Cornelie de Lange"], csMatch: ["NIPBL"],
  short: "Vrodená porucha, pri ktorej sa kohezín na DNA zle nakladá, slučky sú chybné a gény vývinu zle riadené; častou príčinou je chybná alela <i>NIPBL</i>.",
  body: "<ul><li><b>Prejavy</b> — zaostávanie v raste už pred narodením, typická tvár, chyby rúk.</li><li><b>Pôvod</b> — variant je väčšinou nový (de novo), nie zdedený.</li></ul>"
},
{
  id: "lipom", title: "Lipóm", kde: "13_chromatin_chromozom#sec-13-5",
  match: ["lipóm\\w*"], csMatch: ["HMGA2"],
  short: "Nezhubný nádor z tukového tkaniva; máva zlom v 12q14, ktorý prestaví gén <i>HMGA2</i>; v časti nádorov ostane natrvalo zapnutý.",
  body: ""
},
{
  id: "euchromatin", title: "Euchromatín", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["euchromatín\\w*"],
  short: "Rozvoľnený chromatín interfázového jadra: v mikroskope svetlý, sú v ňom takmer všetky čítané gény a kopíruje sa skoro.",
  body: ""
},
{
  id: "heterochromatin", title: "Heterochromatín", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["heterochromatín\\w*"],
  short: "Hustý chromatín, ktorého gény zväčša mlčia: v mikroskope tmavý, leží na lamine a okolo jadierka, kopíruje sa neskoro.",
  body: "<ul><li><b>Konštitutívny</b> — zatvorený v každej bunke: okolie centromér a telomér.</li><li><b>Fakultatívny</b> — zatvorený len niekde: neaktívny chromozóm X.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď sa rozšíri na susedný gén, gén stíchne, hoci je v poriadku.</p>"
},
{
  id: "konstitutivny-heterochromatin", title: "Konštitutívny heterochromatín", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["konštitutívn\\w* heterochromatín\\w*"],
  short: "Heterochromatín zatvorený v každej bunke: opakovaná DNA okolo centromér a pri telomérach, pás 1q12 a časť dlhého ramena Y; nesie značku H3K9me3 a bielkovinu HP1.",
  body: ""
},
{
  id: "fakultativny-heterochromatin", title: "Fakultatívny heterochromatín", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["fakultatívn\\w* heterochromatín\\w*"],
  short: "Heterochromatín zatvorený len v niektorých bunkách alebo na jednom z dvojice chromozómov; značku H3K27me3 mu dáva Polycomb.",
  body: ""
},
{
  id: "cpg", title: "CpG", kde: "13_chromatin_chromozom#sec-13-6",
  match: [], csMatch: ["CpG"],
  short: "Dvojica cytozín a guanín za sebou v jednom vlákne DNA; na jej cytozín bunka pripája metylovú skupinu.",
  body: ""
},
{
  id: "hp1", title: "HP1", kde: "13_chromatin_chromozom#sec-13-6",
  match: [], csMatch: ["HP1"],
  short: "Nehistónová bielkovina konštitutívneho heterochromatínu; rozpozná značku H3K9me3.",
  body: ""
},
{
  id: "polycomb", title: "Polycomb", kde: "13_chromatin_chromozom#sec-13-6",
  match: [], csMatch: ["Polycomb"],
  short: "Komplexy bielkovín, ktoré umlčia gény; na históne H3 vytvoria značku H3K27me3.",
  body: ""
},
{
  id: "chromocentrum", title: "Chromocentrum", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["chromocent(?:rum|ra|rá|ier|rách|rám|rami)"],
  short: "Zhluk satelitných úsekov viacerých chromozómov v interfázovom jadre; v mikroskope tmavá škvrna.",
  body: ""
},
{
  id: "barrovo-teliesko", title: "Barrovo teliesko (sex chromatín)", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["Barrov\\w* telies\\w*", "sex chromatín\\w*"],
  short: "Neaktívny chromozóm X ženy zbalený do hustého telieska pri okraji interfázového jadra; príklad fakultatívneho heterochromatínu.",
  body: "<p>Prečo sa jeden chromozóm X vypína, vysvetlí kap. 30.</p>"
},
{
  id: "remodelacny-komplex", title: "Remodelačný komplex", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["remodelačn\\w* komplex\\w*"],
  short: "Bielkoviny, ktoré s energiou ATP nukleozóm uvoľnia alebo posunú po DNA ďalej.",
  body: ""
},
{
  id: "fshd", title: "Facioskapulohumerálna svalová dystrofia (FSHD)", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["facioskapulohumeráln\\w*(?: svalov\\w* dystrofi\\w*)?"], csMatch: ["FSHD"],
  short: "Autozomálne dominantná slabosť svalov tváre, lopatiek a predkolenia; chromatín na 4q35 sa uvoľní a sval číta gén <i>DUX4</i>.",
  body: "<p class=\"chain\">D4Z4 sa skráti na 1 až 10 kópií → chromatín sa uvoľní → sval číta DUX4 → svaly slabnú</p><ul><li><b>Typ 1</b> — asi 95 % prípadov, skrátené opakovanie D4Z4.</li><li><b>Typ 2</b> — asi 5 % prípadov, chromatín na D4Z4 sa uvoľní z inej príčiny.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Riziko pre dieťa pri type 1 je 50 %; 10–30 % prípadov je nových.</p>"
},
{
  id: "d4z4", title: "Opakovanie D4Z4", kde: "13_chromatin_chromozom#sec-13-6",
  match: [], csMatch: ["D4Z4"],
  short: "Opakovaná DNA na 4q35, ktorá drží chromatín zatvorený; pri FSHD z nej ostane len 1 až 10 kópií.",
  body: ""
},
{
  id: "permisivny-haplotyp", title: "Permisívny haplotyp (4qA)", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["permisívn\\w* haplotyp\\w*"], csMatch: ["4qA"],
  short: "Podoba konca chromozómu 4, na ktorej je mRNA génu <i>DUX4</i> stabilná; len na nej skrátenie D4Z4 spôsobí chorobu.",
  body: ""
},
{
  id: "dux4", title: "DUX4", kde: "13_chromatin_chromozom#sec-13-6",
  match: [], csMatch: ["DUX4"],
  short: "Gén na 4q35, ktorý má v svale mlčať; pri FSHD sa číta a svalu škodí.",
  body: ""
},
{
  id: "hyperchromne-jadro", title: "Hyperchrómne jadro", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["hyperchrómn\\w*(?: jadr\\w*)?"],
  short: "Jadro, ktoré sa farbí tmavšie než normálne; v bunkách moču budí podozrenie na karcinóm.",
  body: ""
},
{
  id: "pyknoza", title: "Pyknóza", kde: "13_chromatin_chromozom#sec-13-6",
  match: ["pyknóz\\w*"],
  short: "Zhustenie jadra odumierajúcej bunky.",
  body: ""
}
);
