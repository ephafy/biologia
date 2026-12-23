/* Glosár — kap. 1 Bunka: bunková teória, spoločné princípy, prokaryot a eukaryot, živočíšna, rastlinná a hubová bunka, kultúry.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1); fakty z pracovne/01_fakty.md. */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "cytologia", title: "Cytológia", match: ["cytológi\\w*"],
  short: "Náuka o bunke – jej stavbe, funkcii a rozmnožovaní.",
  body: ""
},
{
  id: "bunka-jednotka", title: "Bunka – jednotka života",
  match: ["štruktúrn\\w*, funkčn\\w* a reprodukčn\\w*"],
  short: "Bunka je najmenší celok, ktorý má všetky vlastnosti života, preto je jednotkou stavby, funkcie aj rozmnožovania.",
  body:
    "<ul>" +
      "<li><b>Štruktúrna</b> — všetko živé je postavené z buniek.</li>" +
      "<li><b>Funkčná</b> — menší celok než bunka sám nežije: nespracúva energiu ani sa nerozmnožuje.</li>" +
      "<li><b>Reprodukčná</b> — nová bunka vzniká len delením existujúcej.</li>" +
    "</ul>"
},
{
  id: "bunkova-teoria", title: "Bunková teória", match: ["bunkov\\w* teóri\\w*"],
  short: "Všetko živé je z buniek, bunka je najmenšia jednotka stavby a funkcie a nová bunka vzniká len z existujúcej.",
  body:
    '<p class="chain">Hooke 1665 (komôrky v korku) → Schleiden 1838 a Schwann 1839 (rastliny aj živočíchy z buniek) → Virchow 1855 (<i>omnis cellula e cellula</i>)</p>' +
    '<p class="why"><b>Prečo to je dôležité.</b> Z tézy, že bunka je jednotka stavby a funkcie, plynie, že choroba je porucha konkrétnych buniek – základ bunkovej patológie.</p>'
},
{
  id: "lacksova", title: "Henrietta Lacksová", match: ["Lacksov\\w*", "Lacks"],
  short: "Pacientka s karcinómom krčka maternice, ktorá zomrela v roku 1951; z jej nádorových buniek vznikla HeLa – prvá ľudská bunková línia.",
  body: ""
},
{
  id: "omnis-cellula", title: "Omnis cellula e cellula", match: ["omnis cellula e cellula"],
  short: "„Každá bunka pochádza z bunky“ – Virchowova téza (1855), že bunka nevzniká z neživej hmoty, len delením inej bunky.",
  body: ""
},
{
  id: "celularna-patologia", title: "Bunková (celulárna) patológia",
  match: ["bunkov\\w* \\(celulárn\\w*\\) patológi\\w*", "celulárn\\w* patológi\\w*"],
  short: "Virchowov prístup: neochorie organizmus ako celok, ale určité bunky alebo ich skupiny – preto diagnóza stojí na pohľade na bunky a tkanivá.",
  body: ""
},
{
  id: "tkanivo", title: "Tkanivo", match: ["tkanív\\w*", "tkaniv\\w*"],
  short: "Skupina buniek podobnej stavby a funkcie; základné druhy sú krycie, spojivové, svalové a nervové.",
  body: '<p class="chain">bunka → tkanivo → orgán → orgánová sústava → organizmus</p>'
},
{
  id: "otvoreny-system", title: "Bunka ako otvorený systém", match: ["otvoren\\w* systém\\w*"],
  short: "Bunka s okolím vymieňa látky, energiu aj informácie; poriadok vnútri udrží len vtedy, keď voľnú energiu stále dopĺňa.",
  body:
    "<ul>" +
      "<li><b>Prijíma</b> — živiny, energiu, signály.</li>" +
      "<li><b>Vydáva</b> — metabolity, energiu, signály pre okolie.</li>" +
    "</ul>"
},
{
  id: "principy-organizacie", title: "Princípy funkčnej organizácie bunky",
  match: ["princíp\\w* funkčnej organizácie bunky", "pamäťov\\w* princíp\\w*", "membránov\\w* princíp\\w*", "cytoskeletárn\\w* princíp\\w*"],
  short: "Tri úlohy, ktoré musí vyriešiť každá bunka: uchovať návod na seba (pamäť), oddeliť sa od okolia (membrána) a udržať tvar a pohyb (cytoskelet).",
  body:
    "<ul>" +
      "<li><b>Pamäťový</b> — DNA → RNA → bielkovina; genetický kód je takmer univerzálny.</li>" +
      "<li><b>Membránový</b> — plazmatická membrána, u eukaryotov aj vnútorné membrány organel.</li>" +
      "<li><b>Cytoskeletárny</b> — bielkovinové vlákna pre tvar, pohyb a delenie.</li>" +
    "</ul>"
},
{
  id: "plazmaticka-membrana", title: "Plazmatická membrána", match: ["plazmatick\\w* membrán\\w*"],
  short: "Obal z fosfolipidov s transportnými bielkovinami, ktorý ohraničuje každú bunku a rozhoduje, čo prejde dnu a von.",
  body: ""
},
{
  id: "organela", title: "Organela", match: ["organel\\w*"],
  short: "Oddiel eukaryotickej bunky ohraničený vlastnou membránou, s vlastnou chémiou a úlohou (jadro, ER, Golgiho komplex, mitochondria…).",
  body: ""
},
{
  id: "pomer-povrch-objem", title: "Pomer povrchu k objemu", match: ["pomer\\w* povrchu k objemu"],
  short: "Pri guli 3/r: s rastom polomeru klesá, lebo objem rastie s treťou a povrch len s druhou mocninou – preto sú bunky malé.",
  body: '<p class="chain">väčší polomer → menej povrchu na jednotku objemu → pomalšia výmena → bunka sa delí, splošťuje alebo zväčší povrch záhybmi</p>'
},
{
  id: "mikroklky", title: "Mikroklky", match: ["mikrokl\\w*"],
  short: "Prstovité výbežky povrchu bunky s osou z aktínových vlákien; bunka črevného epitelu ich má okolo tisíc, a tak si plochu na vstrebávanie zväčší 10- až 20-krát.",
  body: ""
},
{
  id: "jadro", title: "Jadro (nucleus)", match: ["jadr\\w*"],
  short: "Organela eukaryotov ohraničená jadrovým obalom, v ktorej leží DNA v chromozómoch; podľa neho sa bunky delia na prokaryotické a eukaryotické.",
  body: ""
},
{
  id: "prokaryot", title: "Prokaryotická bunka", match: ["prokaryot\\w*"],
  short: "Bunka bez jadra a bez membránových organel – baktérie a archeóny; DNA leží v nukleoide, ribozómy sú 70S.",
  body: '<p class="why"><b>Pozor.</b> „Prokaryot“ je typ stavby, nie príbuzenská skupina: archeóny sú eukaryotom bližšie než baktériám.</p>'
},
{
  id: "eukaryot", title: "Eukaryotická bunka", match: ["eukaryot\\w*"],
  short: "Bunka s jadrom a membránovými organelami – živočíchy, rastliny, huby a protisty; ribozómy 80S, DNA na histónoch.",
  body: ""
},
{
  id: "ribozom-70s-80s", title: "Ribozómy 70S a 80S",
  match: ["ribozóm\\w*", "70S", "80S", "30S", "50S", "40S", "60S"],
  short: "Ribozóm skladá bielkovinu podľa mRNA; prokaryoty majú 70S (30S + 50S), eukaryoty v cytoplazme 80S (40S + 60S).",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Rozdiel je cieľ antibiotík; mitochondrie majú ribozómy podobné bakteriálnym, preto ich niektoré antibiotiká zasiahnu tiež.</p>'
},
{
  id: "peptidoglykan", title: "Peptidoglykán", match: ["peptidoglykán\\w*"],
  short: "Sieť polysacharidových reťazcov pospájaných krátkymi peptidmi; tvorí stenu väčšiny baktérií a ľudské bunky ho nemajú.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Penicilín a ďalšie β-laktámy bránia spájaniu reťazcov – stena zoslabne a baktéria praskne.</p>'
},
{
  id: "gramnegativne", title: "Gramnegatívne baktérie", match: ["gramnegatívn\\w*"],
  short: "Baktérie s tenkou peptidoglykánovou stenou uloženou medzi plazmatickou a vonkajšou membránou.",
  body: ""
},
{
  id: "puzdro", title: "Puzdro baktérie", match: ["puzdr\\w*"],
  short: "Polysacharidový obal na povrchu niektorých baktérií, ktorý sťažuje ich pohltenie fagocytmi.",
  body: ""
},
{
  id: "inkluzie", title: "Inklúzie", match: ["inklúzi\\w*"],
  short: "Zásobné granuly v cytoplazme bez membrány – napríklad polysacharidy alebo polyfosfáty v baktériách.",
  body: ""
},
{
  id: "bicik-fimbrie", title: "Bičík a fimbrie", match: ["bičík\\w*", "fimbri\\w*"],
  short: "Bičík poháňa baktériu tým, že sa otáča; fimbrie sú krátke tenké vlákna, ktorými sa prichytí na bunky hostiteľa.",
  body: "<p>Bičík spermie je iný: má v sebe mikrotubuly a dyneín (kap. 15).</p>"
},
{
  id: "plazmid", title: "Plazmid", match: ["plazmid\\w*"],
  short: "Malá, väčšinou kruhová molekula DNA baktérie mimo nukleoidu, ktorá sa kopíruje nezávisle od neho, môže prejsť do inej baktérie a často nesie odolnosť voči antibiotikám.",
  body: ""
},
{
  id: "archeony", title: "Archeóny (Archaea)", match: ["archeón\\w*", "archeí", "archeáln\\w*", "Asgard\\w*"],
  short: "Prokaryoty, ktoré sa stavbou podobajú baktériám, no genómom a napr. histónmi sú bližšie eukaryotom; z vnútra skupiny Asgard pravdepodobne vyrástli eukaryoty.",
  body: ""
},
{
  id: "ftsz-mreb", title: "FtsZ a MreB", match: ["FtsZ", "MreB"],
  short: "Bakteriálne bielkoviny cytoskeletu: FtsZ, príbuzná tubulínu, vytvorí v mieste delenia prstenec, ktorý bunku zaškrtí; MreB je príbuzná aktínu.",
  body: ""
},
{
  id: "beta-laktamy", title: "β-laktámy", match: ["β-laktám\\w*", "penicilín\\w*"],
  short: "Antibiotiká (penicilín a príbuzné), ktoré bránia spájaniu peptidoglykánu v stene baktérie.",
  body: ""
},
{
  id: "aminoglykozidy", title: "Aminoglykozidy", match: ["aminoglykozid\\w*", "gentamicín\\w*"],
  short: "Antibiotiká, ktoré sa viažu na podjednotku 30S bakteriálneho ribozómu; môžu poškodiť sluch a obličky.",
  body: ""
},
{
  id: "mt-rnr1", title: "MT-RNR1 a m.1555A>G", match: ["MT-RNR1", "m\\.1555A>G"],
  short: "Gén mitochondriálnej 12S rRNA; varianty ako m.1555A>G ju urobia podobnejšou bakteriálnej, takže aminoglykozid ju zasiahne a môže spôsobiť trvalú hluchotu.",
  body:
    '<p class="chain">variant v <i>MT-RNR1</i> → 12S rRNA podobnejšia bakteriálnej → aminoglykozid zasiahne mitochondriálny ribozóm → trvalá strata sluchu aj po jedinej dávke</p>' +
    '<p class="why"><b>Prečo to je dôležité.</b> Dedí sa po matke; nosičom sa aminoglykozid nepodá, ak je bezpečná náhrada.</p>'
},
{
  id: "celuloza", title: "Celulóza", match: ["celulóz\\w*"],
  short: "Polysacharid z glukózy, ktorého pevné vlákna tvoria stenu rastlinnej bunky.",
  body: ""
},
{
  id: "chitin", title: "Chitín", match: ["chitín\\w*"],
  short: "Polymér N-acetylglukozamínu, hlavná stavebná zložka steny húb.",
  body: ""
},
{
  id: "turgor", title: "Turgor", match: ["turgor\\w*"],
  short: "Vnútorný tlak rastlinnej bunky: voda vniká do koncentrovanejšieho obsahu a tlačí na pevnú stenu; spevňuje bunku a poháňa jej rast.",
  body: ""
},
{
  id: "plastidy", title: "Plastidy", match: ["plastid\\w*", "proplastid\\w*"],
  short: "Rodina organel rastlín s rovnakým genómom; z malých proplastidov sa podľa potreby bunky vyvinú chloroplasty, chromoplasty alebo leukoplasty.",
  body: ""
},
{
  id: "chloroplast", title: "Chloroplast", match: ["chloroplast\\w*"],
  short: "Plastid s chlorofylom a dvojitým obalom, v ktorom prebieha fotosyntéza; vnútri sú stohy tylakoidov (graná) v stróme.",
  body: ""
},
{
  id: "tylakoid", title: "Tylakoidy a graná", match: ["tylakoid\\w*", "graná"],
  short: "Tylakoidy sú vnútorné membránové útvary chloroplastu; ich stohy sa volajú graná.",
  body: ""
},
{
  id: "chromoplast", title: "Chromoplast", match: ["chromoplast\\w*"],
  short: "Plastid bez chlorofylu s karotenoidmi, ktoré farbia plody a kvety na žlto, oranžovo až červeno.",
  body: ""
},
{
  id: "leukoplast", title: "Leukoplasty", match: ["leukoplast\\w*", "amyloplast\\w*", "elaioplast\\w*", "proteinoplast\\w*"],
  short: "Bezfarebné plastidy nefotosyntetických pletív: amyloplasty skladujú škrob, elaioplasty tuky, proteinoplasty bielkoviny.",
  body: ""
},
{
  id: "vakuola", title: "Vakuola", match: ["vakuol\\w*"],
  short: "Membránový vak s vodou a uloženými látkami; v rastlinnej bunke veľká centrálna vakuola udržiava turgor.",
  body: ""
},
{
  id: "pulzujuca-vakuola", title: "Pulzujúca a potravová vakuola", match: ["pulzujúc\\w* vakuol\\w*"],
  short: "U prvokov slúži pulzujúca vakuola osmoregulácii a v potravovej sa trávi pohltená potrava.",
  body: ""
},
{
  id: "rafidy", title: "Kryštály šťaveľanu vápenatého (rafidy)", match: ["rafid\\w*", "šťaveľan\\w* vápenat\\w*", "styloid\\w*", "drúz\\w*"],
  short: "Kryštály, ktoré rastlinné bunky ukladajú vo vakuolách: rafidy sú zväzky ihlíc, styloidy jednotlivé predĺžené kryštály, drúzy ich zhluky.",
  body: ""
},
{
  id: "maltezsky-kriz", title: "Maltézsky kríž", match: ["maltézsk\\w* kríž\\w*"],
  short: "Tmavý kríž na svietiacom škrobovom zrne v polarizovanom svetle; vzniká, lebo škrob je dvojlomný.",
  body: ""
},
{
  id: "prieduch", title: "Prieduch", match: ["prieduch\\w*", "zatvárac\\w* bun\\w*"],
  short: "Otvor v pokožke listu, ktorým vchádza oxid uhličitý a uniká voda; tvoria ho dve zatváracie bunky (zvyčajne s chloroplastmi) a ich turgor určuje, ako široko je otvorený.",
  body: ""
},
{
  id: "plazmodezmy", title: "Plazmodezmy", match: ["plazmodezm\\w*"],
  short: "Kanáliky cez stenu, ktoré spájajú cytoplazmu susedných rastlinných buniek.",
  body: ""
},
{
  id: "medzerovy-spoj", title: "Medzerový spoj", match: ["medzerov\\w* spoj\\w*"],
  short: "Spoj susedných živočíšnych buniek z bielkovín (konexínov), ktorý prepája ich cytoplazmu – obdoba plazmodeziem inej stavby.",
  body: ""
},
{
  id: "mimobunkova-hmota", title: "Mimobunková hmota", match: ["mimobunkov\\w* hmot\\w*"],
  short: "Sieť bielkovín (najmä kolagénu) a polysacharidov, v ktorej sú uložené živočíšne bunky bez steny.",
  body: ""
},
{
  id: "ergosterol", title: "Ergosterol", match: ["ergosterol\\w*"],
  short: "Sterol membrány húb, ktorý u nich zastáva miesto cholesterolu; cieľ antimykotík.",
  body: ""
},
{
  id: "amfotericin-azoly", title: "Amfotericín B a azoly", match: ["amfotericín\\w* B", "azoly", "azolov"],
  short: "Antimykotiká mieriace na ergosterol: amfotericín B sa naň viaže a urobí membránu priepustnou, azoly brzdia jeho syntézu.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Amfotericín B viaže aj cholesterol, preto je toxický aj pre ľudské bunky.</p>'
},
{
  id: "kvasinky-plesne", title: "Kvasinky a plesne", match: ["kvasin\\w*", "plesn\\w*", "hýf\\w*"],
  short: "Dve podoby húb: kvasinky sú jednotlivé bunky, ktoré sa množia pučaním, plesne rastú vo vláknach (hýfach).",
  body: ""
},
{
  id: "in-vivo-vitro", title: "In vivo a in vitro", match: ["in vivo", "in vitro"],
  short: "In vivo = v živom organizme; in vitro = mimo neho, v skúmavke alebo kultúre.",
  body: ""
},
{
  id: "primarna-kultura", title: "Primárna a sekundárna kultúra", match: ["primárn\\w* kultúr\\w*", "sekundárn\\w* kultúr\\w*"],
  short: "Primárna kultúra vzniká priamo z buniek tkaniva; po zriedení do novej misky vznikne sekundárna. Normálne bunky sa v nej delia len obmedzene.",
  body: ""
},
{
  id: "bunkova-linia", title: "Nesmrteľná bunková línia",
  match: ["nesmrteľn\\w* bunkov\\w* líni\\w*", "nesmrteľn\\w* líni\\w*", "bunkov\\w* líni\\w*", "stabilizovan\\w* líni\\w*"],
  short: "Bunky, ktoré sa v kultúre delia bez obmedzenia, lebo majú zapnutú telomerázu a vyradené kontrolné body; zvyčajne pochádzajú z nádoru.",
  body: ""
},
{
  id: "hela", title: "HeLa", csMatch: ["HeLa"],
  short: "Prvá ľudská nesmrteľná bunková línia, z karcinómu krčka maternice (1951); nesie vložený HPV-18 a je silne aneuploidná.",
  body: ""
},
{
  id: "hpv-18", title: "HPV-18", match: ["HPV-18"],
  short: "Typ ľudského papilomavírusu; v genóme HeLa je vložený v oblasti 8q24.21 a zapína susedný gén MYC.",
  body: ""
},
{
  id: "myc", title: "MYC", csMatch: ["MYC", "Myc"],
  short: "Gén, ktorého zapnutie vloženým HPV-18 považujú autori genómu HeLa za pravdepodobný začiatok tohto nádoru; výklad v kapitole o onkogénoch.",
  body: ""
},
{
  id: "aneuploidia", title: "Aneuploidia", match: ["aneuploid\\w*"],
  short: "Počet chromozómov, ktorý nie je celým násobkom sady – chýba alebo prebýva jeden či viac chromozómov.",
  body: ""
},
{
  id: "str-profil", title: "STR profil", csMatch: ["STR"], match: ["krátk\\w* tandemov\\w* opakovan\\w*"],
  short: "Dĺžky krátkych tandemových opakovaní na niekoľkých miestach genómu; ich kombinácia je pre jedinca (aj bunkovú líniu) takmer jedinečná.",
  body: ""
},
{
  id: "fotosynteza", title: "Fotosyntéza", match: ["fotosynt\\w*"],
  short: "Získavanie energie zo svetla v chloroplastoch – zdroj energie rastlinnej bunky.",
  body: ""
},
{
  id: "heterotrofia", title: "Heterotrofia", match: ["heterotrofi\\w*"],
  short: "Výživa hotovými organickými látkami z okolia – živočíchy a huby.",
  body: ""
},
{
  id: "flagelin", title: "Flagelín", match: ["flagelín\\w*"],
  short: "Bielkovina, z ktorej je poskladané vlákno bakteriálneho bičíka; bičík eukaryotov je namiesto toho z mikrotubulov.",
  body: ""
},
{
  id: "sexpilus", title: "Sexpilus", match: ["sexpil\\w*"],
  short: "Dlhšie duté vlákno na povrchu baktérie, ktorým sa spojí s inou baktériou, keď jej odovzdáva DNA (konjugácia).",
  body: ""
},
{
  id: "binarne-delenie", title: "Binárne delenie", match: ["binárn\\w* deleni\\w*"],
  short: "Delenie prokaryotickej bunky na dve: kruhová DNA sa skopíruje, bunka sa predĺži a prstenec z FtsZ ju v strede zaškrtí – bez mitotického vretienka.",
  body: ""
},
{
  id: "mutacia", title: "Mutácia", match: ["mutáci\\w*"],
  short: "Zmena poradia alebo množstva DNA. Väčšina mutácií chorobu nespôsobí; dedičné mutácie dávajú rozdiely, z ktorých vyberá evolúcia.",
  body: ""
},
{
  id: "diferenciacia", title: "Diferenciácia", match: ["diferenciáci\\w*"],
  short: "Premena nešpecializovanej bunky na špecializovanú. DNA ostáva rovnaká, mení sa to, ktoré gény bunka používa.",
  body: ""
},
{
  id: "kmenove-bunky", title: "Kmeňové bunky", match: ["kmeňov\\w* bun\\w*"],
  short: "Nešpecializované bunky, ktoré delením obnovujú samy seba a zároveň dávajú bunky schopné špecializácie.",
  body: ""
},
{
  id: "klon", title: "Klon", match: ["klon", "klonu", "klony"],
  short: "Súbor buniek, ktoré vznikli delením jednej východiskovej bunky, preto sú geneticky takmer rovnaké.",
  body: ""
},
{
  id: "organova-kultura", title: "Orgánová kultúra", match: ["orgánov\\w* kultúr\\w*"],
  short: "Kúsok orgánu udržiavaný v živnom médiu tak, aby jeho bunky zostali vo svojom pôvodnom usporiadaní; vydrží len obmedzený čas.",
  body: ""
},
{
  id: "nekropsia", title: "Nekropsia", match: ["nekropsi\\w*"],
  short: "Odber tkaniva po smrti. Čím neskôr sa urobí, tým viac buniek je rozložených vlastnými enzýmami a tým ťažšie sa kultúra podarí.",
  body: ""
},
{
  id: "tkanivova-banka", title: "Tkanivová banka", match: ["tkanivov\\w* bank\\w*", "tkanivov\\w* bánk\\w*"],
  short: "Pracovisko, ktoré odoberá, vyšetrí, uchová a vydáva tkanivá a bunky na liečbu, napríklad kožu, kosť, chrupku alebo spermie.",
  body: ""
}
);
