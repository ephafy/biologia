/* Glosár — kap. 6 Membránový transport látok: difúzia, gradient, pumpy, kanály, prenášače, skupinová translokácia, cystická fibróza; fakty z pracovne/06_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "pasivny-transport", title: "Pasívny transport", kde: "06_membranovy_transport#sec-6-1",
  match: ["pasívn\\w* transport\\w*"],
  short: "Prechod látky membránou po gradiente; energiu netreba dodať, ide cez lipidy, kanálom alebo prenášačom.",
  body: ""
},
{
  id: "aktivny-transport", title: "Aktívny transport", kde: "06_membranovy_transport#sec-6-1",
  match: ["aktívn\\w* transport\\w*"],
  short: "Prechod látky proti gradientu; robí ho len prenášač, ktorý má zdroj energie.",
  body: "<ul><li><b>Primárny</b> — energiu dá priamo ATP (pumpa).</li><li><b>Sekundárny</b> — energiu dá gradient iného iónu, ktorý pumpa vytvorila.</li></ul>"
},
{
  id: "gradient", title: "Gradient", kde: "06_membranovy_transport#sec-6-3",
  match: ["gradient\\w*", "elektrochemick\\w* gradient\\w*"],
  short: "Rozdiel medzi dvoma stranami membrány; pri ióne ho tvorí koncentrácia spolu s elektrickým napätím (elektrochemický gradient).",
  body: ""
},
{
  id: "selektivna-priepustnost", title: "Selektívne priepustná membrána", kde: "06_membranovy_transport#sec-6-1",
  match: ["selektívne priepustn\\w*", "polopriepustn\\w*"],
  short: "Membrána, ktorá jednu látku pustí a druhú zadrží; staršie polopriepustná (semipermeabilná).",
  body: ""
},
{
  id: "jednoducha-difuzia", title: "Jednoduchá difúzia", kde: "06_membranovy_transport#sec-6-2",
  match: ["jednoduch\\w* difúzi\\w*"],
  short: "Prechod látky po gradiente priamo cez lipidy membrány; prejdú malé nenabité molekuly, napríklad kyslík.",
  body: ""
},
{
  id: "ulahcena-difuzia", title: "Uľahčená difúzia", kde: "06_membranovy_transport#sec-6-1",
  match: ["uľahčen\\w*(?: \\(usmernen\\w*\\))? difúzi\\w*", "usmernen\\w* difúzi\\w*"],
  short: "Prechod látky po gradiente bielkovinou – kanálom alebo prenášačom; energiu nežiada.",
  body: ""
},
{
  id: "fickov-zakon", title: "Fickov zákon", kde: "06_membranovy_transport#sec-6-2",
  match: ["Fickov\\w* zákon\\w*"],
  short: "Hovorí, ako rýchlo prebieha difúzia: zrýchľuje ju rozdiel koncentrácií, plocha a priepustnosť, spomaľuje hrúbka membrány.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo sa kyslík v pľúcach vymení aj bez pumpy: stena je tenká a plocha veľká.</p>"
},
{
  id: "biologicka-difuzia", title: "Biologická difúzia", kde: "06_membranovy_transport#sec-6-2",
  match: ["biologick\\w* difúzi\\w*"],
  short: "Difúzia v živej bunke, ktorá sa k rovnováhe nedostane, lebo bunka látku hneď spotrebuje.",
  body: ""
},
{
  id: "lipofilny", title: "Lipofilná látka", kde: "06_membranovy_transport#sec-6-2",
  match: ["lipofiln\\w*"],
  short: "Látka, ktorá sa rozpúšťa v lipidoch, a preto dvojvrstvou prejde sama.",
  body: ""
},
{
  id: "pokojovy-potencial", title: "Pokojový potenciál", kde: "06_membranovy_transport#sec-6-3",
  match: ["pokojov\\w* potenciál\\w*"],
  short: "Napätie na membráne bunky v pokoji, v neuróne asi −70 mV; vnútro je záporné.",
  body: "<p class=\"chain\">K⁺ uniká von stále otvorenými kanálmi → vnútro stráca kladný náboj → <b>záporné vnútro ďalší únik zabrzdí</b></p>"
},
{
  id: "nernstova-rovnica", title: "Nernstova rovnica", kde: "06_membranovy_transport#sec-6-3",
  match: ["Nernstov\\w* rovnic\\w*"],
  short: "Vypočíta napätie, pri ktorom sa tok jedného iónu zastaví; pre jednomocný kladný ión pri 37 °C je to 61 mV krát logaritmus pomeru koncentrácií vonku a vnútri.",
  body: ""
},
{
  id: "iontova-pumpa", title: "Iónová pumpa", kde: "06_membranovy_transport#sec-6-4",
  match: ["pump(?:a|y|u|ou|e|ám|ách|ami)"],
  short: "Prenášač, ktorý ženie ióny proti gradientu a energiu berie z ATP.",
  body: ""
},
{
  id: "na-k-atpaza", title: "Sodíkovo-draslíková pumpa", kde: "06_membranovy_transport#sec-6-4",
  match: ["sodíkovo-draslíkov\\w* pump\\w*"],
  short: "Na⁺/K⁺-ATPáza: za jednu molekulu ATP vynesie tri Na⁺ a prinesie dva K⁺.",
  body: "<p class=\"chain\">naviaže 3 Na⁺ vnútri → pripojí sa fosfát z ATP a pumpa sa preklopí → Na⁺ odíde, naviažu sa 2 K⁺ → fosfát odpadne → <b>pumpa sa vráti a pustí K⁺ dnu</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Drží gradienty, na ktorých stoja nervový vzruch aj vstrebávanie glukózy, a chráni bunku pred opuchom. Brzdí ju digoxín.</p>"
},
{
  id: "elektrogenna", title: "Elektrogénna pumpa", kde: "06_membranovy_transport#sec-6-4",
  match: ["elektrogénn\\w*"],
  short: "Pumpa, ktorá jedným smerom prenesie viac náboja než druhým, a tak sama trochu mení napätie na membráne.",
  body: ""
},
{
  id: "cytotoxicky-edem", title: "Cytotoxický edém", kde: "06_membranovy_transport#sec-6-4",
  match: ["cytotoxick\\w* edém\\w*"],
  short: "Opuch buniek mozgu, keď im pri zastavení prietoku krvi dôjde energia a pumpa nestačí vynášať sodík.",
  body: "<p class=\"chain\">chýba ATP → pumpa slabne → dnu vniká Na⁺ a Cl⁻, s nimi voda → <b>bunka opuchne</b></p>"
},
{
  id: "vapnikova-pumpa", title: "Vápniková pumpa", kde: "06_membranovy_transport#sec-6-4",
  match: ["vápnikov\\w* pump\\w*"],
  short: "Ca²⁺-ATPáza; udržiava v cytosole veľmi málo vápnika a vo svale ho vracia do sarkoplazmatického retikula, čím sa sval uvoľní.",
  body: ""
},
{
  id: "protonova-pumpa", title: "Protónová pumpa", kde: "06_membranovy_transport#sec-6-4",
  match: ["protónov\\w* pump\\w*"],
  short: "Pumpa, ktorá prenáša H⁺ a okysľuje priestor, do ktorého ho posiela – lyzozóm alebo dutinu žalúdka.",
  body: ""
},
{
  id: "ipp", title: "Inhibítory protónovej pumpy", kde: "06_membranovy_transport#sec-6-4",
  match: ["inhibítor\\w* protónov\\w* pump\\w*"],
  short: "Lieky, ktoré nezvratne vyradia H⁺/K⁺-ATPázu žalúdka, a tak znížia tvorbu kyseliny.",
  body: ""
},
{
  id: "abc-prenasac", title: "ABC prenášač", kde: "06_membranovy_transport#sec-6-4",
  match: ["ABC prenášač\\w*"],
  short: "Prenášač s dvoma miestami, ktoré viažu ATP (ATP-binding cassette); patrí do najväčšej rodiny prenášačov.",
  body: "<ul><li><b>Baktéria</b> — berie nimi živiny.</li><li><b>P-glykoproteín</b> — vyháňa lieky z bunky.</li><li><b>CFTR</b> — výnimka: je to kanál.</li></ul>"
},
{
  id: "p-glykoprotein", title: "P-glykoproteín", kde: "06_membranovy_transport#sec-6-4",
  match: ["P-glykoproteín\\w*"], csMatch: ["ABCB1"],
  short: "ABC prenášač (gén ABCB1), ktorý z bunky vypumpuje rôzne lieky; nádoru dáva odolnosť proti viacerým naraz.",
  body: ""
},
{
  id: "mdr", title: "Mnohopočetná lieková rezistencia", kde: "06_membranovy_transport#sec-6-4",
  match: ["mnohopočetn\\w* liekov\\w* rezistenc\\w*"],
  short: "Odolnosť nádorovej bunky proti viacerým nepríbuzným liekom naraz, často pre nadbytok P-glykoproteínu.",
  body: ""
},
{
  id: "cytostatikum", title: "Cytostatikum",
  match: ["cytostatik\\w*"],
  short: "Liek proti nádoru, ktorý bráni deleniu buniek alebo ich zabíja.",
  body: ""
},
{
  id: "ionovy-kanal", title: "Iónový kanál", kde: "06_membranovy_transport#sec-6-5",
  match: ["iónov\\w* kanál\\w*"],
  short: "Bielkovina s vodným pórom, ktorým ióny pretekajú po gradiente; je rýchla, selektívna a väčšinou vrátkovaná.",
  body: ""
},
{
  id: "vratkovanie", title: "Vrátkovanie kanála", kde: "06_membranovy_transport#sec-6-5",
  match: ["vrátkovan\\w*"],
  short: "Otváranie a zatváranie kanála napätím, ligandom alebo mechanickým ťahom.",
  body: ""
},
{
  id: "ligand", title: "Ligand",
  match: ["ligand\\w*"],
  short: "Molekula, ktorá sa viaže na určité miesto bielkoviny, napríklad na kanál alebo receptor.",
  body: ""
},
{
  id: "neuromediator", title: "Neuromediátor",
  match: ["neuromediátor\\w*", "neurotransmiter\\w*"],
  short: "Látka, ktorou nervové zakončenie odovzdá signál ďalšej bunke.",
  body: ""
},
{
  id: "akcny-potencial", title: "Akčný potenciál", kde: "06_membranovy_transport#sec-6-5",
  match: ["akčn\\w* potenciál\\w*"],
  short: "Krátka zmena napätia na membráne, ktorou sa šíri nervový vzruch.",
  body: "<p class=\"chain\">podnet → sodíkové kanály sa otvoria, Na⁺ dnu → sodíkové sa zablokujú, otvoria sa draslíkové → K⁺ von → <b>napätie sa vráti</b></p>"
},
{
  id: "inaktivacia-kanala", title: "Inaktivácia kanála", kde: "06_membranovy_transport#sec-6-5",
  match: ["inaktiváci\\w*"],
  short: "Stav, v ktorom je kanál po otvorení zablokovaný a nejde znova otvoriť, kým sa napätie nevráti.",
  body: ""
},
{
  id: "lidokain", title: "Lidokaín", kde: "06_membranovy_transport#sec-6-5",
  match: ["lidokaín\\w*"],
  short: "Miestne anestetikum: v nenabitej forme prejde membránou nervu a zvnútra upchá sodíkové kanály.",
  body: ""
},
{
  id: "dlhy-qt", title: "Syndróm dlhého QT", kde: "06_membranovy_transport#sec-6-5",
  match: ["syndróm\\w* dlhého QT"], csMatch: ["KCNQ1", "KCNH2", "SCN5A", "hERG"],
  short: "Porucha, pri ktorej sa napätie srdcovej bunky vracia pomaly a hrozí nebezpečná arytmia; dedičná (KCNQ1, KCNH2, SCN5A) alebo po liekoch.",
  body: "<p class=\"chain\">chybný draslíkový kanál → K⁺ odchádza pomaly → dlhé QT na EKG → <b>arytmia, odpadnutie, náhla smrť</b></p>"
},
{
  id: "prenasac", title: "Prenášač (transportér)", kde: "06_membranovy_transport#sec-6-6",
  match: ["transportér\\w*"],
  short: "Bielkovina, ktorá látku naviaže, zmení tvar a uvoľní ju na druhej strane membrány.",
  body: ""
},
{
  id: "nasytenie", title: "Nasýtenie prenášača", kde: "06_membranovy_transport#sec-6-6",
  match: ["nasýteni\\w*"],
  short: "Stav, keď sú všetky prenášače obsadené a vyššia koncentrácia prechod už nezrýchli.",
  body: ""
},
{
  id: "uniport", title: "Uniport", kde: "06_membranovy_transport#sec-6-6",
  match: ["uniport\\w*"],
  short: "Prenos jedinej látky po jej gradiente, napríklad glukózy prenášačom GLUT.",
  body: ""
},
{
  id: "symport", title: "Symport", kde: "06_membranovy_transport#sec-6-6",
  match: ["symport\\w*"],
  short: "Spoločný prenos dvoch látok tým istým smerom; jedna ide po gradiente a druhú ťahá.",
  body: ""
},
{
  id: "antiport", title: "Antiport (výmenník)", kde: "06_membranovy_transport#sec-6-6",
  match: ["antiport\\w*", "výmenník\\w*"],
  short: "Prenos dvoch látok proti sebe, napríklad Na⁺ dnu a Ca²⁺ von.",
  body: ""
},
{
  id: "glut4", title: "GLUT a GLUT4", kde: "06_membranovy_transport#sec-6-6",
  match: ["GLUT4?(?!\\w)"],
  short: "GLUT sú uniporty pre glukózu; GLUT4 vo svale a tukovom tkanive čaká vo vačkoch, kým ho inzulín nepresunie na povrch.",
  body: ""
},
{
  id: "inzulin", title: "Inzulín", kde: "06_membranovy_transport#sec-6-6",
  match: ["inzulín(?:u|om|e)?(?!\\w)"],
  short: "Hormón pankreasu, ktorý znižuje glykémiu; svalu a tukovému tkanivu pridá na povrch prenášač GLUT4.",
  body: ""
},
{
  id: "inzulinova-rezistencia", title: "Inzulínová rezistencia", kde: "06_membranovy_transport#sec-6-6",
  match: ["inzulínov\\w* rezistenci\\w*"],
  short: "Stav, keď tkanivo na inzulín odpovedá slabo a na povrch sa dostane málo prenášačov GLUT4.",
  body: ""
},
{
  id: "glut1-deficit", title: "Deficit GLUT1", kde: "06_membranovy_transport#sec-6-6",
  match: ["GLUT1"], csMatch: ["SLC2A1"],
  short: "Vrodený nedostatok prenášača, ktorý nesie glukózu do mozgu (gén SLC2A1); dedí sa autozómovo dominantne, väčšinou ide o novú mutáciu.",
  body: "<p class=\"chain\">málo GLUT1 v cievach mozgu → glukóza sa nedostane do likvoru → <b>záchvaty pri normálnej glykémii</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Ketogénna diéta dá mozgu ketolátky ako náhradné palivo.</p>"
},
{
  id: "ketogenna-dieta", title: "Ketogénna diéta", kde: "06_membranovy_transport#sec-6-6",
  match: ["ketogénn\\w* diét\\w*", "ketolátk\\w*"],
  short: "Strava s veľmi malým množstvom sacharidov; telo vyrába ketolátky, ktoré mozog použije namiesto glukózy.",
  body: ""
},
{
  id: "likvor", title: "Likvor",
  match: ["likvor\\w*"],
  short: "Mozgovomiechový mok.",
  body: ""
},
{
  id: "glykemia", title: "Glykémia",
  match: ["glykémi\\w*"],
  short: "Koncentrácia glukózy v krvi.",
  body: ""
},
{
  id: "enzymova-indukcia", title: "Enzýmová indukcia", kde: "06_membranovy_transport#sec-6-6",
  match: ["enzýmov\\w* indukci\\w*"],
  short: "Zvýšenie množstva enzýmu tým, že bunka vyrobí nové molekuly; nastupuje pomaly.",
  body: ""
},
{
  id: "barbituraty", title: "Barbituráty", kde: "06_membranovy_transport#sec-6-6",
  match: ["barbiturát\\w*"],
  short: "Tlmivé lieky; v pečeni zvyšujú množstvo enzýmov cytochrómu P450, ktoré spracúvajú aj iné lieky.",
  body: ""
},
{
  id: "sglt1", title: "SGLT1", kde: "06_membranovy_transport#sec-6-6",
  match: ["SGLT1"],
  short: "Symport čreva: dva ióny Na⁺ s jednou glukózou; energiu berie z gradientu sodíka.",
  body: ""
},
{
  id: "enterocyt", title: "Enterocyt", kde: "06_membranovy_transport#sec-6-6",
  match: ["enterocyt\\w*"],
  short: "Bunka výstelky tenkého čreva, ktorá vstrebáva živiny.",
  body: ""
},
{
  id: "cholera", title: "Cholera", kde: "06_membranovy_transport#sec-6-6",
  match: ["choler(?:a|y|e|u|ou)(?!\\w)"],
  short: "Infekcia čreva s prudkou vodnatou hnačkou; príjem sodíka spolu s glukózou ostáva zachovaný, preto pomáha vypitý roztok.",
  body: ""
},
{
  id: "glukozo-galaktozova", title: "Malabsorpcia glukózy a galaktózy", kde: "06_membranovy_transport#sec-6-6",
  match: ["malabsorpci\\w* glukózy"], csMatch: ["SLC5A1"],
  short: "Vzácna autozómovo recesívna choroba: chýba funkčný SGLT1, cukry ostanú v čreve a spôsobia ťažkú hnačku od narodenia.",
  body: ""
},
{
  id: "sglt2-inhibitory", title: "Inhibítory SGLT2", kde: "06_membranovy_transport#sec-6-6",
  match: ["inhibítor\\w* SGLT2"],
  short: "Lieky, ktoré zabránia obličke vrátiť glukózu do krvi; podávajú sa pri diabete 2. typu, zlyhávaní srdca a chorobe obličiek.",
  body: ""
},
{
  id: "diabetes-2", title: "Diabetes mellitus 2. typu",
  match: ["diabet\\w* 2\\. typu"],
  short: "Cukrovka, pri ktorej tkanivá slabo odpovedajú na inzulín.",
  body: ""
},
{
  id: "digoxin", title: "Digoxín", kde: "06_membranovy_transport#sec-6-6",
  match: ["digoxín\\w*"],
  short: "Liek, ktorý brzdí sodíkovo-draslíkovú pumpu srdca, a tak zosilní sťah; predávkovanie vyvolá arytmie.",
  body: "<p class=\"chain\">pumpa brzdí → Na⁺ vnútri ↑ → výmenník vyvezie menej Ca²⁺ → <b>silnejší sťah</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Pri otrave stúpa draslík v krvi; nízky draslík zasa riziko otravy zvyšuje.</p>"
},
{
  id: "skupinova-translokacia", title: "Skupinová translokácia", kde: "06_membranovy_transport#sec-6-7",
  match: ["skupinov\\w* translokáci\\w*"],
  short: "Prenos, pri ktorom baktéria látku počas prechodu membránou chemicky zmení.",
  body: ""
},
{
  id: "fosfotransferazovy-system", title: "Fosfotransferázový systém", kde: "06_membranovy_transport#sec-6-7",
  match: ["fosfotransferázov\\w* systém\\w*"], csMatch: ["HPr"],
  short: "Sústava bakteriálnych enzýmov, ktorá fosfát z fosfoenolpyruvátu pripojí na cukor pri jeho prechode dnu.",
  body: "<p class=\"chain\">fosfoenolpyruvát → enzým I → HPr → enzým II → <b>cukor vojde ako fosfát</b></p>"
},
{
  id: "fosfoenolpyruvat", title: "Fosfoenolpyruvát", kde: "06_membranovy_transport#sec-6-7",
  match: ["fosfoenolpyruvát\\w*"],
  short: "Medziprodukt glykolýzy s fosfátom bohatým na energiu.",
  body: ""
},
{
  id: "cysticka-fibroza", title: "Cystická fibróza", kde: "06_membranovy_transport#sec-6-8",
  match: ["cystick\\w* fibróz\\w*"],
  short: "Autozómovo recesívna choroba génu CFTR: chýba funkčný chloridový kanál, sekréty sú husté a pot slaný.",
  body: "<p class=\"chain\">chybný CFTR → chlorid a voda nejdú von → hustý hlien → <b>infekcia a zápal pľúc, upchatý pankreas</b></p><ul><li><b>Dôkaz</b> — chlorid v pote ≥ 60 mmol/l, variant génu.</li><li><b>Liečba</b> — modulátory CFTR, tráviace enzýmy, starostlivosť o dýchacie cesty.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dvaja zdraví nosiči majú pri každom dieťati riziko 25 %.</p>"
},
{
  id: "cftr", title: "CFTR", kde: "06_membranovy_transport#sec-6-8",
  match: ["CFTR"],
  short: "Kanál pre chlorid a hydrogenuhličitan v epiteli; stavbou patrí medzi ABC prenášače, otvára ho fosforylácia a ATP.",
  body: ""
},
{
  id: "f508del", title: "F508del", kde: "06_membranovy_transport#sec-6-8",
  match: ["F508del"],
  short: "Najčastejší variant génu CFTR: chýba fenylalanín 508, bielkovina sa zle poskladá a na povrch sa nedostane.",
  body: ""
},
{
  id: "mekoniovy-ileus", title: "Mekóniový ileus", kde: "06_membranovy_transport#sec-6-8",
  match: ["mekóniov\\w* ileus\\w*"],
  short: "Upchatie čreva novorodenca hustou smolkou; často prvý prejav cystickej fibrózy.",
  body: ""
},
{
  id: "pseudomonas", title: "Pseudomonas aeruginosa", kde: "06_membranovy_transport#sec-6-8",
  match: ["Pseudomonas aeruginosa"],
  short: "Gramnegatívna baktéria, ktorá pri cystickej fibróze osídľuje dýchacie cesty.",
  body: ""
},
{
  id: "potny-test", title: "Potný test", kde: "06_membranovy_transport#sec-6-8",
  match: ["potn\\w* test\\w*"],
  short: "Meranie chloridu v pote: pod 30 mmol/l je cystická fibróza nepravdepodobná, 30–59 je neurčité pásmo, od 60 mmol/l je diagnóza potvrdená.",
  body: ""
},
{
  id: "trypsinogen", title: "Imunoreaktívny trypsinogén", kde: "06_membranovy_transport#sec-6-8",
  match: ["imunoreaktívn\\w* trypsinogén\\w*"],
  short: "Látka z pankreasu, ktorú novorodenecký skríning meria v kvapke krvi; zvýšená vzbudí podozrenie na cystickú fibrózu.",
  body: ""
},
{
  id: "modulatory-cftr", title: "Modulátory CFTR", kde: "06_membranovy_transport#sec-6-8",
  match: ["korektor\\w*", "potenciátor\\w*", "modulátor\\w* CFTR", "ivakaftor\\w*", "elexakaftor\\w*", "tezakaftor\\w*"],
  short: "Lieky, ktoré opravia prácu chybnej bielkoviny CFTR.",
  body: "<ul><li><b>Korektor</b> — tezakaftor, elexakaftor: pomôže bielkovine poskladať sa a dostať na povrch.</li><li><b>Potenciátor</b> — ivakaftor: otvorí kanál.</li></ul>"
},
{
  id: "palickovite-prsty", title: "Paličkovité prsty", kde: "06_membranovy_transport#sec-6-8",
  match: ["paličkovit\\w* prst\\w*"],
  short: "Rozšírené koncové články s vyklenutým nechtom; sprevádzajú dlhodobé choroby pľúc a niektoré choroby čreva.",
  body: ""
},
{
  id: "nosic", title: "Nosič", kde: "06_membranovy_transport#sec-6-8",
  match: ["nosič(?:om|mi|i)(?!\\w)"],
  short: "Zdravý človek s jednou chybnou kópiou génu recesívnej choroby (heterozygot); v genetike sa mu hovorí aj prenášač. Chybnú kópiu môže odovzdať deťom.",
  body: ""
},
{
  id: "fyzikalno-chemicka-difuzia", title: "Fyzikálno-chemická difúzia", kde: "06_membranovy_transport#sec-6-2",
  match: ["fyzikálno-chemick\\w* difúzi\\w*"],
  short: "Difúzia v neživom roztoku; skončí sa rovnováhou, v ktorej molekuly prechádzajú oboma smermi rovnako často.",
  body: ""
},
{
  id: "cortiho-organ", title: "Cortiho orgán a vláskové bunky", kde: "06_membranovy_transport#sec-6-5",
  match: ["Cortiho orgán\\w*", "vláskov\\w* bun\\w*"],
  short: "Vláskové bunky vnútorného ucha majú výbežky, ktorých ohnutie ťahom otvorí iónové kanály. V Cortiho orgáne ich ohýba zvuk, vo vestibulárnom aparáte pohyb hlavy.",
  body: ""
},
{
  id: "gja5", title: "GJA5 (konexín 40)", kde: "06_membranovy_transport#sec-6-5",
  match: ["konexín\\w* 40"], csMatch: ["GJA5"],
  short: "Gén bielkoviny medzerových spojov v predsieňach srdca; keď spoje neprepájajú bunky dobre, stúpa riziko fibrilácie predsiení.",
  body: ""
},
{
  id: "kotransport", title: "Kotransport", kde: "06_membranovy_transport#sec-6-6",
  match: ["kotransport\\w*"],
  short: "Spoločný prenos dvoch látok jedným prenášačom, pri ktorom tok prvej po gradiente poháňa druhú; zahŕňa symport aj antiport.",
  body: ""
},
{
  id: "inducibilna-bielkovina", title: "Inducibilná bielkovina", kde: "06_membranovy_transport#sec-6-6",
  match: ["inducibiln\\w*"],
  short: "Bielkovina (enzým alebo prenášač), ktorú bunka vyrába až na podnet, napríklad po kontakte s látkou, ktorú spracúva.",
  body: ""
},
{
  id: "glut2", title: "GLUT2", kde: "06_membranovy_transport#sec-6-6",
  match: ["GLUT2"],
  short: "Uniport, ktorým glukóza odchádza z bunky čreva do krvi po gradiente.",
  body: ""
},
{
  id: "atpazy-medi", title: "ATPázy medi", kde: "06_membranovy_transport#sec-6-4",
  match: ["ATPáz\\w* medi", "pump\\w* medi"],
  short: "Dve pumpy typu P, ATP7A a ATP7B: v Golgiho aparáte dodávajú meď bielkovinám a jej prebytok vynášajú z bunky.",
  body: "<ul><li><b>ATP7A</b> — gén na Xq21.1, najmä v čreve; porucha = Menkesova choroba.</li><li><b>ATP7B</b> — gén na 13q14.3, najmä v pečeni; porucha = Wilsonova choroba.</li></ul>"
},
{
  id: "wilsonova-choroba", title: "Wilsonova choroba", kde: "06_membranovy_transport#sec-6-4",
  match: ["Wilsonov\\w* chorob\\w*", "hepatolentikulárn\\w* degeneráci\\w*"], csMatch: ["ATP7B"],
  short: "Autozómovo recesívna choroba génu ATP7B: pečeň nevylúči meď do žlče, meď sa hromadí v pečeni, mozgu a rohovke.",
  body: "<p class=\"chain\">chybná ATP7B → meď neodíde žlčou → poškodená pečeň → voľná meď v krvi → <b>bazálne gangliá, Kayserov–Fleischerov prstenec</b></p><ul><li><b>Dôkaz</b> — nízky ceruloplazmín, veľa medi v moči, meď v pečeni, dve chybné kópie ATP7B.</li><li><b>Liečba</b> — chelátory, zinok, pri zlyhaní pečene transplantácia.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Lieči sa celý život; súrodenec chorého má riziko 25 % a lieči sa už pred príznakmi.</p>"
},
{
  id: "menkes", title: "Menkesova choroba", kde: "06_membranovy_transport#sec-6-4",
  match: ["Menkesov\\w* chorob\\w*"], csMatch: ["ATP7A"],
  short: "Choroba XR génu ATP7A: meď z potravy neprejde z bunky čreva do krvi, mozgu a enzýmom s meďou chýba; chlapec má riedke skrútené vlasy, neprospieva a jeho nervový systém upadá.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Meď sa podáva podkožne, okolo čreva; najviac pomôže, keď sa začne do 28. dňa života.</p>"
},
{
  id: "ceruloplazmin", title: "Ceruloplazmín", kde: "06_membranovy_transport#sec-6-4",
  match: ["ceruloplazmín\\w*"],
  short: "Bielkovina krvnej plazmy, ktorá nesie väčšinu medi; meď do nej v hepatocyte vkladá ATP7B. Pri Wilsonovej chorobe je ho v sére málo.",
  body: ""
},
{
  id: "kayser-fleischer", title: "Kayserov–Fleischerov prstenec", kde: "06_membranovy_transport#sec-6-4",
  match: ["Kayserov\\w*[–-]Fleischerov\\w* prsten\\w*"],
  short: "Zelenohnedý prstenec medi na okraji rohovky pri Wilsonovej chorobe; vidno ho pod štrbinovou lampou.",
  body: ""
},
{
  id: "chelator", title: "Chelátor", kde: "06_membranovy_transport#sec-6-4",
  match: ["chelátor\\w*"],
  short: "Liek, ktorý pevne naviaže kov a vyvedie ho z tela; pri Wilsonovej chorobe D-penicilamín a trientín viažu meď.",
  body: ""
},
{
  id: "pili-torti", title: "Pili torti", kde: "06_membranovy_transport#sec-6-4",
  match: ["pili torti"],
  short: "Vlas, ktorý je v nepravidelných odstupoch sploštený a stočený o 180° okolo svojej osi; typický nález pri Menkesovej chorobe pod svetelným mikroskopom.",
  body: ""
},
{
  id: "mrp1", title: "MRP1", kde: "06_membranovy_transport#sec-6-4",
  match: ["MRP1"], csMatch: ["ABCC1"],
  short: "Multidrug resistance-associated protein 1 (gén ABCC1), ABC prenášač príbuzný P-glykoproteínu; vyháňa liečivá z bunky a prispieva k mnohopočetnej liekovej rezistencii.",
  body: ""
}
);
