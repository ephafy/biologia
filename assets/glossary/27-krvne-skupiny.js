/* Glosár — kap. 27 Krvné skupiny; fakty z pracovne/27_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "krvna-skupina", title: "Krvná skupina a krvnoskupinový antigén", kde: "27_krvne_skupiny#sec-27-1",
  match: ["krvn\\w* skupin\\w*", "antigén\\w* krvn\\w* skupín"],
  short: "Zdedený variant molekuly na povrchu erytrocytu, ktorý imunitný systém iného človeka rozpozná ako cudzí; antigénom je cukor alebo časť bielkoviny.",
  body: "<ul><li><b>Cukor</b> — gén kóduje enzým, ktorý ho pripojí (AB0, H, Lewis).</li><li><b>Bielkovina</b> — gén kóduje samotnú molekulu membrány (Rh, MNSs, Duffy, Kell, Kidd, Diego).</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Rozdiel medzi darcom a príjemcom, matkou a plodom vedie k hemolýze; ten istý znak slúži aj ako genetický marker.</p>"
},
{
  id: "isbt", title: "ISBT (Medzinárodná spoločnosť pre transfúziu krvi)", kde: "27_krvne_skupiny#sec-27-1",
  match: [], csMatch: ["ISBT"],
  short: "Organizácia, ktorá uznáva systémy krvných skupín; v júni 2024 ich uznávala 47 s 366 antigénmi a počet rastie.",
  body: ""
},
{
  id: "landsteiner", title: "Karl Landsteiner", kde: "27_krvne_skupiny#sec-27-1",
  match: ["Landsteiner\\w*"], csMatch: ["Landsteiner\\w*"],
  short: "Lekár, ktorý v roku 1901 opísal systém AB0, keď si všimol, že sérum niektorých ľudí zhlukuje erytrocyty iných.",
  body: ""
},
{
  id: "prirodzene-protilatky", title: "Prirodzené protilátky", kde: "27_krvne_skupiny#sec-27-1",
  match: ["prirodzen\\w* protilátk\\w*"],
  short: "Protilátky anti-A a anti-B, ktoré vzniknú bez transfúzie, lebo podobné cukry nesie potrava aj mikroorganizmy; dieťa ich tvorí približne od 3.–6. mesiaca.",
  body: "<ul><li><b>Dovtedy</b> — novorodenec má len IgG od matky.</li><li><b>Trieda</b> — u skupín A a B väčšinou IgM, u skupiny 0 prevažuje IgG.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa pri transfúzii erytrocytov nezhoda AB0 prejaví hneď, bez predchádzajúcej imunizácie.</p>"
},
{
  id: "imunitne-protilatky", title: "Imunitné protilátky", kde: "27_krvne_skupiny#sec-27-1",
  match: ["imunitn\\w* protilátk\\w*"],
  short: "Protilátky proti bielkovinovým antigénom (anti-D, anti-K), ktoré vzniknú až po stretnutí s cudzími erytrocytmi pri transfúzii alebo v tehotenstve.",
  body: "<p class=\"chain\">prvé stretnutie → pamäťové bunky → ďalšie stretnutie: rýchla a silná odpoveď</p><p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje oneskorenú transfúznu reakciu aj hemolytickú chorobu plodu v ďalšom tehotenstve.</p>"
},
{
  id: "igm", title: "IgM", kde: "27_krvne_skupiny#sec-27-2",
  match: [], csMatch: ["IgM"],
  short: "Pentamérna trieda protilátok, ktorá zhlukuje erytrocyty priamo a aktivuje komplement; anti-A, anti-B a anti-H sú väčšinou IgM.",
  body: ""
},
{
  id: "antigen-h", title: "Antigén H", kde: "27_krvne_skupiny#sec-27-2",
  match: ["antigén\\w* H\\b", "\\bH antigén\\w*"], csMatch: ["antigén H", "H antigén"],
  short: "Spoločný prekurzor antigénov A a B: koncová fukóza pripojená väzbou α1-2 ku galaktóze cukrového reťazca; pripája ju enzým FUT1.",
  body: "<p class=\"chain\">prekurzor → (FUT1) → H → (transferáza ABO) → A alebo B</p><p class=\"why\"><b>Prečo to je dôležité.</b> Skupina 0 nesie najviac nezmeneného H, preto bombajský príjemca s anti-H nesmie dostať erytrocyty 0.</p>"
},
{
  id: "fut1", title: "FUT1", kde: "27_krvne_skupiny#sec-27-2",
  match: [], csMatch: ["FUT1"],
  short: "Gén fukozyltransferázy na 19q13.3 (gén H), ktorá tvorí antigén H na erytrocytoch; nefunkčné alely h/h dávajú bombajský fenotyp.",
  body: ""
},
{
  id: "gen-abo", title: "Gén ABO", kde: "27_krvne_skupiny#sec-27-2",
  match: ["gén\\w* ABO"], csMatch: ["gén\\w* ABO", "\\bABO\\b"],
  short: "Gén na 9q34.1–q34.2 s 7 kódujúcimi exónmi; alely A a B kódujú glykozyltransferázy, ktoré sa líšia 4 z 354 aminokyselín, alela 0 enzým nekóduje.",
  body: "<ul><li><b>A</b> — pripojí N-acetylgalaktozamín.</li><li><b>B</b> — pripojí galaktózu.</li><li><b>0</b> — chýba jeden guanín (c.261delG), posun čítacieho rámca, bez aktivity.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z génu na jednom chromozóme vzniknú tri alely, šesť genotypov a štyri bežné fenotypy.</p>"
},
{
  id: "alela-0", title: "Alela 0 (nulová alela AB0)", kde: "27_krvne_skupiny#sec-27-2",
  match: ["alel\\w* 0\\b"],
  short: "Najčastejšia alela génu ABO, ktorej chýba jeden guanín v exóne 6; vznikne bielkovina bez aktivity, takže H ostane nezmenený a antigén 0 neexistuje.",
  body: ""
},
{
  id: "kodominancia", title: "Kodominancia", kde: "27_krvne_skupiny#sec-27-2",
  match: ["kodominantn\\w*", "kodominanci\\w*"],
  short: "Obe alely heterozygota sa prejavia naraz; pri AB0 človek AB nesie antigén A aj B.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri MNSs sa genotyp číta priamo z fenotypu, bez nejasností.</p>"
},
{
  id: "podskupiny-a", title: "Podskupiny A (A₁, A₂)", kde: "27_krvne_skupiny#sec-27-2",
  match: ["A<sub>1</sub>", "A<sub>2</sub>", "podskupin\\w* A\\b"],
  short: "Asi 80 % ľudí skupiny A je A₁ a 20 % A₂; erytrocyt A₁ nesie zhruba päťkrát viac antigénu; slabšie sú vzácne A₃, Aₓ a Aₑₗ.",
  body: ""
},
{
  id: "bombajsky-fenotyp", title: "Bombajský fenotyp (Oh)", kde: "27_krvne_skupiny#sec-27-2",
  match: ["bombajsk\\w* fenotyp\\w*", "O<sub>h</sub>"],
  short: "Fenotyp h/h s nefunkčným FUT1: erytrocyty nemajú H, a preto ani A či B, hoci gén ABO je funkčný; pri bežnom určení vyzerá ako 0.",
  body: "<ul><li><b>Plazma</b> — anti-A, anti-B a prirodzené anti-H, väčšinou IgM, ktoré aktivuje komplement.</li><li><b>Krv</b> — smie dostať len od iného bombajského nositeľa.</li><li><b>Výskyt</b> — asi 1 z 10 000 v Indii, 1 z milióna v Európe.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zdanlivo nemožné dedenie (dieťa AB od matky 0) sa vysvetlí epistázou h/h.</p>"
},
{
  id: "anti-h", title: "Anti-H", kde: "27_krvne_skupiny#sec-27-2",
  match: ["anti-H\\b"], csMatch: ["anti-H"],
  short: "Prirodzená protilátka bombajských ľudí proti antigénu H, väčšinou IgM; aktivuje komplement a rozbíja erytrocyty v cievach.",
  body: ""
},
{
  id: "para-bombajsky", title: "Para-bombajský fenotyp", kde: "27_krvne_skupiny#sec-27-2",
  match: ["para-bombajsk\\w*"],
  short: "Obe alely FUT1 sú nefunkčné, ale funkčný FUT2 tvorí H v sekrétoch; na erytrocyte ho je málo.",
  body: ""
},
{
  id: "recesivna-epistaza", title: "Recesívna epistáza", kde: "27_krvne_skupiny#sec-27-2",
  match: ["recesívn\\w* epistáz\\w*"],
  short: "Dvojica recesívnych alel jedného génu zakryje prejav iného génu: h/h skryje genotyp ABO, le/le zakryje stav sekretora.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo pri jednej alele nemožno z fenotypu usudzovať na genotyp; typy interakcií sú v kap. 28.</p>"
},
{
  id: "sekretor", title: "Sekretor a nesekretor", kde: "27_krvne_skupiny#sec-27-3",
  match: ["sekretor\\w*", "nesekretor\\w*"],
  short: "Sekretor má aspoň jednu funkčnú alelu FUT2, a preto A, B a H nesie aj v slinách, mlieku a na sliznici čreva; homozygot s nefunkčnými alelami je nesekretor.",
  body: "<ul><li><b>Podiel</b> — sekretorov je asi 80 %, podľa populácie 72–87 %.</li><li><b>Norovírus</b> — nesekretori sú odolní voči viacerým jeho genotypom, aj GII.4, nie úplne.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Rovnaké cukry v tekutinách a na sliznici rozhodujú o náchylnosti na vírusy a určujú fenotyp Lewis.</p>"
},
{
  id: "fut2", title: "FUT2", kde: "27_krvne_skupiny#sec-27-3",
  match: [], csMatch: ["FUT2"],
  short: "Gén α1-2-fukozyltransferázy epitelov a slinných žliaz, na 19q13.3 vedľa FUT1; jeho nefunkčné alely dávajú nesekretora.",
  body: ""
},
{
  id: "fut3", title: "FUT3", kde: "27_krvne_skupiny#sec-27-3",
  match: [], csMatch: ["FUT3"],
  short: "Gén α1-3/4-fukozyltransferázy, ktorý tvorí antigén Lewis a; spolu s FUT2 vzniká Lewis b.",
  body: ""
},
{
  id: "lewis", title: "Antigény Lewis (Lea, Leb)", kde: "27_krvne_skupiny#sec-27-3",
  match: ["Lewis\\w*", "Le<sup>[ab]</sup>"], csMatch: ["Lewis"],
  short: "Cukrové antigény, ktoré erytrocyt netvorí, ale pasívne prijme vo forme glykolipidov z plazmy; fenotyp prezradí gény FUT3 a FUT2.",
  body: "<ul><li><b>Le(a−b+)</b> — funkčný FUT3 aj FUT2, najčastejší.</li><li><b>Le(a+b−)</b> — funkčný FUT3, nesekretor.</li><li><b>Le(a−b−)</b> — nefunkčný FUT3.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Matka Le(a−b−) môže mať dieťa Le(a−b+); le/le zakryje stav sekretora.</p>"
},
{
  id: "norovirus", title: "Norovírus", kde: "27_krvne_skupiny#sec-27-3",
  match: ["norovír\\w*"],
  short: "Vírus, ktorý sa prichytáva na cukry sliznice čreva; nesekretori ich nemajú, a preto sú voči viacerým jeho genotypom odolnejší.",
  body: ""
},
{
  id: "rh-system", title: "Systém Rh", kde: "27_krvne_skupiny#sec-27-4",
  match: ["systém\\w* Rh\\b", "antigén\\w* Rh\\b", "\\bRh\\b"], csMatch: ["Rh"],
  short: "Antigény na dvoch bielkovinách Rh z dvoch susedných génov (RHD a RHCE) na 1p; do membrány sa dostanú len s pomocnou bielkovinou RhAG.",
  body: "<ul><li><b>Päť antigénov</b> — D, C, c, E, e.</li><li><b>Zápis haplotypu</b> — trojica písmen (CDe, cde); malé d = D chýba.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> D-negativita rozhoduje o hemolytickej chorobe plodu; bez komplexu Rh trpí aj stavba membrány.</p>"
},
{
  id: "rhd", title: "RHD", kde: "27_krvne_skupiny#sec-27-4",
  match: [], csMatch: ["RHD"],
  short: "Gén antigénu D na 1p36–p34, vedľa RHCE; vznikol jeho zdvojením. D-negatívny je homozygot bez funkčného RHD.",
  body: ""
},
{
  id: "rhce", title: "RHCE", kde: "27_krvne_skupiny#sec-27-4",
  match: [], csMatch: ["RHCE"],
  short: "Gén dvoch párov antigénov Rh: C alebo c a E alebo e; je pôvodnou polohou, z ktorej zdvojením vznikol RHD (97 % zhoda).",
  body: ""
},
{
  id: "rhesus-box", title: "Rhesus box", kde: "27_krvne_skupiny#sec-27-4",
  match: ["Rhesus box\\w*"],
  short: "Podobný úsek DNA okolo RHD; nerovnaká rekombinácia medzi dvoma takými úsekmi vedie k delécii celého RHD u Európanov.",
  body: ""
},
{
  id: "d-negativita", title: "Rh-negatívny (D-negatívny)", kde: "27_krvne_skupiny#sec-27-4",
  match: ["Rh-negatív\\w*", "D-negatív\\w*", "D-negativit\\w*"],
  short: "Človek bez antigénu D; príčinou je u Európanov (asi 15 %) delécia RHD, u ľudí afrického pôvodu (asi 8 %) pseudogén s predčasným stop kodónom.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> D-negatívna žena nosí riziko imunizácie anti-D pri D-pozitívnom plode.</p>"
},
{
  id: "slabe-d", title: "Slabé D", kde: "27_krvne_skupiny#sec-27-4",
  match: ["slab\\w* D\\b"], csMatch: ["slabé D", "slabým D", "slabého D", "Slabé D"],
  short: "Všetky epitopy antigénu D sú prítomné, ale bielkoviny je málo; typy 1–3 nevedú k imunizácii a nositeľ sa lieči ako D-pozitívny.",
  body: ""
},
{
  id: "ciastocne-d", title: "Čiastočné D", kde: "27_krvne_skupiny#sec-27-4",
  match: ["čiastočn\\w* D\\b"], csMatch: ["čiastočné D", "čiastočným D"],
  short: "Časť RHD nahradil úsek RHCE a niektoré epitopy D chýbajú; nositeľ môže tvoriť anti-D, a preto má dostávať D-negatívnu krv.",
  body: ""
},
{
  id: "rhag-gen", title: "RHAG (gén a bielkovina)", kde: "27_krvne_skupiny#sec-27-4",
  match: [], csMatch: ["RHAG"],
  short: "Gén na chromozóme 6 pre pomocnú glykoproteínovú podjednotku, bez ktorej sa bielkoviny Rh do membrány nedostanú; jeho mutácia dáva regulačný Rhnull.",
  body: ""
},
{
  id: "rhnull", title: "Rhnull", kde: "27_krvne_skupiny#sec-27-4",
  match: ["Rh<sub>null</sub>"],
  short: "Fenotyp bez akéhokoľvek antigénu Rh (regulačný typ po mutácii RHAG, amorfný po mutácii RHCE bez RHD); erytrocyty majú zmenený tvar, žijú kratšie a vzniká kompenzovaná hemolytická anémia.",
  body: ""
},
{
  id: "mnss", title: "MNSs", kde: "27_krvne_skupiny#sec-27-5",
  match: [], csMatch: ["MNSs", "MNS"],
  short: "Systém glykoforínov A a B: gény GYPA (M/N) a GYPB (S/s) na chromozóme 4 sú kodominantné a tesne viazané, dedia sa ako haplotyp.",
  body: ""
},
{
  id: "gypa-gypb", title: "GYPA a GYPB", kde: "27_krvne_skupiny#sec-27-5",
  match: [], csMatch: ["GYPA", "GYPB"],
  short: "Dva susedné gény glykoforínov; M a N sa líšia v 1. a 5. aminokyseline GYPA, S a s v T29M GYPB; rekombinácia medzi nimi dá hybridný glykoforín.",
  body: ""
},
{
  id: "haplotyp", title: "Haplotyp", kde: "27_krvne_skupiny#sec-27-5",
  match: ["haplotyp\\w*"],
  short: "Súbor alel viazaných génov, ktoré sa dedia spolu z jedného chromozómu; pri MNSs MS, Ms, NS, Ns, pri Rh napríklad CDe.",
  body: ""
},
{
  id: "duffy", title: "Duffy (ACKR1, DARC)", kde: "27_krvne_skupiny#sec-27-5",
  match: ["Duffy\\w*", "DARC"], csMatch: ["Duffy", "DARC"],
  short: "Bielkovina erytrocytu, ktorá viaže chemokíny a je bránou pre Plasmodium vivax; alely Fya/Fyb sa líšia v G42D.",
  body: ""
},
{
  id: "ackr1", title: "ACKR1", kde: "27_krvne_skupiny#sec-27-5",
  match: [], csMatch: ["ACKR1"],
  short: "Gén bielkoviny Duffy na 1q22–q23; promótorový variant −33T→C poškodí väzbu GATA a erytrocyt Duffy nemá.",
  body: ""
},
{
  id: "duffy-null", title: "Duffy-null (Fy(a−b−))", kde: "27_krvne_skupiny#sec-27-5",
  match: ["Fy\\(a−b−\\)"],
  short: "Homozygot −33T→C bez bielkoviny Duffy na erytrocytoch; asi 68 % ľudí afrického pôvodu, odolnosť voči P. vivax pozitívne vyselektovaná.",
  body: ""
},
{
  id: "danc", title: "DANC (benígna etnická neutropénia)", kde: "27_krvne_skupiny#sec-27-5",
  match: ["benígn\\w* etnick\\w* neutropéni\\w*"], csMatch: ["DANC"],
  short: "Nižší počet neutrofilov spojený s Duffy-null; fyziologický variant, nie skutočná neutropénia, bez častejších infekcií.",
  body: ""
},
{
  id: "kell", title: "Kell", kde: "27_krvne_skupiny#sec-27-5",
  match: ["Kell\\w*"], csMatch: ["Kell", "KEL"],
  short: "Systém glykoproteínu s alelami K a k (T193M); K má asi 9 % bielych a je po AB0 a D tretí najimunogénnejší.",
  body: ""
},
{
  id: "anti-k", title: "Anti-K", kde: "27_krvne_skupiny#sec-27-5",
  match: ["anti-K\\b"], csMatch: ["anti-K"],
  short: "Protilátka proti antigénu K; antigény Kell sú už na prekurzoroch erytrocytov, preto nielen rozbíja erytrocyty plodu, ale aj tlmí ich tvorbu.",
  body: ""
},
{
  id: "kx-mcleod", title: "Kx a McLeodov fenotyp", kde: "27_krvne_skupiny#sec-27-5",
  match: ["McLeod\\w*", "Kx\\b"], csMatch: ["Kx", "McLeod\\w*", "XK"],
  short: "Bielkovina Kx (gén XK, Xp21.1) je spojená s Kell; jej chýbanie je X-viazané recesívne ochorenie mužov s akantocytmi, kompenzovanou hemolýzou a postihnutím mozgu, svalov a srdca.",
  body: ""
},
{
  id: "akantocyt", title: "Akantocyt", kde: "27_krvne_skupiny#sec-27-5",
  match: ["akantocyt\\w*"],
  short: "Erytrocyt s ostnatými výbežkami; charakteristický pre McLeodov fenotyp a neuroakantocytózu.",
  body: ""
},
{
  id: "kidd", title: "Kidd (SLC14A1)", kde: "27_krvne_skupiny#sec-27-5",
  match: ["Kidd\\w*", "Jk<sup>[ab]</sup>", "anti-Jk\\w*"], csMatch: ["Kidd", "SLC14A1"],
  short: "Prenášač močoviny v erytrocyte a v obličke; anti-Jka a anti-Jkb sa v krížovej skúške ťažko zachytia a často spôsobia oneskorenú reakciu.",
  body: ""
},
{
  id: "diego", title: "Diego (SLC4A1)", kde: "27_krvne_skupiny#sec-27-5",
  match: ["Diego\\w*", "Di<sup>[ab]</sup>"], csMatch: ["Diego", "SLC4A1"],
  short: "Systém pásu 3 (výmena Cl⁻ za HCO₃⁻); alely Dia/Dib sa líšia v P854L; iné mutácie SLC4A1 menia tvar erytrocytu.",
  body: ""
},
{
  id: "ovalocytoza", title: "Juhovýchodoázijská ovalocytóza", kde: "27_krvne_skupiny#sec-27-5",
  match: ["ovalocytóz\\w*", "ovalocyt\\w*"],
  short: "Zmena tvaru erytrocytov na oválne po mutácii SLC4A1 (pás 3).",
  body: ""
},
{
  id: "univerzalny-darca", title: "Univerzálny darca", kde: "27_krvne_skupiny#sec-27-6",
  match: ["univerzáln\\w* darc\\w*"],
  short: "Skupina 0 je univerzálny darca erytrocytov (nenesú A ani B), skupina AB univerzálny darca plazmy (nemá anti-A ani anti-B).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> O zlučiteľnosti erytrocytov rozhodujú protilátky príjemcu, nie darcu.</p>"
},
{
  id: "krizova-skuska", title: "Krížová skúška", kde: "27_krvne_skupiny#sec-27-6",
  match: ["krížov\\w* skúšk\\w*"],
  short: "Sérum príjemcu sa zmieša s erytrocytmi darcu: rýchla pri izbovej teplote zachytí nezhodu AB0, antiglobulínová po inkubácii pri 37 °C (asi 45 min) aj IgG.",
  body: ""
},
{
  id: "antiglobulinovy-test", title: "Antiglobulínový test", kde: "27_krvne_skupiny#sec-27-6",
  match: ["antiglobulínov\\w* test\\w*", "antiglobulínov\\w* skúšk\\w*"],
  short: "Nepriamy test odhalí protilátky v plazme, priamy protilátku alebo komplement už naviazané na erytrocyty v tele (po reakcii alebo pri chorobe plodu).",
  body: ""
},
{
  id: "aglutinacia", title: "Aglutinácia", kde: "27_krvne_skupiny#sec-27-6",
  match: ["aglutináci\\w*", "zhlukovan\\w*"],
  short: "Zhlukovanie erytrocytov protilátkou; IgM ho vyvolá priamo, IgG až po pridaní antiglobulínu.",
  body: ""
},
{
  id: "transfuzna-reakcia", title: "Hemolytická transfúzna reakcia", kde: "27_krvne_skupiny#sec-27-6",
  match: ["hemolytick\\w* reakci\\w*", "transfúzn\\w* reakci\\w*"],
  short: "Rozpad erytrocytov darcu protilátkou príjemcu: akútna do 24 h (zvyčajne AB0, komplement, v cievach), oneskorená po 24 h až do 30 dní (pamäťová odpoveď, v slezine a pečeni).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Väčšina reakcií vzniká administratívnou alebo ošetrovateľskou chybou, nie neznámou protilátkou.</p>"
},
{
  id: "hdfn", title: "Hemolytická choroba plodu a novorodenca", kde: "27_krvne_skupiny#sec-27-7",
  match: ["hemolytick\\w* chorob\\w* plodu", "chorob\\w* plodu"],
  short: "Choroba, pri ktorej IgG matky prejde placentou a rozbíja erytrocyty plodu s antigénom zdedeným po otcovi; vedie k anémii a v ťažkom prípade k hydropsu.",
  body: "<p class=\"chain\">D+ plod → erytrocyty do krvi D− matky → anti-D a pamäť → ďalší D+ plod → IgG cez placentu → hemolýza</p><p class=\"why\"><b>Prečo to je dôležité.</b> Ide o chorobu, ktorej sa dá predísť profylaxiou anti-D imunoglobulínom.</p>"
},
{
  id: "hydrops", title: "Imunitný hydrops plodu", kde: "27_krvne_skupiny#sec-27-7",
  match: ["hydrops\\w*"],
  short: "Hromadenie tekutiny u plodu pri ťažkej anémii z rozpadu erytrocytov; vďaka profylaxii je zriedkavý.",
  body: ""
},
{
  id: "anti-d-ig", title: "Anti-D imunoglobulín", kde: "27_krvne_skupiny#sec-27-7",
  match: ["anti-D imunoglobulín\\w*", "anti-D\\b"], csMatch: ["anti-D"],
  short: "Protilátka podaná D-negatívnej neimunizovanej žene (300 µg do 72 h po pôrode D-pozitívneho dieťaťa a v tehotenstve), ktorá zabráni vzniku vlastných anti-D.",
  body: ""
},
{
  id: "fcrn", title: "FcRn (neonatálny Fc receptor)", kde: "27_krvne_skupiny#sec-27-7",
  match: [], csMatch: ["FcRn"],
  short: "Receptor, ktorý prenáša IgG cez placentu; jeho blokátor nipokalimab prenos znižuje.",
  body: ""
},
{
  id: "vylucenie-otcovstva", title: "Vylúčenie otcovstva", kde: "27_krvne_skupiny#sec-27-8",
  match: ["vylúčen\\w* otcovstv\\w*", "otcovstv\\w*"],
  short: "Krvné skupiny pripúšťajú alebo vylučujú otca podľa alel, ktoré dieťa musí mať od neho; otcovstvo dokázať nemôžu, dnes sa použije STR.",
  body: ""
},
{
  id: "vwf", title: "Von Willebrandov faktor", kde: "27_krvne_skupiny#sec-27-8",
  match: ["von Willebrand\\w*"],
  short: "Bielkovina zrážania krvi; u skupiny 0 je jej hladina nižšia, a tým aj sklon ku krvácaniu o niečo väčší.",
  body: ""
},
{
  id: "wiener-zapis", title: "Wienerov zápis haplotypov Rh", kde: "27_krvne_skupiny#sec-27-4",
  match: ["Wiener\\w* zápis\\w*", "Fisher\\w*–Race\\w*"],
  short: "Skrátené označenie ôsmich haplotypov Rh: veľké R znamená prítomný D, malé r jeho chýbanie; index 1 a čiarka označujú C, index 2 a dve čiarky E, z a y obe.",
  body: "<ul><li><b>R<sub>1</sub></b> = CDe, <b>R<sub>2</sub></b> = cDE, <b>R<sub>0</sub></b> = cDe, <b>R<sub>z</sub></b> = CDE.</li><li><b>r</b> = cde, <b>r′</b> = Cde, <b>r″</b> = cdE, <b>r<sup>y</sup></b> = CdE.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Laboratórne nálezy a odporúčania pri transfúzii sa dodnes píšu týmto zápisom.</p>"
},
{
  id: "velka-mala-nezhoda", title: "Veľká a malá nezhoda", kde: "27_krvne_skupiny#sec-27-6",
  match: ["veľk\\w* nezhod\\w*", "mal\\w* nezhod\\w*"],
  short: "Veľká nezhoda: protilátky príjemcu napadnú erytrocyty darcu. Malá nezhoda: protilátky darcu napadnú erytrocyty príjemcu; je slabšia, lebo protilátok darcu je v príjemcovi málo.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri erytrocytoch rozhoduje veľká nezhoda, pri plazme, plnej krvi a transplantácii aj malá.</p>"
},
{
  id: "dic", title: "Diseminovaná intravaskulárna koagulácia", kde: "27_krvne_skupiny#sec-27-6",
  match: ["diseminovan\\w* intravaskulárn\\w* koaguláci\\w*"],
  short: "Rozsiahle zrážanie krvi v drobných cievach, pri ktorom sa spotrebujú zrážacie faktory a doštičky, takže pacient zároveň krváca.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Je jedným z dôsledkov akútnej hemolytickej transfúznej reakcie, spolu so šokom a zlyhaním obličiek.</p>"
},
{
  id: "erythroblastosis", title: "Erythroblastosis fetalis", kde: "27_krvne_skupiny#sec-27-7",
  match: ["erythroblastosis fetalis"],
  short: "Starší názov hemolytickej choroby plodu: rozpad erytrocytov prevýši ich tvorbu, hoci plod krvotvorbu zvýšil.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Názov pripomína, že plod na rozpad odpovedá zvýšenou tvorbou erytrocytov.</p>"
},
{
  id: "kernikterus", title: "Jadrový ikterus (kernikterus)", kde: "27_krvne_skupiny#sec-27-7",
  match: ["jadrov\\w* ikter\\w*", "kernikter\\w*"],
  short: "Trvalé poškodenie mozgu novorodenca nekonjugovaným bilirubínom, ktorý je rozpustný v tukoch a prejde hematoencefalickou bariérou; postihuje bazálne gangliá, mozoček a sluchovú dráhu.",
  body: "<p class=\"chain\">rozpad erytrocytov → nekonjugovaný bilirubín ↑ → nezrelá pečeň nestíha → bilirubín do mozgu</p><p class=\"why\"><b>Prečo to je dôležité.</b> Ťažkej žltačke pri hemolytickej chorobe novorodenca sa predchádza fototerapiou.</p>"
}
);
