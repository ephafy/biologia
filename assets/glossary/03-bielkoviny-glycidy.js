/* Glosár — kap. 3 Bielkoviny a glycidy: stavba a skladanie bielkovín, chaperóny, enzýmy, informačné bielkoviny, polysacharidy, glykokonjugáty; fakty z pracovne/03_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "bielkovina", title: "Bielkovina (proteín)", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["bielkovin(?:a|y|e|u|ou|ách|ám|ami)?", "proteín(?:u|y|e|om|ov|och|mi)?"],
  short: "Reťazec aminokyselín, ktorého poradie určuje gén; z poradia vzniká tvar a tvar určí, čo bielkovina v bunke robí.",
  body: "<p class=\"chain\">gén → poradie aminokyselín → tvar → <b>práca</b> (stavba, enzým, signál alebo receptor)</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa zmena jediného písmena DNA môže prejaviť ako choroba – zmení aminokyselinu, tá tvar a ten prácu.</p>"
},
{
  id: "aminokyselina", title: "Aminokyselina", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["aminokyselin\\w*"],
  short: "Stavebná jednotka bielkoviny: uhlík α, na ktorom je aminoskupina, karboxyl, vodík a bočný reťazec; podľa neho sa odlišuje 20 druhov.",
  body: "<ul><li><b>Nepolárne</b> — vyhýbajú sa vode, v bielkovine ostávajú vnútri.</li><li><b>Polárne bez náboja</b> — viažu vodu, bývajú na povrchu.</li><li><b>Zásadité</b> — lyzín, arginín, histidín (kladný náboj).</li><li><b>Kyslé</b> — asparágová a glutámová (záporný náboj).</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zámena kyslej aminokyseliny za nepolárnu v β-globíne (glutámová → valín) stačí na kosáčikovú anémiu.</p>"
},
{
  id: "l-forma", title: "L-forma aminokyselín",
  match: ["L-form\\w*", "L-aminokyselin\\w*"],
  short: "Jeden z dvoch zrkadlových obrazov aminokyseliny; bielkoviny sú takmer výlučne z L-aminokyselín, kým cukry v DNA a RNA sú D-formy.",
  body: ""
},
{
  id: "peptidova-vazba", title: "Peptidová väzba", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["peptidov\\w* väz\\w*"],
  short: "Pevná (kovalentná) väzba medzi karboxylom jednej a aminoskupinou druhej aminokyseliny; spája reťazec bielkoviny a teplo ani močovina ju nezrušia.",
  body: ""
},
{
  id: "n-koniec", title: "N-koniec a C-koniec", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["N-kon\\w*", "C-kon\\w*"],
  short: "Dva rozdielne konce reťazca: na N-konci je voľná aminoskupina, na C-konci voľný karboxyl. Poradie aminokyselín sa číta od N ku C.",
  body: ""
},
{
  id: "peptid", title: "Peptid", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["peptid(?:u|y|e|om|ov|och|mi)?"],
  short: "Krátky reťazec aminokyselín, napríklad inzulín (51 aminokyselín); hranica voči bielkovine nie je ostrá.",
  body: ""
},
{
  id: "primarna-struktura", title: "Primárna štruktúra", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["primárn\\w* štruktúr\\w*"],
  short: "Poradie aminokyselín v reťazci, dané génom; drží ho peptidová väzba a vyplýva z neho celý ďalší tvar bielkoviny.",
  body: ""
},
{
  id: "sekundarna-struktura", title: "Sekundárna štruktúra", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["sekundárn\\w* štruktúr\\w*"],
  short: "Pravidelné usporiadanie úsekov reťazca – α-helix alebo β-skladaný list –, ktoré držia vodíkové väzby medzi skupinami CO a NH kostry.",
  body: ""
},
{
  id: "alfa-helix", title: "α-helix", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["α-helix\\w*"],
  short: "Závitnica, v ktorej sa každá skupina CO viaže vodíkovou väzbou na NH o štyri aminokyseliny ďalej; na závit pripadá 3,6 aminokyseliny.",
  body: ""
},
{
  id: "beta-list", title: "β-skladaný list", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["β-skladan\\w* list\\w*", "β-list\\w*", "β-štruktúr\\w*"],
  short: "Úseky reťazca uložené vedľa seba (rovnobežne alebo protibežne) a spojené vodíkovými väzbami; z takých listov sú aj vlákna amyloidu.",
  body: ""
},
{
  id: "terciarna-struktura", title: "Terciárna štruktúra (konformácia)", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["terciárn\\w* štruktúr\\w*", "konformáci\\w*"],
  short: "Priestorový tvar celého reťazca; vzniká tým, že sa nepolárne bočné reťazce ukryjú dovnútra a ostatné sa pospájajú slabými väzbami.",
  body: "<ul><li><b>Hydrofóbny efekt</b> — nepolárne reťazce preč od vody.</li><li><b>Iónové, vodíkové, van der Waalsove väzby</b> — každá slabá, spolu tvar udržia.</li><li><b>Disulfidové mostíky</b> — pevné, najmä u vylučovaných bielkovín.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Aktívne miesto enzýmu aj väzbové miesto receptora existujú len dovtedy, kým tento tvar drží.</p>"
},
{
  id: "van-der-waals", title: "van der Waalsove väzby", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["van der Waals\\w*(?: väz\\w*)?", "Waals\\w*"],
  short: "Veľmi slabá príťažlivosť medzi atómami, ktoré sú tesne pri sebe; tvar bielkoviny pomáha držať len vo veľkom počte.",
  body: ""
},
{
  id: "disulfidovy-mostik", title: "Disulfidový mostík", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["disulfidov\\w* (?:mostík\\w*|väz\\w*)"],
  short: "Kovalentná väzba medzi dvoma cysteínmi; spevňuje bielkoviny na povrchu bunky a mimo nej, v cytosole spravidla nevzniká.",
  body: ""
},
{
  id: "domena", title: "Doména bielkoviny", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["domén(?:a|y|e|u|ou|ách|am|ami)?"],
  short: "Úsek reťazca (40–350 aminokyselín), ktorý sa zloží sám a často má vlastnú úlohu; veľké bielkoviny majú domén viac.",
  body: ""
},
{
  id: "kvarterna-struktura", title: "Kvartérna štruktúra", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["kvartérn\\w* štruktúr\\w*"],
  short: "Spojenie viacerých samostatne zložených reťazcov (podjednotiek) do jednej bielkoviny; držia ho tie isté slabé väzby ako tvar jedného reťazca.",
  body: "<ul><li><b>Homodimér</b> — dve rovnaké podjednotky.</li><li><b>Heterodimér</b> — dve rôzne.</li><li><b>Hemoglobín</b> — tetramér, dve α a dve β.</li></ul>"
},
{
  id: "podjednotka", title: "Podjednotka", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["podjednot\\w*"],
  short: "Jeden z reťazcov, z ktorých sa skladá väčšia bielkovina alebo vlákno.",
  body: ""
},
{
  id: "dimer", title: "Homodimér a heterodimér", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["(?:homo|hetero)?dimér\\w*"],
  short: "Dvojica podjednotiek: rovnakých (homodimér, kreatínkináza MM) alebo rôznych (heterodimér, kreatínkináza MB).",
  body: ""
},
{
  id: "globularne", title: "Globulárna a fibrilárna bielkovina", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["globulárn\\w*", "fibrilárn\\w*"],
  short: "Globulárna je zbalená do nepravidelného klbka (väčšina enzýmov), fibrilárna je predĺžená a dáva oporu (kolagén, keratín).",
  body: ""
},
{
  id: "denaturacia", title: "Denaturácia a renaturácia", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["denatur\\w*", "renatur\\w*"],
  short: "Strata tvaru molekuly, keď teplo alebo chemikália zruší slabé väzby, ale poradie jednotiek ostane; po odstránení príčiny sa tvar môže vrátiť (renaturácia).",
  body: "<ul><li><b>Bielkovina</b> — teplo, kyselina, močovina: reťazec sa rozvinie a prestane pracovať.</li><li><b>DNA</b> — teplo: vlákna sa rozídu, ochladením sa komplementárne znova spoja.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Denaturáciu využíva žalúdočná kyselina pri trávení aj fixácia preparátov.</p>"
},
{
  id: "ribonukleaza", title: "Anfinsenov pokus s ribonukleázou", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["ribonukleáz\\w*", "Anfinsen\\w*"],
  short: "Denaturovaná ribonukleáza sa v skúmavke sama vrátila do činného tvaru – dôkaz, že návod na tvar je celý v poradí aminokyselín.",
  body: ""
},
{
  id: "hemoglobin", title: "Hemoglobín", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["hemoglobín\\w*"],
  short: "Bielkovina erytrocytov, ktorá prenáša kyslík: štyri podjednotky (2 α, 2 β), každá s jedným hémom.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jediná zámena v β-reťazci (kyselina glutámová → valín) spôsobí kosáčikovú anémiu.</p>"
},
{
  id: "myoglobin", title: "Myoglobín", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["myoglobín\\w*"],
  short: "Hemová bielkovina svalu z jediného reťazca – na rozdiel od hemoglobínu nemá kvartérnu štruktúru.",
  body: ""
},
{
  id: "kosacikova-anemia", title: "Kosáčiková anémia", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["kosáčikov\\w* anémi\\w*"],
  short: "Dedičná choroba zo zámeny jedinej aminokyseliny v β-globíne; príklad toho, že poradie aminokyselín rozhoduje o tvare a funkcii.",
  body: ""
},
{
  id: "rontgenova-krystalografia", title: "Röntgenová kryštalografia", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["röntgenov\\w* kryštalografi\\w*"],
  short: "Určenie tvaru molekuly z toho, ako jej kryštál rozptýli röntgenové žiarenie; dlho hlavný spôsob, ako spoznať stavbu bielkovín.",
  body: ""
},
{
  id: "alphafold", title: "AlphaFold", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["AlphaFold\\w*"],
  short: "Program, ktorý od roku 2021 predpovedá tvar bielkoviny z poradia aminokyselín, väčšinou s presnosťou pokusu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pomôže pri bielkovinách, ktorých tvar ešte nikto neurčil pokusom; predpoveď však pokus nenahrádza a neusporiadané úseky neukáže ako pevný tvar.</p>"
},
{
  id: "neusporiadany-usek", title: "Neusporiadaný úsek bielkoviny", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["neusporiadan\\w* úsek\\w*"],
  short: "Časť reťazca, ktorá nemá stály tvar, a predsa pracuje – najmä pri signalizácii a riadení génov.",
  body: ""
},
{
  id: "chaperon", title: "Chaperón", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["chaperón\\w*"],
  short: "Bielkovina, ktorá dočasne prikryje odhalené nepolárne úseky iného reťazca, aby sa nezhlukol; návod na tvar nepridáva.",
  body: "<ul><li><b>Hsp70</b> — chytí krátky úsek už pri ribozóme.</li><li><b>Chaperonín (Hsp60)</b> — dutina, v ktorej sa reťazec skladá oddelene; spotrebúva ATP.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď chaperóny nestíhajú, vznikajú zhluky bielkovín – spoločný znak neurodegenerácií.</p>"
},
{
  id: "chaperonin", title: "Chaperonín (Hsp60)", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["chaperonín\\w*", "Hsp60"],
  short: "Dutý valec z dvoch prstencov, do ktorého sa uzavrie nezložený reťazec a za spotreby ATP sa v ňom skladá oddelene od ostatných.",
  body: ""
},
{
  id: "hsp", title: "Hsp – bielkoviny tepelného šoku", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["Hsp70", "heat-shock proteins"], csMatch: ["Hsp"],
  short: "Chaperóny, ktorých po zahriatí alebo inom strese v bunke pribudne.",
  body: ""
},
{
  id: "hsf1", title: "HSF1", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["HSF1"],
  short: "Transkripčný faktor, ktorý pri nadbytku chybne zložených bielkovín zapne gény chaperónov; keď chybných bielkovín ubudne, jeho činnosť klesne.",
  body: ""
},
{
  id: "ubikvitin", title: "Ubikvitín", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["ubikvitín\\w*"],
  short: "Malá bielkovina, ktorej reťazec pripojený na inú bielkovinu slúži ako značka „na rozklad“ pre proteazóm.",
  body: ""
},
{
  id: "ubikvitinacia-poly-mono", title: "Polyubikvitinácia a monoubikvitinácia", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["polyubikvitináci\\w*", "monoubikvitináci\\w*"],
  short: "Pripojenie reťazca ubikvitínov (poly-) alebo jediného ubikvitínu (mono-) na lyzín bielkoviny; pripájajú ho za sebou enzýmy E1, E2 a ligáza E3.",
  body: "<ul><li><b>Polyubikvitinácia</b> — značka na rozklad v proteazóme.</li><li><b>Monoubikvitinácia</b> — bielkovinu nerozloží, zmení jej činnosť alebo väzby (napríklad histónu).</li></ul>"
},
{
  id: "proteazom", title: "Proteazóm", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["proteazóm\\w*"],
  short: "Dutý bielkovinový stroj, ktorý rozstrihá bielkoviny označené ubikvitínom; spotrebúva pritom ATP.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Odstraňuje chybné bielkoviny aj tie, ktoré majú pôsobiť len krátko.</p>"
},
{
  id: "neurodegeneracia", title: "Neurodegenerácia", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["neurodegener\\w*", "Alzheimerov\\w* chorob\\w*"],
  short: "Postupný zánik neurónov, často spojený so zhlukmi chybne zložených bielkovín (Alzheimerova, Huntingtonova choroba, prióny).",
  body: ""
},
{
  id: "prion", title: "Prión", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["prión(?:u|y|e|om|ov|och|mi)?", "PrP"],
  short: "Bielkovina v chybnom tvare (PrP<sup>Sc</sup>), ktorá ten istý tvar vnúti normálnej PrP<sup>C</sup>; šíri sa ako nákaza, hoci nemá nukleovú kyselinu.",
  body: "<p class=\"chain\">PrP<sup>Sc</sup> + PrP<sup>C</sup> → <b>dve PrP<sup>Sc</sup></b> → zhluky → zánik neurónov, vakuoly</p>"
},
{
  id: "ffi", title: "Fatálna familiárna insomnia", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["fatáln\\w* familiárn\\w* insomni\\w*"],
  short: "Dedičná priónová choroba (autozómovo dominantná): variant D178N v géne <i>PRNP</i> spolu s metionínom v kodóne 129 vedie k zániku neurónov talamu.",
  body: "<p class=\"chain\">chybný tvar PrP → zánik neurónov talamu → <b>strata spánku, prevaha sympatika</b> → smrť</p>"
},
{
  id: "retinitis-pigmentosa", title: "Retinitis pigmentosa", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["[Rr]etinitis pigmentosa"],
  short: "Skupina dedičných chorôb sietnice, pri ktorých postupne zanikajú fotoreceptory (1 z 3 000 až 7 000 ľudí).",
  body: "<p class=\"chain\">chybne zložený rodopsín (napríklad P23H) → ostane v ER, zhlukuje sa → stres ER → <b>zánik tyčiniek</b> → šeroslepota, tunelové videnie</p>"
},
{
  id: "cjd", title: "Creutzfeldtova–Jakobova choroba", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["Creutzfeldtov\\w*[–-]Jakobov\\w*(?: chorob\\w*)?", "Creutzfeldt\\w*"],
  short: "Ľudská priónová choroba (≈ 1 prípad na milión ľudí za rok): rýchlo postupujúca demencia, vždy smrteľná.",
  body: "<ul><li><b>Sporadická</b> ≈ 85 %.</li><li><b>Dedičná</b> 10–15 % – mutácia génu <i>PRNP</i>.</li><li><b>Získaná</b> &lt; 1 % – prenos nákazlivým tkanivom.</li></ul>"
},
{
  id: "spongiformna-zmena", title: "Spongiformná zmena", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["spongiformn\\w*"],
  short: "Drobné okrúhle vakuoly v mozgovom tkanive pri priónovej chorobe; rez vyzerá ako špongia.",
  body: ""
},
{
  id: "rt-quic", title: "RT-QuIC", kde: "03_bielkoviny_glycidy#sec-3-3",
  match: ["RT-QuIC"],
  short: "Test, ktorý v mozgovomiechovom moku dokáže PrP<sup>Sc</sup>; špecifickosť ≈ 98 %.",
  body: ""
},
{
  id: "vazbove-miesto", title: "Väzbové miesto a ligand", kde: "03_bielkoviny_glycidy#sec-3-4",
  match: ["väzbov\\w* miest\\w*", "ligand\\w*"],
  short: "Priehlbina na povrchu bielkoviny, do ktorej presne zapadne ligand; drží ho veľa slabých väzieb naraz, preto je väzba špecifická.",
  body: ""
},
{
  id: "samoskladanie", title: "Samoskladanie (autoagregácia)", kde: "03_bielkoviny_glycidy#sub-3-4-1",
  match: ["samoskladan\\w*", "autoagregáci\\w*"],
  short: "Podjednotky sa spoja do väčšej stavby samy, lebo miesta na ich povrchu do seba zapadajú; tak vzniká vlákno aktínu aj obal vírusu.",
  body: ""
},
{
  id: "templat", title: "Templát", kde: "03_bielkoviny_glycidy#sub-3-4-1",
  match: ["templát\\w*"],
  short: "Pomocná bielkovina alebo predloha, ktorá usmerní montáž zložitej stavby a v hotovej stavbe neostane.",
  body: ""
},
{
  id: "kolagen", title: "Kolagén", kde: "03_bielkoviny_glycidy#sub-3-4-1",
  match: ["kolagén\\w*"],
  short: "Najhojnejšia bielkovina cicavcov: tri reťazce stočené do trojzávitnice, ktorá vo väzive, kosti a chrupke odoláva ťahu.",
  body: "<ul><li><b>Glycín</b> na každom treťom mieste.</li><li><b>Hydroxyprolín</b> trojzávitnicu spevní; vzniká len s vitamínom C.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Chyba v úprave dáva skorbut, chyba v géne osteogenesis imperfecta.</p>"
},
{
  id: "hydroxyprolin", title: "Hydroxyprolín", kde: "03_bielkoviny_glycidy#sub-3-4-1",
  match: ["hydroxyprolín\\w*"],
  short: "Prolín s pridanou skupinou OH; vzniká až v hotovom reťazci kolagénu a bez vitamínu C sa netvorí.",
  body: ""
},
{
  id: "skorbut", title: "Skorbut", kde: "03_bielkoviny_glycidy#sub-3-4-1",
  match: ["skorbut\\w*"],
  short: "Nedostatok vitamínu C: kolagén bez hydroxyprolínu nedrží pohromade, preto krvácajú ďasná a uvoľňujú sa zuby (po 4–12 týždňoch).",
  body: ""
},
{
  id: "enzym", title: "Enzým", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["enzým(?:u|y|e|om|ov|och|mi)?"],
  short: "Bielkovina (výnimočne RNA), ktorá zníži aktivačnú energiu reakcie a zrýchli ju viac ako miliónkrát; sama sa nespotrebuje.",
  body: "<p class=\"chain\">substrát → aktívne miesto → obe molekuly sa prispôsobia → <b>produkt</b>, enzým je voľný</p><ul><li><b>Triedy</b> — oxidoreduktázy, transferázy, hydrolázy, lyázy, izomerázy, ligázy, translokázy.</li><li><b>Exoenzým</b> štiepi polymér od konca, <b>endoenzým</b> vnútri.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Enzým neurčuje, či reakcia môže prebehnúť, ale či prebehne včas – a to sa dá riadiť.</p>"
},
{
  id: "aktivacna-energia", title: "Aktivačná energia", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["aktivačn\\w* energi\\w*"],
  short: "Energia, ktorú musia molekuly získať, aby sa reakcia rozbehla; enzým túto prekážku zníži.",
  body: ""
},
{
  id: "aktivne-miesto", title: "Aktívne miesto", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["aktívn\\w* (?:miest|centr)\\w*"],
  short: "Štrbina na povrchu enzýmu, kde sa viaže a mení substrát; tvoria ju aminokyseliny z rôznych častí reťazca, ktoré k sebe priviedlo jeho poskladanie.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto denaturácia enzým vypne, aj keď sa poradie aminokyselín nezmení.</p>"
},
{
  id: "substrat", title: "Substrát", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["substrát\\w*"],
  short: "Látka, ktorú enzým viaže a mení na produkt.",
  body: ""
},
{
  id: "indukovane-prisposobenie", title: "Indukované prispôsobenie", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["indukovan\\w* prispôsobeni\\w*"],
  short: "Enzým aj substrát pri väzbe mierne zmenia tvar a až tým do seba zapadnú; novší obraz než „kľúč a zámka“.",
  body: ""
},
{
  id: "exo-endoenzym", title: "Exoenzým a endoenzým", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["exoenzým\\w*", "endoenzým\\w*"],
  short: "Delenie enzýmov, ktoré štiepia polymér: exoenzým odoberá jednotky od konca (exonukleáza, exopeptidáza), endoenzým pretne reťazec vnútri (endonukleáza).",
  body: ""
},
{
  id: "kompetitivna-inhibicia", title: "Kompetitívna inhibícia", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["kompetitívn\\w* inhibíci\\w*"],
  short: "Látka podobná substrátu obsadí aktívne miesto a enzým vyradí, kým ju substrát nevytlačí.",
  body: ""
},
{
  id: "kofaktor", title: "Kofaktor, koenzým, prostetická skupina", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["kofaktor\\w*", "koenzým\\w*", "prostetick\\w* skupin\\w*"],
  short: "Nebielkovinová časť, bez ktorej enzým nepracuje.",
  body: "<ul><li><b>Ión kovu</b> — anorganický kofaktor.</li><li><b>Koenzým</b> — organický, často z vitamínu.</li><li><b>Prostetická skupina</b> — pevne viazaná, napríklad hem.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Preto nedostatok vitamínu vyzerá ako porucha enzýmu: gén je v poriadku, chýba kofaktor.</p>"
},
{
  id: "holoenzym", title: "Apoenzým a holoenzým", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["holoenzým\\w*", "apoenzým\\w*"],
  short: "Apoenzým je samotná bielkovina bez kofaktora (nečinná), holoenzým je celok s kofaktorom (činný).",
  body: ""
},
{
  id: "hem", title: "Hem", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["hem(?:u|y|e|om|ov)?", "hémom"],
  short: "Organický kruh s atómom železa; ako prostetická skupina viaže v hemoglobíne a myoglobíne kyslík.",
  body: ""
},
{
  id: "alostericka-regulacia", title: "Alosterická regulácia", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["alosterick\\w*"],
  short: "Malá molekula sa naviaže mimo aktívneho miesta, zmení tvar enzýmu a tým ho spustí alebo utlmí.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Regulačná látka sa nemusí podobať na substrát – tak môže koniec dráhy riadiť jej začiatok.</p>"
},
{
  id: "spatna-inhibicia", title: "Spätná inhibícia", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["spätn\\w* inhibíci\\w*"],
  short: "Koncový produkt dráhy utlmí jej skorý enzým; výroba sa zastaví, keď je produktu dosť, a sama sa obnoví, keď ubudne.",
  body: "<p class=\"chain\">treonín → … → izoleucín ⊣ <b>treoníndeamináza</b></p>"
},
{
  id: "fosforylacia", title: "Fosforylácia a defosforylácia", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["(?:de)?fosforylác\\w*", "fosforylovan\\w*"],
  short: "Pripojenie fosfátu z ATP na serín, treonín alebo tyrozín bielkoviny (proteínkináza) a jeho odstránenie (proteínfosfatáza); nabitý fosfát zmení tvar, a tým činnosť.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Je to bežný prepínač bunky – fosforylovaná je vyše tretina bielkovín cicavčej bunky.</p>"
},
{
  id: "proteinkinaza", title: "Proteínkináza", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["proteínkináz\\w*"],
  short: "Enzým, ktorý prenesie fosfát z ATP na bielkovinu a tým ju prepne.",
  body: ""
},
{
  id: "proteinfosfataza", title: "Proteínfosfatáza", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["proteínfosfatáz\\w*"],
  short: "Enzým, ktorý z bielkoviny fosfát odstráni a vráti ju do pôvodného stavu.",
  body: ""
},
{
  id: "atp", title: "ATP", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["ATP"],
  short: "Nukleotid s energeticky bohatou (makroergickou) fosfátovou väzbou; jej štiepenie poháňa enzýmy, chaperóny aj proteazóm.",
  body: ""
},
{
  id: "gtp-viazuca-bielkovina", title: "GTP-viažuca bielkovina", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["GTP-viažuc\\w*(?: bielkovin\\w*)?"],
  short: "Prepínač: s naviazaným GTP je zapnutá, po štiepení na GDP sa sama vypne.",
  body: ""
},
{
  id: "izoenzym", title: "Izoenzým", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["izoenzým\\w*"],
  short: "Enzýmy s tou istou reakciou, ale inou stavbou a výskytom v orgánoch.",
  body: "<ul><li><b>Kreatínkináza</b> — MM sval, BB mozog, MB srdce.</li><li><b>Laktátdehydrogenáza</b> — päť foriem z podjednotiek M a H.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zvýšený izoenzým v krvi ukáže, z ktorého orgánu unikol.</p>"
},
{
  id: "kreatinkinaza", title: "Kreatínkináza (CK)", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["kreatínkináz\\w*", "CK-MB"],
  short: "Svalový enzým z dvoch podjednotiek (M, B); podiel formy MB je v srdci vyšší než v kostrovom svale.",
  body: ""
},
{
  id: "troponin", title: "Troponín", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["troponín\\w*"],
  short: "Bielkovina svalových vlákien; srdcová forma v krvi je dnes hlavným laboratórnym dôkazom infarktu myokardu.",
  body: ""
},
{
  id: "hormon", title: "Hormón", kde: "03_bielkoviny_glycidy#sub-3-4-2",
  match: ["hormón(?:u|y|e|om|ov|och|mi)?"],
  short: "Signál, ktorý krvou prinesie správu vzdialeným bunkám; peptidový sa viaže na povrch bunky, steroidný prejde dovnútra.",
  body: ""
},
{
  id: "receptor", title: "Receptor", kde: "03_bielkoviny_glycidy#sub-3-4-2",
  match: ["receptor\\w*"],
  short: "Bielkovina, ktorá rozpozná signál (ligand) a zmenou tvaru odovzdá správu ďalej; je na povrchu bunky alebo vnútri nej.",
  body: ""
},
{
  id: "protilatka", title: "Protilátka (imunoglobulín)", kde: "03_bielkoviny_glycidy#sub-3-4-2",
  match: ["protilátk\\w*", "protilátok", "imunoglobulín\\w*"],
  short: "Bielkovina tvaru Y s dvoma rovnakými väzbovými miestami, ktorá sa viaže na cudziu molekulu a označí ju.",
  body: ""
},
{
  id: "represor", title: "Represor", kde: "03_bielkoviny_glycidy#sub-3-4-2",
  match: ["represor\\w*"],
  short: "Bielkovina, ktorá sa naviaže na DNA a zabráni prepisu génu.",
  body: ""
},
{
  id: "glycidy", title: "Glycidy (sacharidy)", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["glycid\\w*", "sacharid\\w*"],
  short: "Cukry a ich reťazce; slúžia ako zdroj a zásoba energie, stavebný materiál a značky na povrchu buniek.",
  body: ""
},
{
  id: "monosacharid", title: "Monosacharid", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["monosacharid\\w*"],
  short: "Najjednoduchší cukor, ktorý sa už na menší nerozloží – glukóza, galaktóza, fruktóza, ribóza.",
  body: ""
},
{
  id: "disacharid", title: "Disacharid a oligosacharid", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["disacharid\\w*", "oligosacharid\\w*"],
  short: "Disacharid sú dva spojené monosacharidy (sacharóza, laktóza), oligosacharid má menej než 20 jednotiek.",
  body: ""
},
{
  id: "polysacharid", title: "Polysacharid", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["polysacharid\\w*"],
  short: "Dlhý reťazec cukrových jednotiek, rovný alebo vetvený; o jeho úlohe rozhoduje druh väzby.",
  body: ""
},
{
  id: "homopolymer", title: "Homopolymér a heteropolymér", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["homopolymér\\w*", "heteropolymér\\w*"],
  short: "Homopolymér opakuje jedinú jednotku (glykogén), heteropolymér ich strieda viac (glykozaminoglykán).",
  body: ""
},
{
  id: "glykozidova-vazba", title: "Glykozidová väzba", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["glykozidov\\w* väz\\w*"],
  short: "Väzba medzi dvoma cukrami; typ α alebo β podľa polohy na uhlíku 1 a čísla uhlíkov, ktoré spája, napríklad α(1→4).",
  body: "<ul><li><b>α(1→4)</b> — škrob, glykogén.</li><li><b>α(1→6)</b> — miesto vetvenia.</li><li><b>β(1→4)</b> — celulóza.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Enzým, ktorý štiepi väzbu α, väzbu β nechá tak – preto škrob strávime a celulózu nie.</p>"
},
{
  id: "glykogen", title: "Glykogén", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["glykogén\\w*"],
  short: "Zásobný polysacharid živočíchov z glukózy; vetvy po každých 8–12 jednotkách dávajú veľa koncov, z ktorých sa glukóza uvoľňuje naraz.",
  body: ""
},
{
  id: "skrob", title: "Škrob", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["škrob\\w*", "amylóz\\w*", "amylopektín\\w*"],
  short: "Zásobný polysacharid rastlín: nevetvená amylóza a vetvený amylopektín.",
  body: ""
},
{
  id: "vlaknina", title: "Vláknina", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["vláknin\\w*"],
  short: "Polysacharidy potravy, ktoré odolávajú tráveniu v tenkom čreve; v hrubom ich baktérie kvasia na krátke mastné kyseliny.",
  body: ""
},
{
  id: "glykokonjugat", title: "Glykokonjugát", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["glykokonjugát\\w*"],
  short: "Cukrový reťazec pevne naviazaný na bielkovinu alebo lipid; delí sa podľa nosiča a podielu cukru.",
  body: ""
},
{
  id: "glykozyltransferaza", title: "Glykozyltransferáza", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["glykozyltransferáz\\w*"],
  short: "Enzým, ktorý na rastúci cukrový reťazec pridá jednu jednotku; gén kóduje jeho, nie samotný cukor.",
  body: ""
},
{
  id: "glykoprotein", title: "Glykoproteín", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["glykoproteín\\w*"],
  short: "Bielkovina s kratšími cukrovými reťazcami (1–60 % hmotnosti) na asparagíne alebo na seríne a treoníne; vyše polovice bielkovín.",
  body: ""
},
{
  id: "glykolipid", title: "Glykolipid", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["glykolipid\\w*"],
  short: "Lipid membrány s cukrom obráteným von z bunky.",
  body: ""
},
{
  id: "proteoglykan", title: "Proteoglykán", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["proteoglykán\\w*", "agrekán\\w*"],
  short: "Bielkovinové jadro s dlhými glykozaminoglykánmi (až 95 % cukru); zadržiava vodu a vzdoruje tlaku – agrekán v chrupke.",
  body: ""
},
{
  id: "glykozaminoglykan", title: "Glykozaminoglykán", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["glykozaminoglykán\\w*"],
  short: "Nevetvený reťazec z opakovanej dvojice aminocukor + urónová kyselina, spravidla so sulfátmi; záporným nábojom viaže Na<sup>+</sup> a vodu.",
  body: "<ul><li><b>Hyalurónan</b> — bez sulfátu a bez bielkoviny; kĺbová tekutina.</li><li><b>Chondroitín- a dermatansulfát</b>.</li><li><b>Heparansulfát a heparín</b>.</li><li><b>Keratansulfát</b> — galaktóza namiesto urónovej kyseliny.</li></ul><p class=\"chain\">záporný náboj → Na<sup>+</sup> → voda → <b>gél odolný voči tlaku</b></p>"
},
{
  id: "hyaluronan", title: "Hyalurónan (kyselina hyalurónová)", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["hyalurón\\w*", "kyselin\\w* hyalurónov\\w*"],
  short: "Glykozaminoglykán bez sulfátov, ktorý nie je viazaný na bielkovinu; maže kĺby.",
  body: ""
},
{
  id: "heparansulfat", title: "Sulfátované glykozaminoglykány", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["heparansulfát\\w*", "chondroitín\\w*", "dermatan\\w*", "keratansulfát\\w*"],
  short: "Chondroitín-, dermatan-, heparan- a keratansulfát: reťazce proteoglykánov, ktoré sa líšia cukrovou dvojicou a polohou sulfátov.",
  body: ""
},
{
  id: "heparin", title: "Heparín", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["heparín\\w*"],
  short: "Silno sulfátovaný heparansulfát; zmení tvar antitrombínu a tým bráni zrážaniu krvi – používa sa ako liek.",
  body: ""
},
{
  id: "antitrombin", title: "Antitrombín", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["antitrombín\\w*"],
  short: "Bielkovina plazmy, ktorá tlmí enzýmy zrážania krvi; heparín ju zmenou tvaru výrazne zrýchli.",
  body: ""
},
{
  id: "ab0", title: "Krvné skupiny AB0", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["AB0"],
  short: "Delenie krvi podľa cukrov na povrchu erytrocytov; gén <i>ABO</i> kóduje enzým, ktorý koncový cukor pripojí.",
  body: ""
},
{
  id: "hba1c", title: "HbA<sub>1c</sub> – glykovaný hemoglobín", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["HbA1c"],
  short: "Hemoglobín, na ktorý sa bez enzýmu naviazala glukóza; ukazuje priemernú glykémiu za približne 3 mesiace.",
  body: "<ul><li><b>&lt; 5,7 %</b> — norma.</li><li><b>5,7–6,4 %</b> — prediabetes.</li><li><b>≥ 6,5 %</b> — diabetes.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pri skrátenom živote erytrocytov (hemolýza) je falošne nízky.</p>"
},
{
  id: "hemolyticka-anemia", title: "Hemolytická anémia", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["hemolytick\\w* anémi\\w*"],
  short: "Málokrvnosť z predčasného zániku erytrocytov; erytrocyty sú v priemere mladšie, preto je HbA<sub>1c</sub> falošne nízky.",
  body: ""
},
{
  id: "amfoion", title: "Amfoión", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["amfoión\\w*"],
  short: "Častica s kladným aj záporným nábojom naraz; voľná aminokyselina má pri pH tela kladnú aminoskupinu a záporný karboxyl, náboje sa vyrovnajú.",
  body: ""
},
{
  id: "oxytocin", title: "Oxytocín", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["oxytocín\\w*"],
  short: "Hormón z deviatich aminokyselín, ktorý sťahuje maternicu pri pôrode a pri dojčení vytláča mlieko.",
  body: ""
},
{
  id: "kilodalton", title: "Kilodalton (kDa)", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["kilodalton\\w*"], csMatch: ["kDa"],
  short: "Jednotka hmotnosti molekúl: jeden dalton je približne hmotnosť atómu vodíka, kilodalton je ich tisíc.",
  body: ""
},
{
  id: "motiv", title: "Motív bielkoviny", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["motív(?:u|y|e|om|ov|och|mi)?", "EF-hand", "zinkov\\w* prst\\w*", "helix-slučka-helix"],
  short: "Krátky typický tvar z niekoľkých úsekov reťazca, ktorý sa opakuje v rôznych bielkovinách a má v nich podobnú úlohu.",
  body: "<ul><li><b>Zinkový prst</b> — tvar drží ión zinku, vkladá sa do žliabku DNA.</li><li><b>Helix-slučka-helix</b> — spojí dva transkripčné faktory.</li><li><b>EF-hand</b> — tiež helix-slučka-helix, slučka chytí Ca<sup>2+</sup>.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z motívu v poradí aminokyselín sa dá odhadnúť, čo neznáma bielkovina robí.</p>"
},
{
  id: "fibroin", title: "Fibroín", kde: "03_bielkoviny_glycidy#sec-3-2",
  match: ["fibroín\\w*"],
  short: "Bielkovina hodvábu; jej reťazce sú uložené do β-listov, preto je vlákno pevné a nerozpustné.",
  body: ""
},
{
  id: "fibronektin", title: "Fibronektín a laminín", kde: "03_bielkoviny_glycidy#sec-3-4",
  match: ["fibronektín\\w*", "laminín\\w*"],
  short: "Priľnavé bielkoviny mimobunkovej hmoty: jednou časťou viažu kolagén a proteoglykány, inou integrín v membráne bunky.",
  body: "<ul><li><b>Fibronektín</b> — spojivo.</li><li><b>Laminín</b> — bazálna lamina pod epitelom.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Nádorová bunka, ktorá fibronektín na povrchu stratí, je menej prichytená a ľahšie sa šíri.</p>"
},
{
  id: "neuropeptid", title: "Neuropeptid", kde: "03_bielkoviny_glycidy#sec-3-4",
  match: ["neuropeptid\\w*", "enkefalín\\w*", "endorfín\\w*"],
  short: "Peptid, ktorým neurón dáva správu susedovi alebo vzdialenej bunke; enkefalíny a endorfíny tak tlmia bolesť.",
  body: ""
},
{
  id: "komplex-es", title: "Komplex enzým–substrát (ES)", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["komplex\\w* enzým–substrát"], csMatch: ["komplex ES"],
  short: "Enzým s naviazaným substrátom; v ňom sa substrát dostane do prechodného stavu, z ktorého sa ľahko premení na produkt.",
  body: ""
},
{
  id: "chymotrypsin", title: "Chymotrypsín", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["chymotrypsín\\w*"],
  short: "Tráviaci enzým, ktorý štiepi bielkoviny. Tri aminokyseliny jeho aktívneho miesta (histidín, kyselina asparágová, serín) sú v reťazci ďaleko od seba, ale po poskladaní vedľa seba; podľa serínu sa celá skupina volá serínové proteázy.",
  body: ""
},
{
  id: "metabolicka-draha", title: "Metabolická dráha", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["metabolick\\w* dráh\\w*"],
  short: "Rad enzýmov, v ktorom produkt jedného je substrátom ďalšieho; riadi sa najmä jej začiatok.",
  body: ""
},
{
  id: "aktivator-enzymu", title: "Aktivátor (alosterický)", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["alosterick\\w* aktivátor\\w*", "aktivátor(?:a|u|y|om|ov)?"],
  short: "Malá molekula, ktorá sa na enzým naviaže mimo aktívneho miesta a zmenou tvaru ho zrýchli; opak alosterického inhibítora.",
  body: ""
},
{
  id: "makroergicka-vazba", title: "Makroergická väzba", kde: "03_bielkoviny_glycidy#sub-3-4-3",
  match: ["makroergick\\w* väz\\w*"],
  short: "Väzba medzi fosfátmi ATP (a iných nukleozidtrifosfátov), ktorej odštiepenie uvoľní veľa energie: asi 30 kJ/mol za štandardných podmienok, v bunke okolo 50 kJ/mol.",
  body: ""
},
{
  id: "mikrofibrila", title: "Mikrofibrila celulózy", kde: "03_bielkoviny_glycidy#sec-3-5",
  match: ["mikrofibr\\w*"],
  short: "Pevný zväzok desiatok rovných reťazcov celulózy, ktoré vedľa seba držia vodíkové väzby.",
  body: ""
},
{
  id: "o-antigen", title: "O-antigén", kde: "03_bielkoviny_glycidy#sec-3-6",
  match: ["O-antigén\\w*"],
  short: "Cukrový reťazec na povrchu gramnegatívnej baktérie; podľa neho ju rozoznajú protilátky a delí sa na sérotypy.",
  body: ""
}
);
