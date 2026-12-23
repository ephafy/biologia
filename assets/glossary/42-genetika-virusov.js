/* Glosár — kap. 42 Genetika vírusov; fakty z pracovne/42_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "virus", title: "Vírus (obligátny vnútrobunkový parazit)", kde: "42_genetika_virusov#sec-42-1",
  match: ["obligátn\\w* vnútrobunkov\\w* parazit\\w*"],
  short: "Malý parazit, ktorý má genóm z DNA alebo RNA v obale z bielkovín, ktoré kóduje; prepis, preklad a energiu mu dodá až hostiteľská bunka.",
  body: "<p class=\"chain\">virión → vstup do bunky → bunka prekladá vírusové mRNA → nové virióny</p><p class=\"why\"><b>Prečo to je dôležité.</b> Vírus nesie len informáciu; preto sa dá zasiahnuť buď jeho vlastnými bielkovinami, alebo vstupom do bunky.</p>"
},
{
  id: "virion", title: "Virión", kde: "42_genetika_virusov#sec-42-1",
  match: ["virión\\w*"],
  short: "Častica vírusu mimo bunky: genóm v kapside, niekedy v obale; jej úlohou je preniesť genóm do ďalšej bunky.",
  body: ""
},
{
  id: "kapsida", title: "Kapsida, kapsoméra a protoméra", kde: "42_genetika_virusov#sec-42-2",
  match: ["kapsid\\w*", "kapsomér\\w*", "protomér\\w*"],
  short: "Bielkovinový plášť viriónu: protoméry (polypeptidy) sa spájajú do kapsomér a tie do uzavretej kapsidy, ktorá chráni genóm pred nukleázami a viaže virión na receptor.",
  body: "<ul><li><b>Helikálna</b> — protoméry sa ovíjajú v špirále okolo nukleovej kyseliny (vírus tabakovej mozaiky, paramyxovírusy).</li><li><b>Ikosaedrická</b> — mnohosten s 20 trojuholníkovými stenami a 12 vrcholmi (papilomavírus: 72 kapsomér, herpesvírus: 162).</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Kapsida z mnohých kópií niekoľkých bielkovín potrebuje málo génov, preto sa zmestí aj do malého genómu.</p>"
},
{
  id: "nukleokapsida", title: "Nukleokapsida", kde: "42_genetika_virusov#sec-42-2",
  match: ["nukleokapsid\\w*"],
  short: "Genóm vírusu spolu s bielkovinami, ktoré sa naň naviažu, uzavretý v kapside.",
  body: ""
},
{
  id: "obal-viru", title: "Obal vírusu a peploméry", kde: "42_genetika_virusov#sec-42-2",
  match: ["obal\\w* vírus\\w*", "vírusov\\w* obal\\w*", "peploméry?", "obalen\\w* vírus\\w*"],
  short: "Lipidová dvojvrstva z membrány hostiteľskej bunky, ktorou virión pučal; nesie vírusové glykoproteíny (peploméry), podľa ktorých sa určuje okruh hostiteľov a ktoré sú antigénmi viriónu.",
  body: "<ul><li><b>Obalené vírusy</b> — herpesvírusy, chrípka, HIV, vírusy s (−) RNA; sú menej odolné než neobalené.</li><li><b>Neobalené vírusy</b> — pikorna-, reo-, adeno- a parvovírusy; von sa dostanú lýzou.</li></ul>"
},
{
  id: "samoskladanie-kapsidy", title: "Samovoľné a asistované skladanie kapsidy", kde: "42_genetika_virusov#sec-42-2",
  match: ["samovoľn\\w* skladani\\w*", "asistovan\\w* skladani\\w*"],
  short: "Vírus tabakovej mozaiky sa poskladá z oddelenej bielkoviny a RNA sám a RNA určí dĺžku tyčinky; hlavička niektorých fágov rastie na dočasnom lešení z inej bielkoviny, ktoré v hotovej častici chýba.",
  body: ""
},
{
  id: "baltimorova-klasifikacia", title: "Baltimorova klasifikácia", kde: "42_genetika_virusov#sec-42-3",
  match: ["Baltimor\\w*"],
  short: "Rozdelenie vírusov do siedmich tried podľa typu genómu a cesty, ktorou vírus získa mRNA (dsDNA, ssDNA, dsRNA, ssRNA(+), ssRNA(−), RNA s reverznou transkripciou, DNA s reverznou transkripciou); navrhol ju David Baltimore.",
  body: "<p class=\"chain\">genóm vírusu → enzým na mRNA (bunky alebo viriónu) → mRNA → preklad</p><p class=\"why\"><b>Prečo to je dôležité.</b> Z triedy plynie, aký enzým musí virión priniesť a kde sa môže množiť.</p>"
},
{
  id: "rna-plus-minus", title: "(+) RNA a (−) RNA", kde: "42_genetika_virusov#sec-42-3",
  match: ["\\(\\+\\) RNA", "\\(−\\) RNA", "ssRNA\\(\\+\\)", "ssRNA\\(−\\)"],
  short: "(+) RNA slúži hneď ako mRNA, preto je izolovaná RNA z viriónu infekčná; (−) RNA je k mRNA komplementárna, bunka ju prepísať nevie a virión nesie vlastnú transkriptázu.",
  body: "<ul><li><b>(+) RNA</b> — poliovírus, vírus hepatitídy A.</li><li><b>(−) RNA</b> — chrípka, besnota, ebola.</li></ul>"
},
{
  id: "ranne-neskore", title: "Ranné a neskoré vírusové bielkoviny", kde: "42_genetika_virusov#sec-42-3",
  match: ["ranné\\w* (?:vírusov\\w* )?(?:bielkovin\\w*|gén\\w*)", "neskoré\\w* (?:vírusov\\w* )?(?:bielkovin\\w*|gén\\w*)"],
  short: "Gény vírusu sa prepisujú v poradí, ktoré riadia promótory: ranné kódujú regulačné bielkoviny a enzýmy replikácie genómu, neskoré štruktúrne bielkoviny viriónu sa naplno prepíšu až po replikácii genómu.",
  body: ""
},
{
  id: "antireceptor", title: "Antireceptor", kde: "42_genetika_virusov#sec-42-4-1",
  match: ["antireceptor\\w*"],
  short: "Bielkovina na povrchu viriónu, ktorou sa vírus pripojí na receptor bunky; pripojenie nepotrebuje energiu, prienik áno.",
  body: ""
},
{
  id: "tropizmus", title: "Tropizmus vírusu", kde: "42_genetika_virusov#sec-42-4-1",
  match: ["tropizm\\w*"],
  short: "Okruh buniek a tkanív, ktoré vírus nakazí; určujú ho receptory, transkripčné faktory bunky rozpoznávajúce vírusové promótory a schopnosť bunky podporiť replikáciu.",
  body: "<ul><li><b>Poliovírus</b> — ničí nervové bunky s vyššou hustotou receptora CD155.</li><li><b>HIV</b> — CCR5-tropný alebo CXCR4-tropný podľa koreceptora; test tropizmu rozhoduje o liečbe maravirokom.</li></ul>"
},
{
  id: "permisivita", title: "Vnímavosť a permisivita", kde: "42_genetika_virusov#sec-42-4-1",
  match: ["vnímavos\\w*", "permisívn\\w*", "permisivit\\w*"],
  short: "Vnímavá je bunka, ktorá má receptor, takže vírus do nej vstúpi; permisívna je bunka, v ktorej vznikne infekčné potomstvo. Bunka bez receptora môže byť permisívna – po dodaní receptora sa nakazí.",
  body: ""
},
{
  id: "obnazenie", title: "Obnaženie (odpláštenie)", kde: "42_genetika_virusov#sec-42-4-1",
  match: ["obnaženi\\w*", "odpláštení\\w*"],
  short: "Deje po prieniku do bunky, ktorými sa genóm uvoľní z kapsidy a môže pracovať; adenovírus a herpesvírus vypustia DNA pri jadrovom póre priamo do jadra, papilomavírus sa do jadra dostane až v mitóze.",
  body: ""
},
{
  id: "vp4", title: "VP4", kde: "42_genetika_virusov#sec-42-4-1",
  match: [], csMatch: ["VP4"],
  short: "Kapsidová bielkovina poliovírusu (vzniká rozštiepením VP0), ktorá vytvorí v membráne endozómu pór; cez neho prejde RNA do cytoplazmy.",
  body: ""
},
{
  id: "cd155", title: "CD155", kde: "42_genetika_virusov#sec-42-4-1",
  match: [], csMatch: ["CD155"],
  short: "Receptor poliovírusu na povrchu buniek; poliovírus ničí nervové bunky, ktoré ho majú v hustejšom množstve.",
  body: ""
},
{
  id: "negriho-telieska", title: "Negriho telieska", kde: "42_genetika_virusov#sec-42-4-3",
  match: ["Negri\\w* telies\\w*"],
  short: "Zhluky vírusových bielkovín v cytoplazme neurónov pri besnote; typický histologický nález.",
  body: ""
},
{
  id: "lyza-pucanie", title: "Lýza a pučanie", kde: "42_genetika_virusov#sec-42-4-3",
  match: ["pučani\\w* vírus\\w*"],
  short: "Dva spôsoby uvoľnenia viriónov: neobalené vírusy opúšťajú bunku lýzou, obalené pučaním cez membránu s vírusovými glykoproteínmi (chrípka na plazmatickej, herpesvírus na vnútornej jadrovej membráne).",
  body: ""
},
{
  id: "cpe", title: "Cytopatický efekt (CPE)", kde: "42_genetika_virusov#sec-42-5",
  match: ["cytopatick\\w* efekt\\w*"], csMatch: ["CPE"],
  short: "Viditeľná zmena infikovaných buniek v kultúre: zaguľatia sa, strácajú kontakty, zhlukujú sa a splývajú do syncýtií; nemusí znamenať zánik bunky.",
  body: ""
},
{
  id: "lyticky-efekt", title: "Lytický efekt", kde: "42_genetika_virusov#sec-42-5",
  match: ["lytick\\w* efekt\\w*"],
  short: "Zánik bunky pri množivom (lytickom) cykle vírusu: bunka stratí metabolickú aktivitu aj štruktúrnu celistvosť.",
  body: ""
},
{
  id: "sspe", title: "SSPE", kde: "42_genetika_virusov#sec-42-5",
  match: ["subakútn\\w* sklerotizujúc\\w* panencefalit\\w*"], csMatch: ["SSPE"],
  short: "Smrteľná neurodegeneratívna choroba pri perzistentnej infekcii mozgu vírusom osýpok; ukazuje, že perzistentná vírusová infekcia môže bunku zničiť až po rokoch.",
  body: ""
},
{
  id: "hsv-1", title: "HSV-1", kde: "42_genetika_virusov#sec-42-5",
  match: ["herpes simplex vírus\\w* 1"], csMatch: ["HSV-1"],
  short: "Herpesvírus, ktorý nakazí epitel, latentne prežíva v neurónoch a reaktivuje sa; stres reaktiváciu uľahčuje, okrem iného cez glukokortikoidový receptor.",
  body: ""
},
{
  id: "exon-koronavirusov", title: "ExoN koronavírusov", kde: "42_genetika_virusov#sec-42-6",
  match: ["exoribonukleáz\\w*"], csMatch: ["ExoN"],
  short: "Exoribonukleáza koronavírusov (nsp14 s nsp10), ktorá pri kopírovaní RNA odstráni chybne zaradený nukleotid; výnimka medzi RNA vírusmi, ktoré inak korektúru nemajú.",
  body: ""
},
{
  id: "korektura-viru", title: "Korektúra pri replikácii vírusu", kde: "42_genetika_virusov#sec-42-6",
  match: ["korektúr\\w*"],
  short: "Odstránenie chybne zaradeného nukleotidu exonukleázou 3′→5′; DNA polymerázy bunky aj DNA vírusov ju majú, RNA polymerázy RNA vírusov väčšinou nie.",
  body: ""
},
{
  id: "kvazidruh", title: "Kvázidruh", kde: "42_genetika_virusov#sec-42-6",
  match: ["kvázidruh\\w*"],
  short: "Mrak príbuzných mutantov, ktorý vzniká pri chybovom kopírovaní RNA vírusu; potomstvo RNA vírusu preto nie je klon.",
  body: ""
},
{
  id: "atenuacia", title: "Atenuácia", kde: "42_genetika_virusov#sec-42-6",
  match: ["atenuovan\\w*", "atenuáci\\w*"],
  short: "Zníženie patogénnosti vírusu pri zachovanej antigénnosti; atenuovaný mutant vyvolá imunitu bez choroby, preto je základom živých vakcín.",
  body: ""
},
{
  id: "ts-mutant", title: "Teplotne citlivý mutant (ts)", kde: "42_genetika_virusov#sec-42-6",
  match: ["teplotne citliv\\w* mutant\\w*"], csMatch: ["ts mutant\\w*"],
  short: "Podmienený mutant vírusu: pri nižšej teplote sa množí (ts mutant myšieho koronavírusu syntetizuje RNA pri 33 °C), pri vyššej (39,5 °C) nie.",
  body: ""
},
{
  id: "hemaglutinin-neuraminidaza", title: "Hemaglutinín (HA) a neuraminidáza (NA)", kde: "42_genetika_virusov#sec-42-6",
  match: ["hemaglutinín\\w*", "neuraminidáz\\w* \\(NA\\)", "neuraminidáz\\w*"], csMatch: ["HA (?:a|alebo) NA", "NA a M", "HA", "NA"],
  short: "Dve povrchové bielkoviny chrípkového vírusu: hemaglutinín viaže kyselinu sialovú a po okyslení endozómu sprostredkuje splynutie membrán; neuraminidáza je enzým obalu, ktorý pri výstupe odštiepi kyselinu sialovú, a tak nové virióny uvoľní z bunky a zabráni ich zhlukovaniu. Proti obom vznikajú protilátky; neuraminidázu blokujú oseltamivir a zanamivir.",
  body: ""
},
{
  id: "antigenny-drift", title: "Antigénny drift", kde: "42_genetika_virusov#sec-42-6",
  match: ["antigénn\\w* drift\\w*"],
  short: "Priebežné drobné mutácie HA a NA chrípky A aj B, ktoré vyberá imunita populácie; preto sa zloženie vakcíny posudzuje každý rok.",
  body: "<p class=\"chain\">mutácia HA a NA → protilátky ich nerozpoznajú → selekcia imunitou → nový kmeň → nová vakcína</p><p class=\"why\"><b>Prečo to je dôležité.</b> Je to selekcia, nie náhodné kolísanie frekvencie alely ako pri genetickom drifte.</p>"
},
{
  id: "rezistencia-hiv", title: "Rezistencia HIV", kde: "42_genetika_virusov#sec-42-6",
  match: ["rezistenci\\w* HIV"],
  short: "Zmena genómu vírusu, ktorá zníži účinok lieku; mutácie sa nájdu aj v menšinových variantoch kvázidruhu a pri potlačenej vírusovej záťaži vzniká rezistencia menej často.",
  body: ""
},
{
  id: "rekombinacia-virusov", title: "Rekombinácia vírusov", kde: "42_genetika_virusov#sec-42-7",
  match: ["zlom a spojenie", "výmen\\w* templátu", "nereplikatívn\\w* rekombináci\\w*"],
  short: "Výmena úseku genómu pri koinfekcii bunky dvoma príbuznými vírusmi: DNA vírusy zlomom a spojením, RNA vírusy preskokom polymerázy na druhý templát; nereplikatívna rekombinácia spojí RNA bez vírusovej polymerázy.",
  body: ""
},
{
  id: "homologicka-rekombinacia-virusu", title: "Homologická a nehomologická rekombinácia", kde: "42_genetika_virusov#sec-42-7",
  match: ["nehomologick\\w* rekombináci\\w*"],
  short: "Homologická spojí zhodné úseky; nehomologická spojí aj nezhodné, takže sa jeden úsek môže skopírovať dvakrát (duplikácia) alebo vypadnúť (delécia).",
  body: ""
},
{
  id: "reasortment", title: "Reasortment", kde: "42_genetika_virusov#sec-42-7",
  match: ["reasortment\\w*", "reasortant\\w*"],
  short: "Výmena celých segmentov pri koinfekcii vírusom so segmentovaným genómom (chrípka 8 segmentov, rotavírus 11).",
  body: "<p class=\"chain\">ľudský + vtáčí kmeň v jednej bunke → zabalenie segmentov v nových kombináciách → reasortant s HA alebo NA zo zvieraťa</p>"
},
{
  id: "antigenny-shift", title: "Antigénny shift", kde: "42_genetika_virusov#sec-42-7",
  match: ["antigénn\\w* shift\\w*"],
  short: "Náhla veľká zmena chrípky A po reasortmente: nový podtyp s novým HA (aj NA), proti ktorému väčšina ľudí nemá imunitu; hrozí pandémia.",
  body: "<ul><li><b>Pandémie</b> — 1918 H1N1, 1957 H2N2, 1968 H3N2, 2009 H1N1.</li><li><b>1957 a 1968</b> — výmena segmentov medzi ľudským a vtáčím vírusom.</li></ul>"
},
{
  id: "mykovirus", title: "Mykovírusy", kde: "42_genetika_virusov#sec-42-1",
  match: ["mykovírus\\w*"],
  short: "Vírusy, ktoré nakazia huby; niektoré menia virulenciu húb, ktoré spôsobujú choroby rastlín alebo ľudí.",
  body: ""
},
{
  id: "matrixova-bielkovina", title: "Matrixová bielkovina", kde: "42_genetika_virusov#sec-42-2",
  match: ["matrixov\\w* bielkovin\\w*"],
  short: "Bielkovina, ktorá tvorí vrstvu pod obalom viriónu a viaže sa na vnútornú stranu membrány; pri zostavení dáva obalu tvar (M1 chrípky, VP40 eboly).",
  body: ""
},
{
  id: "koronavirus", title: "Koronavírus", kde: "42_genetika_virusov#sec-42-2",
  match: ["koronavírus\\w*"], csMatch: ["SARS-CoV-2"],
  short: "Obalený vírus s jednovláknovou (+) RNA ≈ 30 kb, najdlhším genómom RNA vírusov; štruktúrne bielkoviny S (hrot, viaže receptor), M a E (obal) a N (nukleokapsida). Množí sa v cytoplazme a pučí do medziúseku medzi ER a Golgiho komplexom.",
  body: "<p class=\"chain\">S viaže ACE2 → proteáza bunky naštiepi S → splynutie membrán → (+) RNA = mRNA → replikácia v dvojmembránových vezikulách z ER → pučanie do medziúseku ER–Golgi → exocytóza</p><p class=\"why\"><b>Prečo to je dôležité.</b> Hrot S je cieľom protilátok aj vakcín; vďaka korektúre (ExoN) koronavírus kopíruje svoj dlhý RNA genóm vernejšie než iné RNA vírusy.</p>"
},
{
  id: "ace2", title: "ACE2", kde: "42_genetika_virusov#sec-42-2",
  match: ["angiotenzín konvertujúc\\w* enzým\\w* 2"], csMatch: ["ACE2"],
  short: "Angiotenzín konvertujúci enzým 2 – bielkovina na povrchu buniek (napr. epitelu dýchacích ciest), na ktorú sa viaže hrot S koronavírusu SARS-CoV-2; určuje, ktoré bunky vírus nakazí.",
  body: ""
},
{
  id: "bakteriofag-t4", title: "Bakteriofág T4", kde: "42_genetika_virusov#sec-42-2",
  match: ["bakteriofág\\w* T4", "fág\\w* T4", "kontraktiln\\w* pošv\\w*", "bazáln\\w* doštičk\\w*", "chvostov\\w* vlák\\w*"],
  short: "Fág baktérie E. coli s dvojvláknovou DNA ≈ 170 kb v predĺženej ikosaedrickej hlavičke; krčok s límcom ju spája s chvostom – dutou trubicou v kontraktilnej pošve, ktorá končí šesťbokou bazálnou doštičkou s dlhými a krátkymi chvostovými vláknami.",
  body: "<p class=\"chain\">dlhé vlákna rozpoznajú baktériu → krátke vlákna ukotvia doštičku → pošva sa zmrští → ihla s lyzozýmom prerazí stenu → DNA prejde trubicou do bunky</p>"
},
{
  id: "oseltamivir", title: "Oseltamivir", kde: "42_genetika_virusov#sec-42-4-3",
  match: ["oseltamivir\\w*", "zanamivir\\w*"],
  short: "Liek proti chrípke A aj B, inhibítor neuraminidázy: nové virióny ostanú pripútané ku kyseline sialovej na bunke, takže sa infekcia nešíri na ďalšie bunky (podobne pôsobí zanamivir).",
  body: ""
},
{
  id: "subgenomove-mrna", title: "Subgenómové mRNA", kde: "42_genetika_virusov#sec-42-4-3",
  match: ["subgenómov\\w* (?:mRNA)?"],
  short: "Kratšie mRNA koronavírusu, ktoré vznikajú prepisom z genómu a majú spoločný 3′ koniec; z nich sa prekladajú štruktúrne bielkoviny viriónu.",
  body: ""
}
);
