/* Glosár — kap. 5 Biomembrány: lipidy, tekutosť, asymetria, bielkoviny membrány, medzibunkové spoje; fakty z pracovne/05_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "lipid", title: "Lipid", kde: "05_biomembrany#sec-5-2",
  match: ["[Ll]ipid(?:y|ov|om|och|mi)?"],
  short: "Látka, ktorá sa nerozpúšťa vo vode; podľa veľkosti polárnej časti skončí v tukovej kvapke alebo v membráne.",
  body: "<ul><li><b>Zásoba</b> — triacylglyceroly.</li><li><b>Stavba</b> — fosfolipidy, glykolipidy, cholesterol.</li><li><b>Signál</b> — steroidné hormóny, eikozanoidy, poslovia z fosfolipidov.</li></ul>"
},
{
  id: "mastna-kyselina", title: "Mastná kyselina", kde: "05_biomembrany#sec-5-2",
  match: ["[Mm]astn\\w* kyselin\\w*"],
  short: "Uhľovodíkový reťazec s karboxylovou skupinou na konci, najčastejšie so 16 alebo 18 uhlíkmi; tvorí chvosty fosfolipidov a časť tukov.",
  body: "<ul><li><b>Nasýtená</b> — bez dvojitej väzby, rovná (palmitová, stearová).</li><li><b>Nenasýtená <i>cis</i></b> — zalomená (olejová, linolová).</li><li><b><i>Trans</i></b> — takmer rovná, v membráne ako nasýtená.</li></ul>"
},
{
  id: "triacylglycerol", title: "Triacylglycerol", kde: "05_biomembrany#sec-5-2",
  match: ["triacylglycerol\\w*"],
  short: "Tuk alebo olej: glycerol s tromi mastnými kyselinami. Nemá hlavičku, preto netvorí membránu, ale kvapku so zásobou energie.",
  body: ""
},
{
  id: "nasytena", title: "Nasýtená mastná kyselina", kde: "05_biomembrany#sec-5-2",
  match: ["[Nn]asýten\\w* mastn\\w* kyselin\\w*", "[Nn]asýten(?:á|é|ý|ej|ú|ou|ých|ým|ými)"],
  short: "Mastná kyselina bez dvojitej väzby; rovné reťazce sa tesne uložia, a preto je tuk aj membrána s nimi tuhšia.",
  body: ""
},
{
  id: "trans-kyselina", title: "Trans mastná kyselina", kde: "05_biomembrany#sec-5-2",
  match: ["[Tt]rans\\w* kyselin\\w*"],
  short: "Nenasýtená mastná kyselina, ktorej reťazec ostal takmer rovný. Vzniká najmä pri čiastočnom stužení olejov a v strave zvyšuje riziko ischemickej choroby srdca.",
  body: ""
},
{
  id: "omega-kyseliny", title: "ω-3 a ω-6 mastné kyseliny", kde: "05_biomembrany#sec-5-2",
  match: ["ω-3", "ω-6"],
  short: "Dva rady polynenasýtených kyselín; číslo hovorí, kde od metylového konca leží prvá dvojitá väzba.",
  body: "<ul><li><b>ω-3</b> — α-linolénová.</li><li><b>ω-6</b> — linolová, arachidónová.</li></ul>"
},
{
  id: "esencialna-mk", title: "Esenciálna mastná kyselina", kde: "05_biomembrany#sec-5-2",
  match: ["[Ee]senciáln\\w* mastn\\w*", "[Ee]senciálne(?=,)"],
  short: "Mastná kyselina, ktorú si telo nevyrobí a musí ju dostať v strave: linolová a α-linolénová.",
  body: ""
},
{
  id: "arachidonova", title: "Arachidónová kyselina", kde: "05_biomembrany#sec-5-2",
  match: ["arachidónov\\w* kyselin\\w*", "arachidónov\\w*"],
  short: "Polynenasýtená kyselina radu ω-6 s 20 uhlíkmi; je súčasťou fosfolipidov membrány a vznikajú z nej eikozanoidy.",
  body: ""
},
{
  id: "eikozanoid", title: "Eikozanoidy", kde: "05_biomembrany#sec-5-2",
  match: ["eikozanoid\\w*", "prostaglandín\\w*", "tromboxán\\w*"],
  short: "Signálne látky z arachidónovej kyseliny (prostaglandíny, tromboxány); pôsobia v mieste vzniku pri zápale, horúčke, bolesti a zrážaní.",
  body: "<p class=\"chain\">fosfolipáza A₂ uvoľní arachidónovú kyselinu → cyklooxygenáza → <b>prostaglandíny a tromboxány</b></p>"
},
{
  id: "cyklooxygenaza", title: "Cyklooxygenáza", kde: "05_biomembrany#sec-5-2",
  match: ["cyklooxygenáz\\w*"],
  short: "Enzým, ktorý z arachidónovej kyseliny robí prostaglandíny a tromboxány; blokuje ho ibuprofén aj kyselina acetylsalicylová.",
  body: ""
},
{
  id: "cerebrozid", title: "Cerebrozid", kde: "05_biomembrany#sec-5-2",
  match: ["cerebrozid\\w*"],
  short: "Glykolipid s jediným cukrom; je hojný v myelíne.",
  body: ""
},
{
  id: "monotopicka", title: "Monotopická bielkovina", kde: "05_biomembrany#sec-5-5",
  match: ["[Mm]onotopick\\w*"],
  short: "Bielkovina membrány, ktorá je vnorená len do jednej z dvoch vrstiev, napríklad kaveolín.",
  body: ""
},
{
  id: "biomembrana", title: "Biomembrána", kde: "05_biomembrany#sec-5-1",
  match: ["biomembrán\\w*", "membránov\\w* jednotk\\w*"],
  short: "Dvojvrstva lipidov s bielkovinami; ohraničuje bunku a u eukaryotov aj organely.",
  body: "<p class=\"chain\">voda odpudí chvosty lipidov → dvojvrstva sa zloží sama → <b>ostane tekutá a uzavretá</b></p>"
},
{
  id: "dvojvrstva", title: "Lipidová dvojvrstva", kde: "05_biomembrany#sec-5-2",
  match: ["dvojvrstv\\w*"],
  short: "Dve vrstvy amfifilných lipidov chvostmi k sebe a hlavičkami k vode; polárne látky cez jej vnútro prejdú len ťažko.",
  body: ""
},
{
  id: "amfifilny", title: "Amfifilná molekula", kde: "05_biomembrany#sec-5-2",
  match: ["amfifiln\\w*"],
  short: "Molekula, ktorej jedna časť vodu viaže (hydrofilná hlavička) a druhá sa jej vyhýba (hydrofóbne chvosty).",
  body: ""
},
{
  id: "fosfolipid", title: "Fosfolipid", kde: "05_biomembrany#sec-5-2",
  match: ["fosfolipid\\w*", "glycerofosfolipid\\w*"],
  short: "Lipid s fosfátom v hlavičke, hlavná stavebná látka membrán; väčšina stojí na glycerole (glycerofosfolipid), sfingomyelín na sfingozíne.",
  body: "<ul><li><b>Vo vonkajšej vrstve</b> — fosfatidylcholín, sfingomyelín.</li><li><b>Vo vnútornej vrstve</b> — fosfatidyletanolamín, fosfatidylserín, fosfatidylinozitol.</li></ul>"
},
{
  id: "fosfatidylserin", title: "Fosfatidylserín", kde: "05_biomembrany#sec-5-4",
  match: ["fosfatidylserín\\w*"],
  short: "Záporne nabitý fosfolipid vnútornej vrstvy plazmatickej membrány; keď sa objaví vonku, je to signál.",
  body: "<ul><li><b>Umierajúca bunka</b> — makrofág ju pohltí.</li><li><b>Aktivovaná doštička</b> — na povrchu sa poskladajú enzýmy zrážania.</li></ul>"
},
{
  id: "sfingomyelin", title: "Sfingomyelín", kde: "05_biomembrany#sec-5-2",
  match: ["sfingomyelín\\w*"],
  short: "Fosfolipid, ktorého kostrou nie je glycerol, ale sfingozín; je najmä vo vonkajšej vrstve membrány.",
  body: ""
},
{
  id: "cholesterol", title: "Cholesterol v membráne", kde: "05_biomembrany#sec-5-3",
  match: ["cholesterol\\w*", "sterol(?:y|ov|om|och|mi)?"],
  short: "Sterol živočíšnych membrán; v teple brzdí pohyb chvostov lipidov, v chlade im bráni zoradiť sa a stuhnúť.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Baktérie ho nemajú a huby majú ergosterol – preto sa dá lieková látka zacieliť na membránu huby.</p>"
},
{
  id: "micela", title: "Micela", kde: "05_biomembrany#sec-5-2",
  match: ["micel\\w*"],
  short: "Guľôčka z jednej vrstvy amfifilných molekúl s chvostmi dnu; vytvoria ju klinovité molekuly, vodnú dutinu nemá.",
  body: ""
},
{
  id: "lipozom", title: "Lipozóm", kde: "05_biomembrany#sec-5-2",
  match: ["lipozóm\\w*"],
  short: "Umelý mechúrik z lipidovej dvojvrstvy s vodou vnútri; prenáša liek, napríklad amfotericín B, ktorý tak menej poškodzuje obličky.",
  body: ""
},
{
  id: "lipidova-nanocastica", title: "Lipidová nanočastica", kde: "05_biomembrany#sec-5-2",
  match: ["lipidov\\w* nanočast\\w*"],
  short: "Častica z lipidov, v ktorej je uzavretá RNA; používajú ju mRNA vakcíny.",
  body: ""
},
{
  id: "myelin", title: "Myelín", kde: "05_biomembrany#sec-5-2",
  match: ["myelín(?:u|om|e|ov\\w*)?"],
  short: "Mnohonásobne ovinutá membrána okolo nervového vlákna, asi 70 % jej sušiny sú lipidy; vlákno izoluje.",
  body: ""
},
{
  id: "lateralna-difuzia", title: "Laterálna difúzia", kde: "05_biomembrany#sec-5-3",
  match: ["lateráln\\w* difúzi\\w*"],
  short: "Rýchly pohyb lipidu alebo bielkoviny v rovine membrány; lipid prejde za sekundu asi 2 µm.",
  body: ""
},
{
  id: "flip-flop", title: "Flip-flop", kde: "05_biomembrany#sec-5-3",
  match: ["flip-flop\\w*"],
  short: "Preklopenie lipidu z jednej vrstvy do druhej; samo sa stane menej než raz za mesiac, lebo hlavička by musela prejsť hydrofóbnym vnútrom.",
  body: ""
},
{
  id: "fluidita", title: "Fluidita membrány", kde: "05_biomembrany#sec-5-3",
  match: ["fluidit\\w*"],
  short: "Tekutosť membrány – ako ľahko sa lipidy a bielkoviny pohybujú v jej rovine; zvyšuje ju teplo a nenasýtené mastné kyseliny, cholesterol ju vyrovnáva.",
  body: ""
},
{
  id: "teplota-prechodu", title: "Teplota prechodu", kde: "05_biomembrany#sec-5-3",
  match: ["teplot\\w* prechodu", "kritick\\w* teplot\\w*"],
  short: "Teplota, pri ktorej sa tekutá dvojvrstva mení na tuhý gél; znižujú ju nenasýtené a krátke chvosty.",
  body: ""
},
{
  id: "homeoviskozna", title: "Homeoviskózna adaptácia", kde: "05_biomembrany#sec-5-3",
  match: ["homeoviskózn\\w* adaptáci\\w*"],
  short: "Úprava lipidov, ktorou bunka udržiava stálu tekutosť membrány; pri ochladení zabuduje viac nenasýtených mastných kyselín.",
  body: ""
},
{
  id: "nenasytena", title: "Nenasýtená mastná kyselina", kde: "05_biomembrany#sec-5-3",
  match: ["nenasýten\\w* mastn\\w* kyselin\\w*", "mononenasýten\\w*", "polynenasýten\\w*"],
  short: "Mastná kyselina s jednou (mononenasýtená) alebo viacerými dvojitými väzbami (polynenasýtená); väzba cis reťazec zalomí a membrána je s ňou tekutejšia.",
  body: ""
},
{
  id: "asymetria-membrany", title: "Asymetria membrány", kde: "05_biomembrany#sec-5-4",
  match: ["asymetrick\\w*", "asymetri\\w*"],
  short: "Rozdielne zloženie vonkajšej a vnútornej vrstvy membrány; udrží sa, lebo lipidy sa medzi vrstvami samy takmer nepresúvajú.",
  body: ""
},
{
  id: "flipaza", title: "Flipáza a skrambláza", kde: "05_biomembrany#sec-5-4",
  match: ["flipáz\\w*", "skrambláz\\w*"],
  short: "Dva prenášače lipidov medzi vrstvami: flipáza vracia fosfatidylserín dovnútra, skrambláza po zapnutí vápnikom obe vrstvy premieša.",
  body: ""
},
{
  id: "scott", title: "Scottov syndróm", kde: "05_biomembrany#sec-5-4",
  match: ["Scottov\\w* syndr\\w*"],
  short: "Vzácna, zväčša mierna dedičná krvácavosť: chýba skrambláza TMEM16F (gén ANO6), doštička neukáže fosfatidylserín a zrážanie nemá plochu.",
  body: "<p class=\"chain\">chyba TMEM16F → fosfatidylserín ostane dnu → enzýmy zrážania sa neposkladajú → <b>krvácanie</b></p>"
},
{
  id: "glykokalyx", title: "Glykokalyx", kde: "05_biomembrany#sec-5-4",
  match: ["glykokalyx\\w*"],
  short: "Obal bunky z cukrov glykoproteínov, glykolipidov a proteoglykánov; chráni povrch a podľa neho bunku spoznávajú ostatné. Kyselina sialová mu dáva záporný náboj.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri sepse sa rozkladá glykokalyx cievnej výstelky a cievy prepúšťajú tekutinu do tkaniva.</p>"
},
{
  id: "kadherin", title: "Kadherín", kde: "05_biomembrany#sec-5-6",
  match: ["kadherín\\w*"],
  short: "Bielkovina, ktorou sa držia rovnaké bunky pri sebe; potrebuje vápnik a je v adhéznych spojoch aj dezmozómoch.",
  body: ""
},
{
  id: "selektin", title: "Selektín", kde: "05_biomembrany#sec-5-4",
  match: ["selektín\\w*"],
  short: "Bielkovina, ktorá viaže cukry na povrchu inej bunky; zachytí leukocyt na stene cievy pri zápale.",
  body: ""
},
{
  id: "kyselina-sialova", title: "Kyselina sialová", kde: "05_biomembrany#sec-5-4",
  match: ["kyselin\\w* sialov\\w*"],
  short: "Cukor na konci mnohých reťazcov glykokalyxu; imunitné bunky ju berú ako znak vlastnej bunky.",
  body: ""
},
{
  id: "integralna", title: "Integrálna bielkovina", kde: "05_biomembrany#sec-5-5",
  match: ["integráln\\w*", "transmembránov\\w*"],
  short: "Bielkovina vnorená medzi lipidy; väčšina prechádza celou membránou (transmembránová), a preto môže spojiť obe strany – prenášače, kanály, receptory.",
  body: ""
},
{
  id: "periferna", title: "Periférna bielkovina", kde: "05_biomembrany#sec-5-5",
  match: ["[Pp]eriférne sa slab\\w*", "periférn\\w* bielkov\\w*"],
  short: "Bielkovina, ktorá dvojvrstvou neprechádza a drží sa iných bielkovín membrány slabými väzbami, napríklad spektrín.",
  body: ""
},
{
  id: "gpi-kotva", title: "GPI kotva", kde: "05_biomembrany#sec-5-5",
  match: ["GPI kotv\\w*"], csMatch: ["GPI"],
  short: "Lipid s cukrom (glykozylfosfatidylinozitol), na ktorom z vonkajšej strany membrány visí bielkovina.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Keď chýba, zmiznú z bunky naraz všetky bielkoviny, ktoré na nej visia – tak vzniká paroxyzmálna nočná hemoglobinúria.</p>"
},
{
  id: "spektrin", title: "Spektrín", kde: "05_biomembrany#sec-5-5",
  match: ["spektrín\\w*"],
  short: "Vláknitá bielkovina, ktorá pod membránou erytrocytu tvorí pružnú sieť a drží jeho tvar.",
  body: ""
},
{
  id: "tekuta-mozaika", title: "Model tekutej mozaiky", kde: "05_biomembrany#sec-5-5",
  match: ["tekut\\w* mozaik\\w*"],
  short: "Model membrány (Singer a Nicolson, 1972): bielkoviny sú vnorené do tekutej dvojvrstvy lipidov a pohybujú sa v nej.",
  body: ""
},
{
  id: "lipidovy-raft", title: "Lipidový raft", kde: "05_biomembrany#sec-5-5",
  match: ["lipidov\\w* raft\\w*", "raft\\w*"],
  short: "Malý pohyblivý ostrovček membrány (10–200 nm) bohatý na sfingolipidy a cholesterol; je usporiadanejší a hrubší než okolie a hromadia sa v ňom niektoré bielkoviny.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zhromaždí receptor s enzýmami signálu a s kaveolínom sa preliači na kaveolu. Zloženie, trvanie aj úloha raftov v živej bunke sú však sporné.</p>"
},
{
  id: "pnh", title: "Paroxyzmálna nočná hemoglobinúria", kde: "05_biomembrany#sec-5-5",
  match: ["paroxyzmáln\\w* nočn\\w* hemoglobinúri\\w*"],
  short: "Získaná choroba krvotvornej kmeňovej bunky: mutácia génu PIGA zruší GPI kotvu a komplement rozkladá erytrocyty bez ochrany.",
  body: "<p class=\"chain\">mutácia PIGA → bez GPI kotvy → bez CD55 a CD59 → komplement nezastavený → <b>rozpad erytrocytov v cieve</b></p><ul><li><b>Dôkaz</b> — prietoková cytometria.</li><li><b>Liečba</b> — ekulizumab blokuje zložku C5.</li></ul>"
},
{
  id: "cd55-cd59", title: "CD55 a CD59", kde: "05_biomembrany#sec-5-5",
  match: [], csMatch: ["CD55", "CD59"],
  short: "Dve bielkoviny na GPI kotve, ktoré chránia vlastné bunky pred komplementom.",
  body: ""
},
{
  id: "komplement", title: "Komplement",
  match: ["komplement(?:u|om|e)?"],
  short: "Skupina krvných bielkovín, ktoré sa postupne zapínajú a ničia cudzie bunky aj prederavením ich membrány.",
  body: ""
},
{
  id: "ekulizumab", title: "Ekulizumab", kde: "05_biomembrany#sec-5-5",
  match: ["ekulizumab\\w*"],
  short: "Liek, ktorý blokuje zložku komplementu C5 a zmierni rozpad erytrocytov pri paroxyzmálnej nočnej hemoglobinúrii.",
  body: ""
},
{
  id: "prietokova-cytometria", title: "Prietoková cytometria",
  match: ["prietokov\\w* cytometri\\w*"],
  short: "Meranie buniek po jednej v prúde kvapaliny: svietiace protilátky ukážu, ktoré bielkoviny má každá na povrchu.",
  body: ""
},
{
  id: "tesny-spoj", title: "Tesný spoj", kde: "05_biomembrany#sec-5-6",
  match: ["tesn\\w+ spoj\\w*"],
  short: "Spoj z klaudínov a okludínu pri povrchu epitelu; zastaví veľké molekuly medzi bunkami a oddelí hornú časť membrány od bočnej a dolnej.",
  body: ""
},
{
  id: "klaudin", title: "Klaudín a okludín", kde: "05_biomembrany#sec-5-6",
  match: ["klaudín\\w*", "okludín\\w*"],
  short: "Bielkoviny tesného spoja, ktoré uzavrú medzeru medzi susednými bunkami epitelu.",
  body: ""
},
{
  id: "adhezny-spoj", title: "Adhézny spoj", kde: "05_biomembrany#sec-5-6",
  match: ["adhézn\\w+ spoj\\w*"],
  short: "Pás okolo bunky epitelu hneď pod tesným spojom; kadheríny držia suseda a vnútri sa pripájajú na aktín.",
  body: ""
},
{
  id: "dezmozom", title: "Dezmozóm", kde: "05_biomembrany#sec-5-6",
  match: ["dezmozóm\\w*"],
  short: "Bodové spojenie dvoch buniek: kadheríny (dezmogleín, dezmokolín) upevnené na platničke a na keratíne, v srdci na dezmíne.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Protilátky proti dezmogleínu rozpoja bunky epidermy – pemfigus.</p>"
},
{
  id: "dezmoglein", title: "Dezmogleín a dezmokolín", kde: "05_biomembrany#sec-5-6",
  match: ["dezmogleín\\w*", "dezmokolín\\w*"],
  short: "Kadheríny dezmozómu, ktoré spájajú susedné bunky.",
  body: ""
},
{
  id: "hemidezmozom", title: "Hemidezmozóm", kde: "05_biomembrany#sec-5-6",
  match: ["hemidezmozóm\\w*"],
  short: "Spoj, ktorým integrín drží bunku epitelu na bazálnej lamine; vnútri je upevnený na keratíne.",
  body: ""
},
{
  id: "integrin", title: "Integrín", kde: "05_biomembrany#sec-5-6",
  match: ["integrín\\w*"],
  short: "Bielkovina membrány, ktorou sa bunka drží medzibunkovej hmoty.",
  body: ""
},
{
  id: "bazalna-lamina", title: "Bazálna lamina", kde: "05_biomembrany#sec-5-6",
  match: ["bazáln\\w* lamin\\w*"],
  short: "Tenká vrstva medzibunkovej hmoty pod epitelom, na ktorej bunky stoja.",
  body: ""
},
{
  id: "konexin", title: "Konexín a konexón", kde: "05_biomembrany#sec-5-6",
  match: ["konexín\\w*", "konexón\\w*"],
  short: "Šesť konexínov tvorí konexón, polovicu kanála medzerového spoja; dva konexóny susedných buniek spoja ich cytoplazmy.",
  body: ""
},
{
  id: "gjb2-hluchota", title: "Hluchota pri variantoch GJB2", kde: "05_biomembrany#sec-5-6",
  match: [], csMatch: ["GJB2"],
  short: "Dedičná hluchota bez iných príznakov, dedí sa autozómovo recesívne; chýba konexín 26, ktorý prepája bunky vnútorného ucha.",
  body: ""
},
{
  id: "pemfigus", title: "Pemfigus", kde: "05_biomembrany#sec-5-6",
  match: ["pemfig(?:us|u|om|e)"],
  short: "Autoimunitná choroba kože a slizníc: protilátky proti dezmogleínu rozpoja bunky epidermy a vznikne pľuzgier vnútri epidermy.",
  body: "<p class=\"chain\">protilátky → dezmozómy zlyhajú → bunky sa rozídu → <b>pľuzgier, ktorý ľahko praskne</b></p>"
},
{
  id: "pemfigoid", title: "Bulózny pemfigoid", kde: "05_biomembrany#sec-5-6",
  match: ["pemfigoid\\w*"], csMatch: ["BP180", "BP230"],
  short: "Autoimunitná choroba kože, najmä v starobe: protilátky proti bielkovinám hemidezmozómu (BP180, BP230) odlúpia celú epidermu a vznikne napätý pľuzgier.",
  body: ""
},
{
  id: "apikalna", title: "Apikálna a bazolaterálna membrána", kde: "05_biomembrany#sec-5-6",
  match: ["apikáln\\w*", "bazolaterál\\w*"],
  short: "Dve časti membrány epitelovej bunky: apikálna je obrátená do dutiny, bazolaterálna k susedom a podkladu; oddeľuje ich tesný spoj.",
  body: ""
},
{
  id: "cyklicky-amp", title: "Cyklický AMP",
  match: ["cyklick\\w* AMP"],
  short: "Malá signálna molekula vnútri bunky; medzerovým spojom prejde aj do susednej.",
  body: ""
},
{
  id: "vonkajsia-membrana", title: "Vonkajšia membrána baktérie", kde: "05_biomembrany#sec-5-7",
  match: ["vonkajši\\w+ membrán\\w+"],
  short: "Druhá membrána gramnegatívnej baktérie nad stenou; jej vonkajšiu vrstvu tvorí lipopolysacharid.",
  body: ""
},
{
  id: "lipopolysacharid", title: "Lipopolysacharid", kde: "05_biomembrany#sec-5-7",
  match: ["lipopolysacharid\\w*"],
  short: "Lipid s dlhým cukorným reťazcom vo vonkajšej vrstve vonkajšej membrány gramnegatívnych baktérií.",
  body: ""
},
{
  id: "tonoplast", title: "Tonoplast", kde: "05_biomembrany#sec-5-7",
  match: ["tonoplast\\w*"],
  short: "Membrána okolo vakuoly rastlinnej bunky.",
  body: ""
},
{
  id: "mezozom", title: "Mezozóm", kde: "05_biomembrany#sec-5-7",
  match: ["mezozóm\\w*"],
  short: "Záhyb membrány baktérie opísaný na chemicky fixovaných preparátoch; je to artefakt, v živej bunke nie je.",
  body: ""
}
);
