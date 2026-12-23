/* Glosár — kap. 37 Hemoglobín a hemoglobinopatie; fakty z pracovne/37_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "hemoglobinopatia", title: "Hemoglobinopatia", kde: "37_hemoglobinopatie#sec-37-1",
  match: ["hemoglobinopati\\w*"],
  short: "Dedičná porucha globínového génu; mutácia zmení zloženie reťazca, jeho množstvo, alebo čas prepisu génu.",
  body: "<ul><li><b>Štrukturálny variant</b> — zmenená aminokyselina v reťazci (HbS).</li><li><b>Talasémia</b> — reťazca vzniká málo alebo nič.</li><li><b>HPFH</b> — gény γ ostanú zapnuté aj v dospelosti.</li></ul>"
},
{
  id: "kooperativita", title: "Kooperativita hemoglobínu", kde: "37_hemoglobinopatie#sec-37-1",
  match: ["kooperativit\\w*"],
  short: "Naviazaná molekula O₂ uľahčí väzbu ďalšej na ten istý tetramér; väzbová krivka kyslíka preto nie je priamka, ale tvar písmena S.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vďaka tomu hemoglobín v pľúcach kyslík ochotne naberie a v tkanive ho ochotne odovzdá.</p>"
},
{
  id: "strukturalny-variant", title: "Štrukturálny variant hemoglobínu", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["štrukturáln\\w* variant\\w*"],
  short: "Variant, pri ktorom sa reťazca tvorí dosť, no nesie inú aminokyselinu (missense mutácia); prejav určí, čo zámena urobí s molekulou.",
  body: ""
},
{
  id: "lcr", title: "Oblasť kontroly lokusu (LCR)", kde: "37_hemoglobinopatie#sec-37-2",
  match: ["oblasť\\w* kontroly lokusu", "oblast\\w* kontroly lokusu"], csMatch: ["LCR"],
  short: "Päť miest citlivých na DNázu I pred génmi β-rodiny; bez nej sa chromatín lokusu nerozvoľní a neporušený gén β mlčí.",
  body: "<p class=\"chain\">LCR → chromatín lokusu sa rozvoľní → gény bližšie k LCR (ε, γ) sa prepisujú skôr, vzdialené (δ, β) neskôr</p>"
},
{
  id: "hs40", title: "HS-40", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HS-40"],
  short: "Zosilňovač asi 40 kb pred génom ζ rodiny α; riadi prepis génov α podľa obdobia a len v erytroidných bunkách.",
  body: ""
},
{
  id: "gen-hba", title: "HBA1 a HBA2", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBA1", "HBA2"],
  short: "Dva gény globínu α na chromozóme 16 (16p13.3); väčšina α-talasémií vzniká deléciou týchto génov.",
  body: ""
},
{
  id: "gen-hbz", title: "HBZ", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBZ"],
  short: "Gén globínu ζ rodiny α; reťazec ζ sa tvorí v embryu.",
  body: ""
},
{
  id: "gen-hbq1", title: "HBQ1", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBQ1"],
  short: "Gén rodiny α na chromozóme 16 (16p13.3).",
  body: ""
},
{
  id: "gen-hbg", title: "HBG1 a HBG2", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBG1", "HBG2"],
  short: "Dva gény globínu γ (<sup>A</sup>γ a <sup>G</sup>γ) na chromozóme 11; tvoria reťazec γ fetálneho hemoglobínu. Zámeny v ich promótore dávajú HPFH.",
  body: ""
},
{
  id: "gen-hbbp1", title: "HBBP1", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBBP1"],
  short: "Pseudogén medzi génmi γ a δ v rodine β na chromozóme 11.",
  body: ""
},
{
  id: "hb-gower-portland", title: "Embryonálne hemoglobíny (Gower, Portland)", kde: "37_hemoglobinopatie#sec-37-2",
  match: ["Gower \\d", "Portland\\w*"],
  short: "Hemoglobíny embrya v 3.–10. týždni: Gower 1 (ζ₂ε₂), Gower 2 (α₂ε₂) a Portland (ζ₂γ₂).",
  body: ""
},
{
  id: "bpg", title: "2,3-bisfosfoglycerát (2,3-BPG)", kde: "37_hemoglobinopatie#sec-37-2",
  match: ["2,3-bisfosfoglycerát\\w*"], csMatch: ["2,3-BPG"],
  short: "Látka v erytrocyte, ktorá znižuje afinitu hemoglobínu ku kyslíku; HbF ho viaže slabšie, a preto drží kyslík pevnejšie ako HbA.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto plod preberá kyslík od matky.</p>"
},
{
  id: "p50", title: "P50", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["P<sub>50</sub>", "P50"],
  short: "Napätie kyslíka, pri ktorom je hemoglobín nasýtený zo 50 %; HbF má 19 mmHg, HbA 27 mmHg, teda vyššiu afinitu ku kyslíku.",
  body: ""
},
{
  id: "kosackova-choroba", title: "Kosáčiková choroba (SCD)", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["kosáčikov\\w* chorob\\w*"], csMatch: ["SCD"],
  short: "Stav s HbS na oboch alelách *HBB* alebo s HbS a inou patogénnou alelou (HbS/HbC, HbS/β-talasémia).",
  body: "<ul><li><b>Kosáčiková črta</b> (nosič HbAS) — nie choroba.</li><li><b>Kosáčiková anémia</b> — HbS/HbS.</li></ul>"
},
{
  id: "kosackova-crta", title: "Kosáčiková črta", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["kosáčikov\\w* črt\\w*"],
  short: "Stav nosiča HbAS: choroba to nie je, komplikácie hrozia len pri určitej fyziologickej záťaži; analýza mu nájde HbA aj HbS.",
  body: ""
},
{
  id: "deoxyhbs", title: "Polymerizácia deoxyHbS", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["polymerizáci\\w* (?:HbS|deoxy\\w*)", "deoxygenovan\\w* HbS", "deoxyHbS"],
  short: "Valín v 6. pozícii deoxygenovaného HbS zapadne do hydrofóbnej drážky susedného tetraméru a molekuly sa radia do tuhých vlákien; okysličený HbS nepolymerizuje.",
  body: ""
},
{
  id: "vazookluzia", title: "Vazooklúzia", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["vazooklúzi\\w*"],
  short: "Zhluky kosáčikov upchajú malé cievy; tkanivo za nimi ostane bez kyslíka (ischémia), čo spôsobí bolesť a poškodenie orgánov.",
  body: ""
},
{
  id: "daktylitida", title: "Daktylitída", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["daktylitíd\\w*"],
  short: "Zápal a opuch prstov rúk či nôh; pri kosáčikovej chorobe býva prvým prejavom v 1. roku života.",
  body: ""
},
{
  id: "hrudny-syndrom", title: "Akútny hrudný syndróm", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["akútn\\w* hrudn\\w* syndróm\\w*"],
  short: "Pľúcna komplikácia kosáčikovej choroby, často po 2–3 dňoch vazooklúznej bolesti.",
  body: ""
},
{
  id: "autosplenektomia", title: "Autosplenektómia", kde: "37_hemoglobinopatie#sub-37-3-1",
  match: ["autosplenektómi\\w*"],
  short: "Zánik sleziny po opakovanom upchatí jej ciev kosáčikmi; slezina potom nefunguje.",
  body: ""
},
{
  id: "hb-zurich", title: "Hemoglobín Zürich", kde: "37_hemoglobinopatie#sub-37-3-2",
  match: ["Hb Zürich\\w*"],
  short: "Nestabilný variant β63 His → Arg; hemová kapsa je otvorená a železo sa ľahko oxiduje. Nezamieňať s Hb Zürich-Albisrieden (zámena v reťazci α).",
  body: ""
},
{
  id: "hb-zurich-albisrieden", title: "Hemoglobín Zürich-Albisrieden", kde: "37_hemoglobinopatie#sub-37-3-2",
  match: ["Zürich-Albisrieden"],
  short: "Iný variant než Hb Zürich: zámena je v reťazci α, nie β.",
  body: ""
},
{
  id: "hb-lepore", title: "Hemoglobín Lepore", kde: "37_hemoglobinopatie#sub-37-3-2",
  match: ["Hb Lepore\\w*"],
  short: "Fúzny reťazec δβ (5′ časť δ a 3′ časť β) vzniknutý crossing-overom posunuto spárovaných chromozómov; tvorí 5–15 % hemoglobínu, heterozygot má obraz talasémie minor.",
  body: ""
},
{
  id: "alely-beta", title: "Alely β⁰ a β⁺", kde: "37_hemoglobinopatie#sub-37-4-1",
  match: [], csMatch: ["β⁰", "β⁺"],
  short: "β⁰ netvorí β-globín vôbec; β⁺ tvorí zvyšok, často okolo 10 %. Väčšinou ide o bodové zmeny, nie delécie.",
  body: ""
},
{
  id: "alely-alfa", title: "Alely α⁺ a α⁰", kde: "37_hemoglobinopatie#sub-37-4-2",
  match: [], csMatch: ["α⁰", "α⁺"],
  short: "α⁺ (-α) = chýba jeden gén α na chromozóme; α⁰ (--) = chýbajú oba gény α na jednom chromozóme.",
  body: ""
},
{
  id: "talasemia-formy", title: "Talasémia major, intermedia, minor", kde: "37_hemoglobinopatie#sub-37-4-1",
  match: ["major(?!\\w)", "intermedi\\w*", "minor(?!\\w)"],
  short: "Klasické formy β-talasémie: major (transfúzie od detstva), intermedia (anémia bez pravidelných transfúzií od detstva) a minor (nosič – heterozygot bez príznakov).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Dnes sa rozhoduje podľa potreby transfúzií (TDT, NTDT); typ alel ťažkosť len naznačí.</p>"
},
{
  id: "tdt", title: "TDT", kde: "37_hemoglobinopatie#sub-37-4-1",
  match: [], csMatch: ["TDT"],
  short: "Talasémia závislá od transfúzií (angl. transfusion-dependent thalassaemia).",
  body: ""
},
{
  id: "ntdt", title: "NTDT", kde: "37_hemoglobinopatie#sub-37-4-1",
  match: [], csMatch: ["NTDT"],
  short: "Talasémia nezávislá od transfúzií (angl. non-transfusion-dependent thalassaemia).",
  body: ""
},
{
  id: "neucinna-erytropoeza", title: "Neúčinná erytropoéza", kde: "37_hemoglobinopatie#sub-37-4-1",
  match: ["neúčinn\\w* erytropoéz\\w*"],
  short: "Predčasný zánik erytroidných prekurzorov v dreni: voľné reťazce α sa zrážajú, oxidačne ich poškodia a vyvolajú apoptózu.",
  body: "<p class=\"chain\">málo β → voľné α → zrazeniny v prekurzoroch → oxidačný stres, apoptóza → málo zrelých erytrocytov</p>"
},
{
  id: "hbh", title: "Choroba HbH", kde: "37_hemoglobinopatie#sub-37-4-2",
  match: ["chorob\\w* HbH"], csMatch: ["HbH"],
  short: "Chýbajú tri gény α (--/-α): nadbytok β tvorí tetraméry β₄ (HbH); mikrocytová hemolytická anémia, splenomegália. Väčšina chorých dostáva transfúzie len pri krízach, asi tretina je od nich závislá.",
  body: ""
},
{
  id: "hb-bart", title: "Hemoglobín Bart (γ₄)", kde: "37_hemoglobinopatie#sub-37-4-2",
  match: ["Hb Bart\\w*"],
  short: "Tetramér γ₄ pri chýbajúcich všetkých štyroch génoch α (--/--); drží kyslík tak pevne, že ho tkanivám neodovzdá. Plod má hydrops a bez vnútromaternicových transfúzií zomrie; prežije len ojedinele a potom je od transfúzií závislý.",
  body: ""
},
{
  id: "mcv-mch", title: "MCV a MCH", kde: "37_hemoglobinopatie#sec-37-6",
  match: [], csMatch: ["MCV", "MCH"],
  short: "Priemerný objem a priemerné množstvo hemoglobínu v erytrocyte; nosič talasémie ich má nízke pri normálnom železe.",
  body: ""
},
{
  id: "mikrocytoza", title: "Mikrocytóza", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["mikrocyt\\w*"],
  short: "Malé erytrocyty s nízkym MCV; pri normálnom železe treba pomyslieť na talasémiu.",
  body: ""
},
{
  id: "zbtb7a", title: "ZBTB7A", kde: "37_hemoglobinopatie#sec-37-5",
  match: [], csMatch: ["ZBTB7A"],
  short: "Represor génov γ popri BCL11A; zámeny v promótore γ pri HPFH rušia jeho väzbu, a gén γ ostane zapnutý aj v dospelosti.",
  body: ""
},
{
  id: "hpfh", title: "Dedičné pretrvávanie HbF (HPFH)", kde: "37_hemoglobinopatie#sec-37-5",
  match: ["dedičn\\w* pretrvávani\\w* HbF"], csMatch: ["HPFH"],
  short: "Neškodný stav, pri ktorom gény γ ostanú zapnuté aj v dospelosti; vzniká deléciou za génom HBG2 alebo zámenou v promótore génu γ.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zmierňuje β-talasémiu aj kosáčikovú chorobu; liečba HbF napodobňuje.</p>"
},
{
  id: "anizopoikilocytoza", title: "Anizopoikilocytóza", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["anizopoikilocytóz\\w*"],
  short: "Erytrocyty rôznej veľkosti (anizocytóza) a rôzneho tvaru (poikilocytóza) v nátere krvi; pri β-talasémii sú aj erytroblasty s jadrom.",
  body: ""
},
{
  id: "erytroblast", title: "Erytroblast", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["erytroblast\\w*"],
  short: "Prekurzor erytrocytu s jadrom; v krvnom nátere nálezom pri β-talasémii.",
  body: ""
},
{
  id: "howell-jolly", title: "Howellove–Jollyho telieska", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["Howell\\w*–Jolly\\w*"],
  short: "Zvyšky jadra v erytrocytoch, ktoré po zániku sleziny nik neodstráni.",
  body: ""
},
{
  id: "analyza-hb", title: "Analýza hemoglobínov", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["analýz\\w* hemoglobín\\w*"],
  short: "Elektroforéza, izoelektrická fokusácia alebo HPLC, aj zo suchej kvapky novorodenca; oddelí HbA, HbA₂, HbF, HbS a ďalšie. Nosič β má HbA₂ nad 3,5 %.",
  body: ""
},
{
  id: "test-kosenia", title: "Test kosenia a rozpustnosti HbS", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["test\\w* kosenia", "test\\w* rozpustnosti"],
  short: "Redukčné činidlo (disiričitan sodný) zbaví HbS kyslíka a vyvolá kosenie aj u nosiča. Test rozpustnosti je skríning, nosiča od choroby neodlíši; potvrdí sa HPLC.",
  body: ""
},
{
  id: "hsct", title: "Transplantácia krvotvorných kmeňových buniek (HSCT)", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["transplantáci\\w* krvotvorných kmeňových buniek"], csMatch: ["HSCT"],
  short: "Jediná zavedená kuratívna liečba talasémie a kosáčikovej choroby; deti bez preťaženia železom a hepatomegálie prežívajú bez choroby vo viac než 90 %.",
  body: ""
},
{
  id: "chelacia", title: "Chelácia železa", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["chelácia\\w*", "cheláci\\w*", "deferoxamín\\w*", "deferiprón\\w*", "deferasirox\\w*"],
  short: "Podávanie látok (deferoxamín, deferiprón, deferasirox), ktoré viažu železo z transfúzií a odvádzajú ho; chránia pečeň, srdce a žľazy pred preťažením.",
  body: ""
},
{
  id: "luspatercept", title: "Luspatercept a mitapivat", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["luspatercept\\w*", "mitapivat\\w*"],
  short: "Lieky, ktoré znížia potrebu transfúzií pri β-talasémii.",
  body: ""
},
{
  id: "hydroxyurea", title: "Hydroxyurea (hydroxymočovina)", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["hydroxyure\\w*"],
  short: "Medzinárodný názov hydroxymočoviny (kap. 21). Zvýši tvorbu HbF, uberie polymerizácii HbS aj krízam; pri kosáčikovej chorobe je základom farmakoterapie, v gravidite sa vysadí; pri β-talasémii pomôže len niektorým.",
  body: ""
},
{
  id: "crizanlizumab", title: "L-glutamín a crizanlizumab", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["L-glutamín\\w*", "crizanlizumab\\w*"],
  short: "Doplnkové lieky na kosáčikovú chorobu popri hydroxymočovine, s obmedzeným dôkazom účinku; crizanlizumab stiahli z trhu EÚ (2023).",
  body: ""
},
{
  id: "beti-cel", title: "Beti-cel", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["beti-cel\\w*"],
  short: "Génová terapia β-talasémie: lentivírusový vektor vnesie do vlastných krvotvorných buniek gén β (FDA 2022); bez transfúzií je 91 % liečených, ktorí nie sú β⁰/β⁰.",
  body: ""
},
{
  id: "busulfan", title: "Busulfán", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["busulfán\\w*"],
  short: "Látka, ktorá pred vrátením upravených buniek vyprázdni kostnú dreň; zvyšuje riziko nádorov.",
  body: ""
},
{
  id: "pseudogeny-alfa", title: "Pseudogény rodiny α-globínu", kde: "37_hemoglobinopatie#sec-37-2",
  match: [], csMatch: ["HBZP1", "HBAP1", "ψζ1", "ψα1"],
  short: "Nefunkčné kópie medzi génmi ζ a α na chromozóme 16: ψζ1 má v exóne 1 predčasný stop kodón, ψα1 zničený iniciačný kodón a posuny rámca.",
  body: ""
},
{
  id: "hbm", title: "Gén μ-globínu (HBM)", kde: "37_hemoglobinopatie#sec-37-2",
  match: ["gén\\w* μ"], csMatch: ["HBM", "ψα2"],
  short: "Gén rodiny α na chromozóme 16, kedysi pokladaný za pseudogén ψα2; prepisuje sa slabo, asi 0,1 % množstva α-globínu.",
  body: ""
},
{
  id: "sekvestracia", title: "Sekvestrácia v slezine", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["sekvestráci\\w*"],
  short: "Náhle zadržanie krvi v zväčšenej slezine dieťaťa s kosáčikovou chorobou; hemoglobín prudko klesne a hrozí šok. Lieči sa urgentnou transfúziou, po opakovaných ťažkých epizódach splenektómiou.",
  body: ""
},
{
  id: "nsaid", title: "Nesteroidové protizápalové lieky (NSAID)", kde: "37_hemoglobinopatie#sec-37-6",
  match: ["nesteroidov\\w* protizápalov\\w*"], csMatch: ["NSAID"],
  short: "Lieky proti bolesti a zápalu, ktoré tlmia tvorbu prostaglandínov; pri bolestivej kríze kosáčikovej choroby sa krátko kombinujú s opioidmi.",
  body: ""
}
);
