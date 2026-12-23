/* Glosár — kap. 24 Epigenetika; fakty z pracovne/24_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "epigenetika", title: "Epigenetika", kde: "24_epigenetika#sec-24-1",
  match: ["epigenetik\\w*", "epigenetick\\w* informáci\\w*", "epigenetick\\w* značk\\w*"],
  short: "Informácia, ktorú bunka pri delení odovzdá mimo samotnej sekvencie DNA: chemické značky na DNA a histónoch určia, ktoré gény sa čítajú.",
  body: "<ul><li><b>Nosiče</b> — metylácia DNA, úpravy histónov, nekódujúce RNA, remodelácia nukleozómov.</li><li><b>Vlastnosti</b> — dedí sa pri mitóze, pred ďalšou generáciou sa väčšinou zmaže, mení sa s prostredím a dá sa zvrátiť.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo bunky s rovnakou DNA robia rôzne veci a prečo sa niektoré nádory dajú liečiť liekom, ktorý značku zmaže.</p>"
},
{
  id: "bunkova-pamat", title: "Bunková pamäť", kde: "24_epigenetika#sec-24-1",
  match: ["bunkov\\w* pamä\\w*"],
  short: "Schopnosť bunky odovzdať dcérskym bunkám výber čítaných génov, a tým aj svoju identitu; nesú ju značky v chromatíne.",
  body: ""
},
{
  id: "waddington", title: "Waddington", kde: "24_epigenetika#sec-24-1",
  match: ["Waddington\\w*"],
  short: "Conrad Hal Waddington; v roku 1942 nazval epigenetikou vývinové deje, ktoré vedú od genotypu k fenotypu.",
  body: ""
},
{
  id: "dnmt", title: "DNA-metyltransferáza (DNMT)", kde: "24_epigenetika#sec-24-2",
  match: ["DNA-metyltransferáz\\w*"], csMatch: ["DNMT"],
  short: "Enzým, ktorý prenesie metylovú skupinu zo SAM na uhlík 5 cytozínu v DNA.",
  body: "<ul><li><b>DNMT3A, DNMT3B</b> — zapíšu nový vzor (de novo).</li><li><b>DNMT1</b> — po replikácii vzor skopíruje.</li><li><b>DNMT3L</b> — sama nemetyluje, pomáha DNMT3A v zárodočných bunkách.</li></ul>"
},
{
  id: "dnmt1", title: "DNMT1", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["DNMT1"],
  short: "Udržiavacia DNA-metyltransferáza: s pomocou UHRF1 doplní metyl na nové vlákno naproti metylovanému CpG; zachytia ju azacitidín a decitabín.",
  body: ""
},
{
  id: "dnmt3", title: "DNMT3A a DNMT3B", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["DNMT3A", "DNMT3B", "DNMT3"],
  short: "De novo DNA-metyltransferázy: zakladajú vzor metylácie v zárodočných bunkách a v embryu; aktivuje ich väzba na nemodifikovaný lyzín 4 histónu H3.",
  body: ""
},
{
  id: "dnmt3l", title: "DNMT3L", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["DNMT3L"],
  short: "Bielkovina podobná DNMT3 bez vlastnej aktivity; s DNMT3A tvorí komplex, ktorý v oocyte zapisuje metyláciu vrátane imprintov.",
  body: ""
},
{
  id: "sam", title: "S-adenozylmetionín (SAM)", kde: "24_epigenetika#sec-24-2",
  match: ["S-adenozylmetionín\\w*"], csMatch: ["SAM"],
  short: "Darca metylovej skupiny pre metyltransferázy DNA, histónov aj iných molekúl; po odovzdaní metylu z neho ostane SAH.",
  body: ""
},
{
  id: "sah", title: "S-adenozylhomocysteín (SAH)", kde: "24_epigenetika#sec-24-2",
  match: ["S-adenozylhomocyste\\w*"], csMatch: ["SAH"],
  short: "Zvyšok SAM po odovzdaní metylovej skupiny; so SAM súťaží o metyltransferázy a brzdí ich.",
  body: ""
},
{
  id: "hyperhomocysteinemia", title: "Hyperhomocysteinémia", kde: "24_epigenetika#sec-24-2",
  match: ["hyperhomocysteinémi\\w*"],
  short: "Zvýšený homocysteín v krvi; v bunke pri nej stúpa SAH a klesá SAM, čo mení metyláciu DNA.",
  body: ""
},
{
  id: "5mc", title: "5-metylcytozín (5mC)", kde: "24_epigenetika#sec-24-2",
  match: ["5-metylcytozín\\w*"], csMatch: ["5mC"],
  short: "Cytozín s metylovou skupinou na uhlíku 5; u cicavcov hlavne v CpG. Samovoľnou deamináciou sa mení na tymín.",
  body: ""
},
{
  id: "cpg-ostrov", title: "CpG ostrov", kde: "24_epigenetika#sec-24-2",
  match: ["CpG ostrov\\w*", "ostrov\\w* CpG"],
  short: "Úsek DNA hustý na CpG, dlhý zvyčajne stovky nukleotidov, ktorý pri promótore ostáva bez metylu; má ho viac než polovica ľudských promótorov.",
  body: "<ul><li><b>Bez metylu</b> — gén sa môže čítať.</li><li><b>Metylovaný</b> — normálne na neaktívnom X; v nádore pri umlčaných supresoroch.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Metylácia ostrova promótora je najčastejší spôsob, ako nádor umlčí supresorový gén bez mutácie.</p>"
},
{
  id: "hemimetylovane", title: "Hemimetylované CpG", kde: "24_epigenetika#sec-24-2",
  match: ["hemimetylovan\\w*"],
  short: "CpG po replikácii, ktoré má metyl len na starom vlákne; rozpozná ho UHRF1 a DNMT1 metyl doplní.",
  body: ""
},
{
  id: "uhrf1", title: "UHRF1", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["UHRF1"],
  short: "Bielkovina, ktorá rozpozná hemimetylované CpG za vidlicou a pripúta k nemu DNMT1; bez nej sa metylácia nekopíruje.",
  body: ""
},
{
  id: "iap", title: "IAP", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["IAP"],
  short: "Retrovírusom podobné prvky myšieho genómu (intracisternal A-particles); bez DNMT1 sa odblokujú.",
  body: ""
},
{
  id: "zapisovac-citac-mazac", title: "Zapisovač, čítač a mazač", kde: "24_epigenetika#sec-24-3",
  match: ["zapisovač\\w*", "čítač\\w*", "mazač\\w*"],
  short: "Trojica úloh pri epigenetických značkách: zapisovač značku pridá (HAT, KMT, DNMT), čítač ju rozpozná a niečo privolá (bromodoména, HP1), mazač ju odstráni (HDAC, demetylázy).",
  body: ""
},
{
  id: "acetylacia-histonov", title: "Acetylácia histónov", kde: "24_epigenetika#sec-24-3",
  match: ["acetyláci\\w*", "acetyl-lyzín\\w*"],
  short: "Pripojenie acetylu z acetyl-CoA na lyzín chvosta histónu; zruší kladný náboj, chvost drží DNA slabšie a chromatín sa otvorí.",
  body: "<p class=\"chain\">HAT → acetyl na lyzíne → slabšia väzba s DNA → otvorený chromatín → gén sa číta</p><p class=\"why\"><b>Prečo to je dôležité.</b> Lieky, ktoré brzdia deacetylázy, sa používajú pri niektorých lymfómoch a myelóme.</p>"
},
{
  id: "hat", title: "Histónacetyltransferáza (HAT)", kde: "24_epigenetika#sec-24-3",
  match: ["histónacetyltransferáz\\w*"], csMatch: ["HAT", "CBP", "p300"],
  short: "Enzým, ktorý pripojí acetyl na lyzín histónu; typ A pracuje v jadre (CBP, p300), typ B v cytoplazme acetyluje čerstvo vyrobené históny.",
  body: ""
},
{
  id: "hdac", title: "Históndeacetyláza (HDAC)", kde: "24_epigenetika#sec-24-3",
  match: ["históndeacetyláz\\w*", "deacetyláci\\w*"], csMatch: ["HDAC"],
  short: "Enzým, ktorý z lyzínu histónu odstráni acetyl a chromatín zatvorí; triedy I, IIa, IIb a IV potrebujú zinok, trieda III (sirtuíny) NAD⁺.",
  body: ""
},
{
  id: "sirtuiny", title: "Sirtuíny", kde: "24_epigenetika#sec-24-3",
  match: ["sirtuín\\w*"],
  short: "Históndeacetylázy triedy III závislé od NAD⁺; odoberajú acetyl napríklad z H4K16 a H3K56.",
  body: ""
},
{
  id: "bromodomena", title: "Bromodoména", kde: "24_epigenetika#sec-24-3",
  match: ["bromodomén\\w*"],
  short: "Časť bielkoviny, ktorá rozpozná acetylovaný lyzín histónu; má ju veľa čítačov.",
  body: ""
},
{
  id: "h4k16ac", title: "H4K16ac a H3K56ac", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H4K16ac", "H3K56ac"],
  short: "Acetyl na lyzíne 16 histónu H4 a na lyzíne 56 histónu H3; značky voľného, čitateľného chromatínu, ktoré odoberajú sirtuíny.",
  body: ""
},
{
  id: "metylacia-histonov", title: "Metylácia histónov", kde: "24_epigenetika#sec-24-3",
  match: ["metyláci\\w* histón\\w*", "metyláci\\w* lyzín\\w*"],
  short: "Jeden až tri metyly na lyzíne alebo jeden či dva na arginíne histónu; náboj nemenia, význam určí čítač a miesto značky.",
  body: "<ul><li><b>Prepis</b> — H3K4me3, H3K36me3, H3K79me.</li><li><b>Ticho</b> — H3K9me3, H3K27me3, H4K20me3.</li></ul>"
},
{
  id: "kmt", title: "Lyzínová metyltransferáza (KMT)", kde: "24_epigenetika#sec-24-3",
  match: ["lyzínov\\w* metyltransferáz\\w*"], csMatch: ["KMT"],
  short: "Enzým, ktorý metyluje lyzín histónu; mnohé majú SET doménu.",
  body: ""
},
{
  id: "prmt", title: "PRMT", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["PRMT"],
  short: "Arginínová metyltransferáza: pripojí jeden alebo dva metyly na arginín histónu alebo inej bielkoviny.",
  body: ""
},
{
  id: "set-domena", title: "SET doména", kde: "24_epigenetika#sec-24-3",
  match: ["SET domén\\w*"], csMatch: ["Trithorax"],
  short: "Katalytická časť väčšiny lyzínových metyltransferáz histónov, napríklad bielkovín Trithorax, ktoré metylujú H3K4.",
  body: ""
},
{
  id: "lsd1", title: "LSD1 (KDM1)", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["LSD1", "KDM1"],
  short: "Demetyláza histónov s FAD; odstráni jeden alebo dva metyly z H3K4, s jadrovým receptorom aj z H3K9.",
  body: ""
},
{
  id: "jmjc", title: "Demetylázy JmjC", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["JmjC"],
  short: "Demetylázy histónov s doménou JmjC (podrodiny KDM2 až KDM6); ako TET potrebujú Fe²⁺ a α-ketoglutarát.",
  body: ""
},
{
  id: "h3k4me3", title: "H3K4me3", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K4me3", "H3K4me1"],
  short: "Tri metyly na lyzíne 4 histónu H3 okolo začiatku prepisu; znak promótora čítaného génu; zosilňovač značí H3K4me1.",
  body: ""
},
{
  id: "h3k9me3", title: "H3K9me3", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K9me3", "H3K9me"],
  short: "Tri metyly na lyzíne 9 histónu H3; značka konštitutívneho heterochromatínu, rozpozná ju HP1 a privolá aj metyláciu DNA.",
  body: ""
},
{
  id: "h3k27me3", title: "H3K27me3", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K27me3", "H3K27me"],
  short: "Tri metyly na lyzíne 27 histónu H3 od komplexu PRC2; značka fakultatívneho heterochromatínu, napríklad neaktívneho X a vývinových génov.",
  body: ""
},
{
  id: "h3k36me3", title: "H3K36me3", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K36me3", "H3K36me2", "SETD2"],
  short: "Tri metyly na lyzíne 36 histónu H3 v tele prepisovaného génu (SETD2); privolá DNMT3A a DNMT3B.",
  body: ""
},
{
  id: "h3k79me", title: "H3K79me", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K79me", "Dot1", "DOT1L"],
  short: "Metyl na lyzíne 79 histónu H3 na 5′ konci prepisovaných génov; píše ho Dot1 (u človeka DOT1L) a súvisí s predlžovaním prepisu.",
  body: ""
},
{
  id: "h4k20me3", title: "H4K20me3", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H4K20me3"],
  short: "Tri metyly na lyzíne 20 histónu H4 v heterochromatíne okolo centromér; vznikne po H3K9me3 a HP1.",
  body: ""
},
{
  id: "h3k27ac", title: "H3K27ac", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3K27ac"],
  short: "Acetyl na lyzíne 27 histónu H3; odlíši aktívny zosilňovač od čakajúceho, ktorý má len H3K4me1.",
  body: ""
},
{
  id: "prc2", title: "PRC2", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["PRC2", "EZH1", "EZH2"],
  short: "Komplex Polycomb, ktorý s katalytickou podjednotkou EZH1 alebo EZH2 vytvorí H3K27me3 a gén umlčí; EZH2 brzdí tazemetostat.",
  body: ""
},
{
  id: "prc1", title: "PRC1", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["PRC1", "H2AK119ub"],
  short: "Komplex Polycomb, ktorý pripojí ubikvitín na lyzín 119 histónu H2A (H2AK119ub) a spolu s H3K27me3 drží gén v tichu.",
  body: ""
},
{
  id: "bivalentny-chromatin", title: "Bivalentný chromatín", kde: "24_epigenetika#sec-24-3",
  match: ["bivalentn\\w*"],
  short: "Úsek, ktorý nesie naraz H3K4me3 aj H3K27me3; pri génoch vývinových transkripčných faktorov čaká medzi zapnutím a vypnutím.",
  body: ""
},
{
  id: "h3s10", title: "H3S10ph", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["H3S10", "H3S10pK14ac"],
  short: "Fosfát na seríne 10 histónu H3 od kinázy aurora B v mitóze; s acetylom na K14 ho čítajú bielkoviny 14-3-3.",
  body: ""
},
{
  id: "gh2ax", title: "γH2AX", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["γH2AX", "H2AX"],
  short: "Variant histónu H2AX fosforylovaný na seríne 139 hneď pri dvojvláknovom zlome DNA; je potrebný na opravu a dá sa zviditeľniť protilátkou ako ohnisko.",
  body: ""
},
{
  id: "ubikvitinacia-histonov", title: "Ubikvitinácia histónov", kde: "24_epigenetika#sec-24-3",
  match: ["ubikvitináci\\w*"],
  short: "Pripojenie jedného ubikvitínu na lyzín histónu; H2AK119ub umlčí gén s Polycombom, ubikvitín na H3 nabáda DNMT1.",
  body: ""
},
{
  id: "sumoylacia", title: "Sumoylácia (SUMO)", kde: "24_epigenetika#sec-24-3",
  match: ["sumoyláci\\w*"], csMatch: ["SUMO"],
  short: "Pripojenie malej bielkoviny SUMO, príbuznej ubikvitínu, kaskádou E1 → E2 → E3. Transkripčným faktorom mení aktivitu, stabilitu a umiestnenie; na históne privolá deacetylázy a HP1 a gén umlčí.",
  body: ""
},
{
  id: "adp-ribozylacia", title: "ADP-ribozylácia (PARP)", kde: "24_epigenetika#sec-24-3",
  match: ["ADP-ribozyláci\\w*", "poly\\(ADP-ribóz\\w*\\)"], csMatch: ["PARP1", "PARP2", "PARP"],
  short: "Pripojenie reťazcov ADP-ribózy z NAD⁺ enzýmami PARP1 a PARP2; PARP1 sa pri poškodení DNA silno aktivuje.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Inhibítory PARP sa používajú pri nádoroch s nefunkčným BRCA.</p>"
},
{
  id: "citrulinacia", title: "Citrulinácia", kde: "24_epigenetika#sec-24-3",
  match: ["citrulináci\\w*", "citrulín\\w*"], csMatch: ["PADI4"],
  short: "Premena arginínu na citrulín enzýmom PADI4; citrulín nemá kladný náboj a chromatín sa otvorí.",
  body: ""
},
{
  id: "histonovy-kod", title: "Histónový kód", kde: "24_epigenetika#sec-24-3",
  match: ["histónov\\w* kód\\w*"],
  short: "Pomenovanie myšlienky, že kombináciu značiek na histónoch čítajú čítače a podľa nej sa gén zapne alebo vypne.",
  body: ""
},
{
  id: "demetylacia", title: "Demetylácia DNA", kde: "24_epigenetika#sec-24-4",
  match: ["demetyláci\\w*", "demetyluj\\w*"],
  short: "Strata metylu z cytozínu: pasívna, keď DNMT1 metyl po replikácii nedoplní, alebo aktívna cez TET a opravu DNA.",
  body: "<p class=\"chain\">5mC → TET → 5hmC → 5fC → 5caC → TDG vyreže bázu → oprava → cytozín</p><p class=\"why\"><b>Prečo to je dôležité.</b> V pohlavných bunkách zmaže vzor rodičov vrátane imprintov; azacitidín ju v nádore vyvolá zámerne.</p>"
},
{
  id: "tet", title: "TET", kde: "24_epigenetika#sec-24-4",
  match: [], csMatch: ["TET1", "TET2", "TET3", "TET"],
  short: "Dioxygenázy TET1–3 závislé od Fe²⁺ a α-ketoglutarátu; postupne oxidujú 5mC na 5hmC, 5fC a 5caC. TET1 je hlavne v embryonálnych kmeňových bunkách.",
  body: ""
},
{
  id: "5hmc", title: "5hmC, 5fC a 5caC", kde: "24_epigenetika#sec-24-4",
  match: ["5-hydroxymetylcytozín\\w*", "5-formylcytozín\\w*", "5-karboxylcytozín\\w*"], csMatch: ["5hmC", "5fC", "5caC"],
  short: "Oxidované formy 5-metylcytozínu, ktoré tvorí TET; 5fC a 5caC vyreže TDG.",
  body: ""
},
{
  id: "tdg", title: "Tymín-DNA-glykozyláza (TDG)", kde: "24_epigenetika#sec-24-4",
  match: ["glykozyláz\\w* TDG"], csMatch: ["TDG"],
  short: "Glykozyláza, ktorá vyreže 5fC a 5caC; prázdne miesto doplní bázová excízna oprava cytozínom bez metylu.",
  body: ""
},
{
  id: "imprinting", title: "Genómový imprinting", kde: "24_epigenetika#sec-24-5",
  match: ["imprint\\w*"],
  short: "Stav, keď sa gén číta len z kópie od jedného rodiča, lebo druhú umlčala metylácia zapísaná v gaméte; u človeka desiatky až stovky kandidátov.",
  body: "<p class=\"chain\">zápis v gaméte → prežije zygotu (ZFP57, DNMT1) → kopíruje sa delením → zmaže sa v pohlavných bunkách potomka</p><p class=\"why\"><b>Prečo to je dôležité.</b> Strata čítanej kópie spôsobí Praderov–Williho, Angelmanov, Beckwithov–Wiedemannov či Silverov–Russellov syndróm.</p>"
},
{
  id: "icr", title: "Kontrolná oblasť imprintu (ICR)", kde: "24_epigenetika#sec-24-5",
  match: ["kontroln\\w* oblas\\w* imprint\\w*"], csMatch: ["ICR", "IC1", "IC2", "DMR"],
  short: "Úsek, ktorý riadi celý zhluk imprintovaných génov; je metylovaný len na alele jedného rodiča (diferenciálne metylovaná oblasť).",
  body: ""
},
{
  id: "zfp57", title: "ZFP57 a KAP1", kde: "24_epigenetika#sec-24-5",
  match: [], csMatch: ["ZFP57", "KAP1"],
  short: "ZFP57 sa naviaže na metylovanú sekvenciu TGCCGC imprintu a cez KAP1 privolá DNMT1; imprint tak prežije demetyláciu v zygote.",
  body: ""
},
{
  id: "h19-igf2", title: "H19 a IGF2", kde: "24_epigenetika#sec-24-5",
  match: [], csMatch: ["H19", "IGF2"],
  short: "Imprintované gény na 11p15.5: IGF2 sa číta z otcovskej kópie, H19 z materskej; rozhoduje CTCF na nemetylovanej materskej ICR.",
  body: ""
},
{
  id: "bws", title: "Beckwithov–Wiedemannov syndróm", kde: "24_epigenetika#sec-24-5",
  match: ["Beckwith\\w*[–-]Wiedemann\\w*"],
  short: "Porucha nadmerného rastu z imprintu na 11p15.5: makrozómia, makroglosia, omfalokéla, asymetria tela, hypoglykémia novorodenca, embryonálne nádory.",
  body: "<ul><li><b>Príčiny</b> — strata metylu na materskej IC2 (50 %), otcovská dizómia 11p15.5 (20 %), zisk metylu na materskej IC1 (5 %).</li></ul>"
},
{
  id: "srs", title: "Silverov–Russellov syndróm", kde: "24_epigenetika#sec-24-5",
  match: ["Silver\\w*[–-]Russell\\w*"],
  short: "Rastové obmedzenie od vnútromaternicového obdobia s asymetriou tela; najčastejšie hypometylácia IC1 na 11p15.5 (35–67 %), menej materská dizómia 7.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Lieči sa rastovým hormónom.</p>"
},
{
  id: "cdkn1c", title: "CDKN1C a KCNQ1OT1", kde: "24_epigenetika#sec-24-5",
  match: [], csMatch: ["CDKN1C", "KCNQ1OT1"],
  short: "Imprintované gény domény IC2 na 11p15.5; po strate metylu na materskej IC2 sa číta KCNQ1OT1 a inhibítor cyklu CDKN1C stíchne.",
  body: ""
},
{
  id: "pws", title: "Praderov–Williho syndróm", kde: "24_epigenetika#sec-24-5",
  match: ["Prader\\w*[–-]Willi\\w*"],
  short: "Chýbajú čítané otcovské gény úseku 15q11.2–q13: ťažká hypotónia a zlé pitie dojčaťa, potom prejedanie, obezita a hypogonadizmus.",
  body: "<ul><li><b>Príčina</b> — delécia na otcovskom chromozóme 15 (60–70 %), materská dizómia 15, porucha imprintu.</li><li><b>Dôkaz</b> — metylačný test ukáže len materský vzor.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Riziko pre súrodenca závisí od mechanizmu: väčšinou pod 1 %, niekedy až 50 %.</p>"
},
{
  id: "angelman", title: "Angelmanov syndróm", kde: "24_epigenetika#sec-24-5",
  match: ["Angelman\\w*"],
  short: "Chýba materský UBE3A v neurónoch: ťažké oneskorenie vývinu, takmer chýbajúca reč, ataxia, časté smiatie, mikrocefália a kŕče.",
  body: "<ul><li><b>Príčina</b> — delécia na materskom chromozóme 15 (65–75 %), otcovská dizómia, porucha imprintu, variant UBE3A.</li><li><b>Dôkaz</b> — metylačný test zachytí asi 80 %.</li></ul>"
},
{
  id: "ube3a", title: "UBE3A", kde: "24_epigenetika#sec-24-5",
  match: [], csMatch: ["UBE3A"],
  short: "Gén na 15q11.2–q13; v neurónoch mozgu a miechy sa číta len materská kópia. Jeho strata spôsobí Angelmanov syndróm.",
  body: ""
},
{
  id: "snrpn", title: "SNURF-SNRPN a SNORD116", kde: "24_epigenetika#sec-24-5",
  match: [], csMatch: ["SNURF-SNRPN", "SNRPN", "SNORD116", "MKRN3", "MAGEL2", "NDN", "NPAP1"],
  short: "Otcovsky čítané gény úseku 15q11.2–q13 (s nimi MKRN3, MAGEL2, NDN, NPAP1); ich strata spôsobí Praderov–Williho syndróm.",
  body: ""
},
{
  id: "upd", title: "Uniparentálna dizómia", kde: "24_epigenetika#sec-24-5",
  match: ["uniparentáln\\w* dizómi\\w*", "dizómi\\w*"], csMatch: ["UPD"],
  short: "Obe kópie chromozómu alebo jeho úseku pochádzajú od jedného rodiča; pri imprintovanom úseku chýba čítaná kópia druhého rodiča.",
  body: ""
},
{
  id: "diazoxid", title: "Diazoxid-cholín", kde: "24_epigenetika#sec-24-5",
  match: ["diazoxid\\w*"],
  short: "Liek, ktorý pri Praderovom–Williho syndróme mierni hyperfágiu.",
  body: ""
},
{
  id: "hypermetylacia", title: "Hypermetylácia promótora", kde: "24_epigenetika#sec-24-6",
  match: ["hypermetyláci\\w*", "hypermetylovan\\w*"],
  short: "Metylácia CpG ostrova promótora, ktorý má byť voľný; nesadnú naň transkripčné faktory a gén sa neprepisuje.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Tak nádor umlčí supresorový gén bez mutácie, napríklad MLH1.</p>"
},
{
  id: "hypometylacia", title: "Globálna hypometylácia", kde: "24_epigenetika#sec-24-6",
  match: ["hypometyláci\\w*", "hypometylovan\\w*"],
  short: "Strata metylu v celom genóme nádorovej bunky; chromozómy sú nestabilné a prebúdzajú sa opakovania ako LINE-1.",
  body: ""
},
{
  id: "epigeneticky-aparat", title: "Epigenetický aparát", kde: "24_epigenetika#sec-24-6",
  match: ["epigenetick\\w* aparát\\w*"],
  short: "Zapisovače, čítače, mazače a remodelačné komplexy chromatínu; asi polovica novoobjavených opakovane mutovaných génov nádorov kóduje jeho bielkoviny.",
  body: ""
},
{
  id: "epidriver", title: "Epigenetický driver", kde: "24_epigenetika#sec-24-6",
  match: ["epigenetick\\w* driver\\w*", "epidriver\\w*"],
  short: "Epigenetická zmena, ktorá nádor poháňa; opakom sú sprievodné zmeny, „pasažieri“.",
  body: ""
},
{
  id: "cimp", title: "CIMP", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["CIMP"],
  short: "Fenotyp nádoru s metyláciou mnohých CpG ostrovov naraz; v hrubom čreve často s umlčaným MLH1.",
  body: ""
},
{
  id: "mlh1", title: "MLH1", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["MLH1"],
  short: "Gén opravy chybného párovania; v sporadickom karcinóme hrubého čreva býva umlčaný metyláciou promótora, pri Lynchovom syndróme zmutovaný v zárodočnej línii.",
  body: ""
},
{
  id: "bisulfit", title: "Bisulfitová konverzia", kde: "24_epigenetika#sec-24-7",
  match: ["bisulfit\\w*", "hydrogénsiričitan\\w*"],
  short: "Úprava DNA hydrogénsiričitanom: nemetylovaný cytozín sa zmení na uracil (po PCR tymín), 5-metylcytozín ostane; metylácia sa stane rozdielom sekvencie.",
  body: ""
},
{
  id: "msp", title: "PCR špecifická pre metyláciu (MSP)", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MSP"],
  short: "PCR po bisulfite s primermi, ktoré pasujú len na metylovanú (alebo len na nemetylovanú) verziu úseku.",
  body: ""
},
{
  id: "pyrosekvenovanie", title: "Pyrosekvenovanie", kde: "24_epigenetika#sec-24-7",
  match: ["pyrosekvenovan\\w*"],
  short: "Sekvenovanie, ktoré po bisulfite a PCR zmeria podiel metylu pri každom CpG úseku; používa sa pri MGMT.",
  body: ""
},
{
  id: "ms-hrm", title: "MS-HRM", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MS-HRM"],
  short: "Lacný skríning metylácie po bisulfite podľa krivky topenia produktu PCR.",
  body: ""
},
{
  id: "ms-mlpa", title: "MS-MLPA", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MS-MLPA"],
  short: "Metóda bez bisulfitu: enzým HhaI citlivý na metyl a sondy naraz zmerajú metyláciu aj počet kópií až 55 úsekov; pri Praderovom–Williho a Angelmanovom syndróme určí aj typ delécie.",
  body: ""
},
{
  id: "ddpcr", title: "MS-ddPCR", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MS-ddPCR", "ddPCR"],
  short: "Digitálna PCR v tisícoch kvapôčok, ktorá spočíta metylované molekuly; hodí sa pri malom množstve DNA a mozaike.",
  body: ""
},
{
  id: "tab-seq", title: "TAB-seq a oxBS-seq", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["TAB-seq", "oxBS-seq"],
  short: "Bisulfitové sekvenovania s chemickou úpravou navyše, ktoré oddelia 5hmC od 5mC.",
  body: ""
},
{
  id: "chip", title: "ChIP (imunoprecipitácia chromatínu)", kde: "24_epigenetika#sec-24-7",
  match: ["imunoprecipitáci\\w* chromatín\\w*"], csMatch: ["ChIP", "ChIP-seq"],
  short: "Protilátka proti značke histónu vytiahne chromatín, ktorý ju nesie; pripojenú DNA určí qPCR alebo sekvenovanie (ChIP-seq).",
  body: ""
},
{
  id: "glioblastom", title: "Glioblastóm", kde: "24_epigenetika#sec-24-7",
  match: ["glioblastóm\\w*"],
  short: "Nádor mozgu z glie; metylácia promótora MGMT pri ňom predpovedá odpoveď na alkylačnú liečbu.",
  body: ""
},
{
  id: "sept9", title: "SEPT9", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["SEPT9", "NDRG4", "BMP3"],
  short: "Gén, ktorého metylovaná DNA v plazme je krvný test kolorektálneho karcinómu (FDA) pre dospelých od 50 rokov, ktorí neabsolvujú odporúčaný skríning; zo stolice sa meria NDRG4 a BMP3.",
  body: ""
},
{
  id: "azacitidin", title: "Azacitidín a decitabín", kde: "24_epigenetika#sec-24-7",
  match: ["azacitidín\\w*", "decitabín\\w*"],
  short: "Analógy cytidínu, ktoré sa pri replikácii zabudujú do DNA a zachytia DNMT1; metylácia sa prestane kopírovať a umlčané gény sa znova čítajú.",
  body: "<p class=\"chain\">analóg v DNA → DNMT1 sa naň naviaže a rozloží → nové vlákno bez metylu → gén sa číta</p><p class=\"why\"><b>Prečo to je dôležité.</b> Lieči sa nimi myelodysplázia, decitabínom v EÚ aj akútna myeloidná leukémia.</p>"
},
{
  id: "inhibitory-hdac", title: "Inhibítory HDAC", kde: "24_epigenetika#sec-24-7",
  match: ["inhibítor\\w* HDAC", "vorinostat\\w*", "romidepsín\\w*", "belinostat\\w*", "panobinostat\\w*"],
  short: "Lieky, ktoré brzdia históndeacetylázy: vorinostat a romidepsín pri kožnom T-lymfóme, romidepsín a belinostat pri periférnom T-lymfóme, panobinostat pri myelóme.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Acetylujú aj iné bielkoviny ako históny, napríklad p53.</p>"
},
{
  id: "tazemetostat", title: "Tazemetostat", kde: "24_epigenetika#sec-24-7",
  match: ["tazemetostat\\w*"],
  short: "Inhibítor metyltransferázy EZH2 (2020) pri epiteloidnom sarkóme a folikulárnom lymfóme s mutáciou EZH2.",
  body: ""
},
{
  id: "t-lymfom", title: "Kožný a periférny T-lymfóm", kde: "24_epigenetika#sec-24-7",
  match: ["kožn\\w* T-lymfóm\\w*", "periférn\\w* T-lymfóm\\w*"],
  short: "Lymfómy z T-lymfocytov; pri relapse sa liečia aj inhibítormi HDAC.",
  body: ""
},
{
  id: "folikularny-lymfom", title: "Folikulárny lymfóm", kde: "24_epigenetika#sec-24-7",
  match: ["folikulárn\\w* lymfóm\\w*"],
  short: "Lymfóm, ktorý sa pri mutácii EZH2 dá liečiť tazemetostatom.",
  body: ""
},
{
  id: "epiteloidny-sarkom", title: "Epiteloidný sarkóm", kde: "24_epigenetika#sec-24-7",
  match: ["epiteloidn\\w* sarkóm\\w*"],
  short: "Sarkóm, pri ktorom je schválený tazemetostat.",
  body: ""
},
{
  id: "stella", title: "STELLA", kde: "24_epigenetika#sec-24-4",
  match: [], csMatch: ["STELLA"],
  short: "Materský faktor z oocytu, ktorý v zygote chráni materský genóm pred oxidáciou 5mC enzýmom TET3.",
  body: ""
},
{
  id: "aid-apobec", title: "AID/APOBEC", kde: "24_epigenetika#sec-24-4",
  match: [], csMatch: ["AID/APOBEC"],
  short: "Deaminázy, ktoré menia 5mC na tymín a 5hmC na 5-hydroxymetyluracil; možná druhá cesta aktívnej demetylácie, u cicavcov sporná.",
  body: ""
},
{
  id: "cdh1", title: "CDH1 (E-kadherín)", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["CDH1"],
  short: "Gén E-kadherínu, bielkoviny, ktorá drží epitelové bunky pri sebe; v karcinóme prsníka býva hypermetylovaný.",
  body: ""
},
{
  id: "dapk-rassf1a", title: "DAPK a RASSF1A", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["DAPK", "RASSF1A"],
  short: "Supresory, ktoré podporujú apoptózu a brzdia rastovú signalizáciu; ich hypermetylovaný promótor sa dá zachytiť aj v sére.",
  body: ""
},
{
  id: "gstp1", title: "GSTP1", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["GSTP1"],
  short: "Gén glutatión-S-transferázy π, enzýmu detoxikácie; jeho hypermetylácia patrí k najstálejším nálezom v karcinóme prostaty.",
  body: ""
},
{
  id: "esr1", title: "ESR1", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["ESR1"],
  short: "Gén receptora estrogénu α; v karcinóme prsníka býva hypermetylovaný.",
  body: ""
},
{
  id: "epigeneticky-karcinogen", title: "Epigenetický karcinogén", kde: "24_epigenetika#sec-24-6",
  match: ["negenotoxick\\w*"],
  short: "Látka, ktorá podporí vznik nádoru zmenou epigenetických značiek bez poškodenia DNA; krátkodobé testy mutagenity ju nezachytia.",
  body: ""
},
{
  id: "sdc2", title: "SDC2, SHOX2 a PITX2", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["SDC2", "SHOX2", "PITX2"],
  short: "Gény, ktorých metylácia slúži ako marker: SDC2 v stolici pri kolorektálnej neoplázii, SHOX2 a PITX2 v tkanive nemalobunkového karcinómu pľúc na predpoveď prežitia.",
  body: ""
},
{
  id: "qms-pcr", title: "qMS-PCR", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["qMS-PCR"],
  short: "Kvantitatívna PCR špecifická pre metyláciu; po bisulfite zmeria podiel metylovanej verzie úseku.",
  body: ""
},
{
  id: "wgbs", title: "WGBS a RRBS", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["WGBS", "RRBS"],
  short: "Bisulfitové sekvenovanie celého genómu (WGBS) alebo jeho časti obohatenej o CpG ostrovy po štiepení enzýmom MspI (RRBS); metyláciu určia po bázach.",
  body: ""
},
{
  id: "mre-seq", title: "MRE-seq a CHARM", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MRE-seq", "CHARM"],
  short: "Metódy, ktoré DNA naštiepia enzýmom citlivým na metyl a tak v celom genóme nájdu nemetylované CpG.",
  body: ""
},
{
  id: "medip", title: "MeDIP a MBD-seq", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MeDIP", "MBD-seq"],
  short: "Metódy, ktoré z DNA vylovia metylované úseky protilátkou proti 5mC (MeDIP) alebo bielkovinou viažucou metylované CpG (MBD-seq); rozlíšia oblasti, nie jednotlivé bázy.",
  body: ""
},
{
  id: "pinometostat", title: "Pinometostat", kde: "24_epigenetika#sec-24-7",
  match: ["pinometostat\\w*"],
  short: "Inhibítor metyltransferázy DOT1L, ktorá metyluje H3K79; klinická odpoveď bola skromná.",
  body: ""
},
{
  id: "cdh13", title: "CDH13", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["CDH13"],
  short: "Gén kadherínu 13, ktorý pôsobí ako supresor epitelových nádorov; jeho promótor býva pri nádoroch, napríklad hrubého čreva a prsníka, hypermetylovaný.",
  body: ""
},
{
  id: "mlpa", title: "MLPA", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["MLPA"],
  short: "Multiplexová amplifikácia sond závislá od ligácie: zistí počet kópií mnohých úsekov DNA naraz, napríklad monozómiu 3 a zisk 8q pri uveálnom melanóme.",
  body: ""
},
{
  id: "mecp2-bielkovina", title: "Bielkovina MeCP2", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["MeCP2"],
  short: "Bielkovina, ktorá sa viaže na metylované CpG a privolá komplex s deacetylázou histónov; tak metyl na promótore prekladá na zatvorený chromatín. Jej gén MECP2 leží na X; porucha spôsobí Rettov syndróm.",
  body: ""
},
{
  id: "add-pwwp", title: "Domény ADD a PWWP", kde: "24_epigenetika#sec-24-2",
  match: [], csMatch: ["PWWP", "\\bADD\\b"],
  short: "Regulačné časti DNMT3A a DNMT3B: ADD rozpozná chvost histónu H3 bez metylu na lyzíne 4, PWWP značku H3K36me2/3 v tele génu; určujú, kam enzým zapíše metyl.",
  body: ""
},
{
  id: "dnmt1o", title: "DNMT1o", kde: "24_epigenetika#sec-24-4",
  match: [], csMatch: ["DNMT1o"],
  short: "Oocytová izoforma DNMT1: vajíčko ju uloží do cytoplazmy a embryo ju pri štiepení používa hlavne na udržanie imprintov; do jadra vstúpi len prechodne v štádiu ôsmich buniek.",
  body: ""
},
{
  id: "smug1", title: "SMUG1", kde: "24_epigenetika#sec-24-4",
  match: [], csMatch: ["SMUG1"],
  short: "DNA-glykozyláza, ktorá z DNA vyreže uracil a hlavne 5-hydroxymetyluracil; medzeru doplní bázová excízna oprava.",
  body: ""
},
{
  id: "mst1", title: "Mst1", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["Mst1"],
  short: "Kináza zapnutá pri apoptóze; fosforyluje serín 14 histónu H2B, čo sprevádza zhustenie chromatínu umierajúcej bunky.",
  body: ""
},
{
  id: "fpr4-set2", title: "Fpr4 a Set2", kde: "24_epigenetika#sec-24-3",
  match: [], csMatch: ["Fpr4", "Set2"],
  short: "Bielkoviny kvasiniek: prolylizomeráza Fpr4 mení prolín v chvoste H3 medzi formou cis a trans, metyltransferáza Set2 zapisuje H3K36me; izomerizácia prolínu ovplyvní, či Set2 metyluje.",
  body: ""
},
{
  id: "ctla4", title: "CTLA4", kde: "24_epigenetika#sec-24-6",
  match: [], csMatch: ["CTLA4"],
  short: "Gén brzdového receptora T-lymfocytov CTLA-4; v nádore jeho nemetylovaný promótor sprevádza vyššia expresia a lepšia odpoveď na inhibítory kontrolných bodov.",
  body: ""
},
{
  id: "pluca-markery", title: "CDO1, TAC1, SOX17 a HOXA9", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["CDO1", "TAC1", "SOX17", "HOXA9"],
  short: "Gény, ktorých metylovaný promótor sa v plazme, moči či spúte nachádza pri nemalobunkovom karcinóme pľúc častejšie; skúšajú sa na včasný záchyt.",
  body: ""
},
{
  id: "akr1b1", title: "AKR1B1", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["AKR1B1"],
  short: "Gén aldoketoreduktázy, ktorý býva v karcinóme hrubého čreva hypermetylovaný; spolu so SEPT9 sa skúša ako krvný skríningový marker.",
  body: ""
},
{
  id: "tretia-generacia", title: "Sekvenovanie tretej generácie", kde: "24_epigenetika#sec-24-7",
  match: ["sekvenovan\\w* tretej generáci\\w*"], csMatch: ["SMRT"],
  short: "Čítanie jednotlivých natívnych molekúl DNA (nanopór, SMRT); 5mC rozpozná priamo, bez bisulfitu a PCR.",
  body: ""
},
{
  id: "single-cell-metylacia", title: "scBS-seq a scRRBS", kde: "24_epigenetika#sec-24-7",
  match: [], csMatch: ["scBS-seq", "scRRBS"],
  short: "Bisulfitové sekvenovanie DNA z jednej bunky (celý genóm alebo úseky bohaté na CpG); ukáže, ako sa metylácia líši medzi bunkami.",
  body: ""
},
{
  id: "re-chip", title: "Re-ChIP (sekvenčný ChIP)", kde: "24_epigenetika#sec-24-7",
  match: ["sekvenčn\\w* ChIP"], csMatch: ["re-ChIP", "Re-ChIP"],
  short: "Dve imunoprecipitácie chromatínu po sebe dvoma protilátkami; dokáže, že dve značky sedia na tom istom nukleozóme, napríklad v bivalentnom chromatíne.",
  body: ""
}
);
