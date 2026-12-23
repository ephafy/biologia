/* Glosár — kap. 16 Bunkový cyklus a mitóza; fakty z pracovne/16_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "bunkovy-cyklus", title: "Bunkový cyklus", kde: "16_bunkovy_cyklus_mitoza#sec-16-1",
  match: ["bunkov\\w* cykl(?:us|u|e|om|y|ov)"],
  short: "Sled dejov od jedného delenia bunky po ďalšie: bunka najprv zdvojí DNA a hmotu, potom ich rozdelí.",
  body: "<p class=\"chain\">G1 rast → S kópia DNA → G2 rast → M delenie</p><ul><li><b>Interfáza</b> — G1, S a G2.</li><li><b>M fáza</b> — mitóza a cytokinéza.</li><li><b>G0</b> — pokoj mimo cyklu.</li></ul>"
},
{
  id: "interfaza", title: "Interfáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: ["interfáz(?:a|y|e|u|ou)"],
  short: "Časť cyklu medzi dvoma deleniami: fázy G1, S a G2. Bunka rastie a kopíruje DNA.",
  body: "<p>V mikroskope má jadro okraj a jednotlivé chromozómy nevidno.</p>"
},
{
  id: "m-faza", title: "M fáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-1",
  match: ["M fáz\\w*"],
  short: "Časť cyklu, v ktorej sa bunka rozdelí: najprv jadro (mitóza), potom cytoplazma (cytokinéza).",
  body: "<p>V rýchlo sa deliacej ľudskej bunke trvá asi hodinu.</p>"
},
{
  id: "mitoza", title: "Mitóza (karyokinéza)", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["mitóz(?:a|y|e|u|ou|ach)?", "karyokinéz\\w*"],
  short: "Delenie jadra, pri ktorom dcérske bunky dostanú rovnakú sadu chromozómov ako materská.",
  body: "<p class=\"chain\">profáza → prometafáza → metafáza → anafáza → telofáza</p><p class=\"why\"><b>Prečo to je dôležité.</b> Keď sa chromozómy rozdelia nerovnako, vznikne aneuploidia; keď sa po mitóze nerozdelí cytoplazma, vznikne dvojjadrová bunka.</p>"
},
{
  id: "cytokineza", title: "Cytokinéza", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["cytokinéz\\w*"],
  short: "Rozdelenie cytoplazmy na dve bunky; s mitózou sa prekrýva, beží od anafázy až za telofázu.",
  body: "<ul><li><b>Živočíšna bunka</b> — zaškrtí sa prstencom z aktínu a myozínu II.</li><li><b>Rastlinná bunka</b> — postaví zvnútra bunkovú doštičku.</li><li><b>Baktéria</b> — zaškrtí ju prstenec z FtsZ.</li></ul>"
},
{
  id: "generacna-doba", title: "Generačná doba", kde: "16_bunkovy_cyklus_mitoza#sec-16-1",
  match: ["generačn\\w* dob\\w*"],
  short: "Čas medzi dvoma deleniami bunky.",
  body: "<p>Rýchlo sa deliaca ľudská bunka v kultúre ju má asi 24 hodín, <i>E. coli</i> asi 20 minút.</p>"
},
{
  id: "faza-s", title: "S fáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: ["S[ -]fáz\\w*", "fáz\\w* S"],
  short: "Fáza interfázy, v ktorej sa skopíruje všetka DNA jadra a vznikajú históny, do ktorých sa zbalí.",
  body: "<ul><li><b>DNA</b> — stúpne z 2C na 4C.</li><li><b>Chromozómy</b> — počet sa nezmení, každý má po nej dve sesterské chromatídy.</li><li><b>Centrozóm</b> — vyrastajú nové centrioly.</li></ul>"
},
{
  id: "obsah-dna", title: "Množstvo DNA (C)", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: [], csMatch: ["[124]C"],
  short: "C udáva množstvo DNA: 1C je DNA jednej sady chromozómov. Telová bunka má v G1 2C, po S fáze 4C.",
  body: "<p>Bunka so 4C nemusí byť tetraploidná: v G2 má stále dve sady chromozómov.</p>"
},
{
  id: "faza-g1", title: "Fáza G1", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: [], csMatch: ["G1"],
  short: "Medzera pred S fázou, v ktorej dcérska bunka dorastá a čaká na signál k deleniu; zo všetkých fáz sa medzi bunkami líši najviac dĺžkou.",
  body: "<p>Bez signálu bunka odbočí do G0. DNA má 2C.</p>"
},
{
  id: "faza-g2", title: "Fáza G2", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: [], csMatch: ["G2"],
  short: "Medzera medzi kopírovaním DNA a mitózou, v ktorej vzniknú bielkoviny, ktoré mitóza potrebuje; DNA je 4C.",
  body: ""
},
{
  id: "faza-g0", title: "Fáza G0 (pokoj)", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: [], csMatch: ["G0"],
  short: "Odbočka z G1 pre bunku, ktorá sa nemá deliť; svoju prácu v tkanive robí ďalej.",
  body: "<ul><li><b>Vráti sa</b> — hepatocyt po strate časti pečene, T-lymfocyt po interleukíne 2.</li><li><b>Nevráti sa</b> — neurón, vlákno kostrového svalu.</li></ul>"
},
{
  id: "neplanovana-synteza", title: "Neplánovaná syntéza DNA", kde: "16_bunkovy_cyklus_mitoza#sec-16-2",
  match: ["neplánovan\\w* syntéz\\w* DNA"],
  short: "Syntéza krátkeho úseku DNA pri oprave: bunka vystrihne poškodené miesto a medzeru zaplní.",
  body: "<p>Nie je to kopírovanie celej DNA; prebehne aj v bunke, ktorá sa nedelí.</p>"
},
{
  id: "hepatocyt", title: "Hepatocyt", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: ["hepatocyt\\w*"],
  short: "Pečeňová bunka; delí sa zriedka, po strate časti pečene sa však vráti do cyklu.",
  body: "<p>Vyše štvrtiny hepatocytov človeka je polyploidných.</p>"
},
{
  id: "satelitova-bunka", title: "Satelitová bunka", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: ["satelitov\\w* bun\\w*"],
  short: "Kmeňová bunka kostrového svalu; po poranení opraví svalové vlákna, ktoré sa samy deliť nevedia.",
  body: ""
},
{
  id: "mitoticky-index", title: "Mitotický index", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: ["mitotick\\w* index\\w*"],
  short: "Podiel buniek, ktoré sú práve v mitóze.",
  body: "<p class=\"chain\">trvanie mitózy = index × dĺžka cyklu : ln 2</p><p>Platí pre rastúcu kultúru, v ktorej sa delia všetky bunky, ale nie naraz. Bunky v G0 index znížia.</p>"
},
{
  id: "ki-67", title: "Ki-67", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: [], csMatch: ["Ki-67"],
  short: "Bielkovina jadra, ktorú bunka má v G1, S, G2 aj M, ale nie v G0; ukáže, koľko buniek je v cykle.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> V karcinóme prsníka s hormónovými receptormi pomáha odhadnúť priebeh, hranica však nie je jednotná.</p>"
},
{
  id: "propidium-jodid", title: "Propídium jodid", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: ["propídium jodid\\w*"],
  short: "Farbivo, ktoré sa viaže na DNA; jas bunky v prietokovom cytometri ukáže, koľko DNA má.",
  body: "<p>2C = G0/G1, medzi = S, 4C = G2/M.</p>"
},
{
  id: "brdu-edu", title: "BrdU a EdU", kde: "16_bunkovy_cyklus_mitoza#sec-16-3",
  match: [], csMatch: ["BrdU", "EdU"],
  short: "Látky, ktoré sa zabudujú do práve kopírovanej DNA, a tak označia bunky v S fáze.",
  body: ""
},
{
  id: "profaza", title: "Profáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["profáz\\w*"],
  short: "Prvá fáza mitózy: kondenzín zbalí chromozómy, zmizne jadierko, centrozómy idú od seba a medzi nimi rastie vretienko.",
  body: "<p>V mikroskope: vlákna v okrúhlom jadre, jadierko mizne.</p>"
},
{
  id: "prometafaza", title: "Prometafáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["prometafáz\\w*"],
  short: "Druhá fáza mitózy: jadrový obal je rozpadnutý a mikrotubuly sa pripájajú ku kinetochórom.",
  body: "<p>V mikroskope: vlákna bez okraja jadra a bez poriadku. Niektoré učebnice ju za samostatnú fázu nepovažujú.</p>"
},
{
  id: "metafaza", title: "Metafáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["metafáz\\w*"],
  short: "Tretia fáza mitózy: všetky chromozómy stoja v rovine uprostred medzi pólmi.",
  body: "<p>V mikroskope: jeden pruh. Chromozómy sú najviac skrátené, preto sa z nej robí karyotyp.</p>"
},
{
  id: "anafaza", title: "Anafáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["anafáz(?:a|y|e|u|ou)(?: [AB])?"],
  short: "Štvrtá a zvyčajne najkratšia fáza mitózy: separáza prestrihne kohezín a sesterské chromatídy sa rozídu k opačným pólom.",
  body: "<ul><li><b>Anafáza A</b> — chromatídy sa blížia k pólom, kinetochórové mikrotubuly sa skracujú.</li><li><b>Anafáza B</b> — póly sa vzďaľujú: kinezíny posúvajú polárne mikrotubuly po sebe, dyneín ťahá za astrálne.</li></ul>"
},
{
  id: "telofaza", title: "Telofáza", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["telofáz\\w*"],
  short: "Posledná fáza mitózy: vretienko zanikne, chromozómy sa rozvoľnia, obklopí ich nový obal a vráti sa jadierko.",
  body: "<p>V mikroskope: dve malé husté jadrá; v rastlinnej bunke sa medzi nimi rysuje doštička.</p>"
},
{
  id: "deliace-vretienko", title: "Deliace vretienko", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["(?:deliac\\w* )?vretien(?:ko|ka|ku|kom|ok)"],
  short: "Mikrotubuly napnuté medzi dvoma pólmi bunky, ktoré pri delení rozdelia chromozómy.",
  body: "<ul><li><b>Kinetochórové</b> mikrotubuly — držia chromatídy.</li><li><b>Polárne</b> — prekrývajú sa v strede a držia póly od seba.</li><li><b>Astrálne</b> — spájajú póly s kôrou bunky.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Vinkristín a kolchicín bránia skladaniu jeho mikrotubulov, taxány ich rozpadu; bunka ostane stáť pred anafázou.</p>"
},
{
  id: "ekvatorialna-rovina", title: "Ekvatoriálna rovina", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["ekvatoriáln\\w* rovin\\w*"],
  short: "Rovina uprostred medzi pólmi vretienka, v ktorej stoja chromozómy v metafáze.",
  body: ""
},
{
  id: "demekolcin", title: "Demekolcín (kolcemid)", kde: "16_bunkovy_cyklus_mitoza#sec-16-4",
  match: ["demekolcín\\w*", "kolcemid\\w*"],
  short: "Látka, ktorá lymfocyty v kultúre zastaví v metafáze, aby sa z nich dal pripraviť karyotyp; demekolcín a kolcemid sú tá istá látka.",
  body: ""
},
{
  id: "rhoa", title: "RhoA", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: [], csMatch: ["RhoA"],
  short: "Malá GTPáza, ktorú stred vretienka zapne v mieste budúcej brázdy; poskladá kontraktilný prstenec.",
  body: ""
},
{
  id: "zvyskove-teliesko", title: "Zvyškové teliesko (midbody)", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["zvyškov\\w* telies\\w*", "midbody"],
  short: "Posledný tenký mostík medzi dcérskymi bunkami; prestrihnú ho bielkoviny ESCRT-III.",
  body: ""
},
{
  id: "fragmoplast", title: "Fragmoplast", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["fragmoplast\\w*"],
  short: "Mikrotubuly zo zvyšku vretienka rastlinnej bunky, po ktorých prichádzajú vezikuly do bunkovej doštičky.",
  body: ""
},
{
  id: "bunkova-dosticka", title: "Bunková doštička", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["bunkov\\w* doštičk\\w*"],
  short: "Priehradka, ktorá v rastlinnej bunke splynie z vezikúl Golgiho komplexu a dorastie zvnútra k stene.",
  body: ""
},
{
  id: "asymetricke-delenie", title: "Asymetrické delenie", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["asymetrick\\w* delen\\w*"],
  short: "Delenie, pri ktorom dcérske bunky dostanú rôzne bielkoviny, a preto majú rôzny osud.",
  body: "<p>Kmeňová bunka tak zachová seba a zároveň dá bunku, ktorá dozrieva.</p>"
},
{
  id: "meristem", title: "Meristém", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["meristém\\w*"],
  short: "Tkanivo rastliny, v ktorom sa bunky delia; v koreni leží v jeho špičke pod koreňovou čiapočkou.",
  body: "<p>Preto sa mitóza hľadá v koreňovej špičke. Ďalej od nej bunky dozrievajú.</p>"
},
{
  id: "acetoorcein", title: "Acetoorceín", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["acetoorceín\\w*"],
  short: "Farbivo, ktorým sa v roztlaku zafarbia chromozómy.",
  body: ""
},
{
  id: "feulgenova-reakcia", title: "Feulgenovo farbenie", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["Feulgenov\\w*(?: farben\\w*| reakci\\w*)?"],
  short: "Farbenie, pri ktorom sa zafarbí len DNA.",
  body: "<p class=\"chain\">kyselina chlorovodíková → voľné aldehydové skupiny na deoxyribóze → Schiffovo činidlo → farba</p>"
},
{
  id: "schiffovo-cinidlo", title: "Schiffovo činidlo", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["Schiffov\\w* činid\\w*"],
  short: "Látka, ktorá zafarbí aldehydové skupiny; pri Feulgenovom farbení tie, ktoré kyselina uvoľnila na DNA.",
  body: ""
},
{
  id: "allium-test", title: "Allium test", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["Allium test\\w*"],
  short: "Skúška látok na koreni cibule: sleduje sa mitotický index a poškodené chromozómy.",
  body: "<p>Je to skríning, účinok u človeka nedokáže.</p>"
},
{
  id: "atypicka-mitoza", title: "Atypická mitóza", kde: "16_bunkovy_cyklus_mitoza#sec-16-6",
  match: ["atypick\\w* mitóz\\w*"],
  short: "Mitóza, pri ktorej sa chromozómy delia nerovnomerne, napríklad do troch pólov alebo s mostom; v nádore býva znakom nestálych chromozómov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> V štúdiách karcinómu prsníka a pankreasu sa spájala s horším prežívaním.</p>"
},
{
  id: "biorientacia", title: "Biorientácia", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["biorientáci\\w*"],
  short: "Správne pripojenie chromozómu: každá sesterská chromatída visí na inom póle.",
  body: "<p>Póly ťahajú proti sebe, vznikne napätie a to pripojenie udrží.</p>"
},
{
  id: "aurora-b", title: "Aurora B", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["Auror\\w* B"],
  short: "Kináza, pri centromére, ktorá uvoľní mikrotubul z kinetochóru, keď chromozóm nie je napnutý.",
  body: "<p class=\"chain\">bez napätia → fosfát na vonkajší kinetochór → mikrotubul sa pustí → nový pokus</p>"
},
{
  id: "astralne-mikrotubuly", title: "Astrálne mikrotubuly", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["astráln\\w*(?: mikrotubul\\w*)?", "astrosfér\\w*"],
  short: "Mikrotubuly od pólu vretienka ku kôre bunky; dyneín v kôre za ne ťahá a nastaví polohu vretienka.",
  body: ""
},
{
  id: "kinetochorove-mikrotubuly", title: "Kinetochórové mikrotubuly", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["kinetochórov\\w*(?: mikrotubul\\w*)?"],
  short: "Mikrotubuly od pólu vretienka ku kinetochóru; v anafáze A sa skracujú.",
  body: ""
},
{
  id: "polarne-mikrotubuly", title: "Polárne (interpolárne) mikrotubuly", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["polárn\\w* mikrotubul\\w*", "interpolárn\\w*"],
  short: "Mikrotubuly z oboch pólov, ktoré sa v strede vretienka prekrývajú; kinezíny ich v anafáze B posúvajú po sebe.",
  body: ""
},
{
  id: "ndc80", title: "Komplex NDC80", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: [], csMatch: ["NDC80"],
  short: "Súčasť vonkajšej vrstvy kinetochóru, ktorá drží konce mikrotubulov.",
  body: ""
},
{
  id: "fibrozna-korona", title: "Fibrózna koróna", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: ["fibrózn\\w* korón\\w*"],
  short: "Obal z bielkovín na kinetochóre, ktorý ešte nie je pripojený; nesie motory dyneín a CENP-E.",
  body: ""
},
{
  id: "cenp-e", title: "CENP-E", kde: "16_bunkovy_cyklus_mitoza#sec-16-7",
  match: [], csMatch: ["CENP-E"],
  short: "Kinezín na kinetochóre, ktorý posúva chromozóm k plus koncu mikrotubulu, teda do roviny.",
  body: ""
},
{
  id: "merotelicke-pripojenie", title: "Merotelické pripojenie", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["merotelick\\w*(?: pripojen\\w*)?"],
  short: "Chyba, pri ktorej jeden kinetochór drží mikrotubuly z oboch pólov.",
  body: "<p class=\"chain\">chromatída v anafáze zaostane → mikrojadro alebo nesprávna bunka → aneuploidia</p>"
},
{
  id: "viacpolova-mitoza", title: "Viacpólová mitóza", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["viacpólov\\w* mitóz\\w*", "trojpólov\\w* mitóz\\w*"],
  short: "Mitóza s tromi alebo viacerými pólmi, zvyčajne pre nadbytočné centrozómy; dcérske bunky väčšinou zaniknú.",
  body: "<p>Nádorové bunky preto nadbytočné centrozómy zhlukujú do dvoch pólov.</p>"
},
{
  id: "mikrojadro", title: "Mikrojadro", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["mikrojad(?:ro|ra|rá|re|rom|ier|rách|rami)"],
  short: "Malé jadro vedľa hlavného; vzniká pri delení z chromozómu, ktorý zaostal, alebo následkom poškodenia DNA.",
  body: ""
},
{
  id: "dvojjadrova-bunka", title: "Dvojjadrová bunka", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["dvojjadrov\\w*"],
  short: "Bunka s dvoma jadrami; vzniká, keď po mitóze neprebehne cytokinéza.",
  body: ""
},
{
  id: "polyploidia", title: "Polyploidia", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["polyploid\\w*"],
  short: "Viac než dve sady chromozómov v bunke.",
  body: "<ul><li><b>Bežná</b> — časť hepatocytov, megakaryocyt.</li><li><b>Ako vzniká</b> — bunka skopíruje DNA, ale cytoplazmu nerozdelí.</li></ul>"
},
{
  id: "primarna-mikrocefalia", title: "Primárna mikrocefália", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: ["(?:primárn\\w* )?mikrocefáli\\w*"],
  short: "Vrodene malý mozog a hlava, zvyčajne s mentálnym postihnutím; dedí sa autozomálne recesívne, najčastejšou príčinou sú varianty génu <i>ASPM</i>.",
  body: "<p class=\"chain\">chybná ASPM → zlý smer vretienka → prekurzory sa predčasne prestanú množiť → menej neurónov</p>"
},
{
  id: "aspm", title: "ASPM", kde: "16_bunkovy_cyklus_mitoza#sec-16-8",
  match: [], csMatch: ["ASPM"],
  short: "Gén bielkoviny, ktorá drží smer vretienka v prekurzoroch nervových buniek; jeho varianty spôsobujú primárnu mikrocefáliu.",
  body: ""
}
);
