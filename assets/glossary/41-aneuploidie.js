/* Glosár — kap. 41 Genómové mutácie a aneuploidia; fakty z pracovne/41_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "euploidia", title: "Euploidia", kde: "41_aneuploidie#sec-41-1",
  match: ["euploid\\w*"],
  short: "Počet chromozómov, ktorý je celým násobkom haploidnej sady (n); patrí sem diploid 2n aj polyploid 3n, 4n.",
  body: ""
},
{
  id: "nulizomia", title: "Nulizómia", kde: "41_aneuploidie#sec-41-1",
  match: ["nulizómi\\w*"],
  short: "Chýba celý pár homológnych chromozómov (2n − 2).",
  body: ""
},
{
  id: "tetrazomia", title: "Tetrazómia", kde: "41_aneuploidie#sec-41-1",
  match: ["tetrazómi\\w*"],
  short: "Chromozóm je v štyroch kópiách namiesto dvoch (2n + 2).",
  body: ""
},
{
  id: "diandria", title: "Diandria", kde: "41_aneuploidie#sec-41-2",
  match: ["diandri\\w*"],
  short: "Triploidia, pri ktorej sada navyše pochádza od otca: vajíčko oplodnia dve spermie (dispermia) alebo jedna diploidná.",
  body: "<p class=\"chain\">diandria → dve otcovské sady → imprintované gény čítané z otca → trofoblast zbytnie → čiastočná hydatidózna mola</p><p class=\"why\"><b>Prečo to je dôležité.</b> Pôvod sady navyše mení obraz plodu, lebo imprintované gény sa čítajú podľa rodiča.</p>"
},
{
  id: "dispermia", title: "Dispermia", kde: "41_aneuploidie#sec-41-2",
  match: ["dispermi\\w*"],
  short: "Oplodnenie jedného vajíčka dvoma spermiami; vznikne triploidná zygota s dvoma otcovskými sadami (diandria).",
  body: ""
},
{
  id: "anafazove-oneskorenie", title: "Anafázové oneskorenie", kde: "41_aneuploidie#sec-41-3",
  match: ["anafázov\\w* oneskoren\\w*"],
  short: "Chromatída zaostane v anafáze mimo dcérskeho jadra; je to zriedkavejšia príčina aneuploidie než nondisjunkcia.",
  body: ""
},
{
  id: "mozaicizmus", title: "Mozaika (mozaicizmus)", kde: "41_aneuploidie#sub-41-3-2",
  match: ["mozaik\\w*", "mozaicizm\\w*"],
  short: "Dve alebo viac bunkových línií s rôznym karyotypom v jednom človeku; vzniká chybou delenia po oplodnení.",
  body: "<ul><li><b>Čo určuje prejav</b> — koľko buniek a ktoré tkanivá líniu nesú; obraz býva miernejší než pri úplnej aneuploidii.</li><li><b>Zápis</b> — línie sa oddeľujú lomkou, napríklad 45,X/46,XX.</li><li><b>Tkanivo</b> — línia môže chýbať v krvi a byť vo fibroblastoch.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pri vyšetrení z jedného tkaniva sa mozaika môže prehliadnuť; Turnerov syndróm sa preto hľadá aspoň z 30 metafáz.</p>"
},
{
  id: "cpm", title: "Mozaika ohraničená na placentu (CPM)", kde: "41_aneuploidie#sub-41-3-2",
  match: ["mozaik\\w* ohraničen\\w* na placent\\w*"], csMatch: ["CPM"],
  short: "Trizómia len v placente, nie v plode; vysvetlí pozitívny test voľnej DNA plodu pri zdravom plode.",
  body: "<ul><li><b>Vznik</b> — často po neúplnej záchrane trizómie.</li><li><b>Overenie</b> — po náleze v choriových klkoch sa vyšetrí plodová voda.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bez rozlíšenia pravej mozaiky plodu a CPM by sa zbytočne ukončila gravidita.</p>"
},
{
  id: "heterodizomia", title: "Heterodizómia", kde: "41_aneuploidie#sub-41-3-3",
  match: ["heterodizómi\\w*"],
  short: "Uniparentálna dizómia, pri ktorej sú oba chromozómy od jedného rodiča rôzne homológy; prezradí chybu v jeho meióze I.",
  body: ""
},
{
  id: "izodizomia", title: "Izodizómia", kde: "41_aneuploidie#sub-41-3-3",
  match: ["izodizómi\\w*"],
  short: "Uniparentálna dizómia s dvoma totožnými kópiami jednej predlohy; sedí so záchranou monozómie aj s chybou v meióze II a môže odkryť recesívnu alelu jedného rodiča.",
  body: ""
},
{
  id: "zachrana-trizomie", title: "Záchrana trizómie", kde: "41_aneuploidie#sub-41-3-3",
  match: ["záchran\\w* trizómi\\w*"],
  short: "Trizomická zygota stratí jeden z troch chromozómov; počet sa vráti na 46, ale ak ostanú oba od jedného rodiča, vznikne uniparentálna dizómia.",
  body: "<p class=\"chain\">trizomická zygota → strata jedného z troch chromozómov → 46 chromozómov → oba od jedného rodiča (UPD) alebo trizómia len v placente (CPM)</p>"
},
{
  id: "translokacna-trizomia", title: "Translokačná trizómia", kde: "41_aneuploidie#sub-41-4-1",
  match: ["translokačn\\w* trizómi\\w*"],
  short: "Tretí chromozóm 21 je pripojený dlhým ramenom k inému akrocentrickému chromozómu; dieťa má 46 chromozómov, ale tri dávky 21q.",
  body: "<ul><li><b>Podiel</b> — 3–4 % prípadov Downovho syndrómu.</li><li><b>Riziko</b> — neurčuje ho vek matky, ale prípadný zdravý nosič medzi rodičmi.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Opakuje sa v rodine, preto sa po náleze robí karyotyp rodičov.</p>"
},
{
  id: "hypotonia", title: "Hypotónia", kde: "41_aneuploidie#sub-41-4-1",
  match: ["hypotóni\\w*"],
  short: "Znížené napätie svalov; novorodenec je ochabnutý, má voľné kĺby. Pri Downovom syndróme je takmer u všetkých kojencov.",
  body: ""
},
{
  id: "brushfield", title: "Brushfieldove škvrny", kde: "41_aneuploidie#sub-41-4-1",
  match: ["Brushfield\\w*"],
  short: "Škvrny na dúhovke; typický nález pri Downovom syndróme.",
  body: ""
},
{
  id: "avsd", title: "Defekt atrioventrikulárneho septa (AVSD)", kde: "41_aneuploidie#sub-41-4-1",
  match: ["defekt\\w* atrioventrikulárn\\w* sept\\w*"], csMatch: ["AVSD"],
  short: "Vrodená srdcová vada, pri ktorej chýba časť priehradky medzi predsieňami a komorami; pri Downovom syndróme tvorí asi 40 % srdcových vád.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa pri podozrení na Downov syndróm hneď robí echokardiografia.</p>"
},
{
  id: "downov-syndrom", title: "Downov syndróm", kde: "41_aneuploidie#sub-41-4-1",
  match: ["Downov\\w*"],
  short: "Trizómia chromozómu 21 (47,XX,+21); najčastejšia genetická príčina intelektového postihnutia, ľahkého až stredného.",
  body: "<ul><li><b>Tri cesty k tretej kópii</b> — voľná trizómia asi 95 %, translokačná 3–4 %, mozaika 1–2 %.</li><li><b>Vodiace nálezy</b> — hypotónia, plochá tvár, šikmé očné štrbiny, Brushfieldove škvrny, jediná priečna ryha, AVSD.</li><li><b>Prežívanie</b> — medián veku úmrtia 57 rokov (USA 2019); riziko leukémie je desaťkrát vyššie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Diagnózu dá karyotyp; pri translokácii treba vyšetriť rodičov a rodinu.</p>"
},
{
  id: "edwardsov-syndrom", title: "Edwardsov syndróm (trizómia 18)", kde: "41_aneuploidie#sub-41-4-2",
  match: ["Edwardsov\\w*"],
  short: "Trizómia chromozómu 18 (47,XX,+18); druhá najčastejšia autozómová trizómia, dievčatá prevažujú v pomere 3 : 2.",
  body: "<ul><li><b>Nález</b> — zovreté päste s prekríženými prstami, kolískové chodidlá, vyčnievajúce záhlavie, malá sánka, srdcová vada asi v 90 %.</li><li><b>Prežívanie</b> — prvý týždeň prežije 60–75 % živonarodených, prvý rok 10–19 %.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Žiadny nález sám diagnózu nedá; rozhodne karyotyp.</p>"
},
{
  id: "patauov-syndrom", title: "Patauov syndróm (trizómia 13)", kde: "41_aneuploidie#sub-41-4-2",
  match: ["Patauov\\w*"],
  short: "Trizómia chromozómu 13 (47,XY,+13); chyba stredovej čiary tváre a mozgu, najmä holoprozencefália a rázštep pery a podnebia.",
  body: "<ul><li><b>Nález</b> — polydaktýlia, mikroftalmia alebo anoftalmia, defekt kože na temene, kryptorchizmus.</li><li><b>Prežívanie</b> — medián 7–10 dní; pri agresívnej liečbe 733 dní.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Mozaika vzniká v mitóze, preto s vekom matky nesúvisí.</p>"
},
{
  id: "holoprozencefalia", title: "Holoprozencefália", kde: "41_aneuploidie#sub-41-4-2",
  match: ["holoprozencefáli\\w*"],
  short: "Porucha stredovej čiary mozgu a tváre; najčastejšia je alobárna forma, v krajnom prípade cyklopia. Vodiaci nález pri trizómii 13.",
  body: ""
},
{
  id: "turnerov-syndrom", title: "Turnerov syndróm (45,X)", kde: "41_aneuploidie#sub-41-5-1",
  match: ["Turnerov\\w*"],
  short: "Osoba so ženským fenotypom, ktorej druhý gonozóm chýba celý alebo sčasti; postihne 1 : 2 000–2 500 živonarodených dievčat.",
  body: "<ul><li><b>Novorodenec</b> — cystický hygróm, lymfedém rúk a nôh, kožná riasa na krku.</li><li><b>Neskôr</b> — nízky vzrast pre jednu kópiu <i>SHOX</i>, zánik oocytov, spontánna puberta len asi u tretiny, vada srdca asi v polovici.</li><li><b>Liečba</b> — rastový hormón včas, estradiol od nízkej dávky.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Viac než 99 % plodov 45,X sa potratí; karyotyp aspoň z 30 metafáz zachytí aj mozaiku.</p>"
},
{
  id: "cysticky-hygrom", title: "Cystický hygróm", kde: "41_aneuploidie#sub-41-5-1",
  match: ["cystick\\w* hygróm\\w*"],
  short: "Opuch krku z lymfy, ktorý vznikne, keď sa lymfatické kapiláry krku nenapoja na žily. Typický nález novorodenca s Turnerovým syndrómom.",
  body: ""
},
{
  id: "gonadoblastom", title: "Gonadoblastóm", kde: "41_aneuploidie#sub-41-5-1",
  match: ["gonadoblastóm\\w*"],
  short: "Nádor gonády; pri Turnerovom syndróme riziko zvyšuje materiál chromozómu Y, preto sa pri virilizácii hľadá FISH-om alebo PCR.",
  body: ""
},
{
  id: "gynekomastia", title: "Gynekomastia", kde: "41_aneuploidie#sub-41-5-2",
  match: ["gynekomasti\\w*"],
  short: "Zväčšenie mliečnej žľazy u muža; pri Klinefelterovom syndróme ju spôsobuje málo testosterónu pri pomerne veľa estradiolu.",
  body: ""
},
{
  id: "trizomia-x", title: "Trizómia X (47,XXX)", kde: "41_aneuploidie#sub-41-5-3",
  match: ["trizómi\\w* X\\b", "47,XXX"],
  short: "Žena s tromi X; obraz je mierny, lebo sa vypnú dva z troch X. Postihne asi 1 : 1 000 dievčat, väčšina sa nespozná.",
  body: "<ul><li><b>Nález</b> — vysoký vzrast, neskorší nástup reči a motoriky, ťažkosti s učením.</li><li><b>Plodnosť</b> — puberta príde sama, riziko predčasného zlyhania vaječníkov.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Deti nemajú podstatne vyššie riziko.</p>"
},
{
  id: "syndrom-47-xyy", title: "Syndróm 47,XYY (Jacobsov)", kde: "41_aneuploidie#sub-41-5-3",
  match: ["47,XYY", "syndróm\\w* 47,XYY"],
  short: "Muž s Y navyše z nondisjunkcie v spermatogenéze; vyšší vzrast, normálna plodnosť, ťažkosti s učením a rečou. Postihne asi 1 : 1 000 chlapcov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Mýtus o agresivite pochádza zo skreslených väzenských súborov; testosterón je normálny alebo nižší.</p>"
},
{
  id: "shox", title: "SHOX", kde: "41_aneuploidie#sec-41-5",
  match: [], csMatch: ["SHOX"],
  short: "Gén v pseudoautozomálnej oblasti gonozómov, ktorý vypnutiu X uniká; počet jeho kópií určuje vzrast.",
  body: "<p class=\"chain\">1 kópia (45,X) → nízky vzrast · 2 kópie → priemerný · 3 kópie (47,XXY, 47,XXX, 47,XYY) → vyšší</p><p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo je vzrast pri odchýlkach gonozómov taký predvídateľný.</p>"
},
{
  id: "dscr", title: "DSCR — kritická oblasť Downovho syndrómu", kde: "41_aneuploidie#sub-41-4-1",
  match: [], csMatch: ["DSCR"],
  short: "Oblasť na dlhom ramene chromozómu 21, ktorá vysvetľuje mnohé znaky Downovho syndrómu; žiadny jeden gén v nej ich nevysvetlí všetky.",
  body: ""
},
{
  id: "m-tese", title: "m-TESE", kde: "41_aneuploidie#sub-41-5-2",
  match: [], csMatch: ["m-TESE"],
  short: "Mikrochirurgický odber spermií zo semenníka; nájde spermie asi u 20–50 % mužov s Klinefelterovým syndrómom; po vpravení do vajíčka (ICSI) môžu mať vlastné deti.",
  body: ""
},
{
  id: "fallot", title: "Fallotova tetralógia", kde: "41_aneuploidie#sub-41-4-1",
  match: ["Fallot\\w*"],
  short: "Vrodená srdcová vada zložená zo štyroch znakov; pri Downovom syndróme tvorí asi 6 % srdcových vád (častejší je AVSD).",
  body: ""
},
{
  id: "hirschsprung", title: "Hirschsprungova choroba", kde: "41_aneuploidie#sub-41-4-1",
  match: ["Hirschsprung\\w*"],
  short: "Vrodená porucha tráviacej rúry: nervové bunky nedorastú do konca čreva; pri Downovom syndróme ju má asi 2 %.",
  body: ""
},
{
  id: "alzheimer", title: "Alzheimerova choroba", kde: "41_aneuploidie#sub-41-4-1",
  match: ["Alzheimer\\w*"],
  short: "Demencia, ktorá postihne 50–70 % ľudí s Downovým syndrómom do 60 rokov; gén APP leží na chromozóme 21, a tak je v trizómii v troch kópiách.",
  body: ""
},
{
  id: "cyanoza", title: "Cyanóza", kde: "41_aneuploidie#sub-41-4-1",
  match: ["cyanóz\\w*"],
  short: "Modrasté sfarbenie kože a slizníc pri nízkom obsahu kyslíka v krvi; pri Downovom syndróme ju spôsobuje najmä Fallotova tetralógia.",
  body: ""
},
{
  id: "nuchalna-translucencia", title: "Nuchálna translucencia", kde: "41_aneuploidie#sub-41-4-1",
  match: ["nucháln\\w* translucenci\\w*"],
  short: "Tekutina pod kožou šije plodu meraná ultrazvukom v 11.–14. týždni; zväčšená zvyšuje riziko trizómie 21, 18, 13 a 45,X, diagnózu však nedá.",
  body: ""
},
{
  id: "hypodoncia", title: "Hypodoncia", kde: "41_aneuploidie#sub-41-4-1",
  match: ["hypodonci\\w*"],
  short: "Vrodené chýbanie niektorých zubov; pri Downovom syndróme je časté.",
  body: ""
},
{
  id: "brachycefalia", title: "Brachycefália", kde: "41_aneuploidie#sub-41-4-1",
  match: ["brachycefáli\\w*"],
  short: "Krátka a široká hlava; pri Downovom syndróme je častá, so splošteným záhlavím.",
  body: ""
},
{
  id: "epikantus", title: "Epikantus", kde: "41_aneuploidie#sub-41-4-1",
  match: ["epikant\\w*"],
  short: "Kožná riasa, ktorá prekrýva vnútorný kútik oka; pri Downovom syndróme je častý.",
  body: ""
},
{
  id: "aire", title: "AIRE", kde: "41_aneuploidie#sub-41-4-1",
  match: [], csMatch: ["AIRE"],
  short: "Gén na 21q22.3 pre transkripčný faktor, ktorý v týmuse zapína bielkoviny tkanív, aby sa T lymfocyty namierené proti nim vyradili. Strata oboch alel spôsobí APECED; pri trizómii 21 sa v týmuse prepisuje paradoxne menej.",
  body: ""
},
{
  id: "apeced", title: "Autoimunitný polyglandulárny syndróm typu 1 (APECED)", kde: "41_aneuploidie#sub-41-4-1",
  match: ["autoimunitn\\w* polyglandulárn\\w* syndróm\\w*"], csMatch: ["APECED"],
  short: "Autozómovo recesívna choroba z mutácií oboch alel AIRE: imunitný systém napáda žľazy s vnútornou sekréciou a ľahko podlieha kandidóze.",
  body: ""
},
{
  id: "sod1", title: "SOD1", kde: "41_aneuploidie#sub-41-4-1",
  match: [], csMatch: ["SOD1"],
  short: "Gén na 21q22.11 pre superoxiddismutázu 1, enzým, ktorý odstraňuje superoxid; jeho varianty spôsobujú asi pätinu dedičnej amyotrofickej laterálnej sklerózy.",
  body: ""
},
{
  id: "vlaknita-gonada", title: "Vláknitá gonáda (streak gonad)", kde: "41_aneuploidie#sub-41-5-1",
  match: ["vláknit\\w* gonád\\w*"],
  short: "Vaječník premenený na pruh väziva bez folikulov, typický pre Turnerov syndróm: zárodočné bunky 45,X väčšinou zaniknú apoptózou už pred narodením.",
  body: ""
}
);
