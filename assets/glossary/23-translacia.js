/* Glosár — kap. 23 Genetický kód, tRNA a translácia: kód, tRNA, syntetázy, fázy prekladu; fakty z pracovne/23_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "translacia", title: "Translácia (preklad)", kde: "23_translacia#sec-23-1",
  match: ["transláci\\w*"],
  short: "Preklad poradia kodónov mRNA do poradia aminokyselín bielkoviny na ribozóme.",
  body: "<p class=\"chain\">iniciácia (nájsť AUG) → elongácia (cyklus na každý kodón) → terminácia (stop kodón)</p><ul><li><b>Dva adaptéry</b> — syntetáza spojí aminokyselinu s tRNA, tRNA spáruje antikodón s kodónom.</li><li><b>Energia</b> — ATP pri nabití tRNA, GTP na ribozóme.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Ribozóm baktérie sa od ľudského líši, a na tom stojí veľká časť antibiotík.</p>"
},
{
  id: "adapter", title: "Adaptér (Crickova hypotéza)", kde: "23_translacia#sec-23-1",
  match: ["adaptér\\w*"],
  short: "Molekula, ktorá prekladá medzi kodónom a aminokyselinou; F. Crick ju v roku 1958 predpovedal ako RNA, dnes je to tRNA so syntetázou.",
  body: ""
},
{
  id: "aminoacyl-trna-syntetaza", title: "Aminoacyl-tRNA-syntetáza", kde: "23_translacia#sec-23-3",
  match: ["aminoacyl-tRNA-syntetáz\\w*", "syntetáz\\w*(?= (?:ju|nabije|s ATP|omylom))", "histidyl-tRNA-syntetáz\\w*", "glycyl-tRNA-syntetáz\\w*"],
  short: "Enzým, ktorý pripojí aminokyselinu k jej tRNA; spravidla je ich 20, po jednom na aminokyselinu.",
  body: "<p class=\"chain\">aminokyselina + ATP → aminoacyl-AMP → prenos na 3′ koniec CCA → aminoacyl-tRNA</p><ul><li><b>Korektúra</b> — nesprávny aminoacyl-AMP rozloží; odlíši aj izoleucín od valínu.</li><li><b>Meno</b> — podľa aminokyseliny, napríklad histidyl-tRNA-syntetáza.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Ribozóm kontroluje len párovanie antikodónu, chyba syntetázy by prešla do bielkoviny.</p>"
},
{
  id: "geneticky-kod", title: "Genetický kód", kde: "23_translacia#sec-23-2",
  match: ["genetick\\w* kód\\w*"],
  short: "Pravidlo, ktorý kodón mRNA znamená ktorú aminokyselinu alebo koniec reťazca.",
  body: "<ul><li><b>Trojicový</b> — 4³ = 64 kodónov: 61 pre aminokyseliny, 3 stop.</li><li><b>Degenerovaný</b> — aminokyselinu určuje spravidla viac kodónov.</li><li><b>Čítanie</b> — od AUG po trojiciach 5′→3′, bez prekrytia a medzier.</li><li><b>Takmer všade rovnaký</b> — odchýlky hlavne v mitochondriách.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z kódu sa odvodí, čo urobí zámena alebo strata bázy s bielkovinou.</p>"
},
{
  id: "kodon", title: "Kodón", kde: "23_translacia#sec-23-2",
  match: ["kodón(?:u|om|y|ov|och|mi)?\\b", "kodónov\\w*"],
  short: "Trojica susedných báz mRNA, ktorá znamená jednu aminokyselinu alebo stop.",
  body: ""
},
{
  id: "stop-kodon", title: "Stop kodón", kde: "23_translacia#sec-23-2",
  match: ["stop kodón\\w*", "stop\\b(?= kodón)"],
  short: "Kodón UAA, UAG alebo UGA; nemá tRNA, rozpozná ho uvoľňovací faktor a reťazec sa uvoľní.",
  body: ""
},
{
  id: "degenerovany-kod", title: "Degenerovaný (nadbytočný) kód", kde: "23_translacia#sec-23-2",
  match: ["degenerovan\\w*", "nadbytočn\\w*(?= \\))"],
  short: "Vlastnosť kódu: jednu aminokyselinu určuje spravidla viac kodónov, ktoré sa líšia najmä treťou bázou.",
  body: "<p>Opačne nie: kodón GCU znamená len alanín. Po jednom kodóne majú metionín a tryptofán, po šiestich leucín, serín a arginín.</p>"
},
{
  id: "aug", title: "AUG – štartovací kodón", kde: "23_translacia#sec-23-2",
  match: ["štartovac\\w* kodón\\w*"], csMatch: ["AUG"],
  short: "Kodón pre metionín, na ktorom sa začína preklad; určí čítací rámec.",
  body: ""
},
{
  id: "pre-trna", title: "Prekurzor tRNA (pre-tRNA)", kde: "23_translacia#sec-23-3",
  match: ["pre-tRNA", "prekurzor\\w* \\(pre-tRNA\\)"],
  short: "Primárny prepis génu tRNA; je dlhší a až po strihaní koncov, pridaní CCA a úprave báz je z neho zrelá tRNA.",
  body: "<ul><li><b>5′ koniec</b> — odstrihne RNáza P.</li><li><b>3′ koniec</b> — odstrihne RNáza Z.</li><li><b>Intrón</b> — niektoré pre-tRNA ho stratia zostrihom.</li><li><b>Bázy</b> — upravená je asi každá desiata.</li></ul>"
},
{
  id: "rnaza-p", title: "RNáza P", kde: "23_translacia#sec-23-3",
  match: ["RNáz\\w* P\\b"],
  short: "Enzým, ktorý odstrihne 5′ predĺženie pre-tRNA; jeho katalytickou časťou je RNA, je to ribozým.",
  body: ""
},
{
  id: "rnaza-z", title: "RNáza Z (tRNáza Z)", kde: "23_translacia#sec-23-3",
  match: ["RNáz\\w* Z\\b", "tRNáz\\w* Z\\b"],
  short: "Enzým, ktorý odstrihne 3′ predĺženie pre-tRNA; v ľudských mitochondriách túto úlohu plní ELAC2.",
  body: ""
},
{
  id: "aminoacyl-trna", title: "Aminoacyl-tRNA (nabitá tRNA)", kde: "23_translacia#sec-23-3",
  match: ["aminoacyl-tRNA(?!-syntet)", "nabit\\w* tRNA"],
  short: "tRNA, ktorá nesie na 3′ konci CCA svoju aminokyselinu; vstupuje do miesta A ribozómu.",
  body: ""
},
{
  id: "wobble", title: "Wobble (kolísavé párovanie)", kde: "23_translacia#sec-23-3",
  match: ["wobble"],
  short: "Voľnejšie párovanie tretej bázy kodónu s antikodónom; jedna tRNA tak prečíta viac kodónov.",
  body: "<ul><li><b>G v antikodóne</b> — páruje s C aj s U.</li><li><b>Inozín v antikodóne</b> — páruje s U, C aj A.</li><li><b>Mitochondria</b> — vďaka voľnejšiemu párovaniu stačí 22 tRNA.</li></ul><p>Hypotézu navrhol F. Crick v roku 1966.</p>"
},
{
  id: "antisyntetazovy-syndrom", title: "Antisyntetázový syndróm", kde: "23_translacia#sec-23-3",
  match: ["antisyntetázov\\w* syndróm\\w*"], csMatch: ["Anti-Jo-1", "anti-Jo-1"],
  short: "Autoimunitné ochorenie s protilátkami proti aminoacyl-tRNA-syntetázam, napríklad anti-Jo-1.",
  body: "<ul><li><b>Anti-Jo-1</b> — proti histidyl-tRNA-syntetáze.</li><li><b>Prejavy</b> — intersticiálna choroba pľúc, myozitída, artritída.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pri zápale svalov s anti-Jo-1 treba hľadať aj postihnutie pľúc.</p>"
},
{
  id: "gars1", title: "GARS1", kde: "23_translacia#sec-23-3",
  match: [], csMatch: ["GARS1"],
  short: "Gén glycyl-tRNA-syntetázy 1; jeho varianty spôsobujú autozómovo dominantnú axonálnu neuropatiu (CMT2D).",
  body: ""
},
{
  id: "cmt2d", title: "Charcot-Marie-Tooth typu 2D", kde: "23_translacia#sec-23-3",
  match: ["Charcot\\w*-Marie\\w*-Tooth\\w*(?: typu 2D)?"], csMatch: ["CMT2D"],
  short: "Dedičná axonálna neuropatia z variantov génu GARS1; začína spravidla slabosťou rúk.",
  body: "<p>Dedí sa autozómovo dominantne; slabosť rúk môžu sprevádzať poruchy citlivosti, neskôr aj slabosť nôh.</p>"
},
{
  id: "iniciatorova-trna", title: "Iniciátorová tRNA", kde: "23_translacia#sec-23-4",
  match: ["iniciátorov\\w* tRNA", "Met-tRNA"],
  short: "Prvá tRNA prekladu; nesie metionín (v baktérii formylmetionín) a sadne do miesta P na štartovací kodón.",
  body: ""
},
{
  id: "formylmetionin", title: "Formylmetionín", kde: "23_translacia#sec-23-4",
  match: ["formylmetionín\\w*"],
  short: "Upravený metionín, ktorým začína preklad baktérií a mitochondrií.",
  body: ""
},
{
  id: "shine-dalgarno", title: "Shineova-Dalgarnovej sekvencia", kde: "23_translacia#sec-23-4",
  match: ["Shine\\w*-Dalgarn\\w*(?: sekvenci\\w*)?"],
  short: "Úsek bakteriálnej mRNA pár báz pred AUG; páruje s 3′ koncom 16S rRNA a nasmeruje ribozóm na štart.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto baktéria začne preklad aj uprostred polycistrónovej mRNA.</p>"
},
{
  id: "kozakova-sekvencia", title: "Kozakova sekvencia", kde: "23_translacia#sec-23-4",
  match: ["Kozak\\w* sekvenci\\w*"],
  short: "Okolie štartovacieho AUG v eukaryotickej mRNA (5′-ACCAUGG-3′); určuje, ako ochotne ho malá podjednotka ribozómu prijme.",
  body: ""
},
{
  id: "peptidyltransferaza", title: "Peptidyltransferáza", kde: "23_translacia#sec-23-4",
  match: ["peptidyltransferáz\\w*"],
  short: "Činnosť veľkej podjednotky ribozómu, ktorá spojí reťazec s novou aminokyselinou peptidovou väzbou; nesie ju rRNA.",
  body: "<p>Prenesie rastúci reťazec z tRNA v mieste P na aminoskupinu aminokyseliny v mieste A. Zastaví ju chloramfenikol.</p>"
},
{
  id: "uvolnovaci-faktor", title: "Uvoľňovací faktor", kde: "23_translacia#sec-23-4",
  match: ["uvoľňovac\\w* faktor\\w*"], csMatch: ["RF1", "RF2", "eRF1"],
  short: "Bielkovina tvarom podobná tRNA, ktorá sa na stop kodóne naviaže do miesta A a uvoľní hotový reťazec.",
  body: "<ul><li><b>Baktéria</b> — RF1 (UAA, UAG), RF2 (UAA, UGA).</li><li><b>Eukaryot</b> — eRF1 na všetky tri stop kodóny.</li></ul>"
},
{
  id: "ef-tu", title: "EF-Tu a eEF1A", kde: "23_translacia#sec-23-4",
  match: [], csMatch: ["EF-Tu", "eEF1A"],
  short: "Elongačný faktor, ktorý s GTP privedie aminoacyl-tRNA do miesta A; GTP rozloží až pri správnom párovaní.",
  body: ""
},
{
  id: "ef-g", title: "EF-G a eEF2", kde: "23_translacia#sec-23-4",
  match: [], csMatch: ["EF-G\\b", "eEF2"],
  short: "Elongačný faktor, ktorý s GTP posunie ribozóm o jeden kodón; eEF2 vyradí toxín záškrtu.",
  body: ""
},
{
  id: "if-faktory", title: "Iniciačné faktory baktérií (IF)", kde: "23_translacia#sec-23-4",
  match: [], csMatch: ["IF[123]\\b"],
  short: "Bielkoviny bakteriálnej iniciácie: IF3 drží malú podjednotku oddelenú od veľkej a pomáha vybrať štartovací kodón, IF2 s GTP privedie iniciátorovú tRNA.",
  body: ""
},
{
  id: "eif2", title: "eIF2 a eIF4G", kde: "23_translacia#sec-23-4",
  match: [], csMatch: ["eIF2\\b", "eIF4G"],
  short: "Iniciačné faktory eukaryotov: eIF2 s GTP nesie iniciátorovú tRNA na malú podjednotku, eIF4G sa s eIF4E viaže na čiapočku.",
  body: ""
}
);
