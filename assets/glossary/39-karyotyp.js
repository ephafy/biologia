/* Glosár — kap. 39 Karyotyp a jeho vyšetrovanie; fakty z pracovne/39_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "karyogram", title: "Karyogram", kde: "39_karyotyp#sec-39-1",
  match: ["karyogram\\w*"],
  short: "Obraz chromozómov jednej bunky zoradených do párov podľa veľkosti, pruhov a polohy centroméry.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Karyotyp je výbava chromozómov, karyogram jej obraz a idiogram nakreslená schéma; kto ich zamení, zle prečíta nález.</p>"
},
{
  id: "tkanivova-mozaika", title: "Tkanivovo špecifická mozaika", kde: "39_karyotyp#sec-39-2",
  match: ["tkanivovo špecifick\\w* mozaik\\w*"],
  short: "Dve línie buniek s rôznym karyotypom, pričom odchýlku nesú len niektoré tkanivá; karyotyp z krvi ju preto nemusí ukázať a berie sa iné tkanivo.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Tkanivo na karyotyp určuje otázka, nie pohodlie odberu.</p>"
},
{
  id: "pallister-killian", title: "Pallisterov–Killianov syndróm", kde: "39_karyotyp#sec-39-2",
  match: ["Pallister\\w*[–-]Killian\\w*(?: syndróm\\w*)?"],
  short: "Syndróm s tkanivovo špecifickou mozaikou; na karyotyp sa preto vyšetrujú kožné fibroblasty, choriové klky alebo bunky plodovej vody.",
  body: ""
},
{
  id: "pwm", title: "PWM", kde: "39_karyotyp#sec-39-2",
  match: [], csMatch: ["PWM"],
  short: "Mitogén z líčidla (pokeweed mitogen); na rozdiel od fytohemaglutinínu rozbehne delenie aj B-lymfocytov.",
  body: ""
},
{
  id: "hypotonicky-kcl", title: "Hypotonický KCl", kde: "39_karyotyp#sec-39-2",
  match: ["hypotonick\\w* KCl", "hypotonick\\w* roztok\\w* KCl"],
  short: "Roztok KCl s koncentráciou 0,075 mol/l: voda vojde do bunky, tá napuchne a chromozómy sa rozostúpia; potom sa bunky fixujú metanolom s kyselinou octovou.",
  body: ""
},
{
  id: "brdu", title: "Brómdeoxyuridín (BrdU)", kde: "39_karyotyp#sec-39-3",
  match: ["brómdeoxyuridín\\w*"], csMatch: ["BrdU"],
  short: "Látka, ktorou sa v starších postupoch uvoľnil blok metotrexátom, takže bunky vstúpili do mitózy naraz a pribudlo prometafáz; inak sa blok uvoľní tymidínom.",
  body: ""
},
{
  id: "g-pruhy", title: "G-pruhy", kde: "39_karyotyp#sec-39-3",
  match: ["G-pruh\\w*"],
  short: "Vzor pruhov po krátkom pôsobení trypsínu a Giemsovom farbive; tmavé pruhy sú bohaté na páry A–T a majú menej génov, svetlé na G–C. Bežná metóda.",
  body: ""
},
{
  id: "q-pruhy", title: "Q-pruhy", kde: "39_karyotyp#sec-39-3",
  match: ["Q-pruh\\w*"],
  short: "Vzor z chinakrínu, ktorý sa vsunie medzi bázy a svieti; zodpovedá G-pruhom, ale treba fluorescenčný mikroskop. Najjasnejšie svieti koniec dlhého ramena Y.",
  body: ""
},
{
  id: "r-pruhy", title: "R-pruhy", kde: "39_karyotyp#sec-39-3",
  match: ["R-pruh\\w*"],
  short: "Vzor z Giemsy po tepelnej denaturácii, obrátený ku G-pruhom: tmavé sú úseky bohaté na G–C, v ktorých sú prvky Alu.",
  body: ""
},
{
  id: "c-pruhy", title: "C-pruhy", kde: "39_karyotyp#sec-39-3",
  match: ["C-pruh\\w*"],
  short: "Farbenie po hydroxide bárnatom, ktoré zobrazí len konštitutívny heterochromatín: najmä centroméry, veľké bloky pri centromére chromozómov 1, 9 a 16 a koniec dlhého ramena Y.",
  body: ""
},
{
  id: "t-pruhy", title: "T-pruhy", kde: "39_karyotyp#sec-39-3",
  match: ["T-pruh\\w*"],
  short: "Najintenzívnejšie R-pruhy; ležia pri teloméroch a majú najvyšší podiel párov G–C.",
  body: ""
},
{
  id: "nor-farbenie", title: "NOR-farbenie (AgNOR)", kde: "39_karyotyp#sec-39-3",
  match: ["NOR-farben\\w*"], csMatch: ["AgNOR"],
  short: "Dusičnan strieborný sfarbí bielkoviny aktívnych organizátorov jadierka – zhlukov génov pre rRNA na krátkych ramenách piatich akrocentrických párov (13, 14, 15, 21, 22).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> NOR neriadia jadierko: sú to opakované gény pre rRNA a jadierko sa okolo nich tvorí, lebo sa tam rRNA prepisuje.</p>"
},
{
  id: "vysoke-rozlisenie", title: "Vysokorozlišovacie pruhovanie", kde: "39_karyotyp#sec-39-3",
  match: ["vysokorozlišovac\\w* pruhovani\\w*"],
  short: "Pruhovanie prometafáz: chromozóm je dlhší a na haploidnú sadu vidno okolo 850 (až 1 000) pruhov namiesto 400–550 v metafáze; bunky sa zastavia metotrexátom a uvoľnia tymidínom alebo brómdeoxyuridínom.",
  body: "<p class=\"chain\">metotrexát → chýbajú nukleotidy → bunky stoja v S fáze → <b>uvoľnenie bloku → mitóza naraz → prometafázy</b></p>"
},
{
  id: "denverske-skupiny", title: "Denverské skupiny", kde: "39_karyotyp#sec-39-3",
  match: ["denversk\\w* skupin\\w*", "denversk\\w* klasifikáci\\w*"],
  short: "Sedem skupín A–G, do ktorých konferencia v Denveri roku 1960 zaradila ľudské chromozómy podľa dĺžky a polohy centroméry; X patrí ku skupine C, Y ku skupine G, novšie texty ich vedú osobitne ako skupinu H.",
  body: ""
},
{
  id: "centromericky-index", title: "Centromerický index", kde: "39_karyotyp#sec-39-3",
  match: ["centromerick\\w* index\\w*"],
  short: "Podiel kratšieho ramena na dĺžke celého chromozómu; vyjadruje polohu centroméry.",
  body: ""
},
{
  id: "parizska-nomenklatura", title: "Parížska nomenklatúra", kde: "39_karyotyp#sec-39-4",
  match: ["parížsk\\w* nomenklatúr\\w*"],
  short: "Prvý jednotný zápis chromozómov, ich oblastí a pruhov z konferencie v Paríži roku 1971, s ideogramami asi 400 pruhov; vyrástla z neho ISCN.",
  body: ""
},
{
  id: "iscn", title: "ISCN", kde: "39_karyotyp#sec-39-4",
  match: ["International System for Human Cytogenomic Nomenclature"], csMatch: ["ISCN"],
  short: "Medzinárodná nomenklatúra, podľa ktorej sa píše nález: počet chromozómov, pohlavné chromozómy a odchýlky; ISCN 2024 platí pre všetky cytogenomické technológie.",
  body: "<ul><li><b>Karyotyp</b> — 46,XY; 47,XX,+21; 45,X; mozaika s lomkou a počtom buniek: 45,X[12]/46,XX[18].</li><li><b>Miesto</b> — chromozóm, rameno, oblasť, pruh, za bodkou podpruh; čísla rastú od centroméry (7q31.2).</li><li><b>Odchýlka</b> — skratka a v zátvorkách chromozómy a zlomy: t(9;22)(q34;q11).</li></ul>"
},
{
  id: "sky", title: "SKY (spektrálna karyotypizácia)", kde: "39_karyotyp#sec-39-5",
  match: ["spektráln\\w* karyotypizáci\\w*"], csMatch: ["SKY"],
  short: "Viacfarebný karyotyp, ktorý zafarbí každý z 24 rôznych chromozómov človeka inou farbou a meria celé spektrum 400–800 nm; rýchlo nájde translokáciu a pôvod neznámeho fragmentu, inverziu v jednom chromozóme nie.",
  body: ""
},
{
  id: "m-fish", title: "M-FISH", kde: "39_karyotyp#sec-39-5",
  match: [], csMatch: ["M-FISH"],
  short: "Viacfarebný karyotyp, pri ktorom sa farby odčítajú cez filtre (SKY meria spektrum); rovnako ako SKY farbí 24 rôznych chromozómov človeka a inverziu v jednom chromozóme nevidí.",
  body: ""
},
{
  id: "prietokovy-karyotyp", title: "Prietokový karyotyp", kde: "39_karyotyp#sec-39-5",
  match: ["prietokov\\w* karyotyp\\w*"],
  short: "Prietoková cytometria chromozómov v suspenzii: dve fluorescenčné farbivá, pre úseky bohaté na A–T a na G–C, ich roztriedia podľa obsahu DNA a pomeru báz; v histograme vznikne asi sedem skupín píkov pre 24 typov chromozómov.",
  body: ""
},
{
  id: "komet-test", title: "Kométový test", kde: "39_karyotyp#sec-39-5",
  match: ["kométov\\w* test\\w*"],
  short: "Meria zlomy DNA v jednotlivých bunkách, chromozómy nevidí: bunky v agarózovom géli sa lyzujú a podrobia elektroforéze a zlomená DNA vycestuje z jadra do „chvosta“; čím viac zlomov, tým viac DNA v chvoste.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Alkalická verzia zachytí všetky zlomy, neutrálna len dvojvláknové; dlhší chvost znamená viac zlomenej DNA, nie dlhšie pôsobenie mutagénu.</p>"
},
{
  id: "cma", title: "Chromozómový mikročip (CMA)", kde: "39_karyotyp#sec-39-5",
  match: ["chromozómov\\w* mikročip\\w*", "array CGH", "SNP array"], csMatch: ["CMA"],
  short: "Spočíta kópie úsekov po celom genóme a nepotrebuje živé bunky; vidí zmeny od asi 20–200 kb, vyváženú prestavbu nie, lebo sa počet kópií nemení.",
  body: "<ul><li><b>Array CGH</b> — porovná počet kópií úsekov.</li><li><b>SNP array</b> — vidí navyše triploidiu a stratu heterozygotnosti.</li></ul>"
},
{
  id: "sekvenovanie-exomu", title: "Sekvenovanie exómu", kde: "39_karyotyp#sec-39-5",
  match: ["sekvenovani\\w* exómu"],
  short: "Prečíta jednotlivé nukleotidy exómu; zmenu počtu kópií nájde už od asi 100 bp, vyváženú prestavbu ani mozaiku pod 18 % nie.",
  body: ""
},
{
  id: "mikrodelecny-syndrom", title: "Mikrodelečný syndróm", kde: "39_karyotyp#sec-39-5",
  match: ["mikrodelečn\\w* syndróm\\w*"],
  short: "Syndróm, ktorý spôsobí delécia menšia, než rozlíši karyotyp; potvrdí ju lokusová FISH alebo mikročip.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Normálny karyotyp mikrodelečný syndróm nevylúči.</p>"
},
{
  id: "rozpoznatelne-syndromy", title: "Rozpoznateľné syndrómy", kde: "39_karyotyp#sec-39-6",
  match: ["rozpoznateľn\\w* syndróm\\w*"],
  short: "Syndrómy, ktoré sa dajú rozpoznať už podľa klinického obrazu, napríklad Downov; pri porovnaní výťažku karyotypu a mikročipu sa nezapočítavajú.",
  body: ""
}
);
