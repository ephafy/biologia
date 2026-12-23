/* Glosár — kap. 55 Editovanie genómu: CRISPR/Cas9; fakty z pracovne/55_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "editovanie-genomu", title: "Editovanie genómu", kde: "55_crispr#sec-55-1",
  match: ["editovani\\w* genómu", "editor\\w* genómu"],
  short: "Cielená zmena sekvencie DNA živej bunky na zvolenom mieste; zmena sa pri delení kopíruje do dcérskych buniek.",
  body: "<p class=\"chain\">adresa nájde miesto → efektor urobí zásah → bunka zásah dokončí (oprava, prepis) → zmena sekvencie</p><p class=\"why\"><b>Prečo to je dôležité.</b> Zmena DNA pretrvá, kým umlčanie RNA účinkuje len dovtedy, kým pôsobí liek.</p>"
},
{
  id: "adresa-efektor", title: "Adresa a efektor editora", kde: "55_crispr#sec-55-1",
  match: ["adres\\w* a efektor\\w*", "\\badres[ayeu]\\b"],
  short: "Každý editor má časť, ktorá miesto nájde (adresa: bielkovina alebo vodiaca RNA), a časť, ktorá tam niečo urobí (efektor).",
  body: ""
},
{
  id: "zfn", title: "ZFN", kde: "55_crispr#sub-55-2-1",
  match: ["nukleáz\\w* so zinkovými prstami", "zinc finger nuclease\\w*"], csMatch: ["ZFN"],
  short: "Nukleáza so zinkovými prstami: rad navrhnutých zinkových prstov (každý rozpozná tri páry báz) spojený s nukleázovou doménou FokI.",
  body: "<p class=\"chain\">navrhnutý rad zinkových prstov → viaže cieľ → FokI v páre → zlom oboch vlákien</p><p class=\"why\"><b>Prečo to je dôležité.</b> Pre každý nový cieľ treba navrhnúť novú bielkovinu.</p>"
},
{
  id: "talen", title: "TALEN", kde: "55_crispr#sub-55-2-1",
  match: [], csMatch: ["TALEN\\w*", "TALE"],
  short: "Nukleáza z väzbovej domény bakteriálnych bielkovín TALE a nukleázy FokI; pre každý cieľ sa navrhuje dvojica.",
  body: "<ul><li><b>Blok</b> — ≈ 33–34 aminokyselín.</li><li><b>RVD</b> — dve premenlivé aminokyseliny bloku určia jeden pár báz.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zlom vznikne tam, kde sa stretnú FokI oboch nukleáz.</p>"
},
{
  id: "foki", title: "FokI", kde: "55_crispr#sub-55-2-1",
  match: [], csMatch: ["FokI"],
  short: "Nukleázová doména, ktorá sama sekvenciu nerozlišuje a štiepi len ako dimér; adresu jej dáva väzbová doména ZFN alebo TALEN.",
  body: ""
},
{
  id: "rvd", title: "RVD", kde: "55_crispr#sub-55-2-1",
  match: ["premenliv\\w* aminokyselin\\w*"], csMatch: ["RVD"],
  short: "Dve premenlivé aminokyseliny bloku TALE, ktoré určia, ktorý pár báz blok rozpozná: NI číta A, HD C, NN G a NG T.",
  body: ""
},
{
  id: "crispr-system", title: "CRISPR", kde: "55_crispr#sub-55-2-2",
  match: [], csMatch: ["CRISPR"],
  short: "Rad opakovaní v genóme baktérií, medzi ktorými sú spacery z DNA bakteriofágov; základ obrany baktérie pred ďalšou infekciou.",
  body: "<p class=\"chain\">spacer z DNA fága → prepis na crRNA → navedie Cas9 → pri ďalšej infekcii strih DNA fága</p><p class=\"why\"><b>Prečo to je dôležité.</b> Z obrany baktérií sa stal nástroj, pri ktorom stačí vymeniť RNA.</p>"
},
{
  id: "spacer", title: "Spacer", kde: "55_crispr#sub-55-2-2",
  match: ["spacer\\w*"],
  short: "Úsek DNA bakteriofága včlenený medzi opakovania lokusu CRISPR; podľa neho sa baktéria bráni rovnakému fágu.",
  body: ""
},
{
  id: "crrna", title: "crRNA", kde: "55_crispr#sub-55-2-2",
  match: ["crRNA"], csMatch: ["crRNA"],
  short: "RNA prepísaná zo spacera; spárovaná s tracrRNA navedie Cas9 na DNA zhodnú so spacerom. Cas13 vedie vlastná crRNA k RNA.",
  body: ""
},
{
  id: "tracrrna", title: "tracrRNA", kde: "55_crispr#sub-55-2-2",
  match: [], csMatch: ["tracrRNA"],
  short: "RNA, ktorá sa spáruje s crRNA a spolu s ňou vedie Cas9.",
  body: ""
},
{
  id: "cas9", title: "Cas9", kde: "55_crispr#sub-55-2-2",
  match: [], csMatch: ["Cas9", "SpCas9"],
  short: "Nukleáza systému CRISPR, ktorú vodiaca RNA navedie na DNA vedľa PAM; doména HNH a doména RuvC prestrihnú vlákna.",
  body: "<p class=\"chain\">sgRNA sa spáruje s cieľom vedľa PAM → HNH a RuvC strihnú → tupý zlom 3 nt pred PAM</p><p class=\"why\"><b>Prečo to je dôležité.</b> Programovateľná endonukleáza: nový cieľ znamená novú RNA, nie novú bielkovinu.</p>"
},
{
  id: "sgrna", title: "sgRNA", kde: "55_crispr#sub-55-2-2",
  match: ["single guide RNA"], csMatch: ["sgRNA"],
  short: "Jedna vodiaca RNA, ktorá od roku 2012 nahrádza spojenú dvojicu crRNA a tracrRNA; ≈ 20 nukleotidov určuje cieľ.",
  body: ""
},
{
  id: "pam", title: "PAM", kde: "55_crispr#sub-55-2-2",
  match: ["protospacer adjacent motif"], csMatch: ["PAM"],
  short: "Krátky motív vedľa cieľa, bez ktorého Cas9 nestrihne; pre Cas9 zo Streptococcus pyogenes je to NGG, iné Cas9 majú iný motív.",
  body: ""
},
{
  id: "hnh-ruvc", title: "HNH a RuvC", kde: "55_crispr#sub-55-2-2",
  match: [], csMatch: ["HNH", "RuvC"],
  short: "Dve nukleázové domény Cas9: HNH štiepi vlákno spárované s RNA, RuvC druhé vlákno.",
  body: ""
},
{
  id: "nikaza-cas9", title: "Nikáza Cas9 (nCas9)", kde: "55_crispr#sub-55-2-2",
  match: ["nikáz\\w*"], csMatch: ["nCas9"],
  short: "Cas9 s jednou vypnutou doménou (D10A alebo H840A), ktorá nareže len jedno vlákno.",
  body: "<ul><li><b>D10A</b> — vypnutá RuvC, zostane HNH.</li><li><b>H840A</b> — vypnutá HNH, zostane RuvC.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dvojica nikáz zníži necielené strihy; jedna nikáza je základom base a prime editora.</p>"
},
{
  id: "dcas9", title: "dCas9", kde: "55_crispr#sub-55-2-2",
  match: [], csMatch: ["dCas9"],
  short: "Cas9 s vypnutými oboma doménami; vodiaca RNA ju privedie na cieľ, ale DNA nestrihne.",
  body: ""
},
{
  id: "indel", title: "Indel", kde: "55_crispr#sec-55-3",
  match: ["indel\\w*"],
  short: "Chýbajúci alebo navyše vložený úsek v spoji, ktorý po oprave zlomu cez NHEJ často ostane.",
  body: "<p class=\"chain\">zlom → NHEJ → indel → dĺžka nie je násobkom troch → posun rámca → predčasný stop</p><p class=\"why\"><b>Prečo to je dôležité.</b> Základ knock-outu.</p>"
},
{
  id: "knock-out", title: "Knock-out", kde: "55_crispr#sec-55-3",
  match: ["knock-out\\w*"],
  short: "Vyradenie génu alebo zosilňovača; Cas9 urobí zlom a chybový spoj NHEJ nesie indel, ktorý posunie rámec.",
  body: ""
},
{
  id: "knock-in", title: "Knock-in", kde: "55_crispr#sec-55-3",
  match: ["knock-in\\w*"],
  short: "Vloženie alebo náhrada sekvencie; k zlomu treba donorovú DNA, podľa ktorej bunka zlom opraví.",
  body: ""
},
{
  id: "donorova-dna", title: "Donorová DNA", kde: "55_crispr#sec-55-3",
  match: ["donorov\\w* DNA"],
  short: "Predloha s homologickými ramenami, podľa ktorej bunka opraví zlom cez HDR; nesie požadovanú zmenu a často aj zmenu, ktorá zabráni opätovnému strihu.",
  body: ""
},
{
  id: "hdr", title: "HDR", kde: "55_crispr#sec-55-3",
  match: ["homology-directed repair"], csMatch: ["HDR"],
  short: "Oprava zlomu podľa donorovej DNA; beží len v S a G2 a prehráva s NHEJ, preto presných úprav je oveľa menej než indelov.",
  body: ""
},
{
  id: "rnp", title: "RNP", kde: "55_crispr#sec-55-7",
  match: ["ribonukleoproteín\\w*"], csMatch: ["RNP"],
  short: "Hotový komplex Cas9 so sgRNA vnesený do bunky ako bielkovina; strihne hneď a rýchlo sa rozloží, takže menej pôsobí mimo cieľa.",
  body: ""
},
{
  id: "crispri", title: "CRISPRi", kde: "55_crispr#sec-55-4",
  match: ["CRISPR interference"], csMatch: ["CRISPRi"],
  short: "Utlmenie génu cez dCas9: v baktérii zavadzia prepisu, v ľudských bunkách nesie represor KRAB; vratné a bez zmeny DNA.",
  body: ""
},
{
  id: "crispra", title: "CRISPRa", kde: "55_crispr#sec-55-4",
  match: ["CRISPR activation"], csMatch: ["CRISPRa"],
  short: "Zapnutie génu cez dCas9 s aktivačnou doménou, ktorá privolá aparát prepisu.",
  body: ""
},
{
  id: "krab", title: "KRAB", kde: "55_crispr#sec-55-4",
  match: [], csMatch: ["KRAB"],
  short: "Represorová doména, ktorú nesie dCas9 v ľudských bunkách; gén umlčí spoľahlivejšie než samotná väzba.",
  body: ""
},
{
  id: "vp64", title: "VP64", kde: "55_crispr#sec-55-4",
  match: [], csMatch: ["VP64"],
  short: "Aktivačná doména pripojená k dCas9 pri CRISPRa.",
  body: ""
},
{
  id: "tet1", title: "TET1", kde: "55_crispr#sec-55-4",
  match: [], csMatch: ["TET1"],
  short: "Enzým, ktorého katalytická časť pripojená k dCas9 odstráni metyl z DNA na zvolenom mieste.",
  body: ""
},
{
  id: "p300", title: "p300", kde: "55_crispr#sec-55-4",
  match: [], csMatch: ["p300"],
  short: "Acetyltransferáza, ktorá pripojená k dCas9 acetyluje H3K27 a podporí prepis.",
  body: ""
},
{
  id: "epigenomove-editovanie", title: "Epigenómové editovanie", kde: "55_crispr#sec-55-4",
  match: ["epigenóm\\w* editovani\\w*"],
  short: "Zmena značiek chromatínu cez dCas9 s enzýmom; sekvencia DNA ostane nezmenená a metylácia môže pretrvať aj po odchode dCas9.",
  body: ""
},
{
  id: "base-editor", title: "Base editor", kde: "55_crispr#sec-55-5",
  match: ["base edit\\w*", "base editing\\w*"],
  short: "Cas9 bez dvojvláknového zlomu s deaminázou, ktorá zmení bázu v krátkom okne cieľa; nepotrebuje donorovú DNA.",
  body: "<ul><li><b>CBE</b> — C•G → T•A.</li><li><b>ABE</b> — A•T → G•C.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bez zlomu je menej indelov a translokácií.</p>"
},
{
  id: "cbe", title: "CBE", kde: "55_crispr#sec-55-5",
  match: ["cytozínov\\w* base editor\\w*"], csMatch: ["CBE"],
  short: "Cytozínový base editor: deamináza zmení C na U, replikácia z páru C•G urobí T•A.",
  body: ""
},
{
  id: "abe", title: "ABE", kde: "55_crispr#sec-55-5",
  match: ["adenínov\\w* base editor\\w*"], csMatch: ["ABE"],
  short: "Adenínový base editor: A zmení na inozín, ktorý polymeráza číta ako G, takže z A•T je G•C.",
  body: ""
},
{
  id: "ugi", title: "UGI", kde: "55_crispr#sec-55-5",
  match: ["inhibítor\\w* uracil-DNA-glykozylázy"], csMatch: ["UGI"],
  short: "Inhibítor uracil-DNA-glykozylázy v cytozínovom base editore; bráni vyrezaniu uracilu a tak zachová zmenu.",
  body: ""
},
{
  id: "bystander", title: "Bystander", kde: "55_crispr#sec-55-5",
  match: ["bystander\\w*"],
  short: "Zmena susednej bázy v okne editora, nielen cieľovej.",
  body: ""
},
{
  id: "prime-editor", title: "Prime editor", kde: "55_crispr#sec-55-5",
  match: ["prime edit\\w*", "prime editing\\w*"],
  short: "Nikáza spojená s reverznou transkriptázou, ktorá podľa pegRNA prepíše zmenu do nareznutého vlákna; zvládne všetky zámeny a malé inzercie či delécie bez zlomu.",
  body: ""
},
{
  id: "pegrna", title: "pegRNA", kde: "55_crispr#sec-55-5",
  match: ["prime editing guide RNA"], csMatch: ["pegRNA"],
  short: "Vodiaca RNA prime editora: nesie adresu, väzbové miesto primera (PBS) a šablónu so zmenou (RTT).",
  body: ""
},
{
  id: "pbs-rtt", title: "PBS a RTT", kde: "55_crispr#sec-55-5",
  match: [], csMatch: ["PBS", "RTT"],
  short: "Dve časti pegRNA: PBS je väzbové miesto primera, RTT šablóna, z ktorej reverzná transkriptáza prepíše zmenu.",
  body: ""
},
{
  id: "cas13", title: "Cas13", kde: "55_crispr#sec-55-6",
  match: [], csMatch: ["Cas13", "dCas13"],
  short: "Nukleáza CRISPR, ktorú crRNA navedie na jednovláknovú RNA; zníži jej množstvo a po rozpoznaní cieľa štiepi aj okolité RNA.",
  body: "<ul><li><b>Knockdown</b> — aj lncRNA a vírusová RNA.</li><li><b>dCas13 + ADAR2</b> — adenozín na inozín.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Genóm ostane bez zmeny, účinok trvá, kým nástroj pôsobí.</p>"
},
{
  id: "kolateralne-strihanie", title: "Kolaterálne štiepenie", kde: "55_crispr#sec-55-6",
  match: ["kolaterálne štiepeni\\w*"],
  short: "Štiepenie okolitých RNA po rozpoznaní cieľa Cas13; v ľudských bunkách hrozí toxicitou, v diagnostike zosilní signál.",
  body: ""
},
{
  id: "knockdown", title: "Knockdown", kde: "55_crispr#sec-55-6",
  match: ["knockdown\\w*"],
  short: "Zníženie množstva RNA bez zmeny DNA.",
  body: ""
},
{
  id: "off-target", title: "Off-target", kde: "55_crispr#sec-55-7",
  match: ["off-target\\w*", "necielen\\w* (?:aktivit|zásah|strih)\\w*"],
  short: "Zásah editora na podobnom mieste, kde sa vodiaca RNA zhoduje len čiastočne, lebo SpCas9 znesie nepárové bázy.",
  body: "<ul><li><b>Presnejší enzým</b> — eSpCas9, SpCas9-HF1.</li><li><b>Párové nikázy</b> — zlom len pri dvoch spárovaných sgRNA.</li><li><b>Krátke pôsobenie</b> — RNP, nanoblades.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Čím dlhšie nukleáza v bunke pôsobí, tým viac príležitostí má.</p>"
},
{
  id: "parove-nikazy", title: "Párové nikázy", kde: "55_crispr#sec-55-7",
  match: ["párov\\w* nikáz\\w*"],
  short: "Dve nikázy na protiľahlých vláknach blízko seba; osamotený zárez sa opraví verne, zlom vznikne len pri spárovaní oboch sgRNA.",
  body: ""
},
{
  id: "nanoblades", title: "Nanoblades", kde: "55_crispr#sec-55-7",
  match: ["nanoblade\\w*"],
  short: "Častice podobné vírusu myšej leukémie s komplexom Cas9 a vodiacej RNA; dopravia ho aj do krvotvorných kmeňových buniek.",
  body: ""
},
{
  id: "guide-seq", title: "GUIDE-seq", kde: "55_crispr#sec-55-7",
  match: [], csMatch: ["GUIDE-seq"],
  short: "Metóda, pri ktorej sa krátke dvojvláknové oligonukleotidy zachytia v každom zlome a sekvenovanie ich okolia ukáže, kde všade nukleáza strihla.",
  body: ""
},
{
  id: "zarodocna-uprava", title: "Zárodočná úprava", kde: "55_crispr#sec-55-3",
  match: ["zárodočn\\w* (?:línia|línii|línie|úprav\\w*)"],
  short: "Zmena v embryu prejde aj do pohlavných buniek a na potomkov; schválená liečba upravuje len somatické bunky.",
  body: ""
}
);
