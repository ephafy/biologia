/* Glosár — kap. 10 Endocytóza, lyzozómy a peroxizómy; fakty z pracovne/10_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "endocytoza", title: "Endocytóza", kde: "10_endocytoza_lyzozomy#sec-10-1",
  match: ["endocytóz\\w*"],
  short: "Príjem látok vo vačku: plazmatická membrána sa vchlípi, obopne náklad z okolia a odškrtí sa dovnútra.",
  body: "<ul><li><b>Fagocytóza</b> — celá častica, veľký vačok, až po naviazaní na receptor.</li><li><b>Pinocytóza</b> — tekutina, malý vačok, nepretržite.</li><li><b>Receptorom sprostredkovaná</b> — malý vačok, náklad vyberá receptor.</li></ul>"
},
{
  id: "pinocytoza", title: "Pinocytóza", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["pinocytóz\\w*", "pinocytick\\w*"],
  short: "Nepretržitý príjem tekutiny aj s rozpustenými látkami do malých vačkov; robí ho takmer každá bunka.",
  body: ""
},
{
  id: "receptorova-endocytoza", title: "Receptorom sprostredkovaná endocytóza", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["receptorom sprostredkovan\\w* endocytóz\\w*"],
  short: "Príjem, pri ktorom náklad vyberá receptor v klatrínovej jamke; bunka tak naberie aj látku, ktorej je v okolí málo.",
  body: "<p class=\"chain\">látka sa naviaže na receptor → receptory sa hromadia v klatrínovej jamke → jamka sa odškrtí → <b>náklad je v endozóme</b></p>"
},
{
  id: "klatrinova-jamka", title: "Klatrínová jamka", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["klatrínov\\w* jam\\w*", "klatrínov\\w* vač\\w*"],
  short: "Vchlípené miesto plazmatickej membrány, ktoré zvnútra drží klatrín; hromadia sa v ňom receptory a po odškrtení z neho vznikne vačok.",
  body: ""
},
{
  id: "fagozom", title: "Fagozóm", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["fagozóm\\w*"],
  short: "Vačok s pohltenou časticou, zvyčajne väčší než 0,25 µm; splynutím s lyzozómom sa zmení na fagolyzozóm.",
  body: ""
},
{
  id: "kaveola", title: "Kaveola", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["kaveol(?:a|y|u|e|ou|ám|ách|ami)?"],
  short: "Baňkovitá priehlbina membrány široká 50–80 nm, ktorú drží kaveolín; najviac ich má sval, tuková bunka a výstelka ciev.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri napätí bunky sa kaveola sploští a uvoľní zásobu membrány. Cez výstelku ciev prenáša albumín.</p>"
},
{
  id: "kaveolin", title: "Kaveolín", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["kaveolín\\w*"],
  short: "Bielkovina, ktorá dáva kaveole baňkovitý tvar; zastupuje tu klatrín.",
  body: ""
},
{
  id: "makropinocytoza", title: "Makropinocytóza", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["makropinocytóz\\w*"],
  short: "Príjem veľkého množstva tekutiny naraz, výnimka z delenia podľa veľkosti: aktín zvlní membránu a jej záhyb uzavrie vačok s priemerom až 5 µm.",
  body: ""
},
{
  id: "endozom", title: "Endozóm", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: ["endozóm\\w*"],
  short: "Kyslý triediaci oddiel, do ktorého príde vačok po vstupe; oddelí náklad od receptora a pošle ich rôznymi smermi.",
  body: "<ul><li><b>Skorý</b> — pH 6,0–6,2, receptory tu náklad púšťajú.</li><li><b>Neskorý</b> — pH 5,5–6,0, splynie s lyzozómom.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Prichádzajú sem aj hydrolázy z Golgiho komplexu: receptor M6P ich v kyslom prostredí pustí a vráti sa.</p>"
},
{
  id: "transcytoza", title: "Transcytóza", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: ["transcytóz\\w*"],
  short: "Prenos nákladu naprieč bunkou: receptor ho na jednej strane prijme a na druhej uvoľní.",
  body: "<ul><li><b>Črevo</b> — receptor pIgR prenesie protilátku IgA na povrch sliznice.</li><li><b>Placenta</b> — receptor FcRn prenesie protilátku IgG z krvi matky do plodu.</li><li><b>Výstelka ciev</b> — kaveoly prenesú albumín.</li></ul>"
},
{
  id: "multivezikularne-teliesko", title: "Multivezikulárne teliesko", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: ["multivezikulárn\\w* telies\\w*"],
  short: "Endozóm s vačkami vo svojom vnútri; nesú receptory určené na rozklad.",
  body: "<p class=\"chain\">receptor dostane ubikvitín → endozóm ho vtiahne do vnútorného vačku → multivezikulárne teliesko splynie s lyzozómom → <b>receptor sa rozloží aj s vačkom</b></p>"
},
{
  id: "receptor-egf", title: "Receptor EGF", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: ["receptor\\w* (?:rastov\\w* faktora )?EGF"],
  short: "Receptor rastového faktora EGF; po jeho naviazaní dostane ubikvitín a skončí v lyzozóme, preto bunka na ďalší signál odpovedá slabšie.",
  body: ""
},
{
  id: "iga", title: "IgA", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: [], csMatch: ["IgA"],
  short: "Trieda protilátok, ktorú epitel čreva prenáša transcytózou na povrch sliznice.",
  body: ""
},
{
  id: "igg", title: "IgG", kde: "10_endocytoza_lyzozomy#sec-10-3",
  match: [], csMatch: ["IgG"],
  short: "Trieda protilátok, ktorá prechádza placentou do plodu; naviazaná na mikróba pôsobí ako opsonín.",
  body: ""
},
{
  id: "lipoprotein", title: "Lipoproteín", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["lipoproteín\\w*"],
  short: "Častica z lipidov a bielkovín, v ktorej krv nesie cholesterol a jeho estery, lebo sa vo vode nerozpúšťajú.",
  body: ""
},
{
  id: "ldl", title: "LDL", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: [], csMatch: ["LDL(?:-cholesterol\\w*)?"],
  short: "Lipoproteín s priemerom 18–25 nm, ktorý nesie väčšinu cholesterolu v krvi; vnútri má estery cholesterolu, na povrchu jednu molekulu apoB-100.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Bunka ho prijme receptorom LDL. Keď receptor chýba, LDL ostáva v krvi a spúšťa aterosklerózu.</p>"
},
{
  id: "apob-100", title: "ApoB-100", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: [], csMatch: ["[Aa]poB(?:-100)?", "APOB"],
  short: "Bielkovina na povrchu LDL, ktorej sa chytí receptor LDL; kóduje ju gén APOB.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zmenená apoB-100 receptor neviaže a vznikne familiárna hypercholesterolémia, hoci receptor je v poriadku.</p>"
},
{
  id: "receptor-ldl", title: "Receptor LDL", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["receptor\\w* LDL"], csMatch: ["LDLR"],
  short: "Bielkovina povrchu bunky, ktorá chytí LDL za apoB-100; v kyslom endozóme ho pustí a vráti sa, celý obeh trvá asi desať minút.",
  body: "<ul><li><b>Pribudne ho</b> — keď je cholesterolu málo, cez SREBP.</li><li><b>Ubudne ho</b> — keď ho PCSK9 pošle do lyzozómu.</li><li><b>Chýba alebo nepracuje</b> — pri familiárnej hypercholesterolémii (gén LDLR).</li></ul>"
},
{
  id: "srebp", title: "SREBP", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: [], csMatch: ["SREBP"],
  short: "Transkripčný faktor, ktorý čaká v membráne ER; pri nedostatku cholesterolu sa v Golgiho komplexe rozštiepi a jeho časť zapne v jadre gény príjmu a syntézy cholesterolu.",
  body: "<p class=\"chain\">cholesterolu v ER ubudne → SREBP prejde do Golgiho komplexu → proteázy ho rozštiepia → gén receptora LDL sa zapne → <b>bunka prijme viac LDL</b> → SREBP ostane v ER ⟳</p>"
},
{
  id: "hmg-coa-reduktaza", title: "HMG-CoA reduktáza", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["HMG-CoA reduktáz\\w*"],
  short: "Enzým syntézy cholesterolu; gén mu zapína SREBP a jeho prácu blokuje statín.",
  body: ""
},
{
  id: "statin", title: "Statín", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["statín\\w*"],
  short: "Liek, ktorý blokuje HMG-CoA reduktázu; cholesterolu v pečeňovej bunke ubudne a tá si cez SREBP pridá receptory LDL.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> LDL-cholesterol zníži asi o 50 %. Keď nefunguje ani jedna alela LDLR, takmer neúčinkuje.</p>"
},
{
  id: "pcsk9", title: "PCSK9", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: [], csMatch: ["PCSK9"],
  short: "Bielkovina z pečeňovej bunky, ktorá sa naviaže na receptor LDL a pošle ho do lyzozómu; receptorov ubudne a LDL v krvi stúpne.",
  body: "<ul><li><b>Priveľmi účinná PCSK9</b> — zriedkavá príčina familiárnej hypercholesterolémie.</li><li><b>Liečba</b> — protilátka ju zachytí, inklisiran zastaví jej tvorbu.</li></ul>"
},
{
  id: "inklisiran", title: "Inklisiran", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["inklisiran\\w*"],
  short: "Malá interferujúca RNA, ktorá v pečeni zastaví tvorbu PCSK9; receptorov LDL tak ostane viac.",
  body: ""
},
{
  id: "familiarna-hypercholesterolemia", title: "Familiárna hypercholesterolémia (FH)", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["familiárn\\w* hypercholesterolémi\\w*"], csMatch: ["FH"],
  short: "Autozómovo dominantná porucha príjmu LDL, najčastejšie pre variant génu LDLR; LDL ostáva v krvi a ateroskleróza príde predčasne.",
  body: "<ul><li><b>Nález</b> — neliečený LDL-cholesterol nad 4,9 mmol/l, pri homozygotovi často nad 13 mmol/l; xantómy šliach, arcus corneae pred 45. rokom.</li><li><b>Výskyt</b> — asi jeden z 300 ľudí.</li><li><b>Rodina</b> — vyšetria sa všetci príbuzní prvého stupňa.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Statín a lieky proti PCSK9 potrebujú aspoň jednu fungujúcu alelu; inak pomáha lomitapid, evinakumab alebo aferéza.</p>"
},
{
  id: "hyperlipoproteinemia", title: "Hyperlipoproteinémia", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["hyperlipoproteinémi\\w*"],
  short: "Nadbytok lipoproteínov v krvi; typ IIa je starší názov familiárnej hypercholesterolémie. Staré delenie opisuje nález, príčinu dopĺňa genetika.",
  body: ""
},
{
  id: "xantom", title: "Xantóm", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["xantóm\\w*"],
  short: "Hrčka z uloženého cholesterolu; v šľachách ukazuje na familiárnu hypercholesterolémiu.",
  body: ""
},
{
  id: "arcus-corneae", title: "Arcus corneae", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["arcus\\w* corneae"],
  short: "Belavý prstenec na okraji rohovky z uloženého cholesterolu; pred 45. rokom ukazuje na familiárnu hypercholesterolémiu.",
  body: ""
},
{
  id: "ateroskleroza", title: "Ateroskleróza", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["ateroskleró\\w*"],
  short: "Choroba tepien, ktorú spúšťa LDL zachytené pod ich výstelkou; pri familiárnej hypercholesterolémii príde predčasne.",
  body: ""
},
{
  id: "lomitapid", title: "Lomitapid", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["lomitapid\\w*"],
  short: "Liek, ktorý zníži LDL-cholesterol aj bez receptora LDL; používa sa, keď nefunguje ani jedna alela LDLR.",
  body: ""
},
{
  id: "evinakumab", title: "Evinakumab", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["evinakumab\\w*"],
  short: "Protilátka proti bielkovine ANGPTL3, ktorá zníži LDL-cholesterol aj bez receptora LDL.",
  body: ""
},
{
  id: "afereza", title: "Aferéza LDL", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: ["aferéz\\w*"],
  short: "Odstraňovanie LDL z krvi prístrojom mimo tela; pomáha, keď nefunguje ani jedna alela LDLR.",
  body: ""
},
{
  id: "npc1-npc2", title: "NPC1 a NPC2", kde: "10_endocytoza_lyzozomy#sec-10-4",
  match: [], csMatch: ["NPC[12]"],
  short: "Dve bielkoviny, ktoré vyvedú voľný cholesterol z lyzozómu; keď jedna nepracuje, vznikne Niemannova–Pickova choroba C.",
  body: ""
},
{
  id: "fagocytoza", title: "Fagocytóza", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["fagocytóz\\w*"],
  short: "Príjem celej častice, napríklad baktérie alebo mŕtvej bunky, do veľkého vačku; spustí ho až jej naviazanie na receptor.",
  body: "<p class=\"chain\">chemotaxia privedie fagocyt → opsoníny mikróba označia → panôžky ho uzavrú do fagozómu → <b>vo fagolyzozóme zahynie</b></p>"
},
{
  id: "fagocyt", title: "Fagocyt", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["fagocyt(?:y|u|om|ov|och|mi|ami|e)?"],
  short: "Bunka, ktorá pohlcuje celé častice: neutrofil, makrofág a dendritická bunka.",
  body: ""
},
{
  id: "mikrofag", title: "Mikrofág", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["mikrofág\\w*"],
  short: "Granulocyt krvi, ktorý pohlcuje častice; menší než makrofág.",
  body: "<ul><li><b>Neutrofil</b> — hlavný mikrofág, pri zápale prechádza do tkaniva.</li><li><b>Eozinofil</b> — pohlcuje tiež, priveľkého parazita napáda zvonka.</li><li><b>Bazofil</b> — častice zjavne nepohlcuje.</li></ul>"
},
{
  id: "efferocytoza", title: "Efferocytóza", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["efferocytóz\\w*"],
  short: "Pohlcovanie buniek, ktoré zanikli apoptózou; robia ho hlavne makrofágy.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Keď viazne, mŕtve bunky sa rozpadnú, uvoľnia látky, ktoré dráždia imunitu, a zápal neutícha.</p>"
},
{
  id: "mononuklearny-fagocytovy-system", title: "Mononukleárny fagocytový systém", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["mononukleárn\\w* fagocytov\\w* systém\\w*", "retikuloendotelov\\w*"],
  short: "Súhrnný názov pre monocyty a všetky makrofágy tela; starší názov je retikuloendotelový systém.",
  body: ""
},
{
  id: "makrofag", title: "Makrofág", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["makrofág\\w*"],
  short: "Fagocyt tkaniva; vznikol z embryonálnej bunky alebo z monocytu krvi a podľa orgánu má vlastné meno.",
  body: "<ul><li><b>Odstraňuje, čo prišlo zvonka</b> — alveolárny makrofág vdýchnutý prach, peritoneálny makrofág mikróby v brušnej dutine, makrofág lymfatickej uzliny mikróby v nej.</li><li><b>Odstraňuje vlastný materiál</b> — mikroglia zvyšky buniek mozgu, osteoklast kosť, Kupfferova bunka staré erytrocyty.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Jeho fagozóm môže byť takmer taký veľký ako on sám. Pohlcuje aj staré erytrocyty, preto sa pri Gaucherovej chorobe zaplní glukozylceramidom z ich membrán.</p>"
},
{
  id: "dendriticka-bunka", title: "Dendritická bunka", kde: "10_endocytoza_lyzozomy#sec-10-2",
  match: ["dendritick\\w* bun\\w*"],
  short: "Tretí druh fagocytu popri neutrofiloch a makrofágoch; vzniká z krvotvornej kmeňovej bunky.",
  body: ""
},
{
  id: "kupfferova-bunka", title: "Kupfferova bunka", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["Kupfferov\\w* bun\\w*"],
  short: "Usadený makrofág pečene; spolu s makrofágmi sleziny odstraňuje staré erytrocyty.",
  body: ""
},
{
  id: "mikroglia", title: "Mikroglia", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["mikrogli\\w*"],
  short: "Makrofágy mozgu, ktoré odstraňujú zvyšky buniek; vznikajú z buniek žĺtkového vaku embrya.",
  body: ""
},
{
  id: "osteoklast", title: "Osteoklast", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["osteoklast\\w*"],
  short: "Makrofág kosti; z lyzozómov vylučuje katepsín K a rozkladá ním kosť.",
  body: ""
},
{
  id: "alveolarny-makrofag", title: "Alveolárny makrofág", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["alveolárn\\w* makrofág\\w*"],
  short: "Usadený makrofág pľúc; pohlcuje vdýchnuté častice, pri silikóze kryštály kremeňa.",
  body: ""
},
{
  id: "diapedeza", title: "Diapedéza", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["diapedéz\\w*"],
  short: "Prechod neutrofilu stenou cievy z krvi do tkaniva pri zápale.",
  body: ""
},
{
  id: "chemotaxia", title: "Chemotaxia", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["chemotaxi\\w*", "chemotaxín\\w*"],
  short: "Pohyb bunky za stúpajúcou koncentráciou látky, ktorá ju láka (chemotaxínu).",
  body: "<ul><li><b>Endogénny chemotaxín</b> — vydá ho telo: interleukín 8 a anafylatoxíny C5a a C3a.</li><li><b>Exogénny chemotaxín</b> — peptid z baktérie.</li></ul>"
},
{
  id: "anafylatoxin", title: "Anafylatoxíny (C3a, C5a)", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["anafylatoxín\\w*"],
  short: "Malé úlomky komplementu C3a a C5a; zapínajú zápal a lákajú fagocyty, C5a silnejšie než C3a.",
  body: ""
},
{
  id: "c3a", title: "C3a", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: [], csMatch: ["C3a"],
  short: "Menší úlomok zložky komplementu C3 (väčší je C3b); patrí k anafylatoxínom, fagocyty láka slabšie než C5a.",
  body: ""
},
{
  id: "pyrogen", title: "Pyrogén", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["pyrogén\\w*"],
  short: "Látka, ktorá vyvolá horúčku.",
  body: "<ul><li><b>Exogénny</b> — zo zárodku, napríklad lipopolysacharid gramnegatívnej baktérie.</li><li><b>Endogénny</b> — cytokíny, ktoré po jeho podnete vylúči makrofág.</li></ul>"
},
{
  id: "c5a", title: "C5a", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: [], csMatch: ["C5a"],
  short: "Úlomok komplementu, ktorý láka neutrofily; druhý úlomok, C5b, láka nikoho, ale začína komplex, ktorý prederaví membránu mikróba.",
  body: ""
},
{
  id: "interleukin-8", title: "Interleukín 8", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["interleukín\\w* 8"],
  short: "Látka tela (CXCL8), ktorá láka neutrofily na miesto zápalu.",
  body: ""
},
{
  id: "opsonin", title: "Opsonín", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["opsonín\\w*", "opsonizáci\\w*"],
  short: "Látka, ktorá mikróba označí pre fagocyt: hlavne protilátka IgG (najmä podtriedy IgG1 a IgG3) a zložka komplementu C3b. Označenie sa volá opsonizácia.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Puzdro baktérie opsonizáciu sťaží, preto taká baktéria fagocytu uniká.</p>"
},
{
  id: "c3b", title: "C3b", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: [], csMatch: ["C3b"],
  short: "Zložka komplementu, ktorá pokryje povrch mikróba; fagocyt ju chytí vlastným receptorom.",
  body: ""
},
{
  id: "panozky", title: "Panôžky", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["panôž\\w*"],
  short: "Výbežky fagocytu, ktoré vysunie aktín; časticu obopnú a spoja sa okolo nej do fagozómu.",
  body: ""
},
{
  id: "fagolyzozom", title: "Fagolyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["fagolyzozóm\\w*"],
  short: "Fagozóm po splynutí s lyzozómom; pohlteného mikróba v ňom ničia kyslíkové látky, lyzozým, defenzíny a hydrolázy.",
  body: ""
},
{
  id: "nadph-oxidaza", title: "NADPH oxidáza", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["NADPH oxidáz\\w*"],
  short: "Enzým membrány fagozómu, ktorý z kyslíka robí superoxid; tým sa začína kyslíkové zabíjanie mikróbov.",
  body: "<p class=\"chain\">kyslík → superoxid → peroxid vodíka → <b>kyselina chlórna</b> (posledný krok robí myeloperoxidáza s chloridom)</p><p class=\"why\"><b>Prečo to je dôležité.</b> Bez nej fagocyt mikróba pohltí, ale nezabije: chronická granulomatózna choroba.</p>"
},
{
  id: "superoxid", title: "Superoxid", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["superoxid\\w*"],
  short: "Reaktívna podoba kyslíka (O<sub>2</sub><sup>−</sup>), ktorú tvorí NADPH oxidáza; vzniká z neho peroxid vodíka.",
  body: ""
},
{
  id: "peroxid-vodika", title: "Peroxid vodíka", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["peroxid\\w* vodíka"],
  short: "Oxidujúca látka (H<sub>2</sub>O<sub>2</sub>) s dvojakou úlohou: fagocyt ňou ničí mikróby, v peroxizóme vzniká pri oxidácii a kataláza ju hneď rozkladá.",
  body: ""
},
{
  id: "myeloperoxidaza", title: "Myeloperoxidáza", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["myeloperoxidáz\\w*"],
  short: "Enzým neutrofilu, ktorý z peroxidu vodíka a chloridu vyrobí kyselinu chlórnu, s jodidom či bromidom obdobnú kyselinu; poškodí ňou mikróby aj nádorové bunky.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jej nedostatok má asi jeden z 2 000 ľudí a väčšinou nemá príznaky, lebo ostatné spôsoby zabíjania stačia. Pri diabete hrozí kandidóza.</p>"
},
{
  id: "kyselina-chlorna", title: "Kyselina chlórna", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["kyselin\\w* chlórn\\w*"],
  short: "Látka (HOCl), ktorou fagocyt zabíja mikróby; vo fagolyzozóme ju vyrába myeloperoxidáza.",
  body: ""
},
{
  id: "lyzozym", title: "Lyzozým", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["lyzozým\\w*"],
  short: "Enzým, ktorý sa z lyzozómu dostane do fagolyzozómu a naruší stenu baktérie. Nie je to lyzozóm, ten je organela.",
  body: ""
},
{
  id: "defenziny", title: "Defenzíny", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["defenzín\\w*"],
  short: "Bielkoviny neutrofilu, ktoré ničia pohlteného mikróba bez pomoci kyslíka.",
  body: ""
},
{
  id: "cgd", title: "Chronická granulomatózna choroba (CGD)", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["chronick\\w* granulomatózn\\w* chor\\w*"], csMatch: ["CGD"],
  short: "Dedičná porucha NADPH oxidázy: fagocyt mikróba pohltí, ale nezabije ho; ťažké bakteriálne a hubové infekcie sa opakujú a v orgánoch vznikajú granulómy, zhluky imunitných buniek.",
  body: "<ul><li><b>Dedičnosť</b> — najčastejšie gén CYBB na chromozóme X, preto chorie hlavne chlapec.</li><li><b>Dôkaz</b> — test DHR v prietokovom cytometri.</li><li><b>Liečba</b> — trvalo antibiotikum a antimykotikum; vyliečiť ju vie transplantácia krvotvorných buniek.</li></ul>"
},
{
  id: "cybb", title: "CYBB", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: [], csMatch: ["CYBB"],
  short: "Gén časti NADPH oxidázy na chromozóme X; jeho porucha je najčastejšia príčina chronickej granulomatóznej choroby.",
  body: ""
},
{
  id: "dhr", title: "Test DHR", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["test\\w* DHR"], csMatch: ["DHR"],
  short: "Dôkaz práce NADPH oxidázy vo fagocytoch prietokovou cytometriou; abnormálny je pri chronickej granulomatóznej chorobe, falošne aj pri nedostatku myeloperoxidázy.",
  body: ""
},
{
  id: "chediak-higashi", title: "Chédiakov–Higashiho syndróm", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["Chédiakov\\w*[–-]Higashiho(?: syndróm\\w*)?"],
  short: "Autozómovo recesívna porucha génu LYST: leukocyty majú obrie granuly, koža a vlasy sú svetlé a infekcie sa opakujú.",
  body: "<ul><li><b>Náter krvi</b> — obrie granuly v neutrofiloch.</li><li><b>Neskôr</b> — postihnutie nervov.</li><li><b>Liečba</b> — transplantácia krvotvorných buniek upraví krv, nie nervy.</li></ul>"
},
{
  id: "lyst", title: "LYST", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: [], csMatch: ["LYST"],
  short: "Gén, ktorý treba na udržanie veľkosti a obnovu lyzozómov; jeho porucha je Chédiakov–Higashiho syndróm.",
  body: ""
},
{
  id: "fagocytarny-index", title: "Fagocytárny index", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["fagocytárn\\w* index\\w*"],
  short: "Priemerný počet častíc, ktoré pohltil jeden fagocyt. Názov nie je jednotný: niekde znamená podiel buniek, ktoré niečo pohltili.",
  body: ""
},
{
  id: "lyzozom", title: "Lyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["lyzozóm\\w*", "lyzozomáln\\w*"],
  short: "Vačok s jednou membránou, pH 4,5–5 a asi 60 druhmi hydroláz; rozkladá materiál, ktorý prinesie endocytóza, fagocytóza a autofágia.",
  body: "<ul><li><b>Membrána drží</b> — jej bielkoviny sú obalené cukrami, proteázy sa k nim nedostanú.</li><li><b>Malý únik bunka prežije</b> — cytosol je neutrálny, väčšina uniknutých enzýmov v ňom nepracuje.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď chýba jedna hydroláza, jej substrát sa v lyzozómoch hromadí: lyzozómová choroba.</p>"
},
{
  id: "lamp", title: "LAMP", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: [], csMatch: ["LAMP(?:-?[12]A?)?"],
  short: "Bielkoviny membrány lyzozómu, zvnútra husto obalené cukrami; chránia ju pred proteázami. LAMP2A je receptor autofágie sprostredkovanej chaperónmi.",
  body: ""
},
{
  id: "autolyza", title: "Autolýza", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["autolýz\\w*"],
  short: "Strávenie mŕtvej bunky jej vlastnými enzýmami.",
  body: ""
},
{
  id: "silikoza", title: "Silikóza", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["silikóz\\w*"],
  short: "Zjazvenie pľúc po vdychovaní kremeňa.",
  body: "<p class=\"chain\">makrofág pohltí kryštál → kryštál poškodí lyzozóm → v cytosole sa zapne inflamazóm NLRP3 → <b>zápal prejde do zjazvenia</b></p>"
},
{
  id: "nlrp3", title: "Inflamazóm NLRP3", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["inflamazóm\\w*"], csMatch: ["NLRP3"],
  short: "Bielkovinový komplex cytosolu, ktorý po poškodení lyzozómu spustí zápal.",
  body: ""
},
{
  id: "primarny-lyzozom", title: "Primárny a sekundárny lyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["primárn\\w* lyzozóm\\w*", "sekundárn\\w* lyzozóm\\w*", "primárn\\w* a sekundárn\\w* lyzozóm\\w*"],
  short: "Staršie delenie: primárny lyzozóm ešte s ničím nesplynul, sekundárny po splynutí náklad štiepi. Dnes sa dej chápe ako kruh, v ktorom sa lyzozóm po práci obnoví.",
  body: ""
},
{
  id: "heterolyzozom", title: "Heterolyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["heterolyzozóm\\w*"],
  short: "Starší názov lyzozómu, ktorý štiepi cudzí materiál; patrí sem fagolyzozóm.",
  body: ""
},
{
  id: "autolyzozom", title: "Autolyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["autolyzozóm\\w*"],
  short: "Lyzozóm po splynutí s autofagozómom; štiepi vlastné časti bunky.",
  body: ""
},
{
  id: "ambilyzozom", title: "Ambilyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["ambilyzozóm\\w*"],
  short: "Lyzozóm, v ktorom sa naraz štiepi vlastný aj cudzí materiál.",
  body: ""
},
{
  id: "rezidualne-teliesko", title: "Reziduálne teliesko (telolyzozóm)", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["reziduáln\\w* telies\\w*", "telolyzozóm\\w*"],
  short: "Konečná podoba lyzozómu, plná nestráviteľných zvyškov, teda lipofuscínu.",
  body: ""
},
{
  id: "endolyzozom", title: "Endolyzozóm", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["endolyzozóm\\w*"],
  short: "Dočasný vačok zo splynutia lyzozómu s neskorým endozómom; štiepi sa v ňom náklad a potom sa z neho lyzozóm obnoví.",
  body: ""
},
{
  id: "lipofuscin", title: "Lipofuscín", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["lipofuscín\\w*"],
  short: "Žltohnedý pigment z oxidovaných bielkovín a lipidov, ktoré lyzozóm nestrávil; s vekom sa hromadí hlavne v neurónoch a v srdcovom svale, lebo sa nedelia, a v pečeni.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Dlho platil za neškodný sprievodný jav starnutia; vo veľkom množstve však lyzozóm poškodzuje.</p>"
},
{
  id: "kysla-fosfataza", title: "Kyslá fosfatáza", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["kysl\\w* fosfatáz\\w*"],
  short: "Značkový enzým lyzozómu; v reze ju ukáže Gomoriho reakcia a podľa nej Christian de Duve lyzozóm našiel.",
  body: ""
},
{
  id: "gomoriho-reakcia", title: "Gomoriho reakcia", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["Gomoriho reakci\\w*"],
  short: "Farbenie, ktoré v bunke ukáže kyslú fosfatázu, a tým lyzozómy.",
  body: ""
},
{
  id: "akrozom", title: "Akrozóm", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["akrozóm\\w*"],
  short: "Vačok na hlavičke spermie, príbuzný lyzozómu; pri oplodnení uvoľní svoje enzýmy von.",
  body: ""
},
{
  id: "lamelarne-teliesko", title: "Lamelárne teliesko", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["lamelárn\\w* telies\\w*"],
  short: "Organela pneumocytu II. typu príbuzná lyzozómu; skladuje surfaktant a vylučuje ho do pľúcneho mechúrika.",
  body: ""
},
{
  id: "surfaktant", title: "Surfaktant", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["surfaktant\\w*"],
  short: "Látka pľúcnych mechúrikov, ktorú vylučujú pneumocyty II. typu z lamelárnych teliesok.",
  body: ""
},
{
  id: "pneumocyt", title: "Pneumocyt II. typu", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["pneumocyt\\w*(?: II\\. typu)?"],
  short: "Bunka pľúcneho mechúrika, ktorá vylučuje surfaktant.",
  body: ""
},
{
  id: "katepsin", title: "Katepsíny", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["katepsín\\w*(?: [BDKL](?!\\w))?"],
  short: "Proteázy lyzozómu; niektoré pracujú aj v neutrálnom prostredí.",
  body: "<ul><li><b>Katepsíny B, D a L</b> — po úniku do cytosolu môžu spustiť apoptózu.</li><li><b>Katepsín K</b> — osteoklast ho vylučuje na kosť, v zapálenom kĺbe pomáha rozkladať chrupavku.</li></ul>"
},
{
  id: "metaloproteinazy", title: "Metaloproteinázy", kde: "10_endocytoza_lyzozomy#sec-10-5",
  match: ["metaloproteináz\\w*"],
  short: "Enzýmy, ktoré pri zápale kĺbov rozkladajú chrupavku; lyzozómový katepsín K im pomáha.",
  body: ""
},
{
  id: "autofagia", title: "Autofágia", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["autofági\\w*"],
  short: "Rozklad vlastných častí bunky v lyzozóme: poškodených organel, nadbytočných membrán a bielkovín.",
  body: "<p class=\"chain\">hlad → mTORC1 stíchne → TFEB vojde do jadra → pribudnú lyzozómy a autofagozómy → uvoľnené aminokyseliny → <b>mTORC1 sa znova zapne</b> ⟳</p><ul><li><b>Makroautofágia</b> — náklad obopne dvojitá membrána.</li><li><b>Mikroautofágia</b> — vchlípi sa membrána lyzozómu.</li><li><b>Sprostredkovaná chaperónmi</b> — bielkovinu privedie Hsc70.</li></ul>"
},
{
  id: "makroautofagia", title: "Makroautofágia", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["makroautofági\\w*"],
  short: "Autofágia, pri ktorej dvojitá membrána obopne kus cytoplazmy alebo celú organelu a vytvorí autofagozóm.",
  body: ""
},
{
  id: "mikroautofagia", title: "Mikroautofágia", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["mikroautofági\\w*"],
  short: "Autofágia, pri ktorej sa membrána lyzozómu vchlípi priamo okolo kúska cytosolu.",
  body: ""
},
{
  id: "chaperonova-autofagia", title: "Autofágia sprostredkovaná chaperónmi", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["autofági\\w* sprostredkovan\\w* chaperónmi"],
  short: "Autofágia po jednej molekule: chaperón Hsc70 rozpozná v bielkovine krátky úsek a privedie ju k receptoru LAMP2A v membráne lyzozómu.",
  body: ""
},
{
  id: "autofagozom", title: "Autofagozóm", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["autofagozóm\\w*"],
  short: "Vačok s dvojitou membránou okolo kúska vlastnej cytoplazmy alebo organely; splynutím s lyzozómom vznikne autolyzozóm.",
  body: ""
},
{
  id: "mitofagia", title: "Mitofágia", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["mitofági\\w*"],
  short: "Autofágia poškodených mitochondrií.",
  body: "<p class=\"chain\">mitochondria stratí membránové napätie → hromadí sa na nej PINK1 → zapne sa parkín → ubikvitín ju označí → <b>pohltí ju autofagozóm</b></p>"
},
{
  id: "pexofagia", title: "Pexofágia", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["pexofági\\w*"],
  short: "Autofágia peroxizómov.",
  body: ""
},
{
  id: "mtorc1", title: "mTORC1", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: [], csMatch: ["mTORC1"],
  short: "Kináza na povrchu lyzozómu, ktorú zapínajú aminokyseliny; kým pracuje, drží TFEB mimo jadra a autofágiu brzdí.",
  body: ""
},
{
  id: "tfeb", title: "TFEB", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: [], csMatch: ["TFEB"],
  short: "Transkripčný faktor, ktorý pri hladovaní vojde do jadra a zapne gény lyzozómov a autofágie.",
  body: ""
},
{
  id: "pink1", title: "PINK1", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: [], csMatch: ["PINK1"],
  short: "Kináza, ktorá sa hromadí na poškodenej mitochondrii a zapne parkín; varianty jej génu sú zriedkavá príčina Parkinsonovej choroby.",
  body: ""
},
{
  id: "parkin", title: "Parkín (gén PRKN)", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["parkín\\w*"], csMatch: ["PRKN"],
  short: "Enzým, ktorý poškodenú mitochondriu označí ubikvitínom, aby ju pohltil autofagozóm; varianty génu PRKN sú zriedkavá príčina Parkinsonovej choroby.",
  body: ""
},
{
  id: "parkinsonova-choroba", title: "Parkinsonova choroba", kde: "10_endocytoza_lyzozomy#sec-10-7",
  match: ["Parkinsonov\\w* chor\\w*"],
  short: "Choroba mozgu, ktorú s lyzozómom spájajú dve cesty: zriedkavo porucha mitofágie (PINK1, PRKN), častejšie variant génu GBA1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Do 80 rokov na ňu ochorie 7,7 % prenášačov variantu GBA1, z ostatných ľudí 2,1 %.</p>"
},
{
  id: "lyzozomove-choroby", title: "Lyzozómové choroby", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["lyzozómov\\w* chor\\w*", "lyzozomáln\\w* chor\\w*"],
  short: "Skupina viac než 70 dedičných porúch, pri ktorých chýba jedna hydroláza alebo prenášač a nestrávená látka sa hromadí v lyzozómoch.",
  body: "<p class=\"chain\">chýba enzým → substrát ostane v lyzozóme → bunka sa zaplní → <b>ochorie orgán, kde je substrátu najviac</b></p><ul><li><b>Výskyt</b> — spolu asi 1 z 5 000 novorodencov.</li><li><b>Dedičnosť</b> — väčšina autozómovo recesívna, Hunterova a Fabryho na chromozóme X.</li><li><b>Liečba</b> — enzým do žily alebo transplantácia; mozog podaný enzým nelieči.</li><li><b>Získaná podoba</b> — lieková fosfolipidóza.</li></ul>"
},
{
  id: "liekova-fosfolipidoza", title: "Lieková fosfolipidóza", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["liekov\\w* fosfolipidóz\\w*", "fosfolipidóz\\w*"],
  short: "Získaná lyzozómová porucha: katiónový amfifilný liek, napríklad amiodarón alebo chlorochín, brzdí v lyzozóme fosfolipázu a fosfolipidy sa hromadia.",
  body: ""
},
{
  id: "kationove-amfifilne-lieky", title: "Katiónové amfifilné lieky", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["katiónov\\w* amfifiln\\w* liek\\w*"],
  short: "Lieky s nabitou dusíkatou skupinou a tukomilnou časťou; hromadia sa v kyslom lyzozóme a brzdia jeho enzýmy.",
  body: ""
},
{
  id: "tay-sachs", title: "Tayova–Sachsova choroba", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Tay\\w*[–-]Sachsov\\w*(?: chor\\w*)?"],
  short: "Chýba β-hexozaminidáza A (gén HEXA), gangliozid GM2 sa hromadí v neurónoch a dojča od 3. až 6. mesiaca stráca silu.",
  body: "<ul><li><b>Nález</b> — čerešňovočervená škvrna na sietnici, preľaknutie na zvuk.</li><li><b>Dedičnosť</b> — autozómovo recesívna; prenášač je asi jeden z 30 aškenázskych Židov.</li><li><b>Liečba</b> — len podporná, preto sa vyšetrujú prenášači.</li></ul>"
},
{
  id: "hexa", title: "HEXA", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: [], csMatch: ["HEXA"],
  short: "Gén β-hexozaminidázy A; keď nefungujú obe alely, vznikne Tayova–Sachsova choroba.",
  body: ""
},
{
  id: "hexozaminidaza-a", title: "β-hexozaminidáza A", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["β-hexozaminidáz\\w*(?: A)?", "hexózaminidáz\\w* A"],
  short: "Lyzozómový enzým, ktorý štiepi gangliozid GM2; chýba pri Tayovej–Sachsovej chorobe.",
  body: ""
},
{
  id: "gangliozid-gm2", title: "Gangliozid GM2", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["gangliozid\\w*(?: GM2)?"], csMatch: ["GM2"],
  short: "Glykolipid membrán, ktorého je najviac v neurónoch; pri Tayovej–Sachsovej chorobe sa hromadí v ich lyzozómoch.",
  body: ""
},
{
  id: "ceresnovocervena-skvrna", title: "Čerešňovočervená škvrna", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["čerešňovočerven\\w* škvrn\\w*"],
  short: "Červený stred bledej sietnice: bunky s nahromadeným gangliozidom okolo zbelejú, v strede žltej škvrny nie sú a presvitá tam cievnatka.",
  body: ""
},
{
  id: "gaucher", title: "Gaucherova choroba", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Gaucherov\\w*(?: chor\\w*)?"],
  short: "Najmä v slezine, pečeni a kostnej dreni sa makrofágy plnia glukozylceramidom, lebo chýba glukocerebrozidáza (gén GBA1).",
  body: "<ul><li><b>Obraz</b> — veľká slezina a pečeň, málo krviniek, lámavé kosti.</li><li><b>Liečba</b> — enzým s manózou, ktorý chytí receptor makrofágu, alebo liek, ktorý spomalí tvorbu glukozylceramidu.</li><li><b>Prenášač</b> — zdravý, ale s vyšším rizikom Parkinsonovej choroby.</li></ul>"
},
{
  id: "gaucherova-bunka", title: "Gaucherova bunka", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Gaucherov\\w* bun\\w*"],
  short: "Veľký okrúhly makrofág s bledou, jemne vláknitou cytoplazmou plnou glukozylceramidu; nájde sa v kostnej dreni pri Gaucherovej chorobe.",
  body: ""
},
{
  id: "gba1", title: "GBA1", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: [], csMatch: ["GBA1"],
  short: "Gén glukocerebrozidázy; poruchy oboch alel dajú Gaucherovu chorobu, jedna chybná alela zvyšuje riziko Parkinsonovej choroby.",
  body: ""
},
{
  id: "glukocerebrozidaza", title: "Glukocerebrozidáza", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["glukocerebrozidáz\\w*"],
  short: "Lyzozómový enzým, ktorý štiepi glukozylceramid; chýba pri Gaucherovej chorobe.",
  body: ""
},
{
  id: "glukozylceramid", title: "Glukozylceramid", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["glukozylceramid\\w*"],
  short: "Glykolipid, ktorý ostáva makrofágom z pohltených erytrocytov; pri Gaucherovej chorobe ho nemá čo rozštiepiť.",
  body: ""
},
{
  id: "niemann-pick-ab", title: "Niemannova–Pickova choroba A a B", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Niemannov\\w*[–-]Pickov\\w*(?: chor\\w*)?(?: A a B| A| B)?(?!\\w)"],
  short: "Chýba kyslá sfingomyelináza (gén SMPD1) a v lyzozómoch sa hromadí sfingomyelín.",
  body: "<ul><li><b>Typ A</b> — do 3. mesiaca veľká pečeň a slezina, potom úpadok nervov.</li><li><b>Typ B</b> — pečeň, slezina a pľúca, väčšinou bez úpadku nervov.</li></ul>"
},
{
  id: "niemann-pick-c", title: "Niemannova–Pickova choroba C", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Niemannov\\w*[–-]Pickov\\w* (?:chor\\w* )?C(?!\\w)"],
  short: "Nechýba enzým, ale prenášač NPC1 alebo NPC2; v lyzozómoch ostáva voľný cholesterol a chorý má ataxiu a obrnu pohľadu nahor a nadol.",
  body: ""
},
{
  id: "smpd1", title: "SMPD1", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: [], csMatch: ["SMPD1"],
  short: "Gén kyslej sfingomyelinázy; jeho porucha je Niemannova–Pickova choroba A alebo B.",
  body: ""
},
{
  id: "sfingomyelinaza", title: "Kyslá sfingomyelináza", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["kysl\\w* sfingomyelináz\\w*", "sfingomyelináz\\w*"],
  short: "Lyzozómový enzým, ktorý štiepi sfingomyelín; chýba pri Niemannovej–Pickovej chorobe A a B.",
  body: ""
},
{
  id: "pompe", title: "Pompeho choroba", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Pompeho(?: chor\\w*)?"],
  short: "Chýba kyslá α-glukozidáza (gén GAA) a glykogén sa hromadí v lyzozómoch svalu: dojča má zhrubnuté srdce, dospelý slabé svaly.",
  body: ""
},
{
  id: "gaa", title: "GAA", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: [], csMatch: ["GAA"],
  short: "Gén kyslej α-glukozidázy; jeho porucha je Pompeho choroba.",
  body: ""
},
{
  id: "kysla-glukozidaza", title: "Kyslá α-glukozidáza", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["kysl\\w* α-glukozidáz\\w*"],
  short: "Lyzozómový enzým, ktorý štiepi glykogén; chýba pri Pompeho chorobe.",
  body: ""
},
{
  id: "mukopolysacharidozy", title: "Mukopolysacharidózy", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["mukopolysacharidóz\\w*"],
  short: "Skupina lyzozómových chorôb, pri ktorých chýba enzým štiepiaci glykozaminoglykány (starším menom mukopolysacharidy); chorý má hrubé črty a zmeny kostí.",
  body: "<ul><li><b>Typ I, Hurlerovej</b> (podľa lekárky Gertrud Hurlerovej) — autozómovo recesívna, aj zákal rohovky.</li><li><b>Typ II, Hunterova</b> — na chromozóme X.</li></ul>"
},
{
  id: "hurler", title: "Hurlerovej choroba (mukopolysacharidóza I)", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Hurlerovej(?: chor\\w*)?"],
  short: "Ťažká mukopolysacharidóza I: hromadí sa heparansulfát a dermatansulfát, dieťa má hrubé črty, zmeny kostí a zákal rohovky. Enzým jej dodávajú bunky z transplantovanej drene.",
  body: ""
},
{
  id: "hunter", title: "Hunterova choroba (mukopolysacharidóza II)", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Hunterov\\w*(?: chor\\w*)?"],
  short: "Mukopolysacharidóza II: hromadí sa heparansulfát a dermatansulfát, črty sú hrubé a kosti zmenené. Gén je na chromozóme X, preto chorie hlavne chlapci.",
  body: ""
},
{
  id: "fabry", title: "Fabryho choroba", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["Fabryho(?: chor\\w*)?"],
  short: "Lyzozómová choroba viazaná na chromozóm X: chýba α-galaktozidáza A (gén GLA) a hromadí sa globotriaozylceramid.",
  body: ""
},
{
  id: "pseudodeficiencia", title: "Pseudodeficiencia", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["pseudodeficienci\\w*"],
  short: "Nízka aktivita enzýmu v skúmavke u človeka, ktorý chorobu nemá; preto treba vyšetriť aj varianty v géne.",
  body: ""
},
{
  id: "hematoencefalicka-bariera", title: "Hematoencefalická bariéra", kde: "10_endocytoza_lyzozomy#sec-10-8",
  match: ["hematoencefalick\\w* bariér\\w*"],
  short: "Prekážka medzi krvou a mozgom; enzým podaný do žily cez ňu neprejde, preto mozog nelieči.",
  body: ""
},
{
  id: "peroxizom", title: "Peroxizóm", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["peroxizóm\\w*", "mikroteliesk\\w*"],
  short: "Vačok s jednou membránou a vyše 50 enzýmami; látky oxiduje kyslíkom a vzniknutý peroxid vodíka hneď rozloží katalázou.",
  body: "<ul><li><b>Skracuje</b> — mastné kyseliny s veľmi dlhým reťazcom a kyselinu fytánovú.</li><li><b>Tvorí</b> — plazmalogény, podieľa sa na žlčových kyselinách.</li><li><b>Odstraňuje</b> — glyoxylát.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Vlastnú DNA nemá, všetky bielkoviny dováža hotové. Keď dovoz zlyhá, vznikne Zellwegerov syndróm. Starší názov je mikroteliesko.</p>"
},
{
  id: "oxidaza", title: "Oxidáza", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["oxidáz(?:a|y|u|e|ou|ám|ách|ami)?"],
  short: "Enzým, ktorý zo substrátu prenesie vodík na kyslík; v peroxizóme tak vzniká peroxid vodíka.",
  body: ""
},
{
  id: "peroxidaza", title: "Peroxidáza", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["peroxidáz(?:a|y|u|e|ou|ám|ách|ami)?"],
  short: "Enzým, ktorý peroxidom vodíka oxiduje inú látku; vie to aj kataláza.",
  body: ""
},
{
  id: "katalaza", title: "Kataláza", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["kataláz\\w*"],
  short: "Enzým peroxizómu, ktorý peroxid vodíka rozloží na vodu a kyslík alebo ním oxiduje inú látku.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri Zellwegerovom syndróme nechýba, len ostane v cytosole.</p>"
},
{
  id: "vlcfa", title: "Mastné kyseliny s veľmi dlhým reťazcom (VLCFA)", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["mastn\\w* kyselin\\w* s veľmi dlhým reťazcom"], csMatch: ["VLCFA"],
  short: "Mastné kyseliny s viac než 22 uhlíkmi; skrátiť ich vie len peroxizóm, zvyšok dokončí mitochondria. Do peroxizómu ich nesie prenášač ABCD1.",
  body: ""
},
{
  id: "c26", title: "C26:0", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["C26:0"],
  short: "Mastná kyselina s 26 uhlíkmi bez dvojitej väzby; v plazme stúpa pri Zellwegerovom syndróme aj pri X-viazanej adrenoleukodystrofii. Skríning novorodencov ju meria viazanú v lyzofosfatidylcholíne.",
  body: ""
},
{
  id: "kyselina-fytanova", title: "Kyselina fytánová", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["kyselin\\w* fytánov\\w*"],
  short: "Mastná kyselina z tuku prežúvavcov a rýb, ktorú peroxizóm musí najprv skrátiť o jeden uhlík (α-oxidácia).",
  body: ""
},
{
  id: "refsum", title: "Refsumova choroba", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["Refsumov\\w* chor\\w*"],
  short: "Porucha α-oxidácie (gén PHYH): kyselina fytánová z potravy sa neskracuje a hromadí sa. Poškodí najprv sietnicu, potom nervy; pomáha strava, v ktorej jej je málo.",
  body: ""
},
{
  id: "plazmalogen", title: "Plazmalogény", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["plazmalogén\\w*"],
  short: "Fosfolipidy s éterovou väzbou, časté v membránach srdca a mozgu; ich syntézu začína peroxizóm, preto pri Zellwegerovom syndróme v erytrocytoch klesnú.",
  body: ""
},
{
  id: "hyperoxaluria", title: "Primárna hyperoxalúria", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["primárn\\w* hyperoxalúri\\w*", "hyperoxalúri\\w*"],
  short: "Peroxizóm pečene neodstráni glyoxylát, ten sa zmení na oxalát a v obličkách vznikajú oxalátové kamene, neskôr obličky zlyhajú.",
  body: ""
},
{
  id: "glyoxylat", title: "Glyoxylát", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["glyoxylát\\w*"],
  short: "Látka, ktorú peroxizóm pečene odstraňuje; keď to nevie, vzniká z nej oxalát a obličkové kamene.",
  body: ""
},
{
  id: "pts1", title: "PTS1", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["PTS1"],
  short: "Signál na konci reťazca bielkoviny (tri aminokyseliny Ser-Lys-Leu), podľa ktorého ju receptor PEX5 prenesie do peroxizómu.",
  body: ""
},
{
  id: "pex5", title: "PEX5", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["PEX5"],
  short: "Receptor, ktorý bielkovine so signálom PTS1 pomôže do peroxizómu; von ho za ATP vytiahnu PEX1 a PEX6, aby pracoval znova.",
  body: ""
},
{
  id: "pex1-pex6", title: "PEX1 a PEX6", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["PEX[16]"],
  short: "Dvojica bielkovín, ktorá za ATP vyťahuje receptor PEX5 z membrány peroxizómu; variant génu PEX1 je najčastejšia príčina Zellwegerovho syndrómu a jeho miernejších foriem.",
  body: ""
},
{
  id: "pex-geny", title: "Gény PEX", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["PEX"],
  short: "Trinásť génov dovozu bielkovín do peroxizómu; variant v jednom z nich dá Zellwegerov syndróm alebo miernejšiu formu.",
  body: ""
},
{
  id: "glyoxizom", title: "Glyoxizóm", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["glyoxizóm\\w*"],
  short: "Peroxizóm klíčiacich semien, ktorý pomáha zmeniť tuk na cukor.",
  body: ""
},
{
  id: "urikaza", title: "Urikáza (urátoxidáza)", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["urikáz\\w*", "urátoxidáz\\w*"],
  short: "Enzým, ktorý rozkladá kyselinu močovú; u potkana tvorí kryštalické jadro peroxizómu. Človek má z jeho génu len pseudogén, preto u neho môže vzniknúť dna.",
  body: ""
},
{
  id: "luciferaza", title: "Luciferáza", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["luciferáz\\w*"],
  short: "Enzým svetielkovania svetlušky, ktorý leží v jej peroxizómoch; človek ho nemá.",
  body: ""
},
{
  id: "alkoholdehydrogenaza", title: "Alkoholdehydrogenáza", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["alkoholdehydrogenáz\\w*"],
  short: "Enzým cytosolu, ktorý oxiduje väčšinu vypitého alkoholu; po ňom nasleduje CYP2E1 v hladkom ER, kataláza peroxizómu len prispieva.",
  body: ""
},
{
  id: "aldh2-adh1b", title: "ALDH2 a ADH1B", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["ALDH2", "ADH1B"],
  short: "Gény dvoch enzýmov odbúravania alkoholu; ich varianty podmieňujú sčervenanie po alkohole, a tým aj to, ako ho človek znáša.",
  body: ""
},
{
  id: "churchillove-geny", title: "Churchillove gény", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["Churchillov\\w* gén\\w*"],
  short: "Hovorový názov pre vlohy na dobrú znášanlivosť alkoholu; v literatúre doložený nie je. Doložené sú varianty génov ALDH2 a ADH1B.",
  body: ""
},
{
  id: "fibraty", title: "Fibráty", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["fibrát\\w*"],
  short: "Lieky proti tukom v krvi; hlodavcom zmnožia peroxizómy, človeku nie.",
  body: ""
},
{
  id: "zellweger", title: "Zellwegerov syndróm", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["Zellwegerov\\w* (?:syndróm|spektr)\\w*"],
  short: "Najťažšia porucha dovozu bielkovín do peroxizómu (gény PEX, autozómovo recesívna); peroxizómy ostanú prázdne a kataláza je v cytosole.",
  body: "<ul><li><b>Novorodenec</b> — hypotónia, kŕče, veľká pečeň, cysty obličiek.</li><li><b>Laboratórium</b> — v plazme stúpne C26:0, v erytrocytoch klesnú plazmalogény.</li><li><b>Rodina</b> — riziko pre ďalšie dieťa je 25 %.</li></ul>"
},
{
  id: "x-ald", title: "X-viazaná adrenoleukodystrofia", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: ["(?:X-viazan\\w* )?adrenoleukodystrofi\\w*"], csMatch: ["X-ALD"],
  short: "Porucha prenášača ABCD1, ktorý nesie mastné kyseliny s veľmi dlhým reťazcom do peroxizómu; pri detskej mozgovej forme sa rozpadá biela hmota mozgu, nadobličky môžu zlyhať aj samostatne.",
  body: "<ul><li><b>Detská mozgová forma</b> — začína medzi 4. a 8. rokom.</li><li><b>Skríning</b> — C26:0-lyzofosfatidylcholín v krvi novorodenca.</li><li><b>Liečba</b> — transplantácia krvotvorných buniek, len v skorej fáze.</li></ul>"
},
{
  id: "abcd1", title: "ABCD1", kde: "10_endocytoza_lyzozomy#sec-10-9",
  match: [], csMatch: ["ABCD1"],
  short: "Prenášač v membráne peroxizómu, ktorý dnu púšťa mastné kyseliny s veľmi dlhým reťazcom; jeho gén je na chromozóme X.",
  body: ""
},
{
  id: "lyzozomova-exocytoza", title: "Lyzozómová exocytóza", kde: "10_endocytoza_lyzozomy#sec-10-6",
  match: ["lyzozómov\\w* exocytóz\\w*"],
  short: "Splynutie lyzozómu s plazmatickou membránou, pri ktorom sa jeho obsah vyleje von; bunka sa tak zbaví nestrávených zvyškov a osteoklast takto vylučuje enzýmy na kosť.",
  body: ""
}
);
