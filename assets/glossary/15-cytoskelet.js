/* Glosár — kap. 15 Cytoskelet a molekulové motory; fakty z pracovne/15_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "cytoskelet", title: "Cytoskelet", kde: "15_cytoskelet#sec-15-1",
  match: ["cytoskelet\\w*"],
  short: "Sieť bielkovinových vlákien – mikrotubulov, mikrofilamentov a intermediárnych filamentov –, ktorá dáva bunke tvar, drží organely a slúži na pohyb.",
  body: "<ul><li><b>Držať</b> — intermediárne filamenty.</li><li><b>Viesť motor a prestavať sa</b> — mikrotubuly a aktín.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Príbuzné bielkoviny (FtsZ, MreB) majú aj baktérie – cytoskelet má predchodcov už u prokaryotov.</p>"
},
{
  id: "mikrotubulus", title: "Mikrotubulus", kde: "15_cytoskelet#sec-15-5",
  match: ["mikrotubul\\w*"],
  short: "Tuhá dutá rúrka z tubulínu, široká 25 nm; je dráhou pre kinezín a dyneín a osou riasinky.",
  body: "<ul><li><b>Stena</b> — trinásť protofilamentov.</li><li><b>Konce</b> — plus rastie rýchlejšie, mínus býva v centrozóme.</li><li><b>Dynamika</b> — rast a rozpad sa striedajú.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Mikrotubuly vretienka sú cieľom liekov proti nádorom, vinkristínu a paklitaxelu.</p>"
},
{
  id: "mikrofilament", title: "Mikrofilament (aktínové vlákno)", kde: "15_cytoskelet#sec-15-5",
  match: ["mikrofilament\\w*", "aktínov\\w* (?:vlák\\w*|filament\\w*)"],
  short: "Najtenšie vlákno cytoskeletu (7 nm), zložené z aktínu; tvorí sieť pod membránou, mikroklky a tenké vlákna svalu.",
  body: ""
},
{
  id: "aktin", title: "Aktín (G-aktín a F-aktín)", kde: "15_cytoskelet#sec-15-5",
  match: ["[GF]-aktín\\w*", "aktín\\w*"],
  short: "Bielkovina mikrofilamentov; voľná podjednotka je G-aktín, vlákno z nej F-aktín.",
  body: "<ul><li><b>Nukleotid</b> — nesie ATP, vo vlákne ho rozštiepi.</li><li><b>Druhy</b> — α vo svale, β a γ v ostatných bunkách; génov je aspoň šesť.</li><li><b>Vo svale</b> — tenké vlákna sarkoméry.</li></ul>"
},
{
  id: "polarita-vlakna", title: "Polarita vlákna (koniec plus a mínus)", kde: "15_cytoskelet#sec-15-1",
  match: ["polarit(?:a|y|u|ou)(?: vlák\\w*)?", "koniec (?:plus|mínus)", "(?:plus|mínus) kon\\w*"],
  short: "Podjednotky vlákna sú otočené jedným smerom, preto sa jeho konce líšia: plus rastie rýchlejšie než mínus.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Podľa polarity motor pozná smer. Intermediárny filament ju nemá, preto po ňom motor nechodí.</p>"
},
{
  id: "mikrotrabekuly", title: "Mikrotrabekuly", kde: "15_cytoskelet#sec-15-1",
  match: ["mikrotrabek\\w*"],
  short: "Predstava štvrtej siete bunky zo 70. a 80. rokov; dnes sa väčšinou pokladá za artefakt prípravy vzorky.",
  body: ""
},
{
  id: "intermediarny-filament", title: "Intermediárny filament", kde: "15_cytoskelet#sec-15-2",
  match: ["intermediárn\\w* filament\\w*"],
  short: "Vlákno cytoskeletu, ktoré drží ťah ako lano; hrubé je 10 nm a oba konce má rovnaké.",
  body: "<p class=\"chain\">dva reťazce → dimér → dva opačne otočené diméry = tetramér → osem radov → lano</p><ul><li><b>Epitel</b> — keratín.</li><li><b>Sval</b> — dezmín.</li><li><b>Jadro</b> — lamíny.</li></ul>"
},
{
  id: "keratin", title: "Keratín", kde: "15_cytoskelet#sec-15-2",
  match: ["keratín\\w*"],
  short: "Bielkovina intermediárnych filamentov epitelu; tvorí aj vlasy, nechty a rohovinu.",
  body: "<ul><li><b>V bunke</b> — sieť od jadra k dezmozómom.</li><li><b>Chyba</b> — keratín 5 alebo 14: epidermolysis bullosa simplex.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zostava keratínov v metastáze napovie, z ktorého epitelu nádor pochádza.</p>"
},
{
  id: "dezmin", title: "Dezmín", kde: "15_cytoskelet#sec-15-2",
  match: ["dezmín\\w*"],
  short: "Bielkovina intermediárnych filamentov svalu.",
  body: "<p>Spája susedné sarkoméry. Varianty génu <i>DES</i> spôsobujú desminopatiu.</p>"
},
{
  id: "vimentin", title: "Vimentín", kde: "15_cytoskelet#sec-15-2",
  match: ["vimentín\\w*"],
  short: "Bielkovina intermediárnych filamentov spojiva a iných buniek z mezenchýmu.",
  body: "<p>Majú ho aj niektoré nádory z epitelu, preto sám pôvod nádoru neurčí.</p>"
},
{
  id: "gfap", title: "GFAP – kyslý gliový fibrilárny proteín", kde: "15_cytoskelet#sec-15-2",
  match: ["kysl\\w* gliov\\w* (?:fibrilárn\\w* )?proteín\\w*"], csMatch: ["GFAP"],
  short: "Bielkovina intermediárnych filamentov v podporných bunkách mozgu, hlavne v astrocytoch.",
  body: "<p>Nádor, ktorý ju má, pochádza najskôr z glie (glióm).</p>"
},
{
  id: "sarkom", title: "Sarkóm", kde: "15_cytoskelet#sec-15-2",
  match: ["sarkóm\\w*"],
  short: "Zhubný nádor z buniek spojiva, svalu, kosti alebo iného tkaniva z mezenchýmu.",
  body: "<p>Farbí sa na vimentín, nádor z kostrového svalu aj na dezmín.</p>"
},
{
  id: "neurofilamenty", title: "Neurofilamenty", kde: "15_cytoskelet#sec-15-2",
  match: ["neurofilament\\w*"],
  short: "Intermediárne filamenty neurónu; spevňujú axón.",
  body: ""
},
{
  id: "epidermolysis-bullosa-simplex", title: "Epidermolysis bullosa simplex (EBS)", kde: "15_cytoskelet#sec-15-2",
  match: ["epidermolysis bullosa(?: simplex)?"], csMatch: ["EBS"],
  short: "Dedičná choroba, pri ktorej chybný keratín nevydrží trenie a koža praská do pľuzgierov.",
  body: "<ul><li><b>Gény</b> — najčastejšie <i>KRT5</i> a <i>KRT14</i>.</li><li><b>Dedičnosť</b> — väčšinou autozómovo dominantná.</li><li><b>Výskyt</b> — 6 až 30 na milión živonarodených podľa krajiny.</li><li><b>Hojenie</b> — bez jazvy.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pľuzgier je vnútri epidermy ako pri pemfigu, ale pretrhla sa bunka, nie spoj.</p>"
},
{
  id: "krt5-krt14", title: "KRT5 a KRT14", kde: "15_cytoskelet#sec-15-2",
  match: [], csMatch: ["KRT5", "KRT14"],
  short: "Gény keratínu 5 a 14 v najhlbšej vrstve epidermy; ich varianty spôsobujú epidermolysis bullosa simplex.",
  body: ""
},
{
  id: "desminopatia", title: "Desminopatia (gén DES)", kde: "15_cytoskelet#sec-15-2",
  match: ["desminopati\\w*"], csMatch: ["DES"],
  short: "Vzácna dedičná choroba z chybného dezmínu: slabne kostrový sval, ochorie srdce a vznikajú arytmie.",
  body: ""
},
{
  id: "karcinom", title: "Karcinóm", kde: "15_cytoskelet#sec-15-2",
  match: ["karcinóm\\w*"],
  short: "Zhubný nádor z epitelu.",
  body: ""
},
{
  id: "molekulovy-motor", title: "Molekulový motor", kde: "15_cytoskelet#sec-15-3",
  match: ["molekulov\\w* motor\\w*", "mechanochemick\\w*"],
  short: "Bielkovina, ktorá energiu ATP mení na krok po vlákne cytoskeletu.",
  body: "<ul><li><b>Hlava</b> — viaže vlákno a ATP, určuje smer.</li><li><b>Krk</b> — zväčší pohyb ako páka.</li><li><b>Chvost</b> — drží náklad.</li></ul>"
},
{
  id: "kinezin", title: "Kinezín", kde: "15_cytoskelet#sec-15-3",
  match: ["kinezín\\w*"],
  short: "Motor, ktorý po mikrotubule väčšinou ide k plus koncu, v neuróne od tela bunky k synapsii.",
  body: "<ul><li><b>Krok</b> — 8 nm za jedno ATP.</li><li><b>Dve hlavy</b> — jedna drží, kým sa druhá posúva, preto prejde vyše sto krokov.</li></ul>"
},
{
  id: "dynein", title: "Dyneín", kde: "15_cytoskelet#sec-15-3",
  match: ["dyneín\\w*"],
  short: "Motor, ktorý po mikrotubule ide k mínus koncu; v riasinke posúva susedné dublety.",
  body: "<ul><li><b>V cytoplazme</b> — s dynaktínom nesie náklad späť k jadru a drží Golgiho komplex.</li><li><b>V riasinke</b> — ramená na dubletoch; keď chýbajú, vzniká primárna ciliárna dyskinéza.</li></ul>"
},
{
  id: "myozin", title: "Myozín", kde: "15_cytoskelet#sec-15-3",
  match: ["myozín\\w*"],
  short: "Motor, ktorý ide po aktíne, väčšinou k plus koncu.",
  body: "<ul><li><b>Myozín I</b> — viaže aktín na membránu.</li><li><b>Myozín V</b> — nesie mechúriky.</li><li><b>Myozín II</b> — sťahuje sval a zaškrtí deliacu sa bunku.</li><li><b>Myozín VI</b> — výnimka, ide k mínus koncu.</li></ul>"
},
{
  id: "axonovy-transport", title: "Anterográdny a retrográdny transport", kde: "15_cytoskelet#sec-15-3",
  match: ["anterográdn\\w*", "retrográdn\\w*"],
  short: "Preprava nákladu v axóne: anterográdna od tela neurónu k synapsii (kinezín), retrográdna späť (dyneín).",
  body: ""
},
{
  id: "priecny-mostik", title: "Priečny mostík a silový zdvih", kde: "15_cytoskelet#sec-15-3",
  match: ["priečn\\w* mostík\\w*", "silov\\w* zdvih\\w*"],
  short: "Mostík je hlava myozínu naviazaná na aktín; pri zdvihu sa hlava skloní a aktín potiahne.",
  body: "<p class=\"chain\">ATP → hlava pustí aktín → štiepenie ATP ju napne → nová väzba → zdvih</p>"
},
{
  id: "sarkomera", title: "Sarkoméra", kde: "15_cytoskelet#sec-15-3",
  match: ["sarkomér\\w*"],
  short: "Opakujúci sa úsek svalového vlákna, v ktorom sa tenké vlákna aktínu zasúvajú medzi hrubé z myozínu.",
  body: "<p>Pri sťahu sa skráti sarkoméra, nie vlákna.</p>"
},
{
  id: "rigor-mortis", title: "Rigor mortis", kde: "15_cytoskelet#sec-15-3",
  match: ["rigor mortis"],
  short: "Posmrtná stuhnutosť: svalu chýba ATP, ktoré by oddelilo myozín od aktínu.",
  body: ""
},
{
  id: "dystrofin", title: "Dystrofín", kde: "15_cytoskelet#sec-15-3",
  match: ["dystrofín\\w*"],
  short: "Bielkovina, ktorá spája aktín svalovej bunky s membránou a okolím.",
  body: "<p>Keď chýba, vzniká Duchennova svalová dystrofia.</p>"
},
{
  id: "duchennova-dystrofia", title: "Duchennova svalová dystrofia", kde: "15_cytoskelet#sec-15-3",
  match: ["Duchennov\\w* (?:svalov\\w* )?dystrofi\\w*"],
  short: "Dedičná choroba svalu, pri ktorej chýba dystrofín, spojka aktínu s membránou svalovej bunky.",
  body: ""
},
{
  id: "kif1a", title: "KIF1A", kde: "15_cytoskelet#sec-15-3",
  match: [], csMatch: ["KIF1A"],
  short: "Gén kinezínu, ktorý nesie mechúriky axónom; jeho varianty poškodia najmä dlhé axóny.",
  body: "<ul><li><b>Prejavy</b> — spastická paraplégia, neuropatia, oneskorený vývin.</li></ul>"
},
{
  id: "dync1h1", title: "DYNC1H1", kde: "15_cytoskelet#sec-15-3",
  match: [], csMatch: ["DYNC1H1"],
  short: "Gén ťažkého reťazca dyneínu; varianty spôsobujú neuropatiu, dedia sa autozómovo dominantne a väčšinou sú nové.",
  body: ""
},
{
  id: "spasticka-paraplegia", title: "Spastická paraplégia", kde: "15_cytoskelet#sec-15-3",
  match: ["spastick\\w* parapl\\w*"],
  short: "Stuhnutosť a slabosť dolných končatín pri poruche dlhých axónov miechy.",
  body: ""
},
{
  id: "neuropatia", title: "Neuropatia", kde: "15_cytoskelet#sec-15-5",
  match: ["neuropati\\w*"],
  short: "Porucha periférnych nervov; po cytostatikách postihne najprv najdlhšie axóny.",
  body: ""
},
{
  id: "riasinka", title: "Riasinka (cilium)", kde: "15_cytoskelet#sec-15-4",
  match: ["riasin\\w*"],
  short: "Krátky výbežok bunky s osou z mikrotubulov; pohyblivá bije ako veslo, primárna sa nehýbe a sníma.",
  body: ""
},
{
  id: "bicik-spermie", title: "Bičík spermie", kde: "15_cytoskelet#sec-15-4",
  match: ["bičík\\w* spermi\\w*"],
  short: "Dlhý výbežok s tou istou axonémou, akú má riasinka; vlní sa a poháňa spermiu.",
  body: "<p>Bičík baktérie je iný, mikrotubuly nemá.</p>"
},
{
  id: "axonema", title: "Axonéma (9 + 2)", kde: "15_cytoskelet#sec-15-4",
  match: ["axoném\\w*"],
  short: "Os pohyblivej riasinky a bičíka: deväť dubletov mikrotubulov okolo stredného páru.",
  body: "<p class=\"chain\">dyneín posúva dublety → nexín ich drží → ohyb</p>"
},
{
  id: "dublet", title: "Dublet mikrotubulov", kde: "15_cytoskelet#sec-15-4",
  match: ["dublet\\w*"],
  short: "Dva zrastené mikrotubuly, jeden úplný a jeden neúplný; v axonéme ich je deväť.",
  body: ""
},
{
  id: "nexin", title: "Nexín", kde: "15_cytoskelet#sec-15-4",
  match: ["nexín\\w*"],
  short: "Spojka medzi susednými dubletmi axonémy; nedovolí im skĺznuť sa, a tak vznikne ohyb.",
  body: ""
},
{
  id: "bazalne-teliesko", title: "Bazálne teliesko", kde: "15_cytoskelet#sec-15-4",
  match: ["bazáln\\w* teliesk\\w*"],
  short: "Centriola pod membránou, z ktorej vyrastá riasinka alebo bičík.",
  body: ""
},
{
  id: "centriola", title: "Centriola", kde: "15_cytoskelet#sec-15-4",
  match: ["centriol\\w*"],
  short: "Krátky valček z deviatich trojíc mikrotubulov; dve sú v centrozóme, pod membránou slúži ako bazálne teliesko.",
  body: "<p>Vajíčko centrioly stratí, zárodku ich dodá spermia.</p>"
},
{
  id: "primarna-riasinka", title: "Primárna riasinka", kde: "15_cytoskelet#sec-15-4",
  match: ["primárn\\w* riasin\\w*"],
  short: "Jediná nehybná riasinka, ktorú má väčšina buniek; nemá stredný pár ani ramená dyneínu a sníma okolie.",
  body: "<ul><li><b>Oblička</b> — prúd moču.</li><li><b>Zárodok</b> — signál Hedgehog.</li></ul>"
},
{
  id: "ciliopatie", title: "Ciliopatie", kde: "15_cytoskelet#sec-15-4",
  match: ["ciliopati\\w*"],
  short: "Choroby z poruchy riasinky: pohyblivej (primárna ciliárna dyskinéza) alebo primárnej (polycystické obličky, Bardetov–Biedlov syndróm).",
  body: ""
},
{
  id: "polycysticke-oblicky", title: "Polycystické obličky", kde: "15_cytoskelet#sec-15-4",
  match: ["polycystick\\w* obličk\\w*"],
  short: "Choroba, pri ktorej obličky postupne nahrádzajú cysty; súvisí s poruchou primárnej riasinky v kanáliku.",
  body: ""
},
{
  id: "bardet-biedl", title: "Bardetov–Biedlov syndróm", kde: "15_cytoskelet#sec-15-4",
  match: ["Bardetov\\w*[–-]Biedlov\\w* syndróm\\w*"],
  short: "Ciliopatia primárnej riasinky s poruchou sietnice, obezitou a prstom navyše; dedí sa autozómovo recesívne.",
  body: "<p>Poškodené bývajú aj obličky.</p>"
},
{
  id: "pcd", title: "Primárna ciliárna dyskinéza (PCD)", kde: "15_cytoskelet#sec-15-4",
  match: ["primárn\\w* ciliárn\\w* dyskin\\w*"], csMatch: ["PCD"],
  short: "Dedičná choroba, pri ktorej sa riasinky a bičíky spermií nehýbu alebo bijú zle, väčšinou pre chýbajúce ramená dyneínu.",
  body: "<p class=\"chain\">chýba dyneín → hlien stojí → infekcie → bronchiektázie</p><ul><li><b>Dedičnosť</b> — väčšinou autozómovo recesívna.</li><li><b>Výskyt</b> — rádovo 1 z 10 000.</li><li><b>Dôkaz</b> — nízky NO v nose, vyšetrenie génov, rez riasinkou.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Asi 30 % chorých má rez riasinkou normálny, preto chorobu nevylúči.</p>"
},
{
  id: "dnah5", title: "DNAH5", kde: "15_cytoskelet#sec-15-4",
  match: [], csMatch: ["DNAH5"],
  short: "Gén dyneínu vonkajších ramien; najčastejšia príčina primárnej ciliárnej dyskinézy (asi 22 % chorých).",
  body: ""
},
{
  id: "bronchiektazie", title: "Bronchiektázie", kde: "15_cytoskelet#sec-15-4",
  match: ["bronchiektázi\\w*"],
  short: "Trvalo rozšírené priedušky, v ktorých stojí hlien a opakujú sa infekcie.",
  body: ""
},
{
  id: "kartagener", title: "Kartagenerov syndróm", kde: "15_cytoskelet#sec-15-4",
  match: ["Kartagenerov\\w* syndróm\\w*"],
  short: "Primárna ciliárna dyskinéza so zrkadlovo obrátenými orgánmi; má ho asi polovica chorých.",
  body: "<p>Riasinky v uzle zárodku neženú tekutinu doľava, preto o strane orgánov rozhodne náhoda.</p>"
},
{
  id: "tubulin", title: "Tubulín α a β", kde: "15_cytoskelet#sec-15-5",
  match: ["(?:[αβ]-)?tubulín\\w*"],
  short: "Bielkovina mikrotubulu; podjednotkou je dvojica α a β, obe nesú GTP, ale štiepi sa len GTP na β.",
  body: ""
},
{
  id: "protofilament", title: "Protofilament", kde: "15_cytoskelet#sec-15-5",
  match: ["protofilament\\w*"],
  short: "Jeden rad podjednotiek vo vlákne; stenu mikrotubulu ich tvorí trinásť.",
  body: ""
},
{
  id: "centrozom", title: "Centrozóm", kde: "15_cytoskelet#sec-15-5",
  match: ["centrozóm\\w*"],
  short: "Miesto, z ktorého rastú mikrotubuly živočíšnej bunky: dve centrioly a okolo nich materiál s prstencami γ-tubulínu.",
  body: "<ul><li><b>Konce</b> — mínus ostáva v ňom, plus rastie k okraju.</li><li><b>Delenie</b> — zdvojí sa od S-fázy a tvorí póly vretienka.</li><li><b>Rastliny</b> — v ich bunkách centrioly väčšinou nie sú.</li></ul>"
},
{
  id: "nukleacia-vlakna", title: "Nukleácia vlákna", kde: "15_cytoskelet#sec-15-5",
  match: ["nukleáci(?:a|e|u|ou)"],
  short: "Začiatok vlákna: prvé podjednotky sa spájajú ťažko, preto ich bunka skladá na hotovom základe.",
  body: "<ul><li><b>Mikrotubulus</b> — prstenec γ-tubulínu.</li><li><b>Aktín</b> — Arp2/3 alebo formín.</li></ul>"
},
{
  id: "gama-tubulin", title: "γ-tubulín (γ-TuRC)", kde: "15_cytoskelet#sec-15-5",
  match: ["γ-tubulín\\w*"], csMatch: ["γ-TuRC"],
  short: "Tubulín, ktorý v centrozóme tvorí prstence; z prstenca (komplex γ-TuRC) vyrastá mikrotubulus.",
  body: ""
},
{
  id: "dynamicka-nestabilita", title: "Dynamická nestabilita", kde: "15_cytoskelet#sec-15-5",
  match: ["dynamick\\w* nestabilit\\w*"],
  short: "Striedanie rastu a rýchleho skracovania mikrotubulu na tom istom konci.",
  body: "<p class=\"chain\">GTP-čiapočka → rast → čiapočka zmizne → katastrofa → nová čiapočka → záchrana</p>"
},
{
  id: "gtp-ciapocka", title: "GTP-čiapočka", kde: "15_cytoskelet#sec-15-5",
  match: ["GTP-čiapočk\\w*"],
  short: "Koniec mikrotubulu z tubulínu, ktorý GTP ešte nerozštiepil; kým je tam, vlákno sa nerozpadne.",
  body: ""
},
{
  id: "katastrofa-zachrana", title: "Katastrofa a záchrana mikrotubulu", kde: "15_cytoskelet#sec-15-5",
  match: ["katastrof(?:a|y|u|ou)", "záchrana"],
  short: "Katastrofa je prechod z rastu na rýchly rozpad po strate GTP-čiapočky, záchrana návrat k rastu.",
  body: ""
},
{
  id: "map-bielkoviny", title: "MAP – bielkoviny na mikrotubule", kde: "15_cytoskelet#sec-15-5",
  match: [], csMatch: ["MAP"],
  short: "Bielkoviny, ktoré sa viažu na mikrotubulus a spevňujú ho; motory to nie sú.",
  body: "<p>V axóne je to tau.</p>"
},
{
  id: "tau", title: "Tau", kde: "15_cytoskelet#sec-15-5",
  match: [], csMatch: ["[Tt]au"],
  short: "Bielkovina, ktorá spevňuje mikrotubuly axónu; s nadbytkom fosfátov sa zhlukuje do klbiek pri Alzheimerovej chorobe.",
  body: ""
},
{
  id: "vinkristin", title: "Vinkristín", kde: "15_cytoskelet#sec-15-5",
  match: ["vinkristín\\w*"],
  short: "Cytostatikum, ktoré viaže tubulín a bráni skladaniu mikrotubulov; bunka sa nerozdelí.",
  body: "<p>Častým nežiaducim účinkom je neuropatia.</p>"
},
{
  id: "paklitaxel", title: "Paklitaxel (taxány)", kde: "15_cytoskelet#sec-15-5",
  match: ["paklitaxel\\w*", "taxán\\w*"],
  short: "Cytostatikum, ktoré mikrotubulus drží a bráni jeho rozpadu; vretienko preto nepracuje.",
  body: "<p>Častým nežiaducim účinkom je neuropatia.</p>"
},
{
  id: "albendazol", title: "Albendazol", kde: "15_cytoskelet#sec-15-5",
  match: ["albendazol\\w*"],
  short: "Liek proti hlístam; viaže ich β-tubulín pevnejšie než tubulín cicavca.",
  body: ""
},
{
  id: "treadmilling", title: "Treadmilling", kde: "15_cytoskelet#sec-15-5",
  match: ["treadmilling\\w*"],
  short: "Vlákno na plus konci rastie a na mínus konci rovnako ubúda, takže sa dĺžka nemení, ale podjednotky ním prechádzajú.",
  body: "<p>Prevláda pri aktíne; pri mikrotubuloch prevláda dynamická nestabilita.</p>"
},
{
  id: "kriticka-koncentracia", title: "Kritická koncentrácia", kde: "15_cytoskelet#sec-15-5",
  match: ["kritick\\w* koncentráci\\w*"],
  short: "Koncentrácia voľných podjednotiek, pri ktorej sa na konci vlákna rast a úbytok vyrovnajú.",
  body: "<p>Nad ňou koniec rastie, pod ňou sa skracuje; koniec plus ju má nižšiu než koniec mínus.</p>"
},
{
  id: "bunkova-kora", title: "Bunková kôra", kde: "15_cytoskelet#sec-15-5",
  match: ["bunkov\\w* kôr\\w*"],
  short: "Hustá sieť aktínu pod plazmatickou membránou, ktorá určuje tvar bunky.",
  body: ""
},
{
  id: "arp23", title: "Arp2/3 a formín", kde: "15_cytoskelet#sec-15-5",
  match: ["formín\\w*"], csMatch: ["Arp2/3"],
  short: "Komplexy, ktoré začínajú nové vlákno aktínu: Arp2/3 rozvetvenú sieť, formín rovné vlákno.",
  body: ""
},
{
  id: "fimbrin-villin", title: "Fimbrín a villín", kde: "15_cytoskelet#sec-15-5",
  match: ["fimbrín\\w*", "villín\\w*"],
  short: "Bielkoviny, ktoré spájajú vlákna aktínu v mikroklku do hustého rovnobežného zväzku.",
  body: ""
},
{
  id: "filamin", title: "Filamín", kde: "15_cytoskelet#sec-15-5",
  match: ["filamín\\w*"],
  short: "Dlhá ohybná bielkovina, ktorá chytí dve vlákna aktínu naprieč, a tak z nich urobí sieť.",
  body: ""
},
{
  id: "kofilin", title: "Kofilín", kde: "15_cytoskelet#sec-15-5",
  match: ["kofilín\\w*"],
  short: "Bielkovina, ktorá sa viaže na staršie vlákno aktínu s ADP a urýchli jeho rozpad.",
  body: "<p>Uvoľnený aktín sa tak môže použiť na nové vlákno.</p>"
},
{
  id: "lamelipodium", title: "Lamelipódium a filopódium", kde: "15_cytoskelet#sec-15-5",
  match: ["lamelipódi\\w*", "filopódi\\w*"],
  short: "Výbežky bunky z aktínu: lamelipódium je ploché so sieťou, filopódium tenké so zväzkom vlákien.",
  body: ""
},
{
  id: "fokalna-adhezia", title: "Fokálna adhézia", kde: "15_cytoskelet#sec-15-5",
  match: ["fokáln\\w* adhézi\\w*"],
  short: "Miesto, kde integríny spájajú podklad s aktínom v bunke.",
  body: ""
},
{
  id: "stresove-vlakna", title: "Stresové vlákna", kde: "15_cytoskelet#sec-15-5",
  match: ["stresov\\w* vlák\\w*"],
  short: "Sťahujúce sa zväzky aktínu a myozínu II, ktoré bunku ukotvia a ťahajú za podklad.",
  body: ""
},
{
  id: "kontraktilny-prstenec", title: "Kontraktilný prstenec", kde: "16_bunkovy_cyklus_mitoza#sec-16-5",
  match: ["kontraktiln\\w* prsten\\w*"],
  short: "Pás aktínu a myozínu II, ktorý na konci delenia bunku zaškrtí na dve.",
  body: ""
},
{
  id: "faloidin", title: "Faloidín", kde: "15_cytoskelet#sec-15-5",
  match: ["faloidín\\w*"],
  short: "Jed muchotrávky zelenej, ktorý sa pevne viaže na vlákna aktínu; so svietiacou značkou ich ukáže v mikroskope.",
  body: ""
},
{
  id: "pseudopodium", title: "Pseudopódium", kde: "15_cytoskelet#sec-15-5",
  match: ["pseudopódi\\w*"],
  short: "Hrubší trojrozmerný výbežok bunky, v ktorom je aktín skrížený do siete; fagocyt ním obopína časticu, améba sa ním plazí po podklade.",
  body: ""
}
);
