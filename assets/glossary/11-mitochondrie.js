/* Glosár — kap. 11 Mitochondrie a mitochondriálna dedičnosť; fakty z pracovne/11_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "mitochondria", title: "Mitochondria", kde: "11_mitochondrie#sec-11-1",
  match: ["mitochondri\\w*"],
  short: "Organela s dvoma membránami a vlastnou DNA, potomok baktérie; mení energiu živín na ATP.",
  body: "<ul><li><b>Vonkajšia membrána</b> — priepustná pre malé molekuly, má poríny.</li><li><b>Vnútorná membrána</b> — nepriepustná hrádza, na ktorej vzniká ATP.</li><li><b>Matrix</b> — vnútro s enzýmami, mtDNA a ribozómami.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Jej porucha sa dedí po matke, ak je chyba v mtDNA, a podľa Mendela, ak je v jadrovom géne.</p>"
},
{
  id: "endosymbioticka-teoria", title: "Endosymbiotická teória", kde: "11_mitochondrie#sec-11-2",
  match: ["endosymbiotick\\w* teóri\\w*", "endosymbióz\\w*"],
  short: "Mitochondria je potomok alfaproteobaktérie, ktorá začala žiť vnútri archeálnej bunky.",
  body: "<ul><li><b>Doklady</b> — kruhová DNA, ribozóm citlivý na antibiotiká, vznik len delením, obe membrány skôr bakteriálneho pôvodu.</li><li><b>Cena</b> — väčšina génov sa presunula do jadra.</li></ul>"
},
{
  id: "alfaproteobakteria", title: "Alfaproteobaktérie", kde: "11_mitochondrie#sec-11-2",
  match: ["alfaproteobaktéri\\w*"],
  short: "Skupina baktérií, z ktorej pochádza predok mitochondrií.",
  body: ""
},
{
  id: "semiautonomna-organela", title: "Semiautonómna organela", kde: "11_mitochondrie#sec-11-2",
  match: ["semiautonómn\\w*"],
  short: "Organela, ktorá má vlastnú DNA a sama ju prepisuje a prekladá, ale väčšinu bielkovín dostáva z cytosolu podľa jadrových génov.",
  body: ""
},
{
  id: "laktatova-acidoza", title: "Laktátová acidóza", kde: "11_mitochondrie#sec-11-2",
  match: ["laktátov\\w* acidóz\\w*"],
  short: "Nahromadenie kyseliny mliečnej v krvi, keď mitochondrie nestačia spracovať produkty glykolýzy.",
  body: "<ul><li>Je súčasťou syndrómu MELAS.</li><li>Zriedka vznikne po linezolide, ktorý brzdí mitochondriálny ribozóm.</li></ul>"
},
{
  id: "linezolid", title: "Linezolid", kde: "11_mitochondrie#sec-11-2",
  match: ["linezolid\\w*"],
  short: "Antibiotikum, ktoré blokuje bakteriálny ribozóm; brzdí aj preklad v mitochondrii, preto po ňom zriedka vznikne laktátová acidóza.",
  body: ""
},
{
  id: "mtdna", title: "Mitochondriálna DNA (mtDNA)", kde: "11_mitochondrie#sec-11-3",
  match: ["mitochondriáln\\w* DNA"], csMatch: ["mtDNA"],
  short: "Kruhová DNA mitochondrie: 16 569 párov báz a 37 génov, v bunke stovky až tisíce kópií.",
  body: "<ul><li><b>13 génov</b> — bielkoviny oxidačnej fosforylácie.</li><li><b>22 génov</b> — tRNA.</li><li><b>2 gény</b> — rRNA.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dedí sa len po matke a mutuje asi desaťkrát rýchlejšie než jadrová DNA.</p>"
},
{
  id: "tfam", title: "TFAM", kde: "11_mitochondrie#sec-11-3",
  match: [], csMatch: ["TFAM"],
  short: "Bielkovina, ktorá balí mtDNA do nukleoidu; mtDNA nemá históny.",
  body: ""
},
{
  id: "dna-polymeraza-gama", title: "DNA-polymeráza γ a gén POLG", kde: "11_mitochondrie#sec-11-3",
  match: ["DNA-polymeráz\\w* γ", "polymeráz\\w* γ"], csMatch: ["POLG"],
  short: "Enzým, ktorý kopíruje mtDNA; jeho katalytickú časť určuje jadrový gén <i>POLG</i>.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri variantoch <i>POLG</i> môže valproát spustiť zlyhanie pečene.</p>"
},
{
  id: "presekvencia", title: "Presekvencia", kde: "11_mitochondrie#sec-11-3",
  match: ["presekvenci\\w*"],
  short: "Kladne nabitý začiatok bielkoviny (asi 20–60 aminokyselín), ktorý ju pošle do mitochondrie a po dovoze sa odstrihne.",
  body: ""
},
{
  id: "tom-tim", title: "TOM a TIM23", kde: "11_mitochondrie#sec-11-3",
  match: [], csMatch: ["TOM", "TIM23"],
  short: "Prechodové komplexy pre bielkoviny mitochondrie: TOM vo vonkajšej, TIM23 vo vnútornej membráne.",
  body: "<p class=\"chain\">presekvencia → receptor TOM → TOM podá reťazec TIM23 → motor Hsp70 → <b>Hsp60 bielkovinu zloží</b></p>"
},
{
  id: "kardiolipin", title: "Kardiolipín", kde: "11_mitochondrie#sec-11-4",
  match: ["kardiolipín\\w*"],
  short: "Fosfolipid so štyrmi mastnými kyselinami vo vnútornej membráne mitochondrie; pomáha jej neprepúšťať ióny. Mitochondria ho vyrobí z kyseliny fosfatidovej dovezenej z ER.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jeho prestavba zlyhá pri Barthovom syndróme.</p>"
},
{
  id: "bazova-excizna-oprava-mtdna", title: "Oprava mtDNA", kde: "11_mitochondrie#sec-11-3",
  match: ["oprav\\w* mtDNA"],
  short: "Mitochondria vie vymeniť poškodenú bázu, nukleotidová excízna oprava jej však chýba.",
  body: ""
},
{
  id: "oxidacna-fosforylacia", title: "Oxidačná fosforylácia (OXPHOS)", kde: "11_mitochondrie#sec-11-4",
  match: ["oxidačn\\w* fosforyláci\\w*"], csMatch: ["OXPHOS"],
  short: "Výroba ATP, ktorú poháňa prenos elektrónov na kyslík cez protónový gradient.",
  body: "<p class=\"chain\">NADH, FADH<sub>2</sub> → dýchací reťazec → gradient H⁺ → ATP-syntáza → <b>ATP</b></p>"
},
{
  id: "dychaci-retazec", title: "Dýchací reťazec", kde: "11_mitochondrie#sec-11-4",
  match: ["dýchac\\w* reťaz\\w*", "komplex\\w* IV"],
  short: "Štyri komplexy vnútornej membrány, ktoré podávajú elektróny až na kyslík; komplexy I, III a IV pritom čerpajú H⁺ z matrixu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Kyanid zastaví komplex IV; v géne pre komplex I je najčastejšia príčina LHON.</p>"
},
{
  id: "nadh-fadh2", title: "NADH a FADH₂", kde: "11_mitochondrie#sec-11-4",
  match: [], csMatch: ["NADH(?!\\w)", "FADH2", "FADH"],
  short: "Nosiče elektrónov, ktoré vznikajú pri rozklade živín a odovzdávajú ich dýchaciemu reťazcu.",
  body: ""
},
{
  id: "krebsov-cyklus", title: "Krebsov cyklus", kde: "11_mitochondrie#sec-11-4",
  match: ["Krebsov\\w* cykl\\w*"],
  short: "Kruh reakcií v matrixe mitochondrie, ktorý dokončí rozklad živín a elektróny odovzdá nosičom NADH a FADH₂.",
  body: ""
},
{
  id: "porin", title: "Porín", kde: "11_mitochondrie#sec-11-4",
  match: ["porín\\w*"],
  short: "Široký kanál vonkajšej membrány mitochondrie; voľne ním prejdú malé molekuly do asi 5 000 daltonov.",
  body: ""
},
{
  id: "medzimembranovy-priestor", title: "Medzimembránový priestor", kde: "11_mitochondrie#sec-11-4",
  match: ["medzimembránov\\w* priesto\\w*"],
  short: "Úzky priestor medzi dvoma membránami mitochondrie, kam dýchací reťazec čerpá protóny.",
  body: ""
},
{
  id: "matrix", title: "Matrix mitochondrie", kde: "11_mitochondrie#sec-11-4",
  match: ["matrix\\w*"],
  short: "Vnútro mitochondrie s enzýmami Krebsovho cyklu, mtDNA a ribozómami; voči okoliu je záporný a zásaditejší.",
  body: ""
},
{
  id: "protonmotivna-sila", title: "Protónmotívna sila", kde: "11_mitochondrie#sec-11-4",
  match: ["protónmotívn\\w* sil\\w*", "elektrochemick\\w* gradient\\w*"],
  short: "Energia protónového gradientu, asi 200 mV: súčet napätia (matrix záporný) a rozdielu pH (matrix zásaditejší).",
  body: ""
},
{
  id: "atp-syntaza", title: "ATP-syntáza (F₀F₁)", kde: "11_mitochondrie#sec-11-4",
  match: ["ATP-syntáz\\w*"],
  short: "Točivý stroj vnútornej membrány: protóny tečú kanálom F₀, rotor sa otáča a hlavička F₁ spája ADP s fosfátom na ATP.",
  body: "<ul><li><b>F₀</b> — časť v membráne.</li><li><b>F₁</b> — hlavička v matrixe.</li></ul>"
},
{
  id: "respiracna-kontrola", title: "Respiračná kontrola", kde: "11_mitochondrie#sec-11-4",
  match: ["respiračn\\w* kontrol\\w*"],
  short: "Dýchací reťazec sa riadi spotrebou ATP: vysoký gradient ho brzdí, práca bunky gradient zníži a reťazec zrýchli.",
  body: ""
},
{
  id: "kyanid", title: "Kyanid", kde: "11_mitochondrie#sec-11-4",
  match: ["kyanid\\w*"],
  short: "Jed, ktorý zastaví komplex IV dýchacieho reťazca; bunka zomrie z nedostatku ATP.",
  body: ""
},
{
  id: "dinitrofenol", title: "Dinitrofenol", kde: "11_mitochondrie#sec-11-4",
  match: ["dinitrofenol\\w*"],
  short: "Látka, ktorá prenáša protóny cez vnútornú membránu mimo ATP-syntázy; energia unikne ako teplo a prehriatie môže zabiť.",
  body: ""
},
{
  id: "ucp1", title: "UCP1", kde: "11_mitochondrie#sec-11-4",
  match: [], csMatch: ["UCP1"],
  short: "Bielkovina hnedého tuku, ktorá pustí protóny späť do matrixu mimo ATP-syntázy, takže namiesto ATP vzniká teplo.",
  body: ""
},
{
  id: "hnedy-tuk", title: "Hnedý tuk", kde: "11_mitochondrie#sec-11-4",
  match: ["hned\\w+ tuk\\w*"],
  short: "Tukové tkanivo s množstvom mitochondrií a bielkovinou UCP1, ktoré vyrába teplo; dojčatá ho majú viac než dospelí.",
  body: ""
},
{
  id: "kristy", title: "Kristy", kde: "11_mitochondrie#sec-11-5",
  match: ["krist(?:a|y|ám|ách|ami)(?!\\w)", "kríst(?!\\w)", "tubulárn\\w* krist\\w*", "lamelárn\\w*", "tubulárn\\w*", "prizmatick\\w*"],
  short: "Záhyby vnútornej membrány mitochondrie, ktoré zväčšujú plochu na výrobu ATP.",
  body: "<ul><li><b>Lamelárne</b> — ploché dosky, vo väčšine buniek.</li><li><b>Tubulárne</b> — rúrky, v bunkách, ktoré tvoria steroidy (Leydigove bunky, kôra nadobličky, žlté teliesko).</li><li><b>Prizmatické</b> — hranoly s trojuholníkovým alebo kosoštvorcovým prierezom, zriedka, napríklad v astrocytoch.</li></ul>"
},
{
  id: "fuzia-delenie-mitochondrii", title: "Fúzia a delenie mitochondrií", kde: "11_mitochondrie#sec-11-5",
  match: ["mitofuzín\\w*"], csMatch: ["OPA1", "Drp1"],
  short: "Mitochondrie sa spájajú do siete a zas rozdeľujú; riadia to GTPázy.",
  body: "<ul><li><b>Fúzia</b> — mitofuzíny na vonkajšej, OPA1 na vnútornej membráne.</li><li><b>Delenie</b> — Drp1.</li></ul>"
},
{
  id: "reaktivne-formy-kyslika", title: "Reaktívne formy kyslíka", kde: "11_mitochondrie#sec-11-5",
  match: ["reaktívn\\w* (?:form|foriem)\\w* kyslíka"],
  short: "Agresívne zlúčeniny kyslíka, napríklad superoxid, ktoré vzniknú, keď kyslík dostane z reťazca len časť elektrónov.",
  body: ""
},
{
  id: "cytochrom-c", title: "Cytochróm c", kde: "11_mitochondrie#sec-11-5",
  match: ["cytochróm\\w* c(?!\\w|-)"],
  short: "Malá bielkovina, ktorá nosí elektróny medzi komplexmi III a IV; keď unikne do cytosolu, spustí apoptózu.",
  body: ""
},
{
  id: "maternalna-dedicnost", title: "Maternálna dedičnosť (matroklinita)", kde: "11_mitochondrie#sec-11-6",
  match: ["matroklinit\\w*", "maternáln\\w*", "mitochondriáln\\w* dedičnos\\w*"],
  short: "Znak sa prenáša len po materskej línii: matka ho dá všetkým deťom, otec nikomu.",
  body: "<ul><li><b>Počet kópií</b> — vajíčko má vyše 100 000 kópií mtDNA, spermia asi 100.</li><li><b>Mitofágia</b> — zygota otcovské mitochondrie rozloží.</li></ul>"
},
{
  id: "nemendelovska-dedicnost", title: "Nemendelovská dedičnosť", kde: "11_mitochondrie#sec-11-6",
  match: ["nemendelovsk\\w*"],
  short: "Dedičnosť, pre ktorú neplatia Mendelove štiepne pomery; príkladom je mtDNA, ktorá neleží v pároch chromozómov.",
  body: ""
},
{
  id: "homoplazmia", title: "Homoplazmia", kde: "11_mitochondrie#sec-11-6",
  match: ["homoplazmi\\w*"],
  short: "Všetky kópie mtDNA v bunke sú rovnaké.",
  body: ""
},
{
  id: "heteroplazmia", title: "Heteroplazmia", kde: "11_mitochondrie#sec-11-6",
  match: ["heteroplazmi\\w*"],
  short: "V bunke sú vedľa seba normálne aj zmenené kópie mtDNA; ich podiel sa medzi tkanivami a súrodencami líši.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Krv môže vyjsť normálne, hoci vo svale je podiel zmenených kópií nad prahom.</p>"
},
{
  id: "hrdlo-flase-mtdna", title: "Hrdlo fľaše (mtDNA)", kde: "11_mitochondrie#sec-11-6",
  match: ["hrdl\\w* fľaše"],
  short: "Zúženie výberu kópií mtDNA v zárodočnej línii matky; preto každé vajíčko dostane iný podiel zmenených kópií.",
  body: ""
},
{
  id: "numt", title: "NUMT", kde: "11_mitochondrie#sec-11-6",
  match: [], csMatch: ["NUMT"],
  short: "Kópia úseku mtDNA vložená do jadrovej DNA; dlhá kópia od otca môže pri vyšetrení napodobniť dedenie mtDNA od oboch rodičov.",
  body: ""
},
{
  id: "mitochondrialna-donacia", title: "Mitochondriálna donácia", kde: "11_mitochondrie#sec-11-6",
  match: ["mitochondriáln\\w* donáci\\w*"],
  short: "Prenos jadrového genómu zygoty do zygoty darkyne bez jadra, aby dieťa dostalo zdravé mitochondrie.",
  body: ""
},
{
  id: "prahovy-efekt", title: "Prahový efekt", kde: "11_mitochondrie#sec-11-7",
  match: ["prahov\\w* efekt\\w*"],
  short: "Porucha výroby ATP sa prejaví až vtedy, keď podiel zmenených kópií mtDNA prekročí kritickú hodnotu; tá závisí od variantu a tkaniva.",
  body: ""
},
{
  id: "lhon", title: "LHON – Leberova optická neuropatia", kde: "11_mitochondrie#sec-11-7",
  match: ["Leberov\\w* optick\\w* neuropati\\w*"], csMatch: ["LHON", "MT-ND4"],
  short: "Strata zraku oboch očí v mladej dospelosti pre variant mtDNA, ktorý poškodí komplex I, najčastejšie v géne <i>MT-ND4</i>.",
  body: "<ul><li>Ochorie asi polovica mužov s variantom a desatina žien.</li><li>Nefajčiť, obmedziť alkohol.</li></ul>"
},
{
  id: "melas", title: "MELAS", kde: "11_mitochondrie#sec-11-7",
  match: [], csMatch: ["MELAS"],
  short: "Mitochondriálna choroba s príhodami podobnými mŕtvici a laktátovou acidózou; asi 80 % chorých má variant m.3243A>G v géne pre tRNA.",
  body: ""
},
{
  id: "merrf", title: "MERRF", kde: "11_mitochondrie#sec-11-7",
  match: [], csMatch: ["MERRF"],
  short: "Mitochondriálna choroba s myoklónom, epilepsiou, ataxiou a roztrhanými červenými vláknami vo svale; príčinou býva m.8344A>G v géne pre tRNA.",
  body: ""
},
{
  id: "kearnsov-sayrov", title: "Kearnsov–Sayrov syndróm", kde: "11_mitochondrie#sec-11-7",
  match: ["Kearnsov\\w*–Sayrov\\w* syndr\\w*"],
  short: "Veľká delécia mtDNA, ktorá takmer vždy vznikne nanovo; do 20 rokov zlyhávajú okohybné svaly, sietnica a prevod vzruchu v srdci.",
  body: ""
},
{
  id: "leighov-syndrom", title: "Leighov syndróm", kde: "11_mitochondrie#sec-11-7",
  match: ["Leighov\\w* syndr\\w*"],
  short: "Porucha výroby ATP s ložiskami v mozgovom kmeni a bazálnych gangliách; asi 70 % chorých má chybu v jadrovom géne, ostatní v mtDNA.",
  body: ""
},
{
  id: "barthov-syndrom", title: "Barthov syndróm", kde: "11_mitochondrie#sec-11-7",
  match: ["Barthov\\w* syndr\\w*"], csMatch: ["TAFAZZIN"],
  short: "X-viazaná porucha prestavby kardiolipínu pri variantoch génu <i>TAFAZZIN</i>; poškodí srdce a sval a zníži počet neutrofilov.",
  body: ""
},
{
  id: "kardiomyopatia", title: "Kardiomyopatia", kde: "11_mitochondrie#sec-11-7",
  match: ["kardiomyopati\\w*", "kardiomegáli\\w*"],
  short: "Choroba srdcového svalu; pri mitochondriálnych chorobách sval najprv zhrubne (hypertrofická), neskôr sa dutiny rozšíria (dilatačná) a srdce je zväčšené (kardiomegália).",
  body: ""
},
{
  id: "myoklonus", title: "Myoklónus", kde: "11_mitochondrie#sec-11-7",
  match: ["myoklón\\w*"],
  short: "Krátky mimovoľný zášklb svalu; pri syndróme MERRF býva prvým príznakom.",
  body: ""
},
{
  id: "cytochrom-c-oxidaza", title: "Cytochróm-c-oxidáza (COX, komplex IV)", kde: "11_mitochondrie#sec-11-7",
  match: ["cytochróm-c-oxidáz\\w*"], csMatch: ["COX"],
  short: "Posledný komplex dýchacieho reťazca, ktorý odovzdá elektróny kyslíku; svalové vlákna bez neho svedčia pre poruchu mitochondrií.",
  body: ""
},
{
  id: "roztrhane-cervene-vlakna", title: "Roztrhané červené vlákna", kde: "11_mitochondrie#sec-11-7",
  match: ["roztrhan\\w* červen\\w* vlák\\w*"],
  short: "Svalové vlákna s červeným nepravidelným okrajom v Gömöriho trichróme; pod membránou sa im nahromadili mitochondrie.",
  body: ""
},
{
  id: "gomoriho-trichrom", title: "Gömöriho trichróm", kde: "11_mitochondrie#sec-11-7",
  match: ["Gömöriho trichróm\\w*"],
  short: "Farbenie svalu, pri ktorom sa nahromadené mitochondrie zafarbia na červeno.",
  body: ""
},
{
  id: "valproat", title: "Valproát", kde: "11_mitochondrie#sec-11-7",
  match: ["valproát\\w*"],
  short: "Liek proti epilepsii; pri variantoch génu <i>POLG</i> sa mu treba vyhnúť, lebo môže spustiť zlyhanie pečene.",
  body: ""
},
{
  id: "idebenon", title: "Idebenón", kde: "11_mitochondrie#sec-11-7",
  match: ["idebenón\\w*"],
  short: "Liek schválený v Európskej únii na Leberovu optickú neuropatiu.",
  body: ""
},
{
  id: "vegetativny-pol", title: "Vegetatívny pól vajíčka", kde: "11_mitochondrie#sec-11-5",
  match: ["vegetatívn\\w* pól\\w*"],
  short: "Strana vajíčka oproti animálnemu pólu. Rozloženie mitochondrií v oocyte sa medzi druhmi líši: u niektorých rýb sú pri vegetatívnom póle, u vačkovca pri animálnom.",
  body: ""
},
{
  id: "deplecia-mtdna", title: "Deplécia mtDNA", kde: "11_mitochondrie#sec-11-7",
  match: ["depléci\\w* mtDNA"],
  short: "Úbytok počtu kópií mtDNA v bunke, najčastejšie preto, že chybná polymeráza γ (gén POLG) alebo iná bielkovina údržby mtDNA nestačí kopírovať; oxidačná fosforylácia potom zlyhá.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Gén je v jadre, preto sa porucha dedí mendelovsky (AR, niekedy AD), nie po matke.</p>"
}
);
