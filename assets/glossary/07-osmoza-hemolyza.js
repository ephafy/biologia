/* Glosár — kap. 7 Osmóza, tonicita a hemolýza: osmóza, tonicita, plazmolýza, osmotická rezistencia, hemolýza; fakty z pracovne/07_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "osmoza", title: "Osmóza", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["osmóz\\w*"],
  short: "Prechod vody cez membránu, ktorá rozpustenú látku zadrží; voda ide na stranu s vyšším počtom rozpustených častíc.",
  body: ""
},
{
  id: "osmol", title: "Osmol, osmolarita, osmolalita", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["osmol(?:y|ov|och|e|u)?(?!\\w)", "osmolar\\w*", "osmolal\\w*", "mosmol\\w*"],
  short: "Osmol je mol rozpustených častíc bez ohľadu na druh.",
  body: "<ul><li><b>Osmolarita</b> — osmoly v litri roztoku.</li><li><b>Osmolalita</b> — osmoly na kilogram rozpúšťadla; v sére 275–295 mosmol/kg.</li></ul>"
},
{
  id: "osmoticky-tlak", title: "Osmotický tlak", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["osmotick\\w* tlak\\w*"],
  short: "Tlak, ktorým by sa dal zastaviť príliv vody do roztoku; rastie s počtom častíc a s teplotou.",
  body: ""
},
{
  id: "akvaporin", title: "Akvaporín", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["akvaporín\\w*"],
  short: "Membránový kanál pre vodu; smer toku neurčuje, len ho zrýchli.",
  body: ""
},
{
  id: "vazopresin", title: "Vazopresín", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["vazopresín\\w*"],
  short: "Hormón hypotalamu (antidiuretický hormón), ktorý v obličke otvorí vode cestu späť do krvi vložením akvaporínu-2 do membrány.",
  body: ""
},
{
  id: "nefrogenny-di", title: "Nefrogénny diabetes insipidus", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["nefrogénn\\w* diabetes\\w* insipid\\w*", "rezistenci\\w* na vazopresín"],
  short: "Oblička na vazopresín neodpovedá a voda odchádza močom; dnešný názov je rezistencia na vazopresín.",
  body: "<ul><li><b>AVPR2</b> — chybný receptor, dedí sa viazane na X.</li><li><b>AQP2</b> — chybný vodný kanál.</li></ul>"
},
{
  id: "avpr2", title: "AVPR2", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["AVPR2"], csMatch: ["AVPR2"],
  short: "Gén receptora V2 pre vazopresín na chromozóme X.",
  body: ""
},
{
  id: "aqp2", title: "AQP2", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["AQP2"], csMatch: ["AQP2"],
  short: "Gén akvaporínu-2, vodného kanála zberných kanálikov obličky.",
  body: ""
},
{
  id: "tonicita", title: "Tonicita", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["tonicit\\w*"],
  short: "Schopnosť roztoku zmeniť objem bunky; počítajú sa len častice, ktoré membránou neprejdú.",
  body: "<ul><li><b>Hypotonický</b> — voda ide do bunky.</li><li><b>Izotonický</b> — objem sa nemení.</li><li><b>Hypertonický</b> — voda ide z bunky.</li></ul>"
},
{
  id: "hypotonicky", title: "Hypotonický roztok", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["hypotonick\\w*"],
  short: "Má menej neprechádzajúcich častíc než vnútro bunky; voda vchádza dnu a bunka napuchne.",
  body: ""
},
{
  id: "izotonicky", title: "Izotonický roztok", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["izotonick\\w*"],
  short: "Nemení objem bunky; napríklad 0,9 % NaCl pre erytrocyt.",
  body: ""
},
{
  id: "hypertonicky", title: "Hypertonický roztok", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["hypertonick\\w*"],
  short: "Má viac neprechádzajúcich častíc než vnútro bunky; voda odchádza von a bunka sa zmraští.",
  body: ""
},
{
  id: "fyziologicky-roztok", title: "Fyziologický roztok", kde: "07_osmoza_hemolyza#sec-7-2",
  match: ["fyziologick\\w* roztok\\w*"],
  short: "0,9 % NaCl, teda 154 mmol/l Na⁺ a rovnako Cl⁻, spolu 308 mosmol/l; pre erytrocyt je izotonický.",
  body: ""
},
{
  id: "krenacia", title: "Krenácia", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["krenáci\\w*"],
  short: "Zmraštenie erytrocytu v hypertonickom roztoku; povrch dostane výbežky.",
  body: ""
},
{
  id: "hyponatriemia", title: "Hyponatriémia", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["hyponatriémi\\w*"],
  short: "Na⁺ v sére pod 135 mmol/l.",
  body: "<p class=\"chain\">okolie buniek je hypotonické → voda vchádza dnu → mozog napuchne → <b>ospalosť, kŕče</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Opraviť sa musí pomaly, inak hrozí osmotická demyelinizácia.</p>"
},
{
  id: "osmoticka-demyelinizacia", title: "Osmotická demyelinizácia", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["osmotick\\w* demyelinizáci\\w*"],
  short: "Poškodenie myelínu v mozgu pri príliš rýchlej oprave nízkeho sodíka; hrozí ochrnutie až smrť.",
  body: ""
},
{
  id: "manitol", title: "Manitol", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["manitol\\w*"],
  short: "Látka, ktorá neprejde neporušenou stenou mozgových ciev, a tak z krvi sťahuje vodu z opuchnutého mozgu.",
  body: ""
},
{
  id: "plazmolyza", title: "Plazmolýza", kde: "07_osmoza_hemolyza#sec-7-4",
  match: ["plazmolyz\\w*", "plazmolýz\\w*"],
  short: "Odtiahnutie obsahu rastlinnej bunky od steny v hypertonickom roztoku.",
  body: "<ul><li><b>Hladká (konvexná)</b> — protoplast sa zaguľatí, napríklad v KCl alebo KSCN.</li><li><b>Drsná (konkávna)</b> — miestami ostane prichytený a obrys je zvlnený, napríklad v CaCl₂.</li></ul>"
},
{
  id: "deplazmolyza", title: "Deplazmolýza", kde: "07_osmoza_hemolyza#sec-7-4",
  match: ["deplazmolýz\\w*"],
  short: "Návrat protoplastu k stene, keď sa hypertonický roztok vymení za vodu; dokáže to len živá bunka.",
  body: ""
},
{
  id: "protoplast", title: "Protoplast", kde: "07_osmoza_hemolyza#sec-7-4",
  match: ["protoplast\\w*"],
  short: "Všetko, čo je v rastlinnej bunke vnútri steny: plazmatická membrána a jej obsah.",
  body: ""
},
{
  id: "plazmoptyza", title: "Plazmoptýza", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["plazmoptýz\\w*"],
  short: "Prasknutie bunky, ktorá prijala priveľa vody; názov sa používa najmä pri rastlinnej bunke.",
  body: ""
},
{
  id: "membranovy-skelet", title: "Membránový skelet erytrocytu", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["membránov\\w* skelet\\w*"],
  short: "Pružná sieť zo spektrínu a aktínu pod membránou; pripína ju ankyrín a bielkovina 4.1.",
  body: ""
},
{
  id: "ankyrin", title: "Ankyrín", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["ankyrín\\w*"],
  short: "Bielkovina, ktorá pripína sieť spektrínu k membráne erytrocytu; jeho chyba je častou príčinou dedičnej sférocytózy.",
  body: ""
},
{
  id: "glykoforin", title: "Glykoforín", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["glykoforín\\w*"],
  short: "Transmembránový glykoproteín erytrocytu; glykoforínu C sa cez bielkovinu 4.1 drží membránový skelet.",
  body: ""
},
{
  id: "cervena-pulpa", title: "Červená pulpa sleziny", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["červen\\w* pulp\\w*"],
  short: "Časť sleziny, kde krv preteká úzkymi štrbinami; tuhý alebo starý erytrocyt uviazne a pohltí ho makrofág.",
  body: ""
},
{
  id: "osmoticka-rezistencia", title: "Osmotická rezistencia erytrocytov", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["osmotick\\w* rezistenci\\w*", "rezistenčn\\w* šírk\\w*"],
  short: "Odolnosť erytrocytov v čoraz redších roztokoch NaCl.",
  body: "<ul><li><b>Minimálna</b> — začiatok hemolýzy, asi 0,45 % NaCl.</li><li><b>Maximálna</b> — úplná hemolýza, asi 0,3 % NaCl.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Znižuje ju strata povrchu (sférocytóza), zvyšuje nadbytok povrchu (talasémia). Opakom rezistencie je krehkosť.</p>"
},
{
  id: "osmoticka-hemolyza", title: "Osmotická hemolýza", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["osmotick\\w* hemolýz\\w*"],
  short: "Prasknutie erytrocytu v hypotonickom roztoku.",
  body: "<p class=\"chain\">voda dnu → disk sa vydúva do gule → rezerva povrchu je minutá → <b>membrána praskne</b></p>"
},
{
  id: "ektacytometria", title: "Ektacytometria", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["ektacytometri\\w*"],
  short: "Meria, ako sa erytrocyty v prúde deformujú, prípadne pri meniacej sa osmolalite; používa sa pri chorobách ich membrány.",
  body: ""
},
{
  id: "ema-test", title: "Test EMA", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["farbiv\\w* EMA"],
  short: "Farbivo eozín-5-maleimid sa viaže na bielkoviny membrány erytrocytu; pri dedičnej sférocytóze sa ho naviaže menej.",
  body: ""
},
{
  id: "sferocytoza", title: "Dedičná sférocytóza", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["sférocytóz\\w*"],
  short: "Porucha spojenia membránového skeletu s membránou: erytrocyt stráca povrch, zguľatie a slezina ho zničí.",
  body: "<p class=\"chain\">chybný ankyrín, spektrín alebo pás 3 → membrána odpadáva vo vačkoch → guľa → uviazne v slezine → <b>anémia, žltačka, žlčové kamene</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Odstránenie sleziny predĺži život erytrocytov, chybu génu neopraví.</p>"
},
{
  id: "sferocyt", title: "Sférocyt", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["sférocyt(?:y|u|om|ov|mi|och)?(?!\\w)"],
  short: "Guľatý erytrocyt s malým povrchom na objem; v nátere je malý, tmavý a bez svetlého stredu.",
  body: ""
},
{
  id: "talasemia", title: "Talasémia", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["talasémi\\w*"],
  short: "Dedičná porucha tvorby globínu: erytrocyt má málo hemoglobínu a osmoticky je odolnejší než zdravý.",
  body: ""
},
{
  id: "splenektomia", title: "Splenektómia", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["splenektómi\\w*", "odstráneni\\w* sleziny"],
  short: "Odstránenie sleziny; pri dedičnej sférocytóze preruší stratu membrány a predĺži život erytrocytov.",
  body: ""
},
{
  id: "hemolyza", title: "Hemolýza", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["hemolýz\\w*"],
  short: "Rozpad erytrocytov s uvoľnením hemoglobínu v cievach alebo mimo nich, v slezine a pečeni.",
  body: "<ul><li><b>Zvonka</b> — osmotická, fyzikálna, chemická a toxická, imunologická.</li><li><b>Zvnútra</b> — dedičná: chyba siete, energie alebo ochrany pred oxidáciou.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> V krvi stúpne bilirubín a LDH, klesne haptoglobín.</p>"
},
{
  id: "haptoglobin", title: "Haptoglobín", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["haptoglobín\\w*"],
  short: "Bielkovina plazmy, ktorá viaže voľný hemoglobín; pri hemolýze sa minie a jej hladina klesne.",
  body: ""
},
{
  id: "ldh", title: "Laktátdehydrogenáza (LDH)", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["LDH"], csMatch: ["LDH"],
  short: "Enzým z vnútra buniek; v sére stúpne, keď sa bunky rozpadajú, napríklad pri hemolýze.",
  body: ""
},
{
  id: "saponiny", title: "Saponíny", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["saponín\\w*"],
  short: "Rastlinné látky podobné mydlu; viažu sa na cholesterol membrány a erytrocyt rozpustia.",
  body: ""
},
{
  id: "clostridium-perfringens", title: "Clostridium perfringens", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["Clostridium perfringens"],
  short: "Baktéria, ktorej α-toxín môže pri ťažkej infekcii rozbiť veľké množstvo erytrocytov priamo v cievach.",
  body: ""
},
{
  id: "eliptocytoza", title: "Dedičná eliptocytóza", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["eliptocytóz\\w*", "eliptocyt(?:y|ov)?(?!\\w)"],
  short: "Oválne erytrocyty; molekuly spektrínu sa zle spájajú medzi sebou. Väčšina ľudí nemá ťažkosti.",
  body: ""
},
{
  id: "deficit-pk", title: "Nedostatok pyruvátkinázy", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["pyruvátkináz\\w*"],
  short: "Recesívna porucha glykolýzy v erytrocyte: chýba ATP, bunka stratí pružnosť a slezina ju zachytí.",
  body: ""
},
{
  id: "chladove-protilatky", title: "Chladové autoprotilátky", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["chladov\\w* (?:auto)?protilát\\w*"],
  short: "Protilátky IgM proti vlastným erytrocytom, ktoré sa viažu pri nízkej teplote a spúšťajú komplement.",
  body: ""
},
{
  id: "echinocyt", title: "Echinocyt", kde: "07_osmoza_hemolyza#sec-7-3",
  match: ["echinocyt\\w*"],
  short: "Erytrocyt s rovnomernými krátkymi výbežkami, napríklad zmraštený v hypertonickom roztoku.",
  body: ""
},
{
  id: "pas-3", title: "Pás 3", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["pás(?:e|u|om)? 3(?!\\d)"],
  short: "Najhojnejšia bielkovina membrány erytrocytu: vymieňa Cl⁻ za HCO₃⁻ a cez ankyrín drží membránový skelet.",
  body: ""
},
{
  id: "rhag", title: "RhAG", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["RhAG"], csMatch: ["RhAG"],
  short: "Glykoproteín erytrocytu, ktorý patrí ku komplexu Rh a viaže sa na ankyrín; pri chybnom géne má erytrocyt zmenený tvar a skôr sa rozpadá.",
  body: ""
},
{
  id: "ischemia", title: "Ischémia", kde: "07_osmoza_hemolyza#sec-7-5",
  match: ["ischémi\\w*"],
  short: "Nedostatok krvi v tkanive, napríklad keď malú cievu upchajú tuhé erytrocyty; tkanivo môže odumrieť.",
  body: ""
},
{
  id: "hepatosplenomegalia", title: "Hepatosplenomegália", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["hepatosplenomegáli\\w*"],
  short: "Zväčšenie pečene a sleziny; pri dlhej hemolýze preto, že v nich makrofágy odstraňujú veľa erytrocytov.",
  body: ""
},
{
  id: "stomatocyt", title: "Stomatocyt a dedičná stomatocytóza", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["stomatocyt\\w*"],
  short: "Erytrocyt so štrbinou namiesto svetlého stredu; pri dedičnej stomatocytóze membrána zle drží katióny a vodu (napríklad varianty PIEZO1), bunka mení objem a ľahšie sa rozpadne.",
  body: ""
},
{
  id: "abetalipoproteinemia", title: "Abetalipoproteinémia", kde: "07_osmoza_hemolyza#sec-7-6",
  match: ["abetalipoproteinémi\\w*"],
  short: "Vzácna dedičná porucha, pri ktorej pečeň a črevo netvoria beta-lipoproteíny (gén MTTP); tuky a vitamíny rozpustné v tukoch sa zle vstrebávajú a v nátere sú akantocyty.",
  body: ""
}
);
