/* Glosár — kap. 4 Nukleové kyseliny a gény: stavba DNA a RNA, hybridizácia, genóm, gén; fakty z pracovne/04_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "dna", title: "DNA", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["deoxyribonukleov\\w* kyselin\\w*", "kyselin\\w* deoxyribonukleov\\w*"], csMatch: ["DNA"],
  short: "Dve protibežné vlákna nukleotidov, ktorých bázy sa párujú A–T a G–C; poradie báz je dedičná informácia bunky.",
  body: "<p class=\"chain\">jedno vlákno → určuje druhé → <b>informácia sa dá skopírovať aj vyhľadať</b></p>"
},
{
  id: "rna", title: "RNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["ribonukleov\\w* kyselin\\w*", "kyselin\\w* ribonukleov\\w*"], csMatch: ["RNA"],
  short: "Reťazec nukleotidov s ribózou a uracilom, spravidla jednovláknový; prenáša správu z DNA a zložený do tvaru aj sám pracuje.",
  body: "<ul><li><b>mRNA</b> — správa pre ribozóm.</li><li><b>rRNA</b> — stavba ribozómu a spájanie aminokyselín.</li><li><b>tRNA</b> — prináša aminokyseliny.</li><li><b>Malé RNA</b> — úprava prepisu a tlmenie génov.</li></ul>"
},
{
  id: "nukleove-kyseliny", title: "Nukleové kyseliny", kde: "04_nukleove_kyseliny_geny#sec-4-1",
  match: ["nukleov(?:á|é|ej|ú|ou|ých|ým|ými) kyselin\\w*"],
  short: "DNA a RNA – dlhé reťazce nukleotidov, ktoré uchovávajú dedičnú informáciu a pomáhajú ju čítať.",
  body: "<p class=\"chain\">poradie nukleotidov → <b>poradie aminokyselín</b></p>"
},
{
  id: "nukleotid", title: "Nukleotid a nukleozid", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["nukleotid\\w*", "nukleozid\\w*"],
  short: "Nukleotid je báza, cukor a fosfát – stavebná jednotka DNA a RNA; bez fosfátu sa volá nukleozid.",
  body: ""
},
{
  id: "n-glykozidova", title: "N-glykozidová väzba", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["N-glykozidov\\w* väz\\w*"],
  short: "Väzba medzi dusíkatou bázou a cukrom nukleotidu.",
  body: ""
},
{
  id: "puriny", title: "Puríny a pyrimidíny", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["purín\\w*", "pyrimidín\\w*", "adenín\\w*", "guanín\\w*", "cytozín\\w*", "tymín\\w*", "uracil\\w*"],
  short: "Dve skupiny dusíkatých báz: puríny majú dva kruhy, pyrimidíny jeden; v páre stojí vždy jeden purín oproti jednému pyrimidínu.",
  body: "<ul><li><b>Puríny</b> — adenín (A), guanín (G).</li><li><b>Pyrimidíny</b> — cytozín (C), tymín (T), v RNA uracil (U).</li></ul>"
},
{
  id: "deoxyriboza", title: "Deoxyribóza a ribóza", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["deoxyribóz\\w*", "ribóz\\w*"],
  short: "Päťuhlíkové cukry nukleových kyselín; ribóza má na uhlíku 2′ skupinu OH, ktorá deoxyribóze chýba – preto je RNA menej stála.",
  body: ""
},
{
  id: "fosfodiesterova", title: "Fosfodiesterová väzba", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["fosfodiesterov\\w* väz\\w*"],
  short: "Pevné spojenie cez fosfát medzi uhlíkom 5′ jedného cukru a 3′ susedného; drží poradie báz, teplo ju nezruší, nukleáza áno.",
  body: ""
},
{
  id: "dvojzavitnica", title: "Dvojzávitnica", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["dvojzávitnic\\w*"],
  short: "Sekundárna štruktúra DNA: dve protibežné vlákna stočené okolo spoločnej osi, kostra zvonka, spárované bázy vnútri.",
  body: "<ul><li><b>Komplementarita</b> — A–T, G–C.</li><li><b>Antiparalelnosť</b> — vlákna bežia proti sebe.</li><li><b>Vrstvenie báz</b> — hydrofóbne sily vnútri.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Slabé väzby medzi vláknami dovolia DNA rozpliesť, prečítať a znova zavrieť.</p>"
},
{
  id: "komplementarita", title: "Komplementarita báz", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["komplementar\\w*", "komplementárn\\w*"],
  short: "Presné párovanie adenínu s tymínom (v RNA s uracilom) a guanínu s cytozínom; podľa jedného vlákna sa dá doplniť druhé.",
  body: ""
},
{
  id: "antiparalelnost", title: "Antiparalelnosť", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["antiparaleln\\w*", "protibežn\\w* vlákn\\w*"],
  short: "Opačný smer dvoch vlákien: koncu 5′ jedného zodpovedá koniec 3′ druhého.",
  body: ""
},
{
  id: "chargaff", title: "Chargaffove pravidlá", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["Chargaff\\w*"],
  short: "V dvojvláknovej DNA je adenínu toľko čo tymínu a guanínu toľko čo cytozínu, a preto purínov toľko čo pyrimidínov (A + G = C + T); zo zastúpenia jednej bázy sa dajú vypočítať ostatné tri.",
  body: ""
},
{
  id: "formy-dna", title: "Formy DNA: A, B, Z", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["[ABZ]-form\\w*", "Z-DNA", "B-DNA"],
  short: "Tri tvary tej istej závitnice; ktorý vznikne, závisí od poradia báz, vody a soli.",
  body: "<ul><li><b>B</b> — pravotočivá, 10 párov na závit; bežná v bunke.</li><li><b>A</b> — pravotočivá, širšia, 11 párov; DNA bez vody, dvojvláknová RNA, hybrid DNA–RNA.</li><li><b>Z</b> — ľavotočivá, užšia, 12 párov; úseky so striedaním G a C, veľa soli.</li></ul>"
},
{
  id: "triplex", title: "Triplex (H-DNA)", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["triplex\\w*", "H-DNA"],
  short: "DNA, do ktorej veľkého žliabku sa uložilo tretie vlákno; H-DNA vzniká sama v zrkadlovo opakovanom úseku, kde má jedno vlákno len puríny a druhé len pyrimidíny.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Na triplexe sa zasekne prepis aj kopírovanie a miesto ľahšie mutuje.</p>"
},
{
  id: "watson-crick", title: "Watson, Crick, Franklinová a Wilkins", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["Watson\\w*", "Crick\\w*", "Franklinov\\w*", "Wilkins\\w*"],
  short: "Autori objavu dvojzávitnice: James Watson a Francis Crick zostavili v roku 1953 jej model z röntgenových obrazov DNA, ktoré získali Rosalind Franklinová a Maurice Wilkins.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nobelovu cenu dostali v roku 1962 Watson, Crick a Wilkins.</p>"
},
{
  id: "hoogsteen", title: "Hoogsteenove väzby", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["Hoogsteen\\w*"],
  short: "Vodíkové väzby, ktorými sa báza viaže na inú plochu partnera než pri párovaní A–T a G–C; držia tretie vlákno triplexu (napríklad trojicu T·A·T).",
  body: ""
},
{
  id: "konce-vlakna", title: "5′ a 3′ koniec vlákna", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["[35]′ kon(?:iec|ca|ci|com)"],
  short: "Dva rozdielne konce vlákna nukleovej kyseliny: na 5′ konci ostáva voľný fosfát, na 3′ konci voľná skupina OH.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nový nukleotid sa pripája len k 3′-OH, preto vlákno rastie smerom 5′→3′.</p>"
},
{
  id: "krizova-struktura", title: "Krížová štruktúra DNA", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["krížov\\w* štruktúr\\w*"],
  short: "Tvar, ktorý vznikne, keď sa v palindróme každé vlákno DNA spáruje samo so sebou a z dvojzávitnice vystúpia dve ramená proti sebe.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Také miesto sa ľahšie zlomí, preto na ňom vznikajú prestavby chromozómov.</p>"
},
{
  id: "superzavitnica", title: "Superzávitnica", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["superzávitnic\\w*"],
  short: "Dvojzávitnica skrútená sama okolo seba, lebo je pretočená alebo nedotočená; vzniká pri prepise a kopírovaní.",
  body: ""
},
{
  id: "minoritne-bazy", title: "Minoritné bázy", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["minoritn\\w* báz\\w*"],
  short: "Upravené podoby hlavných báz.",
  body: "<ul><li><b>5-metylcytozín</b> — riadi ľudské gény.</li><li><b>5-hydroxymetylcytozín</b> — bakteriofágy T2, T4, T6 ho majú namiesto cytozínu.</li><li><b>Dihydrouridín, pseudouridín (Ψ)</b> — v ramenách tRNA.</li></ul>"
},
{
  id: "bakteriofag", title: "Bakteriofág",
  match: ["bakteriofág\\w*", "fág(?:u|y|e|om|ov|och|mi)?"],
  short: "Vírus, ktorý napáda baktérie.",
  body: ""
},
{
  id: "hybridizacia", title: "Hybridizácia", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["hybridizáci\\w*", "hybridizoval\\w*"],
  short: "Spojenie dvoch komplementárnych jednovlákien rôzneho pôvodu; značená sonda tak vo vzorke nájde hľadaný úsek.",
  body: "<p class=\"chain\">ohrev → jednovlákna → sonda + ochladenie → <b>signál na komplementárnom mieste</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> O presnosti rozhoduje teplota: príliš nízka dá falošne pozitívny nález, príliš vysoká falošne negatívny.</p>"
},
{
  id: "sonda", title: "Sonda", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["sond(?:a|y|e|u|ou|ách|ám|ami)", "sond"],
  short: "Jednovláknový úsek DNA alebo RNA so známym poradím a značkou (fluorescenčnou alebo rádioaktívnou), ktorý sa naviaže na komplementárne miesto.",
  body: ""
},
{
  id: "tm", title: "Teplota topenia (Tm)", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["teplot\\w* topenia"], csMatch: ["Tm"],
  short: "Teplota, pri ktorej je polovica dvojvlákien DNA rozdelená; stúpa s dĺžkou úseku a s podielom párov G–C.",
  body: ""
},
{
  id: "pcr", title: "PCR – polymerázová reťazová reakcia", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["polymerázov\\w* reťazov\\w* reakci\\w*"], csMatch: ["PCR"],
  short: "Opakovaný ohrev a ochladenie, pri ktorom polymeráza zakaždým dokopíruje úsek ohraničený dvoma krátkymi štartovacími vláknami, a tak ho zmnoží.",
  body: ""
},
{
  id: "nukleaza", title: "Nukleáza", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["nukleáz\\w*", "exonukleáz\\w*", "endonukleáz\\w*"],
  short: "Enzým, ktorý štiepi fosfodiesterové väzby nukleovej kyseliny, teda ničí jej poradie.",
  body: "<ul><li><b>Exonukleáza</b> — uberá nukleotidy od konca.</li><li><b>Endonukleáza</b> — strihá vnútri vlákna.</li><li><b>Reštrikčná endonukleáza</b> — strihá v presnom krátkom poradí.</li></ul>"
},
{
  id: "palindrom", title: "Palindróm", kde: "04_nukleove_kyseliny_geny#sec-4-2",
  match: ["palindróm\\w*"],
  short: "Úsek DNA, ktorého poradie je na oboch vláknach v smere 5′→3′ rovnaké, napríklad GAATTC; často ho rozpoznávajú reštrikčné enzýmy; môže sa rozvetviť do krížovej štruktúry.",
  body: ""
},
{
  id: "fish", title: "FISH", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["in situ hybridizáci\\w*", "fluorescenčn\\w* in situ hybridizáci\\w*"], csMatch: ["FISH"],
  short: "Fluorescenčná sonda sa naviaže na svoj úsek priamo na chromozóme alebo v jadre a vo fluorescenčnom mikroskope svieti ako bod.",
  body: "<ul><li><b>Dva body</b> — úsek majú oba chromozómy.</li><li><b>Jeden bod</b> — delécia na jednom z nich.</li><li><b>Tri body</b> — nadbytočná kópia.</li></ul>"
},
{
  id: "delecia-22q11", title: "Delécia 22q11.2 (DiGeorgeov syndróm)", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["DiGeorge\\w*(?: syndróm\\w*)?", "delécia 22q11\\.2", "deléciu 22q11\\.2", "22q11\\.2"],
  short: "Chýbanie 2,5–3 miliónov párov báz (30–40 génov) na jednom chromozóme 22; asi 10 % prípadov je zdedených.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príliš malá zmena na obyčajný karyotyp – ukáže ju FISH so sondou na tento úsek alebo DNA čip.</p>"
},
{
  id: "dna-cip", title: "DNA čip", kde: "04_nukleove_kyseliny_geny#sec-4-3",
  match: ["DNA čip\\w*"],
  short: "Doštička s tisícami známych úsekov DNA; porovnaním množstva naviazanej DNA ukáže, kde v genóme niečo chýba alebo je navyše.",
  body: ""
},
{
  id: "delecia", title: "Delécia",
  match: ["deléci\\w*"],
  short: "Strata úseku DNA – od jediného páru báz po časť chromozómu.",
  body: ""
},
{
  id: "vlasenka", title: "Vlásenka", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["vlásen\\w*"],
  short: "Úsek RNA spárovaný sám so sebou: stonka zo spárovaných báz a jednovláknová slučka na konci.",
  body: "<ul><li><b>Hrbolček, vnútorná slučka</b> — nespárované miesto v stonke.</li><li><b>Spojka</b> — stretnú sa tri či štyri stonky.</li><li><b>Pseudouzol</b> — slučka sa spáruje s úsekom mimo vlásenky.</li></ul>"
},
{
  id: "hrbolcek", title: "Hrbolček a vnútorná slučka", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["hrbolč\\w*", "vnútorn\\w* sluč\\w*"],
  short: "Miesta, kde sa bázy stonky RNA nespárujú: hrbolček vystupuje na jednom vlákne, vnútorná slučka je na oboch.",
  body: ""
},
{
  id: "spojka-rna", title: "Spojka (v RNA)", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["spojka"],
  short: "Miesto, z ktorého vychádzajú tri alebo štyri stonky RNA; v tRNA sa tak stretajú jej ramená.",
  body: ""
},
{
  id: "pseudouzol", title: "Pseudouzol", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["pseudouz\\w*"],
  short: "Tvar RNA, v ktorom sa slučka vlásenky spáruje s úsekom ležiacim mimo nej; vlákno sa tým v priestore zopne.",
  body: ""
},
{
  id: "ribozym", title: "Ribozým", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["ribozým\\w*"],
  short: "Molekula RNA, ktorá katalyzuje reakciu ako enzým; rRNA takto v ribozóme spája aminokyseliny.",
  body: ""
},
{
  id: "mrna", title: "mRNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["mediátorov\\w* RNA"], csMatch: ["mRNA"],
  short: "Prepis génu, podľa ktorého ribozóm skladá bielkovinu; v bunke tvorí len 3–5 % RNA.",
  body: ""
},
{
  id: "rrna", title: "rRNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["ribozómov\\w* RNA"], csMatch: ["rRNA"],
  short: "RNA ribozómu a väčšina RNA bunky; nielen stavebný materiál, sama katalyzuje peptidovú väzbu.",
  body: ""
},
{
  id: "trna", title: "tRNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["transferov\\w* RNA"], csMatch: ["tRNA"],
  short: "Malá RNA (70–90 nukleotidov) v tvare L: na jednom konci (CCA) nesie aminokyselinu, na druhom číta mRNA antikodónom.",
  body: "<ul><li><b>Akceptorové rameno</b> — koniec CCA s aminokyselinou.</li><li><b>D rameno</b> — pomáha enzýmu spoznať správnu tRNA.</li><li><b>Antikodónové rameno</b> — číta mRNA.</li><li><b>TΨC rameno</b> — dotyk s ribozómom.</li></ul>"
},
{
  id: "ramena-trna", title: "Ramená tRNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["akceptorov\\w* ramen\\w*", "antikodónov\\w* ramen\\w*", "D ramen\\w*", "TΨC ramen\\w*"],
  short: "Štyri stonky, do ktorých sa tRNA poskladá; D a TΨC sa volajú podľa upravených báz vo svojej slučke (dihydrouridín, pseudouridín).",
  body: ""
},
{
  id: "antikodon", title: "Antikodón", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["antikodón\\w*"],
  short: "Trojica báz tRNA, ktorá sa spáruje s trojicou (kodónom) v mRNA.",
  body: ""
},
{
  id: "male-rna", title: "Malé RNA (snRNA, miRNA, siRNA)", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["nízkomolekulov\\w* RNA"], csMatch: ["snRNA"],
  short: "Krátke RNA, ktoré sa neprekladajú: snRNA pomáhajú pri zostrihu, miRNA a siRNA tlmia gény.",
  body: ""
},
{
  id: "dsrna", title: "Dvojvláknová RNA", kde: "04_nukleove_kyseliny_geny#sec-4-4",
  match: ["dvojvláknov\\w* RNA"],
  short: "V bunke znak množiaceho sa vírusu; strážne bielkoviny ju rozpoznajú a spustia tvorbu interferónu.",
  body: ""
},
{
  id: "interferon", title: "Interferón",
  match: ["interferón\\w*"],
  short: "Signálna bielkovina, ktorou napadnutá bunka varuje susedov pred vírusom.",
  body: ""
},
{
  id: "genom", title: "Genóm", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["genóm\\w*"],
  short: "Celá DNA organizmu; u človeka 3,05 miliardy párov báz v jednej sade chromozómov, z toho bielkoviny kóduje asi 1 %.",
  body: ""
},
{
  id: "negenova-dna", title: "Negénová (intergénová) DNA", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["negénov\\w*", "intergénov\\w*"],
  short: "DNA medzi génmi; veľkú časť tvoria opakovania a zvyšky pohyblivých úsekov, časť riadi gény.",
  body: ""
},
{
  id: "repetitivna-dna", title: "Repetitívna a jedinečná DNA", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["repetitívn\\w*", "repetíci\\w*", "jedinečn\\w* DNA"],
  short: "Repetitívna DNA sa v genóme opakuje, jedinečná je v ňom raz alebo v málo kópiách.",
  body: "<ul><li><b>Tandemová</b> — kópie hneď za sebou: satelity, mini- a mikrosatelity, teloméry.</li><li><b>Rozptýlená</b> — kópie po celom genóme: LINE, SINE, DNA transpozóny.</li></ul>"
},
{
  id: "satelitna-dna", title: "Satelitná DNA", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["satelitn\\w* DNA"],
  short: "Dlhé tandemové opakovania; v centromére človeka má jednotka 171 párov báz.",
  body: ""
},
{
  id: "minisatelit", title: "Minisatelit a mikrosatelit", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["minisatelit\\w*", "mikrosatelit\\w*"],
  short: "Tandemové opakovania s krátkou jednotkou: minisatelit 10–100 párov báz, mikrosatelit (STR) 1–6.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Počet kópií sa medzi ľuďmi líši – na tom stojí profil DNA. Rastúci počet kópií v géne spôsobuje dynamické mutácie.</p>"
},
{
  id: "vntr", title: "VNTR", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: [], csMatch: ["VNTR"],
  short: "Miesto s tandemovým opakovaním, kde majú ľudia rôzny počet kópií (variable number of tandem repeats).",
  body: ""
},
{
  id: "dna-fingerprinting", title: "Profil DNA (DNA fingerprinting)", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["DNA fingerprinting"],
  short: "Určenie osoby podľa počtu opakovaní v súbore mikrosatelitov; jednovaječné dvojčatá nerozlíši.",
  body: ""
},
{
  id: "retrotranspozon", title: "Retrotranspozón", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["retrotranspozón\\w*"],
  short: "Úsek DNA, ktorý sa prepíše do RNA, tá späť do DNA a vloží sa na nové miesto; pôvodná kópia ostáva, preto ich pribúda.",
  body: ""
},
{
  id: "dna-transpozon", title: "DNA transpozón", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["DNA transpozón\\w*"],
  short: "Úsek, ktorý sa z jedného miesta vystrihne a vloží na iné bez prepisu do RNA.",
  body: ""
},
{
  id: "line", title: "LINE", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: [], csMatch: ["LINE", "LINE-1"],
  short: "Dlhý rozptýlený úsek (≈ 6 000 párov báz), ktorý sa šíri cez RNA; LINE-1 tvorí 17 % ľudského genómu.",
  body: ""
},
{
  id: "sine", title: "SINE (Alu)", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: [], csMatch: ["SINE", "Alu"],
  short: "Krátky rozptýlený úsek; najhojnejší ľudský je Alu (≈ 300 párov báz, asi milión kópií, ≈ 10 % genómu).",
  body: ""
},
{
  id: "gen", title: "Gén", kde: "04_nukleove_kyseliny_geny#sec-4-6",
  match: ["gén(?:u|y|e|om|ov|och|mi)?"],
  short: "Úsek DNA, z ktorého vznikne funkčný produkt – RNA a z nej často bielkovina; má regulačnú a prepisovanú oblasť.",
  body: "<ul><li><b>Štruktúrny</b> — bielkovina s vlastnou prácou.</li><li><b>Regulačný</b> — produkt riadi iné gény.</li><li><b>Pre RNA</b> — RNA je konečný produkt.</li></ul>"
},
{
  id: "lokus", title: "Lokus", kde: "04_nukleove_kyseliny_geny#sec-4-6",
  match: ["lokus\\w*"],
  short: "Miesto, ktoré gén alebo iný úsek zaberá na chromozóme.",
  body: ""
},
{
  id: "alela", title: "Alela", kde: "04_nukleove_kyseliny_geny#sec-4-6",
  match: ["alel(?:a|y|e|u|ou|ách|ám|ami)?"],
  short: "Jeden z variantov toho istého génu; človek má spravidla dve, jednu od každého rodiča.",
  body: ""
},
{
  id: "hgp", title: "Projekt ľudského genómu", kde: "04_nukleove_kyseliny_geny#sec-4-5",
  match: ["Projekt\\w* ľudského genómu"], csMatch: ["HGP"],
  short: "Medzinárodný projekt (1990–2003), ktorý prečítal prvé poradie ľudského genómu, vtedy asi z 92 %; úplné poradie je známe od roku 2022.",
  body: ""
},
{
  id: "hugo", title: "HUGO a HGNC", kde: "04_nukleove_kyseliny_geny#sec-4-6",
  match: ["Organizáci\\w* pre ľudský genóm"], csMatch: ["HUGO", "HGNC"],
  short: "HUGO je medzinárodná organizácia genetikov (Human Genome Organisation); jej výbor HGNC určuje oficiálne mená a symboly ľudských génov.",
  body: ""
},
{
  id: "vnoreny-gen", title: "Vnorený gén", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["vnoren\\w* gén\\w*"],
  short: "Gén, ktorý leží celý vnútri iného, väčšieho génu, najčastejšie v jeho intróne a na opačnom vlákne DNA.",
  body: ""
},
{
  id: "exon", title: "Exón a intrón", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["exón\\w*", "intrón\\w*"],
  short: "Exón je úsek génu, ktorý ostane v zrelej mRNA, intrón úsek medzi exónmi, ktorý sa z prepisu vystrihne.",
  body: ""
},
{
  id: "prekryvanie", title: "Prekrývajúce sa gény", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["prekrýva(?:ť|júc\\w*)"],
  short: "Dva gény, ktoré používajú ten istý úsek DNA, každý v inom čítacom rámci alebo na druhom vlákne; bežné u vírusov, zriedkavejšie u človeka.",
  body: ""
},
{
  id: "citaci-ramec", title: "Čítací rámec", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["čítac\\w* rám\\w*"],
  short: "Spôsob, ako sa poradie báz rozdelí na trojice; keď sa začne čítať o jednu či dve bázy ďalej, vyjde iný rad aminokyselín.",
  body: ""
},
{
  id: "genova-rodina", title: "Génová rodina", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["génov\\w* rodin\\w*"],
  short: "Podobné gény, ktoré vznikli zdvojením spoločného predka, napríklad gény globínov.",
  body: ""
},
{
  id: "pseudogen", title: "Pseudogén", kde: "04_nukleove_kyseliny_geny#sub-4-6-1",
  match: ["pseudogén\\w*"],
  short: "Úsek podobný génu, ktorý už nevytvára bielkovinu – poškodená kópia.",
  body: ""
},
{
  id: "strukturny-gen", title: "Štruktúrny a regulačný gén", kde: "04_nukleove_kyseliny_geny#sub-4-6-2",
  match: ["štruktúrn\\w* gén\\w*", "regulačn\\w* gén\\w*"],
  short: "Štruktúrny gén dáva bielkovinu s vlastnou prácou (enzým, kolagén), produkt regulačného génu zapína alebo vypína iné gény.",
  body: ""
},
{
  id: "exom", title: "Exóm", kde: "04_nukleove_kyseliny_geny#sub-4-6-2",
  match: ["exóm\\w*"],
  short: "Všetky exóny genómu, asi 1,5 % DNA; v kódujúcich úsekoch leží odhadom 85 % známych chorobných mutácií.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Sekvenovanie exómu je lacnejšie než celého genómu, ale zmenu v promótore alebo hlboko v intróne nevidí.</p>"
}
);
