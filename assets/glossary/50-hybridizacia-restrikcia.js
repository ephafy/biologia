/* Glosár — kap. 50 Hybridizačné metódy, reštrikcia a rekombinantná DNA; fakty z pracovne/50_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "restrikcny-enzym", title: "Reštrikčný enzým (endonukleáza)", kde: "50_hybridizacia_restrikcia#sec-50-2",
  match: ["reštrikčn\\w* (enzým|endonukleáz)\\w*", "reštrikčn\\w* endonukleáz\\w*"],
  short: "Bakteriálny enzým, ktorý prečíta krátke poradie báz a preruší obe vlákna DNA; baktérie ním ničia fágovú DNA.",
  body: "<ul><li><b>Typy I a III</b> — strihajú mimo rozpoznávacieho miesta, nepredvídateľne.</li><li><b>Typ II</b> — strihá v mieste alebo tesne pri ňom, takže dáva vždy rovnaké fragmenty.</li><li><b>Miesto</b> — zvyčajne 4–6 bp a často palindróm.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bez neho by sa DNA nedala rozdeliť na predvídateľné kúsky, z ktorých sa skladá blot, RFLP aj rekombinantná DNA.</p>"
},
{
  id: "rm-system", title: "Reštrikčno-modifikačný systém a metyláza", kde: "50_hybridizacia_restrikcia#sec-50-2",
  match: ["metyláz\\w*", "reštrikčno-modifikačn\\w*"],
  short: "Dvojica enzýmov baktérie: reštrikčný enzým strihá miesto bez metylu a metyláza ho vo vlastnej DNA metyluje, takže vlastný genóm ostane nedotknutý.",
  body: "<p class=\"chain\">fágová DNA bez metylu → enzým ju rozloží; vlastná DNA s metylom → enzým ju obíde</p><p class=\"why\"><b>Prečo to je dôležité.</b> Fág, ktorý metyl dostane, rez obíde a jeho potomstvo sa v kmeni šíri.</p>"
},
{
  id: "restrikcna-mapa", title: "Reštrikčná mapa", kde: "50_hybridizacia_restrikcia#sec-50-2",
  match: ["reštrikčn\\w* map\\w*"],
  short: "Fyzická mapa úseku DNA zostavená z veľkostí fragmentov, ktoré vzniknú po rozštiepení rôznymi enzýmami; prvú dostal vírus SV40.",
  body: ""
},
{
  id: "tupe-lepive-konce", title: "Tupé a lepivé konce", kde: "50_hybridizacia_restrikcia#sec-50-2",
  match: ["tup\\w+ konc\\w*", "lepiv\\w+ konc\\w*", "lepiv\\w+ koniec", "lepiv\\w+ koncov\\w*"],
  short: "Rez oboch vlákien oproti sebe dá tupé konce; rezy posunuté o 2 alebo 4 nukleotidy nechajú jednovláknový presah – lepivý koniec.",
  body: "<ul><li><b>Lepivé</b> — presahy od jedného enzýmu sú komplementárne, spárujú sa ľubovoľné dva kúsky.</li><li><b>Tupé</b> — spájajú sa ligázou menej ochotne.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Spárovanie lepivých koncov je základ klonovania.</p>"
},
{
  id: "ecori", title: "EcoRI", kde: "50_hybridizacia_restrikcia#sec-50-2",
  match: [], csMatch: ["EcoRI", "BamHI", "PstI", "HindII"],
  short: "Reštrikčný enzým z kmeňa RY13 baktérie Escherichia coli, ktorý strihá GAATTC a nechá presah AATT; R v názve je kmeň, nie rezistencia.",
  body: ""
},
{
  id: "mstii", title: "MstII", kde: "50_hybridizacia_restrikcia#sec-50-5",
  match: [], csMatch: ["MstII"],
  short: "Reštrikčný enzým, ktorého miesto leží v kodónoch 5–7 génu HBB; mutácia kosáčikovitej anémie ho zruší, a tak z fragmentov 1,15 a 0,2 kb vznikne jeden 1,35 kb.",
  body: ""
},
{
  id: "agaroza", title: "Agaróza", kde: "50_hybridizacia_restrikcia#sec-50-3",
  match: ["agaróz\\w*"],
  short: "Polysacharid z morských rias, ktorý v géle tvorí sieť s veľkými pórmi; hodí sa na väčšie fragmenty DNA.",
  body: ""
},
{
  id: "polyakrylamid", title: "Polyakrylamidový gél", kde: "50_hybridizacia_restrikcia#sec-50-3",
  match: ["polyakrylamid\\w*"],
  short: "Hustejší gél, ktorý rozlíši fragmenty pod 500 nukleotidov až na jeden nukleotid.",
  body: ""
},
{
  id: "marker-velkosti", title: "Marker veľkosti", kde: "50_hybridizacia_restrikcia#sec-50-3",
  match: ["marker\\w* veľkosti", "marker\\w* dĺžky", "štandard\\w* veľkosti"],
  short: "Zmes fragmentov známej dĺžky v susednej dráhe géla; podľa nej sa odčíta dĺžka pásov vzorky.",
  body: ""
},
{
  id: "etidiumbromid", title: "Etídiumbromid", kde: "50_hybridizacia_restrikcia#sec-50-3",
  match: ["etídium\\w*"],
  short: "Farbivo, ktoré sa viaže na DNA a v UV svetle svieti, takže pásy v géle sa dajú uvidieť.",
  body: ""
},
{
  id: "stringencia", title: "Prísnosť hybridizácie (stringencia)", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["prísnos\\w* \\(stringenc\\w*\\)", "stringenc\\w*"],
  short: "Podmienky, ktoré určujú, ako dokonalá musí byť zhoda sondy s cieľom; nastavuje sa teplotou, soľou a formamidom.",
  body: "<p class=\"chain\">teplota tesne pod teplotou topenia (Tm) dokonalého hybridu → vydrží len takmer úplná zhoda → rozlíši aj jednu bázu</p><p class=\"why\"><b>Prečo to je dôležité.</b> Prísna hybridizácia odlíši variant v jednej báze, voľná nájde príbuzné sekvencie.</p>"
},
{
  id: "znacka-sondy", title: "Značka sondy", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["značk\\w* sond\\w*", "autorádiograf\\w*", "digoxigenín\\w*", "biotín\\w*"],
  short: "Rádioaktívny ³²P zachytí film (autorádiografia); fluorofór svieti priamo, digoxigenín a biotín zviditeľní protilátka alebo ligand.",
  body: ""
},
{
  id: "blot", title: "Blot", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["blot\\w*"],
  short: "Replika géla prenesená na nitrocelulózu alebo nylon, na ktorej sa potom hľadá značenou sondou alebo protilátkou; gél je kontrolou dĺžky.",
  body: "<p class=\"chain\">gél → replika na membráne → sonda → premytie → signál</p>"
},
{
  id: "southern", title: "Southern blot", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["southern\\w*"], csMatch: ["Southern"],
  short: "Blot, pri ktorom sa v natrávenej genómovej DNA sondou nájde jeden úsek a zistí sa jeho dĺžka; dnes ho väčšinou nahradila PCR.",
  body: ""
},
{
  id: "northern", title: "Northern blot", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["northern\\w*"], csMatch: ["Northern", "northern"],
  short: "Blot, ktorý sondou ukáže dĺžku a množstvo konkrétnej mRNA.",
  body: ""
},
{
  id: "western", title: "Western blot", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["western\\w*"], csMatch: ["Western", "western"],
  short: "Blot, pri ktorom sa bielkovina z polyakrylamidového géla nájde protilátkou; nie je to hybridizácia nukleových kyselín.",
  body: ""
},
{
  id: "dot-blot", title: "Dot blot", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["dot blot\\w*"],
  short: "Vzorka sa nanesie priamo ako bod na membránu bez elektroforézy, takže sonda povie len to, či je sekvencia vo vzorke.",
  body: ""
},
{
  id: "hybridizacia-kolonii", title: "Hybridizácia kolónií", kde: "50_hybridizacia_restrikcia#sec-50-4",
  match: ["hybridizáci\\w* kolónií"],
  short: "Sonda nájde kolóniu baktérií, ktorá nesie hľadaný gén; každá kolónia je klon z jednej bunky.",
  body: ""
},
{
  id: "typy-sond-fish", title: "Typy sond FISH", kde: "50_hybridizacia_restrikcia#sec-50-6",
  match: ["centromerov\\w* sond\\w*", "celochromozómov\\w* sond\\w*", "lokusovo špecifick\\w* sond\\w*"],
  short: "Centromerová sonda spočíta chromozómy, celochromozómová chromozóm „vymaľuje“, lokusovo špecifická nájde gén alebo mikrodeléciu.",
  body: ""
},
{
  id: "expresny-cip", title: "Expresný čip", kde: "50_hybridizacia_restrikcia#sec-50-6",
  match: ["expresn\\w* čip\\w*"], csMatch: ["Cy3", "Cy5"],
  short: "Sklíčko s tisíckami sond; mRNA dvoch vzoriek sa prepíše do cDNA, označí farbivami Cy3 a Cy5 a skener zmeria pomer farieb v každom bode.",
  body: ""
},
{
  id: "array-cgh", title: "Array CGH", kde: "50_hybridizacia_restrikcia#sec-50-6",
  match: ["array CGH", "komparatívn\\w* genómov\\w* hybridizáci\\w*"], csMatch: ["CGH"],
  short: "Hybridizácia DNA pacienta a referenčnej DNA, označených rôznymi farbami, na čip; pomer farieb ukáže stratu alebo zisk úseku od desiatok kb (podľa platformy).",
  body: "<p class=\"chain\">chýbajúci úsek → prevaha referenčnej farby; nadbytočný úsek → prevaha farby pacienta</p><p class=\"why\"><b>Prečo to je dôležité.</b> Pri vývinovom postihnutí dieťaťa je prvým testom, no nevidí vyvážené prestavby ani bodové mutácie.</p>"
},
{
  id: "rekombinantna-dna", title: "Rekombinantná DNA", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["rekombinantn\\w* DNA", "rekombinantn\\w* ľudsk\\w* inzulín\\w*"],
  short: "Molekula z úsekov dvoch zdrojov, ktorú bunka množí ako vlastnú; vzniká spárovaním lepivých koncov a zošitím ligázou.",
  body: "<p class=\"chain\">vložka + vektor rezané tým istým enzýmom → presahy sa spárujú → ligáza → prenos do bunky → selekcia → klon</p>"
},
{
  id: "vektor", title: "Vektor", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["vektor\\w*"],
  short: "Molekula DNA, ktorá sa v hostiteľovi sama replikuje a prenesie vloženú DNA: plazmid, fág alebo vírus.",
  body: ""
},
{
  id: "transformacia-bakterie", title: "Transformácia baktérie", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["transformáci\\w* baktéri\\w*"],
  short: "Vnesenie plazmidu do baktérie; bunky v chloride vápenatom sa krátko zahrejú na 42 °C. Zasiahne len malú časť buniek, preto treba selekciu.",
  body: ""
},
{
  id: "elektroporacia", title: "Elektroporácia", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["elektroporáci\\w*"],
  short: "Krátky elektrický impulz dočasne otvorí póry v membráne, takže cez ňu prejde DNA.",
  body: ""
},
{
  id: "peg", title: "PEG (polyetylénglykol)", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["polyetylénglykol\\w*"], csMatch: ["PEG"],
  short: "Látka, ktorá spolu s Ca²⁺ pomáha vniknúť DNA do protoplastov rastlinných buniek.",
  body: ""
},
{
  id: "pbr322", title: "pBR322", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: [], csMatch: ["pBR322"],
  short: "Plazmid dlhý asi 4 kb s génmi rezistencie na ampicilín a tetracyklín; klasický vektor na výučbu klonovania.",
  body: ""
},
{
  id: "inzercna-inaktivacia", title: "Inzerčná inaktivácia", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["inzerčn\\w* inaktivác\\w*"],
  short: "Vložka preruší gén markera vo vektore, takže rekombinantná kolónia prestane rásť na antibiotiku, na ktoré je kolónia s prázdnym plazmidom rezistentná.",
  body: "<p class=\"chain\">vložka v géne tet → rekombinant rastie na ampicilíne, nie na tetracyklíne</p><p class=\"why\"><b>Prečo to je dôležité.</b> Odlíši rekombinant od prázdneho plazmidu.</p>"
},
{
  id: "lacz-xgal", title: "lacZ′ a X-gal", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: ["X-gal"], csMatch: ["lacZ′", "lacZ"],
  short: "Vložka preruší gén lacZ′, takže kolónia na médiu s X-gal ostane biela namiesto modrej.",
  body: ""
},
{
  id: "fda", title: "FDA", kde: "50_hybridizacia_restrikcia#sec-50-7",
  match: [], csMatch: ["FDA"],
  short: "Americký úrad pre potraviny a liečivá; rekombinantný ľudský inzulín schválil roku 1982.",
  body: ""
}
);
