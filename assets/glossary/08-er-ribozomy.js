/* Glosár — kap. 8 Endoplazmatické retikulum a ribozómy: ER, premena liekov, sklad vápnika, ribozóm, SRP, skladanie a kontrola; fakty z pracovne/08_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "endoplazmaticke-retikulum", title: "Endoplazmatické retikulum", kde: "08_er_ribozomy#sec-8-1",
  match: ["endoplazmatick\\w* retikul\\w*"], csMatch: ["ER"],
  short: "Súvislá sieť rúrok a vačkov z jednej membrány, asi polovica všetkých membrán bunky; vyrába membrány a bielkoviny na vývoz a skladuje vápnik.",
  body: "<ul><li><b>Drsné</b> — cisterny s ribozómami, bielkoviny.</li><li><b>Hladké</b> — rúrky bez ribozómov, lipidy, steroidy, premena liekov, Ca<sup>2+</sup>.</li></ul>"
},
{
  id: "drsne-er", title: "Drsné ER", kde: "08_er_ribozomy#sec-8-1",
  match: ["drsn\\w* ER", "drsn\\w* endoplazmatick\\w* retikul\\w*"],
  short: "Časť ER pokrytá ribozómami; vyrába bielkoviny na vývoz, do membrán a do lyzozómov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Veľa ho má bunka, ktorá vyváža bielkoviny, napríklad plazmatická bunka; cytoplazma je potom bazofilná.</p>"
},
{
  id: "hladke-er", title: "Hladké ER", kde: "08_er_ribozomy#sec-8-1",
  match: ["hladk\\w* ER", "hladk\\w* endoplazmatick\\w* retikul\\w*"],
  short: "Časť ER bez ribozómov; enzýmy v jej membráne stavajú lipidy a steroidy a v pečeni premieňajú lieky, lúmen skladuje vápnik.",
  body: ""
},
{
  id: "cisterna", title: "Cisterna", kde: "08_er_ribozomy#sec-8-1",
  match: ["cistern(?:a|y|ách|ami|e|u)?(?!\\w)", "cisterien"],
  short: "Plochý uzavretý vačok z membrány; tvar drsného ER aj Golgiho komplexu.",
  body: ""
},
{
  id: "tubul-er", title: "Tubulus ER", kde: "08_er_ribozomy#sec-8-1",
  match: ["tubulov"],
  short: "Rúrka z membrány; typický tvar hladkého ER.",
  body: ""
},
{
  id: "lumen-er", title: "Lúmen ER", kde: "08_er_ribozomy#sec-8-1",
  match: ["lúmen(?:u|e|om)?(?: ER)?(?!\\w)"],
  short: "Uzavretý vnútorný priestor ER, spojený s priestorom medzi membránami jadra; zodpovedá vonkajšku bunky.",
  body: ""
},
{
  id: "plazmaticka-bunka", title: "Plazmatická bunka", kde: "08_er_ribozomy#sec-8-1",
  match: ["plazmatick\\w* bun(?:k\\w*|iek)"],
  short: "Zrelá forma B-lymfocytu, ktorá vyrába protilátky; cytoplazmu má plnú drsného ER.",
  body: ""
},
{
  id: "mikrozom", title: "Mikrozómy", kde: "08_er_ribozomy#sec-8-1",
  match: ["mikrozóm\\w*"],
  short: "Vačky 100–200 nm, na ktoré sa ER rozpadne pri rozbití buniek; v živej bunke neexistujú.",
  body: ""
},
{
  id: "acyltransferaza", title: "Acyltransferáza", kde: "08_er_ribozomy#sec-8-2",
  match: ["acyltransferáz\\w*"],
  short: "Enzým, ktorý pripojí mastnú kyselinu na glycerol; začína stavbu fosfolipidu v ER.",
  body: ""
},
{
  id: "fosfataza", title: "Fosfatáza", kde: "08_er_ribozomy#sec-8-2",
  match: ["fosfatáz\\w*"],
  short: "Enzým, ktorý odštiepi fosfát.",
  body: ""
},
{
  id: "cholinfosfotransferaza", title: "Cholínfosfotransferáza", kde: "08_er_ribozomy#sec-8-2",
  match: ["cholínfosfotransferáz\\w*"],
  short: "Enzým ER, ktorý na diacylglycerol prenesie cholín s fosfátom; vznikne fosfatidylcholín.",
  body: ""
},
{
  id: "steroidne-hormony", title: "Steroidné hormóny", kde: "08_er_ribozomy#sec-8-2",
  match: ["steroidn\\w* hormón\\w*"],
  short: "Hormóny z cholesterolu (kortizol, testosterón, estrogény, progesterón); enzýmy sú rozdelené medzi hladké ER a mitochondriu.",
  body: ""
},
{
  id: "leydigove-bunky", title: "Leydigove bunky", kde: "08_er_ribozomy#sec-8-2",
  match: ["Leydigov\\w* bun(?:k\\w*|iek)"],
  short: "Bunky semenníka medzi kanálikmi, ktoré vyrábajú testosterón; najnápadnejšou organelou je hladké ER.",
  body: ""
},
{
  id: "kora-nadobliciek", title: "Kôra nadobličiek", kde: "08_er_ribozomy#sec-8-2",
  match: ["kôr\\w* nadoblič\\w*"],
  short: "Vonkajšia časť nadobličky; z cholesterolu vyrába kortizol a ďalšie kortikoidy.",
  body: ""
},
{
  id: "zlte-teliesko", title: "Žlté teliesko", kde: "08_er_ribozomy#sec-8-2",
  match: ["žlt\\w* telies\\w*"],
  short: "Zvyšok vaječníkového folikulu po ovulácii (<i>corpus luteum</i>); vyrába progesterón.",
  body: ""
},
{
  id: "cytochrom-p450", title: "Cytochróm P450 (CYP)", kde: "08_er_ribozomy#sec-8-2",
  match: ["cytochróm\\w* P450", "P450"], csMatch: ["CYP(?!\\w)"],
  short: "Skupina enzýmov hladkého ER a mitochondrie, ktoré do látky vložia kyslík; v pečeni robia prvú fázu premeny liekov.",
  body: "<p class=\"chain\">látka rozpustná v tukoch → P450 pridá –OH → transferáza pripojí rozpustnú skupinu → <b>moč</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Induktor enzýmu pridá a liek prestane účinkovať, inhibítor ho zabrzdí a liek sa nahromadí.</p>"
},
{
  id: "cyp3a4", title: "CYP3A4", kde: "08_er_ribozomy#sec-8-2",
  match: ["CYP3A4"],
  short: "Forma cytochrómu P450, ktorá premieňa najviac liekov, asi 30 %; brzdí ju grapefruitová šťava, zvyšuje fenobarbital.",
  body: ""
},
{
  id: "cyp2e1", title: "CYP2E1", kde: "08_er_ribozomy#sec-8-2",
  match: ["CYP2E1"],
  short: "Forma cytochrómu P450, ktorá z paracetamolu robí jedovatý NAPQI; pribúda pri dlhodobom pití alkoholu.",
  body: ""
},
{
  id: "konjugacia-lieku", title: "Konjugácia (fáza II)", kde: "08_er_ribozomy#sec-8-2",
  match: ["konjugovan\\w*", "konjuguje"],
  short: "Pripojenie kyseliny glukurónovej, sulfátu alebo glutatiónu na látku; produkt je rozpustný vo vode a odíde močom.",
  body: ""
},
{
  id: "glukuronyltransferaza", title: "Glukuronyltransferáza", kde: "08_er_ribozomy#sec-8-2",
  match: ["glukuronyltransferáz\\w*"],
  short: "Enzým v lúmene ER, ktorý pripája kyselinu glukurónovú, napríklad na lieky a bilirubín.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> U nedonosenca je jej málo, preto sa chloramfenikol hromadí.</p>"
},
{
  id: "glutation", title: "Glutatión", kde: "08_er_ribozomy#sec-8-2",
  match: ["glutatión(?:u|om|e)?(?!\\w)"],
  short: "Malá molekula s tiolovou skupinou, ktorá zachytáva reaktívne látky; pri predávkovaní paracetamolom sa minie.",
  body: ""
},
{
  id: "glutationtransferaza", title: "Glutatióntransferáza", kde: "08_er_ribozomy#sec-8-2",
  match: ["glutatióntransferáz\\w*"],
  short: "Enzým, väčšinou v cytosole, ktorý na reaktívnu látku pripojí glutatión; produkt odíde močom.",
  body: ""
},
{
  id: "napqi", title: "NAPQI", kde: "08_er_ribozomy#sec-8-2",
  match: ["NAPQI"],
  short: "Jedovatý produkt paracetamolu z CYP2E1; keď ho glutatión nezachytí, viaže sa na bielkoviny pečeňovej bunky a zabije ju.",
  body: ""
},
{
  id: "acetylcystein", title: "N-acetylcysteín", kde: "08_er_ribozomy#sec-8-2",
  match: ["N-acetylcysteín\\w*"],
  short: "Protijed (antidotum) pri otrave paracetamolom; dopĺňa glutatión.",
  body: ""
},
{
  id: "induktor-inhibitor", title: "Induktor a inhibítor enzýmu", kde: "08_er_ribozomy#sec-8-2",
  match: ["induktor\\w*", "inhibítor(?:om)?(?= CYP)"],
  short: "Induktor množstvo enzýmu zvýši, inhibítor jeho prácu zabrzdí.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri liekoch: induktor zníži hladinu iného lieku, inhibítor ju zvýši.</p>"
},
{
  id: "fenobarbital", title: "Fenobarbital", kde: "08_er_ribozomy#sec-8-2",
  match: ["fenobarbital\\w*"],
  short: "Liek proti epilepsii, ktorý v pečeni pridá P450 aj hladké ER a tým zrýchli odbúravanie iných liekov.",
  body: ""
},
{
  id: "paracetamol", title: "Paracetamol", kde: "08_er_ribozomy#sec-8-2",
  match: ["paracetamol\\w*"],
  short: "Liek proti bolesti a horúčke; pri predávkovaní z neho vzniká priveľa NAPQI a odumiera pečeň.",
  body: ""
},
{
  id: "merkapturova-kyselina", title: "Merkaptúrová kyselina", kde: "08_er_ribozomy#sec-8-2",
  match: ["merkaptúrov\\w* kyselin\\w*"],
  short: "Konečná podoba látky spojenej s glutatiónom, ktorá odíde močom.",
  body: ""
},
{
  id: "sarkoplazmaticke-retikulum", title: "Sarkoplazmatické retikulum", kde: "08_er_ribozomy#sec-8-3",
  match: ["sarkoplazmatick\\w* retikul\\w*"],
  short: "Hladké ER svalovej bunky, sklad vápnika.",
  body: "<p class=\"chain\">T tubul → ryanodínový receptor → Ca<sup>2+</sup> von → <b>sťah</b><br>Ca<sup>2+</sup>-ATPáza → Ca<sup>2+</sup> späť → <b>uvoľnenie</b></p>"
},
{
  id: "serca", title: "SERCA (Ca²⁺-ATPáza)", kde: "08_er_ribozomy#sec-8-3",
  match: ["Ca²⁺-ATPáz\\w*"], csMatch: ["SERCA"],
  short: "Pumpa v membráne ER a sarkoplazmatického retikula; za ATP vracia vápnik z cytosolu do lúmenu.",
  body: ""
},
{
  id: "ryanodinovy-receptor", title: "Ryanodínový receptor", kde: "08_er_ribozomy#sec-8-3",
  match: ["ryanodínov\\w* receptor\\w*"], csMatch: ["RYR1"],
  short: "Vápnikový kanál sarkoplazmatického retikula; jeho otvorením sa začne svalový sťah.",
  body: ""
},
{
  id: "t-tubul", title: "T tubul", kde: "08_er_ribozomy#sec-8-3",
  match: ["T tubul\\w*"],
  short: "Vchlípenie membrány svalového vlákna, ktorým vzruch vojde do hĺbky k sarkoplazmatickému retikulu.",
  body: ""
},
{
  id: "troponin-c", title: "Troponín C", kde: "08_er_ribozomy#sec-8-3",
  match: ["troponín\\w* C"],
  short: "Časť troponínu, ktorá viaže Ca<sup>2+</sup>; tým odsunie tropomyozín a dovolí sťah.",
  body: ""
},
{
  id: "tropomyozin", title: "Tropomyozín", kde: "08_er_ribozomy#sec-8-3",
  match: ["tropomyozín\\w*"],
  short: "Vláknitá bielkovina, ktorá v pokoji zakrýva na aktíne miesta pre myozín.",
  body: ""
},
{
  id: "acetylcholinesteraza", title: "Acetylcholínesteráza", kde: "08_er_ribozomy#sec-8-3",
  match: ["acetylcholínesteráz\\w*"],
  short: "Enzým nervovosvalového spojenia, ktorý rozloží acetylcholín a ukončí povel na sťah.",
  body: ""
},
{
  id: "miesta-ape", title: "Miesta A, P a E ribozómu", kde: "08_er_ribozomy#sec-8-4",
  match: ["miest\\w* E", "miest\\w* A", "miesta A, P a E"], csMatch: ["miest(?:o|a|e|om)? [AEP](?!\\w)"],
  short: "Tri miesta pre tRNA v ribozóme.",
  body: "<ul><li><b>A</b> — prichádza nová tRNA s aminokyselinou.</li><li><b>P</b> — tRNA nesie rastúci reťazec.</li><li><b>E</b> — odchádza prázdna tRNA.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bielkovina neodchádza miestom E, ale tunelom veľkej podjednotky.</p>"
},
{
  id: "svedberg", title: "Svedbergova jednotka (S)", kde: "08_er_ribozomy#sec-8-4",
  match: ["Svedbergov\\w* jednotk\\w*"],
  short: "Udáva, ako rýchlo sa častica usádza v ultracentrifúge; závisí aj od tvaru, preto sa hodnoty podjednotiek nesčítavajú.",
  body: ""
},
{
  id: "polyzom", title: "Polyzóm (polyribozóm)", kde: "08_er_ribozomy#sec-8-4",
  match: ["polyzóm\\w*", "polyribozóm\\w*"],
  short: "Rad ribozómov, ktoré naraz čítajú tú istú mRNA; môže byť voľný aj na ER.",
  body: ""
},
{
  id: "tetracykliny", title: "Tetracyklíny", kde: "08_er_ribozomy#sec-8-4",
  match: ["tetracyklín\\w*"],
  short: "Antibiotiká, ktoré sa viažu na podjednotku 30S a nepustia tRNA na miesto A.",
  body: ""
},
{
  id: "chloramfenikol", title: "Chloramfenikol", kde: "08_er_ribozomy#sec-8-4",
  match: ["chloramfenikol\\w*"],
  short: "Antibiotikum, ktoré na podjednotke 50S bráni spájaniu aminokyselín; zasiahne aj mitochondrie a môže utlmiť kostnú dreň.",
  body: ""
},
{
  id: "makrolidy", title: "Makrolidy", kde: "08_er_ribozomy#sec-8-4",
  match: ["makrolid\\w*"],
  short: "Antibiotiká, ktoré sa viažu v tuneli podjednotky 50S a brzdia vychádzajúci reťazec.",
  body: ""
},
{
  id: "signalna-sekvencia", title: "Signálna sekvencia", kde: "08_er_ribozomy#sec-8-5",
  match: ["signáln\\w* sekvenci\\w*"],
  short: "Úsek asi 20 aminokyselín s nepolárnym stredom, zvyčajne na začiatku reťazca; pošle ribozóm k ER a potom sa odstrihne.",
  body: ""
},
{
  id: "srp", title: "SRP – častica, ktorá rozpozná signál", kde: "08_er_ribozomy#sec-8-5",
  match: ["signal recognition particle"], csMatch: ["SRP"],
  short: "Šesť bielkovín a jedna RNA: naviaže signálnu sekvenciu, pozastaví syntézu a dovedie ribozóm k receptoru na ER.",
  body: ""
},
{
  id: "translokon", title: "Translokon (Sec61)", kde: "08_er_ribozomy#sec-8-5",
  match: ["translokon\\w*"],
  short: "Bielkovinový kanál v membráne ER, ktorým reťazec počas syntézy prechádza do lúmenu alebo nabok do membrány.",
  body: ""
},
{
  id: "signalna-peptidaza", title: "Signálna peptidáza (signaláza)", kde: "08_er_ribozomy#sec-8-5",
  match: ["signáln\\w* peptidáz\\w*", "signaláz\\w*"],
  short: "Enzým v membráne ER, ktorý z reťazca odstrihne signálnu sekvenciu.",
  body: ""
},
{
  id: "kotranslacny", title: "Kotranslačný prechod", kde: "08_er_ribozomy#sec-8-5",
  match: ["kotranslačn\\w*"],
  short: "Reťazec prechádza do ER už počas syntézy na ribozóme, nie až po nej.",
  body: ""
},
{
  id: "riboforin", title: "Riboforíny", kde: "08_er_ribozomy#sec-8-5",
  match: ["riboforín\\w*"],
  short: "Bielkoviny drsného ER, súčasť enzýmu, ktorý pri translokone pripája cukrový strom.",
  body: ""
},
{
  id: "n-glykozylacia", title: "N-glykozylácia", kde: "08_er_ribozomy#sec-8-6",
  match: ["N-glykozyláci\\w*"],
  short: "Pripojenie hotového stromu zo 14 cukrov na dusík asparagínu počas syntézy v ER.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Z úprav stromu sa pozná, či je bielkovina zložená; dokončí ich Golgiho komplex.</p>"
},
{
  id: "o-glykozylacia", title: "O-glykozylácia", kde: "08_er_ribozomy#sec-8-6",
  match: ["O-glykozyláci\\w*"],
  short: "Pripájanie cukrov po jednom na kyslík serínu alebo treonínu, väčšinou až v Golgiho komplexe.",
  body: ""
},
{
  id: "oligosacharyltransferaza", title: "Oligosacharyltransferáza", kde: "08_er_ribozomy#sec-8-6",
  match: ["oligosacharyltransferáz\\w*"],
  short: "Enzým pri translokone, ktorý prenesie celý cukrový strom z dolicholu na asparagín.",
  body: ""
},
{
  id: "dolichol", title: "Dolichol", kde: "08_er_ribozomy#sec-8-6",
  match: ["dolichol\\w*"],
  short: "Lipid v membráne ER, na ktorom sa vopred postaví cukrový strom pre N-glykozyláciu.",
  body: ""
},
{
  id: "disulfidizomeraza", title: "Disulfidizomeráza", kde: "08_er_ribozomy#sec-8-6",
  match: ["disulfidizomeráz\\w*"],
  short: "Enzým lúmenu ER, ktorý disulfidové väzby rozpája a spája, kým nevzniknú správne dvojice.",
  body: ""
},
{
  id: "bip", title: "BiP", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["BiP"],
  short: "Chaperón lúmenu ER z rodiny Hsp70; drží nezložené reťazce, kým sa neposkladajú.",
  body: ""
},
{
  id: "kalnexin", title: "Kalnexín a kalretikulín", kde: "08_er_ribozomy#sec-8-6",
  match: ["kalnexín\\w*", "kalretikulín\\w*"],
  short: "Chaperóny ER, ktoré držia glykoproteín, kým má na cukrovom strome poslednú glukózu; nezložený dostane ďalší pokus.",
  body: ""
},
{
  id: "erad", title: "ERAD", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["ERAD"],
  short: "Odbúranie chybnej bielkoviny z ER.",
  body: "<p class=\"chain\">chybný tvar → kanálom späť do cytosolu → ubikvitín → <b>proteazóm</b></p>"
},
{
  id: "upr", title: "UPR – odpoveď na nezložené bielkoviny", kde: "08_er_ribozomy#sec-8-6",
  match: ["odpove\\w* na nezložené bielkoviny"], csMatch: ["UPR"],
  short: "Poplach ER, keď sa v lúmene hromadia chybné bielkoviny: menej novej syntézy, viac chaperónov a odbúravania.",
  body: "<ul><li><b>PERK</b> — brzdí transláciu.</li><li><b>IRE1</b> — cez faktor XBP1 zapne gény ER.</li><li><b>ATF6</b> — po rozštiepení v Golgiho komplexe zapne gény chaperónov.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď stres trvá, faktor CHOP spustí apoptózu.</p>"
},
{
  id: "stres-er", title: "Stres ER", kde: "08_er_ribozomy#sec-8-6",
  match: ["stres\\w* ER"],
  short: "Stav, keď nezložených bielkovín v lúmene pribúda rýchlejšie, než ich ER stíha zložiť alebo odbúrať.",
  body: ""
},
{
  id: "perk", title: "PERK", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["PERK"],
  short: "Senzor stresu v membráne ER; fosforyláciou faktora eIF2α zabrzdí transláciu.",
  body: ""
},
{
  id: "ire1", title: "IRE1", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["IRE1"],
  short: "Senzor stresu ER; zostrihne mRNA faktora XBP1, ktorý zapne gény pre väčšiu kapacitu ER.",
  body: ""
},
{
  id: "atf6", title: "ATF6", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["ATF6"],
  short: "Senzor stresu ER; v Golgiho komplexe sa rozštiepi a jeho časť v jadre zapne gény chaperónov.",
  body: ""
},
{
  id: "chop", title: "CHOP", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["CHOP"],
  short: "Transkripčný faktor, ktorý pri dlhom strese ER posunie bunku k apoptóze.",
  body: ""
},
{
  id: "bortezomib", title: "Bortezomib", kde: "08_er_ribozomy#sec-8-6",
  match: ["bortezomib\\w*"],
  short: "Liek na myelóm; zablokuje proteazóm a bunka plná protilátok zahynie na stres ER.",
  body: ""
},
{
  id: "myelom", title: "Mnohopočetný myelóm", kde: "08_er_ribozomy#sec-8-6",
  match: ["myelóm\\w*"],
  short: "Nádor z plazmatických buniek, ktorý vyrába veľa protilátky alebo jej časti.",
  body: ""
},
{
  id: "aat-deficit", title: "Deficit α₁-antitrypsínu", kde: "08_er_ribozomy#sec-8-6",
  match: ["deficit\\w* α1-antitrypsín\\w*", "α1-antitrypsín\\w*", "α₁-antitrypsín\\w*"],
  short: "Dedičná choroba, pri ktorej bielkovina uviazne v ER pečene a v pľúcach chýba.",
  body: "<ul><li><b>Pľúca</b> — elastáza bez brzdy, emfyzém.</li><li><b>Pečeň</b> — polyméry v ER, cirhóza.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Doplnenie bielkoviny pomáha pľúcam, pečeni nie.</p>"
},
{
  id: "serpina1", title: "SERPINA1", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["SERPINA1"],
  short: "Gén α₁-antitrypsínu; variant Z sa v ER zle zloží a zlepí do polymérov.",
  body: ""
},
{
  id: "emfyzem", title: "Emfyzém", kde: "08_er_ribozomy#sec-8-6",
  match: ["emfyzém\\w*"],
  short: "Trvalé rozšírenie vzdušných priestorov pľúc po zničení stien alveol.",
  body: ""
},
{
  id: "cdg", title: "Vrodené poruchy glykozylácie", kde: "08_er_ribozomy#sec-8-6",
  match: ["vroden\\w* poruch\\w* glykozyláci\\w*"],
  short: "Skupina väčšinou recesívnych chorôb s chybnou stavbou alebo úpravou cukrového stromu; postihuje naraz mozog, pečeň aj črevo.",
  body: ""
},
{
  id: "pmm2", title: "PMM2", kde: "08_er_ribozomy#sec-8-6",
  match: [], csMatch: ["PMM2"],
  short: "Gén enzýmu, ktorý pripravuje manózu na glykozyláciu; jeho porucha je najčastejšia vrodená porucha glykozylácie.",
  body: ""
},
{
  id: "transferin", title: "Transferín", kde: "08_er_ribozomy#sec-8-6",
  match: ["transferín\\w*"],
  short: "Bielkovina krvi, ktorá prenáša železo; podľa počtu jej cukrov sa hľadajú vrodené poruchy glykozylácie.",
  body: ""
}
);
