/* Glosár — kap. 20 Biologická variabilita a štatistika; fakty z pracovne/20_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "biologicka-variabilita", title: "Biologická variabilita", kde: "20_variabilita_statistika#sec-20-2",
  match: ["biologick\\w* variabilit\\w*"],
  short: "Odlišnosť jedincov toho istého druhu v stavbe, funkcii, zložení aj správaní.",
  body: "<ul><li><b>Genotyp</b> — nové alely z mutácií, nové kombinácie z meiózy.</li><li><b>Prostredie</b> — mení prejav genotypu.</li><li><b>Náhoda vo vývine</b> — časť dejov v bunkách prebieha náhodne.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bez nej by stačilo zmerať jedného človeka a norma by bola jediné číslo.</p>"
},
{
  id: "biostatistika", title: "Bioštatistika", kde: "20_variabilita_statistika#sec-20-2",
  match: ["bioštatistik\\w*", "biometrik\\w*"],
  short: "Číselný opis a porovnávanie biologických údajov; staršie biometrika.",
  body: ""
},
{
  id: "vyvinovy-sum", title: "Vývinový šum (náhoda vo vývine)", kde: "20_variabilita_statistika#sec-20-2",
  match: ["vývinov\\w* šum\\w*", "náhod\\w* vo vývine"],
  short: "Rozdiely medzi jedincami, ktoré vzniknú aj pri rovnakom genotype a prostredí, lebo časť dejov v bunkách prebieha náhodne.",
  body: ""
},
{
  id: "nespojity-znak", title: "Nespojitý znak", kde: "20_variabilita_statistika#sec-20-2",
  match: ["nespojit\\w*(?: znak\\w*)?"],
  short: "Znak, pri ktorom ľudia patria do oddelených kategórií, napríklad krvná skupina.",
  body: "<p>Opíše ho slovo a ľudia sa v kategóriách spočítajú; početnosti porovná test χ².</p>"
},
{
  id: "spojity-znak", title: "Spojitý znak", kde: "20_variabilita_statistika#sec-20-2",
  match: ["spojit(?:ý|ého|ému|om|ým|é|ých|ými) znak\\w*", "spojitý"],
  short: "Znak, ktorého hodnoty na seba plynule nadväzujú, napríklad výška; meria sa.",
  body: "<p class=\"chain\">mnoho malých vplyvov → takmer plynulé hodnoty → zvon</p>"
},
{
  id: "kvantitativny-znak", title: "Kvantitatívny znak", kde: "20_variabilita_statistika#sec-20-2",
  match: ["kvantitatívn(?:y|eho|emu|om|ym|e|ych|ymi) znak\\w*", "kvantitatívny(?= \\()"],
  short: "Znak vyjadrený číslom: meraný (výška) aj počítaný po celých krokoch (počet detí).",
  body: ""
},
{
  id: "normalne-rozdelenie", title: "Normálne (Gaussovo) rozdelenie", kde: "20_variabilita_statistika#sec-20-3",
  match: ["normáln\\w* \\(Gaussov\\w*\\) rozdeleni\\w*", "normáln\\w* rozdeleni\\w*", "Gaussov\\w* (?:rozdeleni|krivk)\\w*", "normáln\\w* krivk\\w*"],
  short: "Súmerná krivka v tvare zvona: stredných hodnôt je najviac, k okrajom ich ubúda.",
  body: "<ul><li><b>Priemer (μ)</b> — kde je vrchol; zhoduje sa s mediánom a modusom.</li><li><b>SD (σ)</b> — aký je zvon široký.</li><li><b>Podiely</b> — do ± 1 SD 68,3 %, do ± 2 SD 95,5 %, do ± 3 SD 99,7 %.</li></ul><p class=\"chain\">mnoho malých nezávislých vplyvov → väčšina sa čiastočne vyruší → zvon</p><p class=\"why\"><b>Prečo to je dôležité.</b> Z krivky sa dá povedať, aký zriedkavý je výsledok jedného človeka.</p>"
},
{
  id: "smerodajna-odchylka", title: "Smerodajná odchýlka (SD)", kde: "20_variabilita_statistika#sec-20-4",
  match: ["smerodajn\\w* odchýlk\\w*"], csMatch: ["SD"],
  short: "Miera toho, ako ďaleko od priemeru hodnoty zvyčajne ležia; odmocnina z rozptylu.",
  body: "<ul><li><b>Výber</b> — značka s, súčet štvorcov odchýlok sa delí n − 1.</li><li><b>Celá populácia</b> — značka σ, delí sa n.</li><li><b>Variačný koeficient</b> — SD delená priemerom.</li></ul><p>Väčším súborom sa nezmenšuje, na rozdiel od strednej chyby.</p>"
},
{
  id: "referencne-rozpatie", title: "Referenčné rozpätie", kde: "20_variabilita_statistika#sec-20-3",
  match: ["referenčn\\w* rozpäti\\w*"],
  short: "Stredných 95 % hodnôt zdravých ľudí, od 2,5. do 97,5. percentilu.",
  body: "<ul><li><b>Pri zvone</b> — priemer ± 1,96 SD.</li><li><b>Bez zvona</b> — priamo percentily.</li><li><b>Z koľkých ľudí</b> — aspoň zo 120.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Jeden z 20 zdravých ľudí je mimo. Kedy zasiahnuť, určuje rozhodovací limit.</p>"
},
{
  id: "rozhodovaci-limit", title: "Rozhodovací limit", kde: "20_variabilita_statistika#sec-20-3",
  match: ["rozhodovac\\w* limit\\w*"],
  short: "Hodnota, od ktorej sa odporúča konkrétny zásah; neurčuje ju rozdelenie zdravých ľudí, ale to, ako hodnota oddelí chorých.",
  body: ""
},
{
  id: "percentil", title: "Percentil", kde: "20_variabilita_statistika#sec-20-3",
  match: ["percentil\\w*"],
  short: "Hodnota, pod ktorou leží dané percento ľudí; 50. percentil je medián.",
  body: ""
},
{
  id: "z-skore", title: "Z-skóre", kde: "20_variabilita_statistika#sec-20-3",
  match: ["z-skóre"],
  short: "Koľko smerodajných odchýlok je hodnota od priemeru: (hodnota − priemer) / SD.",
  body: "<p>V pediatrii sa dieťa porovnáva s rovesníkmi: výška pod −2 SD znamená zaostávanie rastu. V denzitometrii z-skóre porovnáva hustotu kosti s rovnakým vekom, T-skóre s mladými dospelými.</p>"
},
{
  id: "variacny-rad", title: "Variačný rad", kde: "20_variabilita_statistika#sec-20-4",
  match: ["variačn\\w* rad\\w*"],
  short: "Namerané hodnoty usporiadané podľa veľkosti; z neho sa odčíta medián a kvartily.",
  body: ""
},
{
  id: "histogram", title: "Histogram", kde: "20_variabilita_statistika#sec-20-4",
  match: ["histogram\\w*"],
  short: "Stĺpcový graf, v ktorom výška stĺpca udáva, koľko hodnôt padlo do triedy.",
  body: "<ul><li><b>Trieda</b> — úsek hodnôt rovnakej šírky.</li><li><b>Frekvencia triedy</b> — počet hodnôt v nej.</li><li><b>Polygón</b> — čiara cez stredy tried.</li></ul><p>Dva vrcholy často prezradia zmes dvoch skupín, dlhý koniec na jednej strane šikmé rozdelenie.</p>"
},
{
  id: "tepelna-mapa", title: "Tepelná mapa (heatmap)", kde: "20_variabilita_statistika#sec-20-4",
  match: ["tepeln\\w* map\\w*", "heatmap\\w*"],
  short: "Tabuľka čísel nakreslená farbou: každé políčko má farbu podľa svojej hodnoty, takže vzor vidno naraz.",
  body: "<p>Riadky (napríklad gény) a stĺpce (vzorky) sa zvyčajne zoradia zhlukovou analýzou; podobné vzorky potom tvoria súvislé farebné bloky.</p>"
},
{
  id: "median", title: "Medián", kde: "20_variabilita_statistika#sec-20-4",
  match: ["medián\\w*"],
  short: "Prostredná hodnota usporiadaného radu; krajná hodnota ho takmer neposunie.",
  body: "<p>Pri párnom počte je to priemer dvoch prostredných hodnôt. Pri šikmom rozdelení vystihne stred lepšie než priemer.</p>"
},
{
  id: "modus", title: "Modus", kde: "20_variabilita_statistika#sec-20-4",
  match: ["modus\\w*"],
  short: "Najčastejšia hodnota súboru; môže ich byť viac.",
  body: ""
},
{
  id: "kvartil", title: "Kvartil", kde: "20_variabilita_statistika#sec-20-4",
  match: ["kvartil\\w*"],
  short: "Hodnoty, ktoré rozdelia usporiadaný súbor na štvrtiny; medzi prvým a tretím leží prostredná polovica hodnôt.",
  body: ""
},
{
  id: "rozptyl", title: "Rozptyl (variancia)", kde: "20_variabilita_statistika#sec-20-4",
  match: ["rozptyl \\(variancia\\)", "varianci\\w*"],
  short: "Súčet štvorcov odchýlok od priemeru delený n − 1 (pri celej populácii n).",
  body: "<p>Jeho jednotka je na druhú, preto sa na opis používa jeho odmocnina, smerodajná odchýlka.</p>"
},
{
  id: "variacny-koeficient", title: "Variačný koeficient (CV)", kde: "20_variabilita_statistika#sec-20-4",
  match: ["variačn\\w* koeficient\\w*"],
  short: "SD delená priemerom, zvyčajne v percentách; ukáže, aký veľký je rozptyl oproti priemeru.",
  body: "<p>Jednotky sa vykrátia, preto sa dá porovnať rozptyl výšky v centimetroch s rozptylom hmotnosti v kilogramoch. Neplatí pre stupnice bez skutočnej nuly, napríklad teplotu v °C.</p>"
},
{
  id: "stupne-volnosti", title: "Stupne voľnosti", kde: "20_variabilita_statistika#sec-20-4",
  match: ["stup(?:eň|ne|ňov|ňoch|ňom|ňa) voľnosti"],
  short: "Koľko hodnôt sa môže voľne meniť, keď je súčet daný; posledná je určená ostatnými.",
  body: "<ul><li><b>Rozptyl výberu</b> — n − 1.</li><li><b>Test χ²</b> — kategórie − 1.</li><li><b>Tabuľka dvoch znakov</b> — (riadky − 1) · (stĺpce − 1).</li><li><b>t-test dvoch skupín</b> — n₁ + n₂ − 2.</li></ul>"
},
{
  id: "stredna-chyba", title: "Stredná chyba priemeru (SE, SEM)", kde: "20_variabilita_statistika#sec-20-5",
  match: ["stredn\\w* chyb\\w*(?: priemeru)?"], csMatch: ["SE", "SE, v článkoch aj SEM"],
  short: "Ako veľmi by sa líšili priemery opakovaných výberov: SE = SD / √n.",
  body: "<ul><li><b>Väčší súbor</b> — SE klesá; na polovičnú treba štvornásobok.</li><li><b>Nepleť si s SD</b> — tá opisuje rozdiely medzi ľuďmi.</li><li><b>Relatívna stredná chyba</b> — SE delená priemerom; pri pulze 2,7 / 68 = 4 %.</li></ul><p>Skratka SEM znamená inde aj rastrovací elektrónový mikroskop.</p>"
},
{
  id: "interval-spolahlivosti", title: "Interval spoľahlivosti (IS)", kde: "20_variabilita_statistika#sec-20-5",
  match: ["(?:95 % )?interval\\w* spoľahlivosti"], csMatch: ["IS"],
  short: "Rozpätie okolo priemeru; pri opakovaných výberoch by asi 95 % takých intervalov obsahovalo skutočný priemer.",
  body: "<p class=\"chain\">SD a n → SE → priemer ± t · SE → 95 % IS</p><p>Vo veľkom súbore je t asi 1,96, pri 6 ľuďoch 2,571.</p><p class=\"why\"><b>Prečo to je dôležité.</b> Ukáže veľkosť účinku aj jeho neistotu, nielen či P prekročilo prah.</p>"
},
{
  id: "systematicka-chyba", title: "Systematická chyba", kde: "20_variabilita_statistika#sec-20-5",
  match: ["systematick\\w* chyb\\w*"],
  short: "Odchýlka, ktorá posúva všetky merania jedným smerom, napríklad zle nastavený prístroj.",
  body: "<p>Stredná chyba ju neukáže a väčší súbor ju neodstráni; pomôže kalibrácia podľa známej hodnoty. Náhodná chyba posúva merania raz hore, raz dole a vo väčšom súbore sa vyruší.</p>"
},
{
  id: "nulova-hypoteza", title: "Nulová hypotéza", kde: "20_variabilita_statistika#sec-20-6",
  match: ["nulov\\w* hypotéz\\w*"],
  short: "Predpoklad, že rozdiel nie je; test zisťuje, ako zle k nemu sedia údaje.",
  body: "<p>Dá sa zamietnuť, alebo nezamietnuť. Nezamietnutá nie je dokázaná.</p>"
},
{
  id: "hodnota-p", title: "Hodnota P", kde: "20_variabilita_statistika#sec-20-6",
  match: ["hodnot\\w* P"],
  short: "Pravdepodobnosť rovnakých alebo ešte krajnejších údajov, keby nulová hypotéza platila; číslo od 0 do 1.",
  body: "<ul><li><b>Nie je to</b> — pravdepodobnosť, že nulová hypotéza platí.</li><li><b>Nie je to</b> — miera zhody súborov ani veľkosť rozdielu.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Veľký súbor dá malé P aj pri rozdiele, ktorý pacientovi nič neprinesie.</p>"
},
{
  id: "hladina-vyznamnosti", title: "Hladina významnosti (α)", kde: "20_variabilita_statistika#sec-20-6",
  match: ["hladin\\w* významnosti", "hladin\\w* α"],
  short: "Vopred dohodnutá hranica pre P, zvyčajne 0,05; je to aj riziko falošného nálezu, keď rozdiel nie je.",
  body: ""
},
{
  id: "kriticka-hodnota", title: "Kritická hodnota", kde: "20_variabilita_statistika#sec-20-6",
  match: ["kritick(?:á|ú|ej|ou|é|ých) hodnot\\w*"],
  short: "Číslo, ktoré musí výsledok testu prekročiť, aby bolo P menšie než α.",
  body: "<ul><li><b>χ², 1 stupeň voľnosti</b> — 3,84.</li><li><b>χ², 2 a 3 stupne</b> — 5,99 a 7,81.</li><li><b>t, 18 stupňov</b> — 2,101.</li></ul><p>Každý test má vlastné rozdelenie: t-test t, ANOVA F, Kruskalov–Wallisov test χ².</p>"
},
{
  id: "test-chi-kvadrat", title: "Test χ² (chí-kvadrát)", kde: "20_variabilita_statistika#sec-20-7",
  match: ["chí-kvadrát\\w*", "test\\w* χ²", "χ²"],
  short: "Porovná pozorované početnosti s tými, ktoré predpovedá hypotéza: χ² = Σ (O − E)² / E.",
  body: "<ul><li><b>O, E</b> — pozorovaná a očakávaná početnosť; vždy počty, nie percentá.</li><li><b>Stupne voľnosti</b> — kategórie − 1, za každý odhadnutý parameter ešte o jeden menej.</li><li><b>Dva znaky naraz</b> — E = súčet riadka · súčet stĺpca / celok.</li></ul><p class=\"chain\">veľká odchýlka O od E → veľké χ² → malé P → zamietame</p><p class=\"why\"><b>Prečo to je dôležité.</b> Takto sa overuje, či kríženie alebo populácia zodpovedá genetickej predpovedi.</p>"
},
{
  id: "fisherov-presny-test", title: "Fisherov presný test", kde: "20_variabilita_statistika#sec-20-7",
  match: ["Fisherov\\w* presn\\w* test\\w*"],
  short: "Porovná dve malé skupiny rozdelené do dvoch kategórií, keď je niektorá očakávaná početnosť pod 5.",
  body: "<p>Zhodu jednej skupiny s očakávaným pomerom (napríklad 3 : 1) pri malom súbore hodnotí presný binomický test.</p>"
},
{
  id: "t-test", title: "Studentov t-test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["(?:Studentov\\w* )?(?:jednovýberov\\w* |dvojvýberov\\w* |párov\\w* )?t-test\\w*"],
  short: "Porovná priemery: rozdiel delí jeho strednou chybou.",
  body: "<ul><li><b>Jednovýberový</b> — skupina a dané číslo; zamietne ho, keď leží mimo 95 % intervalu spoľahlivosti.</li><li><b>Párový</b> — tí istí ľudia dvakrát; počíta s rozdielmi.</li><li><b>Dvojvýberový</b> — dve skupiny rôznych ľudí.</li></ul><p>Predpokladá normálne rozdelenie.</p>"
},
{
  id: "anova", title: "ANOVA (analýza rozptylu)", kde: "20_variabilita_statistika#sec-20-8",
  match: [], csMatch: ["ANOVA"],
  short: "Porovná priemery troch a viacerých skupín naraz (test F).",
  body: "<p>Jednofaktorová skúma vplyv jedného faktora, teda toho, čím sa skupiny líšia, napríklad dávky lieku. Povie, že aspoň jedna skupina sa líši. Ktorá, ukáže až porovnanie dvojíc s úpravou hladiny α.</p>"
},
{
  id: "parametricke-testy", title: "Parametrické a neparametrické testy", kde: "20_variabilita_statistika#sec-20-8",
  match: ["(?:ne)?parametrick\\w*"],
  short: "Parametrické testy počítajú s priemermi a predpokladajú normálne rozdelenie, neparametrické nahradia hodnoty poradím.",
  body: "<ul><li><b>Parametrické</b> — t-test, ANOVA, Pearsonova korelácia.</li><li><b>Neparametrické</b> — Wilcoxonov, Mannov–Whitneyho, Kruskalov–Wallisov, Friedmanov test, Spearmanova korelácia.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Poradie krajná hodnota takmer nezmení, preto poradové testy znesú aj šikmé rozdelenie.</p>"
},
{
  id: "wilcoxonov-test", title: "Wilcoxonov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Wilcoxonov\\w*"],
  short: "Poradová náhrada párového a jednovýberového t-testu.",
  body: ""
},
{
  id: "mannov-whitneyho-test", title: "Mannov–Whitneyho test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Mannov\\w*–Whitneyho"],
  short: "Poradová náhrada dvojvýberového t-testu: porovná poradia dvoch nezávislých skupín.",
  body: ""
},
{
  id: "kruskalov-wallisov-test", title: "Kruskalov–Wallisov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Kruskalov\\w*–Wallisov\\w*"],
  short: "Poradová náhrada ANOVY pre tri a viac skupín.",
  body: "<p>Výsledok sa porovná s rozdelením χ²; stupňov voľnosti je o jeden menej než skupín.</p>"
},
{
  id: "porovnanie-dvojic", title: "Porovnanie dvojíc (post hoc)", kde: "20_variabilita_statistika#sec-20-8",
  match: ["porovnani\\w* dvojíc", "post hoc"],
  short: "Test, ktorý po významnej ANOVE alebo Kruskalovom–Wallisovom teste zistí, ktoré skupiny sa od seba líšia; hladinu α upraví na počet porovnaní.",
  body: "<p class=\"chain\">celkový test: niektoré skupiny sa líšia → porovnanie dvojíc s korekciou → ktoré</p><ul><li><b>Po ANOVA</b> — Tukeyho test, všetky dvojice priemerov.</li><li><b>Po Kruskalovom–Wallisovom</b> — Dunnov test z poradí.</li><li><b>Vopred vybrané dvojice</b> — Bonferroniho oprava.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Séria obyčajných testov dvojíc by pridávala falošné nálezy.</p>"
},
{
  id: "tukeyho-test", title: "Tukeyho test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Tukeyho test\\w*", "Tukeyho"],
  short: "Porovnanie všetkých dvojíc priemerov po ANOVA tak, aby celková hladina α ostala zachovaná.",
  body: ""
},
{
  id: "dunnov-test", title: "Dunnov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Dunnov\\w* test\\w*", "Dunnov\\w*"],
  short: "Porovnanie dvojíc skupín z poradí po Kruskalovom–Wallisovom teste, s korekciou na počet porovnaní.",
  body: ""
},
{
  id: "medianovy-test", title: "Mediánový (Moodov) test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["mediánov\\w* \\(Moodov\\w*\\)(?: test\\w*)?", "Moodov\\w* (?:mediánov\\w* )?test\\w*"],
  short: "Zisťuje, či majú skupiny rovnaký medián: v každej spočíta hodnoty nad spoločným mediánom a pod ním.",
  body: "<p>Počty porovná test χ². Nevyžaduje normálne rozdelenie.</p>"
},
{
  id: "mcnemarov-test", title: "McNemarov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["McNemarov\\w*"],
  short: "Porovná kategórie u tých istých ľudí zisťované dvakrát, napríklad príznak pred liečbou a po nej.",
  body: ""
},
{
  id: "q-q-graf", title: "Q–Q graf", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Q–Q graf\\w*"],
  short: "Graf normality: hodnoty s normálnym rozdelením v ňom ležia približne na priamke.",
  body: "<ul><li><b>Osi</b> — kvantily zvona a kvantily nameraných údajov.</li><li><b>Ohnutý rad</b> — rozdelenie je šikmé alebo má iné okraje než zvon.</li><li><b>Osamotený bod ďaleko od priamky</b> — odľahlá hodnota.</li></ul><p>Kvantil je hodnota, pod ktorou leží daný podiel údajov; percentil je kvantil v percentách.</p>"
},
{
  id: "shapirov-wilkov-test", title: "Shapirov–Wilkov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Shapirov\\w*–Wilkov\\w*"],
  short: "Test normality: malé P znamená, že údaje normálnemu rozdeleniu nezodpovedajú.",
  body: "<p>Hodí sa najmä pre malé súbory. Veľké P normálne rozdelenie nedokazuje.</p>"
},
{
  id: "ordinalne-udaje", title: "Ordinálne údaje", kde: "20_variabilita_statistika#sec-20-8",
  match: ["ordináln\\w*"],
  short: "Údaje, ktoré sa dajú zoradiť do stupňov; napríklad štádium nádoru.",
  body: "<p>Porovnávajú ich testy z poradí: Mannov–Whitneyho, pri troch a viac skupinách Kruskalov–Wallisov.</p>"
},
{
  id: "opakovane-merania", title: "ANOVA pre opakované merania", kde: "20_variabilita_statistika#sec-20-8",
  match: ["ANOV\\w+ pre opakované merania", "opakovan\\w+ merania\\w*"],
  short: "Porovná tri a viac meraní tej istej veličiny u tých istých ľudí, napríklad tlak pred liečbou, po týždni a po mesiaci.",
  body: "<p>Hodnotí zmenu v každom človeku, preto stále rozdiely medzi ľuďmi neprekážajú. Dve merania porovná párový t-test.</p>"
},
{
  id: "friedmanov-test", title: "Friedmanov test", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Friedmanov\\w*"],
  short: "Poradová náhrada ANOVY pre opakované merania: poradie sa určuje medzi meraniami toho istého človeka.",
  body: ""
},
{
  id: "korelacia", title: "Korelácia", kde: "20_variabilita_statistika#sec-20-8",
  match: ["koreláci\\w*", "korelačn\\w* koeficient\\w*"],
  short: "Miera toho, ako dve veličiny súvisia: koeficient r od −1 po 1.",
  body: "<ul><li><b>r = 1</b> — stúpajú spolu, body ležia na priamke.</li><li><b>r = 0</b> — priamkový vzťah chýba; krivočiary byť môže.</li><li><b>r = −1</b> — jedna stúpa, druhá klesá.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Súvislosť nie je príčina: obe veličiny môže meniť tretia. Aj jediná odľahlá hodnota vie r skresliť, preto sa body najprv nakreslia.</p>"
},
{
  id: "pearsonov-koeficient", title: "Pearsonov korelačný koeficient", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Pearsonov\\w*"],
  short: "Korelácia počítaná z nameraných hodnôt; opisuje priamkový vzťah dvoch spojitých veličín.",
  body: ""
},
{
  id: "spearmanov-koeficient", title: "Spearmanov korelačný koeficient", kde: "20_variabilita_statistika#sec-20-8",
  match: ["Spearmanov\\w*"],
  short: "Korelácia počítaná z poradí; hodí sa pre ordinálne údaje a pre údaje bez normálneho rozdelenia.",
  body: ""
},
{
  id: "koeficient-determinacie", title: "Koeficient determinácie (R²)", kde: "20_variabilita_statistika#sec-20-8",
  match: ["koeficient\\w* determinácie", "R²"],
  short: "Akú časť rozptylu jednej veličiny vysvetlí jej vzťah k druhej; pri priamke je to štvorec korelačného koeficientu r.",
  body: "<p>Siaha od 0 do 1: r = 0,8 dá 0,64, teda 64 %. Vysoké R² samo nedokazuje, že priamka je správny tvar vzťahu, preto sa body nakreslia.</p>"
},
{
  id: "chyba-prveho-druhu", title: "Chyba I. a II. druhu", kde: "20_variabilita_statistika#sec-20-9",
  match: ["chyb\\w* II?\\. druhu"],
  short: "I. druh: zamietne sa platná nulová hypotéza. II. druh: skutočný rozdiel sa prehliadne.",
  body: "<div class=\"fork\"><div><b>I. druh</b><br>falošný nález; riziko určuje α</div><div><b>II. druh</b><br>prehliadnutý rozdiel; riziko znižuje väčší súbor</div></div>"
},
{
  id: "sila-testu", title: "Sila testu", kde: "20_variabilita_statistika#sec-20-9",
  match: ["sil\\w* testu"],
  short: "Pravdepodobnosť, že test zachytí rozdiel, ktorý naozaj je; žiada sa aspoň 80 %.",
  body: "<p>Rastie s veľkosťou súboru, s veľkosťou rozdielu a s α.</p>"
},
{
  id: "bonferroniho-oprava", title: "Bonferroniho oprava", kde: "20_variabilita_statistika#sec-20-9",
  match: ["Bonferroniho oprav\\w*"],
  short: "Hladina α vydelená počtom testov, aby s ich počtom nepribúdalo falošných nálezov.",
  body: "<p class=\"chain\">milión testov → 0,05 / 1 000 000 → P pod 5 · 10<sup>−8</sup></p>"
},
{
  id: "gwas", title: "GWAS – celogenómová asociačná štúdia", kde: "20_variabilita_statistika#sec-20-9",
  match: ["celogenómov\\w* (?:asociačn\\w* )?štúdi\\w*"], csMatch: ["GWAS"],
  short: "Hľadá miesta v genóme spojené so znakom alebo chorobou; testuje ich naraz obrovské množstvo, preto žiada P pod 5 · 10<sup>−8</sup>.",
  body: ""
}
);
