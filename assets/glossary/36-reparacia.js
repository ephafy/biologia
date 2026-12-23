/* Glosár — kap. 36 Reparácia DNA a jej poruchy; fakty z pracovne/36_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "reparacia", title: "Reparácia DNA", kde: "36_reparacia#sec-36-1",
  match: ["reparáci\\w*", "DNA repair"],
  short: "Súbor dejov, ktorými bunka odstráni poškodenie DNA skôr, než ho replikácia zmení na mutáciu; správnu sekvenciu berie z predlohy.",
  body: "<p class=\"chain\">lézia v jednom vlákne → oprava podľa druhého → pôvodná sekvencia</p>"
},
{
  id: "predloha-opravy", title: "Predloha opravy", kde: "36_reparacia#sec-36-1",
  match: ["predloh\\w*"],
  short: "Neporušený úsek, podľa ktorého oprava dopíše správnu sekvenciu: druhé vlákno, staré vlákno alebo sesterská chromatída; NHEJ predlohu nemá.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Predloha rozhoduje, ktorá dráha sa použije a či oprava ostane bez chyby.</p>"
},
{
  id: "priama-reparacia", title: "Priama reparácia", kde: "36_reparacia#sec-36-2",
  match: ["priam\\w* (?:reparáci|oprav)\\w*"],
  short: "Enzým zruší chybnú chemickú väzbu priamo na mieste; nič sa nevystrihuje ani nedopisuje a kostra DNA ostane celá.",
  body: ""
},
{
  id: "fotolyaza", title: "Fotolyáza (fotoreaktivácia)", kde: "36_reparacia#sec-36-2",
  match: ["fotolyáz\\w*"],
  short: "Enzým, ktorý energiou viditeľného svetla rozštiepi väzby cyklobutánového diméru; majú ho mnohé baktérie, človek nie.",
  body: "<p class=\"chain\">dimér → fotolyáza + viditeľné svetlo → rozštiepené väzby → pôvodné pyrimidíny</p>"
},
{
  id: "excizna-reparacia", title: "Excízna reparácia", kde: "36_reparacia#sec-36-3",
  match: ["excíz\\w*", "excízn\\w* reparáci\\w*"],
  short: "Poškodený úsek sa z jedného vlákna vystrihne a polymeráza ho dopíše podľa druhého, neporušeného vlákna; ligáza vlákno zalepí.",
  body: "<p class=\"chain\">rozpoznať → vystrihnúť → dopísať podľa druhého vlákna → zalepiť ligázou</p>"
},
{
  id: "ber", title: "Excízia bázy (BER)", kde: "36_reparacia#sub-36-3-1",
  match: ["excíz\\w* báz\\w*"], csMatch: ["BER"],
  short: "Oprava drobnej zmeny jednej bázy, ktorá dvojzávitnicu nedeformuje; začína glykozylázou, vystrihne sa jediný nukleotid.",
  body: ""
},
{
  id: "dna-glykozylaza", title: "DNA-glykozyláza", kde: "36_reparacia#sub-36-3-1",
  match: ["(?:DNA-)?glykozyláz\\w*"],
  short: "Enzým, ktorý vyklopí zmenenú bázu a odštiepi ju od cukru, čím vznikne AP miesto; každá glykozyláza pozná jeden druh zmeny.",
  body: ""
},
{
  id: "ung", title: "Uracil-DNA-glykozyláza (UNG)", kde: "36_reparacia#sub-36-3-1",
  match: ["uracil-DNA-glykozyláz\\w*"], csMatch: ["UNG"],
  short: "Glykozyláza, ktorá odstráni uracil z DNA, napríklad ten, čo vznikol deamináciou cytozínu.",
  body: ""
},
{
  id: "ap-miesto", title: "AP miesto", kde: "36_reparacia#sub-36-3-1",
  match: ["AP miest\\w*"],
  short: "Miesto, kde ostala deoxyribóza bez bázy; vzniká po odštiepení bázy glykozylázou aj po samovoľnej strate purínu (depurinácii).",
  body: ""
},
{
  id: "ap-endonukleaza", title: "AP endonukleáza (APE1)", kde: "36_reparacia#sub-36-3-1",
  match: ["AP endonukleáz\\w*"], csMatch: ["APE1"],
  short: "Enzým, ktorý prestrihne kostru DNA na 5′ strane AP miesta; u človeka APE1.",
  body: ""
},
{
  id: "xrcc1", title: "XRCC1", kde: "36_reparacia#sub-36-3-1",
  match: [], csMatch: ["XRCC1"],
  short: "Pomocná (lešenová) bielkovina, s ktorou ligáza IIIα zalepí vlákno pri oprave bázy.",
  body: ""
},
{
  id: "ner", title: "Excízia nukleotidov (NER)", kde: "36_reparacia#sub-36-3-2",
  match: ["excíz\\w* nukleotid\\w*"], csMatch: ["NER"],
  short: "Oprava, ktorá nečíta konkrétnu bázu, ale deformáciu dvojzávitnice; vystrihne úsek dlhý 24–32 nukleotidov a odstráni UV diméry aj objemné adukty.",
  body: ""
},
{
  id: "gg-tc-ner", title: "Globálna a na prepis viazaná oprava (GG-NER, TC-NER)", kde: "36_reparacia#sub-36-3-2",
  match: ["globáln\\w* opra\\w*", "opra\\w* viazan\\w* na prepis"], csMatch: ["GG-NER", "TC-NER"],
  short: "Dva spôsoby, ako sa nájde lézia pre NER: GG-NER prehľadáva celý genóm (XPC), TC-NER sa spustí, keď na léziu narazí a zastane RNA-polymeráza.",
  body: "<ul><li><b>GG-NER</b> — celý genóm; dimér najprv rozpozná DDB2.</li><li><b>TC-NER</b> — prednostne templátové vlákno prepisovaných génov; porucha dáva Cockayneov syndróm.</li></ul>"
},
{
  id: "xp-bielkoviny", title: "Bielkoviny NER: XPA, XPC, XPF, XPG, DDB2", kde: "36_reparacia#sub-36-3-2",
  match: [], csMatch: ["XPA", "XPC", "XPD", "XPF(?:–ERCC1)?", "XPG", "DDB2", "ERCC1"],
  short: "Bielkoviny excízie nukleotidov pomenované podľa xeroderma pigmentosum: XPC hľadá léziu v celom genóme (dimér najprv DDB2), XPF strihne na 5′ a XPG na 3′ strane lézie.",
  body: ""
},
{
  id: "cockayne", title: "Cockayneov syndróm", kde: "36_reparacia#sub-36-3-2",
  match: ["Cockayne\\w*"],
  short: "Porucha opravy viazanej na prepis (bielkoviny CSA a CSB, gény ERCC8 a ERCC6); globálna oprava zostáva.",
  body: ""
},
{
  id: "mmr", title: "Oprava chybného párovania (MMR)", kde: "36_reparacia#sec-36-4",
  match: ["oprav\\w* chybného párovania", "mismatch"], csMatch: ["MMR"],
  short: "Samostatná dráha, ktorá po replikácii spozná nové vlákno, vystrihne jeho úsek s chybným párom a dopíše ho podľa starého vlákna.",
  body: "<p class=\"chain\">MutS nájde chybný pár → zárez v novom vlákne → vystrihnutie → polymeráza dopíše → ligáza zalepí</p>"
},
{
  id: "muts-mutl", title: "MutS, MutL, MutH (MutSα, MutSβ, MutLα)", kde: "36_reparacia#sec-36-4",
  match: [], csMatch: ["MutS[αβ]?", "MutL[α]?", "MutH"],
  short: "MutS nájde chybný pár (u človeka MutSα = MSH2–MSH6, MutSβ = MSH2–MSH3); nové vlákno zareže MutH pri nemetylovanom GATC u *E. coli* a MutLα (MLH1–PMS2) u človeka.",
  body: ""
},
{
  id: "gatc-dam", title: "GATC a Dam metyláza", kde: "36_reparacia#sec-36-4",
  match: [], csMatch: ["GATC", "Dam"],
  short: "GATC je štvorica nukleotidov, ktorú *E. coli* metyluje metyláza Dam s oneskorením; nemetylované GATC preto prezradí nové vlákno.",
  body: ""
},
{
  id: "exo1", title: "EXO1", kde: "36_reparacia#sec-36-4",
  match: [], csMatch: ["EXO1"],
  short: "Exonukleáza, ktorá pri MMR od zárezu v smere 5′→3′ odstráni úsek nového vlákna s chybou.",
  body: ""
},
{
  id: "gen-mmr", title: "Gény MMR: MLH1, MSH2, MSH6, PMS2", kde: "36_reparacia#sub-36-8-1",
  match: [], csMatch: ["MLH1", "MSH2", "MSH3", "MSH6", "PMS2"],
  short: "Gény bielkovín MutSα, MutSβ a MutLα; zárodočná zmena jedného z nich (alebo delécia konca *EPCAM*, ktorá umlčí *MSH2*) spôsobuje Lynchov syndróm.",
  body: ""
},
{
  id: "epcam", title: "EPCAM", kde: "36_reparacia#sub-36-8-1",
  match: [], csMatch: ["EPCAM"],
  short: "Gén susediaci s *MSH2*; delécia jeho 3′ konca umlčí *MSH2*, hoci sám nie je opravný.",
  body: ""
},
{
  id: "mutatorove-geny", title: "Mutátorové gény", kde: "36_reparacia#sec-36-4",
  match: ["mutátorov\\w* gén\\w*"],
  short: "Neformálne meno pre gény MMR, lebo ich strata zrýchli vznik mutácií; termín v prameňoch kapitoly doslovne nie je, doložený je dôsledok – dedičný sklon k nádorom.",
  body: ""
},
{
  id: "zlom-oboch-vlakien", title: "Zlom oboch vlákien", kde: "36_reparacia#sec-36-5",
  match: ["zlo\\w* oboch vlákien", "dvojvláknov\\w* zlo\\w*"],
  short: "Prerušenie kostry oboch vlákien: komplementárne vlákno chýba, preto sa oprava riadi fázou cyklu – NHEJ zlepí konce, HR skopíruje sesterskú chromatídu.",
  body: ""
},
{
  id: "mrn", title: "Komplex MRN", kde: "36_reparacia#sub-36-5-1",
  match: ["komplex\\w* MRN"], csMatch: ["MRN", "MRE11", "RAD50", "NBS1"],
  short: "Komplex MRE11–RAD50–NBS1, ktorý zachytí konce zlomu a privolá kinázu ATM.",
  body: ""
},
{
  id: "nhej", title: "Nehomologické spájanie koncov (NHEJ)", kde: "36_reparacia#sub-36-5-2",
  match: ["nehomologick\\w* spájani\\w* (?:koncov|konce|koncom)"], csMatch: ["NHEJ"],
  short: "Konce zlomu sa upravia a spoja bez predlohy; je rýchle, ale zvyčajne sa stratí jeden či viac nukleotidov. Prevláda v G1.",
  body: ""
},
{
  id: "ku-dnapk", title: "Ku70/80 a DNA-PKcs", kde: "36_reparacia#sub-36-5-2",
  match: [], csMatch: ["Ku70/80", "DNA-PKcs"],
  short: "Prstenec Ku70/80 sa navlečie na koniec zlomu a privolá kinázu DNA-PKcs; spolu začínajú NHEJ.",
  body: ""
},
{
  id: "ligaza-iv", title: "Ligáza IV s XRCC4", kde: "36_reparacia#sub-36-5-2",
  match: ["ligáz\\w* IV"], csMatch: ["XRCC4"],
  short: "Dvojica, ktorá pri NHEJ konce napokon spojí.",
  body: ""
},
{
  id: "rag", title: "RAG1/2", kde: "36_reparacia#sub-36-5-2",
  match: [], csMatch: ["RAG1/2", "RAG[12]"],
  short: "Enzýmy lymfocytov, ktoré zámerne urobia zlom DNA pri prestavbe génov protilátok a receptorov T-lymfocytov; zlom potom spojí NHEJ.",
  body: ""
},
{
  id: "hr", title: "Homologická rekombinácia (HR)", kde: "36_reparacia#sub-36-5-3",
  match: ["homologick\\w* rekombináci\\w*"], csMatch: ["HR"],
  short: "Oprava zlomu presným prepísaním sekvencie z neporušenej rovnakej dvojzávitnice, teda zo sesterskej chromatídy; beží v S a G2.",
  body: "<p class=\"chain\">resekcia 5′ koncov → 3′ jednovláknové konce → BRCA2 nasadí RAD51 → D-slučka → polymeráza dopíše podľa predlohy</p>"
},
{
  id: "hollidayova-struktura", title: "Hollidayova štruktúra", kde: "36_reparacia#sub-36-5-3",
  match: ["Hollidayov\\w* štruktúr\\w*", "Holliday junction\\w*"],
  short: "Prekrížený spoj štyroch vlákien medzi dvoma dvojzávitnicami, ktorý vzniká pri homologickej rekombinácii; komplex BLM–TOP3A–RMI1–RMI2 ich rozpletie bez výmeny úsekov, alebo ich nukleázy rozštiepia a úseky sa môžu vymeniť.",
  body: ""
},
{
  id: "rad51", title: "RAD51", kde: "36_reparacia#sub-36-5-3",
  match: [], csMatch: ["RAD51"],
  short: "Bielkovina, ktorá obalí jednovláknovú DNA a vsunie ju do homológnej dvojzávitnice.",
  body: ""
},
{
  id: "brca2", title: "BRCA2", kde: "36_reparacia#sub-36-5-3",
  match: [], csMatch: ["BRCA2"],
  short: "Bielkovina, ktorá nasadí RAD51 na jednovláknovú DNA; zárodočná zmena jednej alely dáva dedičný nádor prsníka a vaječníkov, zmena oboch FA.",
  body: ""
},
{
  id: "d-slucka", title: "D-slučka", kde: "36_reparacia#sub-36-5-3",
  match: ["D-slučk\\w*"],
  short: "Štruktúra po vniknutí jednovláknovej DNA do homológnej dvojzávitnice: vlákno sa spáruje s komplementárnym a druhé sa vytlačí.",
  body: ""
},
{
  id: "zosietovanie", title: "Zosieťovanie vlákien (ICL)", kde: "36_reparacia#sub-36-5-4",
  match: ["zosieťovani\\w* vlákien", "interstrand crosslink\\w*"], csMatch: ["ICL"],
  short: "Kovalentný most medzi oboma vláknami: vlákna sa nedajú rozdeliť, a tak stojí replikácia aj prepis. Opravuje ho dráha FA.",
  body: ""
},
{
  id: "deb-mmc", title: "Diepoxybután a mitomycín C (DEB, MMC)", kde: "36_reparacia#sub-36-5-4",
  match: ["diepoxybután\\w*"], csMatch: ["DEB", "MMC"],
  short: "Látky, ktoré vytvárajú zosieťovanie vlákien; bunky Fanconiho anémie na ne reagujú zlomami chromozómov, čo využíva test lámavosti.",
  body: ""
},
{
  id: "slx4", title: "SLX4 (FANCP)", kde: "36_reparacia#sub-36-5-4",
  match: [], csMatch: ["SLX4"],
  short: "Lešenová bielkovina dráhy FA, ktorá zorganizuje nukleázy; tie nastrihnú vlákno okolo zosieťovania a uvoľnia most z jedného vlákna.",
  body: ""
},
{
  id: "draha-fa", title: "Dráha FA (FANCD2–FANCI)", kde: "36_reparacia#sub-36-5-4",
  match: ["dráh\\w* FA", "monoubikvitináci\\w*"], csMatch: ["FANC[BDI]\\w*", "FANCD2–FANCI"],
  short: "Dráha, ktorá po zastavení vidlice zosieťovaním monoubikvitináciou FANCD2–FANCI privolá bielkoviny opravy a chráni vidlicu; opravu dokončí HR.",
  body: "<p class=\"chain\">ICL zastaví vidlicu → komplex FA → monoubikvitinácia FANCD2–FANCI → oprava ICL (HR) → replikácia pokračuje</p>"
},
{
  id: "translezna-synteza", title: "Translézna syntéza", kde: "36_reparacia#sec-36-6",
  match: ["translézn\\w* syntéz\\w*"],
  short: "Obídenie lézie polymerázou, ktorá vie čítať cez poškodenú bázu; léziu neodstráni, odloží ju na neskoršiu opravu.",
  body: ""
},
{
  id: "polymeraza-eta", title: "Polymeráza η (POLH)", kde: "36_reparacia#sec-36-6",
  match: ["polymeráz\\w* η"], csMatch: ["POLH"],
  short: "Polymeráza, ktorá číta cez cyklobutánový dimér a oproti diméru TT vloží správne bázy; keď chýba, nastúpia chybujúce polymerázy a vznikne variant XP.",
  body: ""
},
{
  id: "postreplikacna-reparacia", title: "Postreplikačná reparácia", kde: "36_reparacia#sec-36-6",
  match: ["postreplikačn\\w* reparáci\\w*"], csMatch: ["RecFOR"],
  short: "U *E. coli* replizóm léziu preskočí; jednovláknovú medzeru zaplní rekombinácia s nepoškodenou sesterskou molekulou (RecFOR, RecA). Lézia ostane, dcérska molekula je celá.",
  body: ""
},
{
  id: "reca", title: "RecA", kde: "36_reparacia#sec-36-6",
  match: [], csMatch: ["RecA"],
  short: "Bielkovina baktérie, ktorá sa viaže na jednovláknovú DNA; pri odpovedi SOS vyvolá rozštiepenie represora LexA, pri medzere rekombináciu s nepoškodenou molekulou.",
  body: ""
},
{
  id: "lexa", title: "LexA", kde: "36_reparacia#sec-36-6",
  match: [], csMatch: ["LexA"],
  short: "Represor génov SOS; kým sedí na SOS boxe, gén mlčí, a keď ho aktivovaný RecA prinúti rozštiepiť sa, všetky gény SOS sa uvoľnia naraz.",
  body: ""
},
{
  id: "sos-box", title: "SOS box a odpoveď SOS", kde: "36_reparacia#sec-36-6",
  match: ["SOS box\\w*", "odpove\\w* SOS", "SOS[- ]odpove\\w*", "gén\\w* SOS", "SOS(?= – LexA)", "SOS(?=\\))"], csMatch: ["SulA"],
  short: "SOS box je krátky motív v promótore každého génu SOS, na ktorý sa viaže LexA; odpoveď SOS zapne opravné bielkoviny, SulA a polymerázu V.",
  body: "<p class=\"chain\">nadbytok jednovláknovej DNA → RecA → LexA sa rozštiepi → SOS boxy uvoľnené → gény SOS</p>"
},
{
  id: "mutazom", title: "Mutazóm (polymeráza V)", kde: "36_reparacia#sec-36-6",
  match: ["mutazóm\\w*", "polymeráz\\w* V(?!\\w)"], csMatch: ["UmuD"],
  short: "Polymeráza V (UmuD′₂C) spolu s RecA; obchádza léziu a vnáša mutácie. Či je táto mutagenéza zmyslom odpovede SOS, alebo jej cenou, je sporné.",
  body: ""
},
{
  id: "chromozomova-nestabilita", title: "Chromozómová nestabilita", kde: "36_reparacia#sec-36-7",
  match: ["chromozómov\\w* nestabilit\\w*"],
  short: "Pribúdanie zlomov a prestavieb chromozómov v bunkách chorých s poruchou opravy; vedie k skorým nádorom.",
  body: ""
},
{
  id: "xp-skupiny", title: "Komplementačné skupiny XP", kde: "36_reparacia#sub-36-7-1",
  match: ["komplementačn\\w* skupin\\w*"], csMatch: ["XP-V", "ERCC[2-5]"],
  short: "Skupiny xeroderma pigmentosum podľa zmeneného génu: A *XPA* (9q22.33), B *ERCC3* (2q14.3), C *XPC* (3p25.1), D *ERCC2* (19q13.32), E *DDB2* (11p11.2), F *ERCC4* (16p13.12), G *ERCC5* (13q33.1); variant XP-V *POLH* (6p21.1).",
  body: ""
},
{
  id: "poikiloderma", title: "Poikiloderma", kde: "36_reparacia#sub-36-7-1",
  match: ["poikiloderm\\w*"],
  short: "Škvrnitá koža na osvetlených miestach: hyper- aj hypopigmentácia, stenčenie (atrofia) a rozšírené cievky (teleangiektázie).",
  body: ""
},
{
  id: "fanconi", title: "Fanconiho anémia (FA)", kde: "36_reparacia#sub-36-7-2",
  match: ["Fanconi\\w* anémi\\w*"], csMatch: ["FA"],
  short: "Porucha opravy zosieťovania vlákien s vrodenými vadami, zlyhaním kostnej drene a skorými nádormi; zmeny v 23 génoch: 21 recesívnych, X-viazaný *FANCB* alebo dominantný *RAD51*.",
  body: ""
},
{
  id: "zlyhanie-drene", title: "Zlyhanie kostnej drene", kde: "36_reparacia#sub-36-7-2",
  match: ["zlyhani\\w* kostnej drene"],
  short: "Dreň prestane tvoriť dosť krvných buniek; pri FA zvyčajne v prvom desaťročí, s pancytopéniou.",
  body: ""
},
{
  id: "cytopenie", title: "Pancytopénia, leukopénia, trombocytopénia", kde: "36_reparacia#sub-36-7-2",
  match: ["pancytopéni\\w*", "leukopéni\\w*", "trombocytopéni\\w*"],
  short: "Pokles buniek krvi: leukopénia = bielych krviniek, trombocytopénia = krvných doštičiek; pancytopénia = pokles všetkých radov (anémia + leukopénia + trombocytopénia).",
  body: ""
},
{
  id: "mds-aml", title: "MDS a AML", kde: "36_reparacia#sub-36-7-2",
  match: ["myelodysplastick\\w* syndróm\\w*", "akútn\\w* myeloidn\\w* leukémi\\w*"], csMatch: ["MDS", "AML"],
  short: "Myelodysplastický syndróm a akútna myeloidná leukémia – nádory krvotvorby, ktoré pri FA vzniknú do 40 rokov u 35 % chorých.",
  body: ""
},
{
  id: "cafe-au-lait", title: "Škvrny café-au-lait", kde: "36_reparacia#sub-36-7-2",
  match: ["café-au-lait"],
  short: "Svetlohnedé škvrny na koži; pri Fanconiho anémii patria k vrodeným znakom.",
  body: ""
},
{
  id: "test-lamavosti", title: "Test lámavosti chromozómov", kde: "36_reparacia#sub-36-7-2",
  match: ["test\\w* lámavosti"],
  short: "Lymfocyty sa kultivujú s DEB a MMC; bunky FA majú oveľa viac zlomov chromozómov a radiálnych útvarov. Potvrdí ho gén.",
  body: ""
},
{
  id: "mozockova-ataxia", title: "Mozočková ataxia", kde: "36_reparacia#sub-36-7-3",
  match: ["mozočkov\\w* ataxi\\w*"],
  short: "Porucha koordinácie pohybov z poškodenia mozočku; pri ataxii-teleangiektázii prvý príznak v detstve.",
  body: ""
},
{
  id: "teleangiektazie", title: "Okulokutánne teleangiektázie", kde: "36_reparacia#sub-36-7-3",
  match: ["(?:okulokutánn\\w* )?teleangiektázi\\w*"],
  short: "Rozšírené malé cievky na spojovke a koži; pri A-T pribúdajú až roky po začiatku choroby.",
  body: ""
},
{
  id: "afp", title: "α-fetoproteín (AFP)", kde: "36_reparacia#sub-36-7-3",
  match: ["α-fetoproteín\\w*"], csMatch: ["AFP"],
  short: "Bielkovina v sére; pri ataxii-teleangiektázii býva zvýšená a je jej najdôležitejším krvným ukazovateľom.",
  body: ""
},
{
  id: "louis-bar", title: "Louis-Barovej syndróm", kde: "36_reparacia#sub-36-7-3",
  match: ["Louis-Bar\\w*"],
  short: "Starší názov ataxie-teleangiektázie.",
  body: ""
},
{
  id: "bloom", title: "Bloomov syndróm", kde: "36_reparacia#sub-36-7-4",
  match: ["Bloom\\w*"],
  short: "Porucha helikázy BLM: spoje po homologickej rekombinácii sa rozštiepia s výmenou úsekov, preto si sesterské chromatídy vymieňajú úseky asi 10-krát častejšie; dieťa je malé, citlivé na slnko, s poruchami imunity a nádormi v mladom veku.",
  body: ""
},
{
  id: "blm", title: "BLM a RecQ", kde: "36_reparacia#sub-36-7-4",
  match: [], csMatch: ["BLM", "RecQ"],
  short: "BLM je helikáza z rodiny RecQ, ktorá rozvíja dvojzávitnicu a s TOP3A a RMI1–RMI2 rozpletá spoje po homologickej rekombinácii bez výmeny úsekov; pri jej strate vzniká Bloomov syndróm.",
  body: ""
},
{
  id: "sce", title: "Výmeny sesterských chromatíd", kde: "36_reparacia#sub-36-7-4",
  match: ["výmen\\w* sesterských chromatíd"],
  short: "Výmeny úsekov medzi sesterskými chromatídami; spočítajú sa v bunkách kultivovaných s BrdU a pri Bloomovom syndróme ich je asi 10-krát viac.",
  body: ""
},
{
  id: "rmi-top3a", title: "RMI1, RMI2, TOP3A", kde: "36_reparacia#sub-36-7-4",
  match: [], csMatch: ["RMI[12]", "TOP3A"],
  short: "Bielkoviny, s ktorými BLM rozpletá spoje po homologickej rekombinácii bez výmeny úsekov; porucha ich génov tiež zvýši počet výmen sesterských chromatíd, preto o diagnóze rozhoduje gén *BLM*.",
  body: ""
},
{
  id: "druhy-zasah", title: "Druhý zásah", kde: "36_reparacia#sec-36-8",
  match: ["druh\\w* zásah\\w*", "dva zásahy"],
  short: "Nádor vznikne v bunke, ktorá k zdedenej chybnej alele stratí aj druhú; zdedí sa teda sklon, nie nádor.",
  body: ""
},
{
  id: "slucka-mutatora", title: "Slučka mutátora", kde: "36_reparacia#sec-36-8",
  match: ["slučk\\w* mutátora"],
  short: "Bunka bez opravy mutuje rýchlejšie; zásah génov rastu urýchli delenie klonu a ďalšie chyby; bod zvratu je strata druhej alely.",
  body: "<p class=\"chain\">strata druhej alely → neopravené chyby → zásah génov rastu → klon sa delí rýchlejšie → ďalšie chyby ⟳</p>"
},
{
  id: "hboc", title: "Dedičný nádor prsníka a vaječníkov", kde: "36_reparacia#sub-36-8-2",
  match: ["dedičn\\w* nádor\\w* prsníka a vaječníkov"],
  short: "Autozómovo dominantný sklon po zárodočnej zmene *BRCA1* alebo *BRCA2*, ktorá oslabí HR; nosičom je asi jeden zo 100–200 ľudí.",
  body: ""
},
{
  id: "synteticka-letalita", title: "Syntetická letalita", kde: "36_reparacia#sub-36-8-2",
  match: ["syntetick\\w* letalit\\w*"],
  short: "Bunku zabije až výpadok dvoch opravných ciest naraz: PARP inhibítor zabije nádorovú bunku bez HR, zdravá bunka s jednou funkčnou alelou *BRCA* ho prežije.",
  body: ""
},
{
  id: "parp-inhibitor", title: "PARP inhibítor (olaparib)", kde: "36_reparacia#sub-36-8-2",
  match: ["PARP inhibítor\\w*", "olaparib\\w*"],
  short: "Liek, ktorý zablokuje opravu jednovláknových zlomov a uväzní PARP na DNA; pri replikácii vzniknú zlomy oboch vlákien. Používa sa pri nádoroch vaječníka, prsníka, pankreasu a prostaty.",
  body: ""
},
{
  id: "ihc", title: "Imunohistochémia (IHC)", kde: "36_reparacia#sub-36-8-1",
  match: ["imunohistochémi\\w*"], csMatch: ["IHC"],
  short: "Farbenie nádorového rezu protilátkami; pri Lynchovom syndróme ukáže stratu bielkovín MLH1, MSH2, MSH6 či PMS2.",
  body: ""
},
{
  id: "msi", title: "Mikrosatelitová nestabilita", kde: "36_reparacia#sub-36-8-1",
  match: ["mikrosatelitov\\w* nestabilit\\w*"], csMatch: ["MSI"],
  short: "Zmeny dĺžky mikrosatelitov v nádore, keď chýba oprava chybného párovania.",
  body: ""
},
{
  id: "lynch", title: "Lynchov syndróm", kde: "36_reparacia#sub-36-8-1",
  match: ["Lynch\\w*"],
  short: "Dedičná zárodočná mutácia niektorého génu opravy chybného párovania (MMR); jedna z príčin nádorov, ktorým táto oprava chýba.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nemetylovaný promótor MLH1 v nádore bez MLH1 vedie k hľadaniu tejto mutácie, dôležitej aj pre príbuzných.</p>"
},
{
  id: "mgmt", title: "MGMT", kde: "36_reparacia#sec-36-2",
  match: [], csMatch: ["MGMT"],
  short: "Gén enzýmu priamej reparácie, ktorý z polohy O6 guanínu odstráni alkyl (napríklad metyl); jeho metylovaný promótor v glioblastóme predpovedá lepšiu odpoveď na alkylačný liek.",
  body: ""
},
{
  id: "brca1", title: "BRCA1", kde: "36_reparacia#sub-36-8-2",
  match: [], csMatch: ["BRCA1", "BRCA"],
  short: "Supresorový gén homologickej rekombinácie; zárodočná zmena jednej alely podmieňuje dedičný nádor prsníka a vaječníkov a v sporadickom karcinóme prsníka býva umlčaný hypermetyláciou promótora.",
  body: ""
},
{
  id: "polymeraza-beta", title: "DNA-polymeráza β", kde: "36_reparacia#sub-36-3-1",
  match: ["polymeráz\\w* β"],
  short: "Polymeráza, ktorá jadrovú DNA nekopíruje, ale podieľa sa na jej oprave.",
  body: ""
},
{
  id: "xeroderma-pigmentosum", title: "Xeroderma pigmentosum", kde: "36_reparacia#sub-36-7-1",
  match: ["xeroderm\\w* pigmentos\\w*"],
  short: "Choroba s AR dedičnosťou, pri ktorej chýba bielkovina excízie nukleotidov (NER) alebo polymeráza η; UV diméry v koži ostávajú a menia sa na mutácie. V rodokmeni chorí súrodenci zdravých rodičov.",
  body: ""
}
);
