/* Glosár — kap. 46 Apoptóza, nekróza a starnutie bunky; fakty z pracovne/46_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "kaspazy", title: "Kaspázy", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: ["kaspáz\\w*", "prokaspáz\\w*"],
  short: "Proteázy s cysteínom v aktívnom mieste, ktoré štiepia za kyselinou asparágovou; bunka ich má v zásobe ako neaktívne prokaspázy a apoptózu vykonávajú ony.",
  body: "<ul><li><b>Iniciačné</b> (kaspáza-8, -9) — zapnú sa, keď ich adaptor zhromaždí a tie sa navzájom naštiepia.</li><li><b>Výkonné</b> (kaspáza-3, -7) — štiepia ich iniciačné a rozoberú lamíny, inhibítor DNázy a cytoskelet.</li><li><b>Kaskáda</b> — sama sa zosilňuje a nedá sa vrátiť.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Obe dráhy apoptózy sa zbiehajú práve tu; kto vypne kaspázy, vypne apoptózu.</p>"
},
{
  id: "apoptozom", title: "Apoptozóm a Apaf-1", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: ["apoptozóm\\w*"], csMatch: ["Apaf-1"],
  short: "Komplex cytochrómu c s bielkovinou Apaf-1, na ktorom sa zapne iniciačná kaspáza-9; ľudský náprotivok CED-4 hlístice.",
  body: "<p class=\"chain\">cytochróm c v cytosole → Apaf-1 → apoptozóm → kaspáza-9 → kaspáza-3, -7</p>"
},
{
  id: "fadd-disc", title: "FADD a DISC", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: [], csMatch: ["FADD", "DISC"],
  short: "FADD je adaptor, ktorý k zhluknutému receptoru smrti pritiahne prokaspázy-8; vzniknutý komplex sa volá DISC a kaspáza-8 sa v ňom zapne.",
  body: "<p class=\"chain\">ligand smrti → zhluk receptora → FADD → DISC → kaspáza-8</p>"
},
{
  id: "receptor-smrti", title: "Receptor smrti a ligand smrti", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: ["receptor\\w* smrti", "ligand\\w* smrti"], csMatch: ["FasL", "TRAIL", "TNFR1"],
  short: "Povrchový receptor (Fas, TNFR1), ktorý po zhluknutí ligandom (FasL, TNF, TRAIL) zapne vonkajšiu dráhu apoptózy.",
  body: "<ul><li><b>FasL</b> — nesie ho napríklad zabíjačský lymfocyt a zabíja ním nádorové aj infikované bunky.</li><li><b>Po odpovedi</b> — rovnakou cestou zaniknú nadbytočné lymfocyty.</li></ul>"
},
{
  id: "bid", title: "Bid", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: [], csMatch: ["Bid"],
  short: "Člen rodiny Bcl-2, ktorý kaspáza-8 naštiepi; Bid potom zapojí mitochondriu, takže vonkajšia dráha zapne aj vnútornú.",
  body: ""
},
{
  id: "bcl-xl", title: "Bcl-XL", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: [], csMatch: ["Bcl-XL"],
  short: "Ochranný člen rodiny Bcl-2: strieže vonkajšiu membránu mitochondrie, aby z nej neunikol cytochróm c.",
  body: ""
},
{
  id: "venetoklax", title: "Venetoklax", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: ["venetoklax\\w*"],
  short: "Liek napodobňujúci doménu BH3, ktorý vyradí bielkovinu Bcl-2; schválený pri chronickej lymfocytovej leukémii, používa sa aj pri akútnej myeloidovej.",
  body: "<p class=\"chain\">Bcl-2 priveľa → mitochondria nepustí cytochróm c → bunka neumiera; venetoklax Bcl-2 vyradí → apoptóza sa obnoví</p><p class=\"why\"><b>Prečo to je dôležité.</b> Je to liek, ktorý cielene vráti nádorovej bunke schopnosť zahynúť.</p>"
},
{
  id: "ced-geny", title: "Gény ced-3, ced-4 a ced-9", kde: "46_apoptoza_nekroza#sub-46-2-1",
  match: [], csMatch: ["ced-3", "ced-4", "ced-9"],
  short: "Gény smrti hlístice: ced-3 a ced-4 bunku zabijú, ced-9 ju chráni; ľudské náprotivky sú kaspázy, Apaf-1 a rodina Bcl-2.",
  body: "<p class=\"chain\">CED-9 drží CED-4 → CED-4 nemôže zapnúť CED-3 → bunka žije</p>"
},
{
  id: "c-elegans", title: "Caenorhabditis elegans", kde: "46_apoptoza_nekroza#sub-46-2-1",
  match: ["Caenorhabditis elegans"],
  short: "Hlística, na ktorej sa našli gény programovanej smrti; vývin jej zabije vždy tých istých 131 z 1 090 telových buniek (Nobelova cena 2002).",
  body: ""
},
{
  id: "nekroza", title: "Nekróza", kde: "46_apoptoza_nekroza#sec-46-4",
  match: ["nekróz\\w*"],
  short: "Náhodná smrť bunky po prudkom zásahu zvonku (hypoxia, teplo, jed, mikrób): bunka napučí, membrána praskne, obsah vytečie a vznikne zápal.",
  body: "<p class=\"chain\">ATP ↓ → pumpa stojí → Na⁺, Ca²⁺ a voda dnu → opuch → membrána praskne → obsah von → zápal</p><p class=\"why\"><b>Prečo to je dôležité.</b> Je takmer vždy chorobou a poškodzuje aj susedné bunky.</p>"
},
{
  id: "karyorexa", title: "Karyorexa", kde: "46_apoptoza_nekroza#sec-46-3",
  match: ["karyorex\\w*"],
  short: "Rozpad jadra na kúsky; vidno ju pri apoptóze aj pri nekróze, preto sama nerozhodne medzi nimi.",
  body: ""
},
{
  id: "karyolyza", title: "Karyolýza", kde: "46_apoptoza_nekroza#sec-46-4",
  match: ["karyolýz\\w*"],
  short: "Rozpustenie jadra po rozložení chromatínu uvoľnenými DNázami; typické pre nekrózu.",
  body: ""
},
{
  id: "mpt", title: "Prechod priepustnosti (MPT)", kde: "46_apoptoza_nekroza#sec-46-4",
  match: ["prechod\\w* priepustnosti"], csMatch: ["MPT"],
  short: "Vnútorná membrána mitochondrie stratí nepriepustnosť a potenciál, mitochondria napučí a praskne; spúšťa ho Ca²⁺ a oxidačný stres.",
  body: ""
},
{
  id: "damp", title: "DAMP", kde: "46_apoptoza_nekroza#sec-46-4",
  match: [], csMatch: ["DAMP"],
  short: "Molekuly uvoľnené z poškodenej bunky (HMGB1, ATP, DNA, kyselina močová, bielkoviny teplotného šoku), ktoré hlásia imunite nebezpečenstvo.",
  body: "<p class=\"chain\">prasknutá bunka → DAMP → inflamazóm NLRP3 → IL-1β → zápal</p>"
},
{
  id: "hmgb1", title: "HMGB1", kde: "46_apoptoza_nekroza#sec-46-4",
  match: [], csMatch: ["HMGB1"],
  short: "Jadrová bielkovina, ktorá z prasknutej bunky unikne a pôsobí ako signál nebezpečenstva; spolu s ATP a DNA zapína zápal.",
  body: ""
},
{
  id: "apoptoticke-telieska", title: "Apoptotické telieska", kde: "46_apoptoza_nekroza#sec-46-3",
  match: ["apoptotick\\w* telie\\w*"],
  short: "Mechúriky obalené membránou, na ktoré sa apoptotická bunka rozdelí; pohltí ich makrofág alebo sused skôr, než obsah unikne.",
  body: ""
},
{
  id: "pucanie", title: "Pučanie membrány", kde: "46_apoptoza_nekroza#sec-46-3",
  match: ["pučani\\w*"],
  short: "Vydúvanie pľuzgierov plazmatickej membrány apoptotickej bunky (angl. blebbing); vzniká po rozštiepení cytoskeletu kaspázami.",
  body: ""
},
{
  id: "rebricek-dna", title: "Rebríček DNA", kde: "46_apoptoza_nekroza#sec-46-3",
  match: ["rebríč\\w* DNA"],
  short: "Obraz na agarózovom géli, ktorý vznikne, keď DNáza strihá medzi nukleozómami: úseky po 180–200 bp.",
  body: ""
},
{
  id: "tunel", title: "TUNEL", kde: "46_apoptoza_nekroza#sec-46-3",
  match: [], csMatch: ["TUNEL"],
  short: "Metóda dôkazu zlomov DNA: enzým TdT označí voľné 3′-konce, takže sa dajú zobraziť.",
  body: ""
},
{
  id: "annexin-v", title: "Annexín V", kde: "46_apoptoza_nekroza#sec-46-3",
  match: ["annexín\\w* V"],
  short: "Bielkovina, ktorá viaže fosfatidylserín na povrchu bunky; značí skorú apoptózu. Propídiumjodid vnikne len cez porušenú membránu: annexín V+ a PI− je skorá apoptóza.",
  body: ""
},
{
  id: "tukova-nekroza", title: "Tuková nekróza", kde: "46_apoptoza_nekroza#sec-46-4",
  match: ["tukov\\w* nekróz\\w*"],
  short: "Odumretie tukového tkaniva pri akútnej pankreatitíde (aj v prsníku): lipázy rozštiepia tuk na mastné kyseliny, tie s vápnikom vytvoria biele vápenaté mydlá (zmydelnenie).",
  body: ""
},
{
  id: "gangrena", title: "Gangréna", kde: "46_apoptoza_nekroza#sec-46-4",
  match: ["gangrén\\w*"],
  short: "Klinický názov odumretej časti končatiny. Suchá vzniká z ischémie (koagulačná nekróza), vlhká pri pridanej bakteriálnej infekcii (kolikvačná), plynovú vyvolajú najmä klostrídie.",
  body: ""
},
{
  id: "sekundarna-nekroza", title: "Sekundárna nekróza", kde: "46_apoptoza_nekroza#sec-46-5",
  match: ["sekundárn\\w* nekróz\\w*"],
  short: "Rozpad apoptotických teliesok, ktoré fagocyt nestihol pohltiť; obsah unikne a vznikne zápal.",
  body: ""
},
{
  id: "nekroptoza", title: "Nekroptóza a nekrozóm", kde: "46_apoptoza_nekroza#sec-46-5",
  match: ["nekroptóz\\w*", "nekrozóm\\w*"], csMatch: ["RIPK1", "RIPK3", "MLKL"],
  short: "Regulovaná smrť s pórom v membráne a zápalom; kaspáza-8 ju brzdí a bez nej receptor smrti zloží z kináz RIPK1 a RIPK3 nekrozóm.",
  body: "<p class=\"chain\">receptor smrti bez kaspázy-8 → nekrozóm RIPK1–RIPK3 → RIPK3 fosforyluje MLKL → oligoméry MLKL prederavia membránu</p>"
},
{
  id: "pyroptoza", title: "Pyroptóza a gasdermín D", kde: "46_apoptoza_nekroza#sec-46-5",
  match: ["pyroptóz\\w*", "gasdermín\\w*"],
  short: "Regulovaná smrť s pórom v membráne po infekcii: inflamazóm zapne kaspázu-1, tá rozštiepi gasdermín D a jeho N-koniec urobí pór.",
  body: "<p class=\"chain\">inflamazóm → kaspáza-1 → gasdermín D rozštiepený → N-koniec tvorí pór → bunka zahynie aj s baktériami</p><p class=\"why\"><b>Prečo to je dôležité.</b> Baktérie vnútri sa tak nešíria.</p>"
},
{
  id: "ferroptoza", title: "Ferroptóza", kde: "46_apoptoza_nekroza#sec-46-5",
  match: ["ferroptóz\\w*"], csMatch: ["GPX4"],
  short: "Regulovaná smrť, pri ktorej železo spôsobí peroxidáciu polynenasýtených lipidov membrány; brzdí ju enzým GPX4 s glutatiónom.",
  body: ""
},
{
  id: "parthanatos", title: "Parthanatos", kde: "46_apoptoza_nekroza#sec-46-5",
  match: ["parthanatos"],
  short: "Regulovaná smrť spôsobená nadmernou činnosťou enzýmu PARP1.",
  body: ""
},
{
  id: "nccd", title: "NCCD", kde: "46_apoptoza_nekroza#sec-46-5",
  match: [], csMatch: ["NCCD"],
  short: "Výbor pre názvoslovie bunkovej smrti (Nomenclature Committee on Cell Death); od roku 2018 triedi smrť podľa molekúl, ktoré bunku zabijú, nie podľa vzhľadu.",
  body: ""
},
{
  id: "senescencia", title: "Senescencia", kde: "46_apoptoza_nekroza#sec-46-6",
  match: ["senescenci\\w*", "senescentn\\w*"],
  short: "Bunka žije ďalej, ale z cyklu odišla natrvalo a už sa nedelí; od pokojovej bunky v G0 sa líši tým, že sa do cyklu nevráti.",
  body: "<p class=\"chain\">kriticky krátka teloméra → odpoveď na zlom DNA → p53–p21 a p16–Rb → trvalá zástava cyklu → senescencia</p><p class=\"why\"><b>Prečo to je dôležité.</b> Brzdí nádory; bez p53 a s telomerázou sa však delenie obnoví.</p>"
},
{
  id: "sasp", title: "SASP", kde: "46_apoptoza_nekroza#sec-46-6",
  match: [], csMatch: ["SASP"],
  short: "Senescenciu sprevádzajúce vylučovanie cytokínov zápalu (IL-6, TNF-α, IL-1β) zo senescentnej bunky.",
  body: ""
},
{
  id: "sa-beta-gal", title: "SA-β-gal", kde: "46_apoptoza_nekroza#sec-46-6",
  match: [], csMatch: ["SA-β-gal"],
  short: "Aktivita β-galaktozidázy spojená so senescenciou; používa sa ako farbiaci znak senescentnej bunky.",
  body: ""
},
{
  id: "znaky-starnutia", title: "Znaky starnutia", kde: "46_apoptoza_nekroza#sec-46-6",
  match: ["znak\\w* starnutia"],
  short: "Dvanásť procesov (2023), z ktorých každý s vekom pribúda, jeho zosilnenie starnutie zrýchli a tlmenie ho spomalí.",
  body: ""
},
{
  id: "hgps", title: "HGPS", kde: "46_apoptoza_nekroza#sec-46-7",
  match: [], csMatch: ["HGPS"],
  short: "Skratka pre Hutchinsonovu–Gilfordovu progériu: dieťa starne predčasne pre variant LMNA, ktorý tvorí progerín.",
  body: ""
},
{
  id: "wernerov-syndrom", title: "Wernerov syndróm", kde: "46_apoptoza_nekroza#sec-46-7",
  match: ["Wernerov\\w*"], csMatch: ["WRN"],
  short: "Autozómovo recesívna progéria dospelých po poruche génu WRN; predčasné starnutie a nádory, priemerný vek smrti 54 rokov.",
  body: "<ul><li><b>Gén</b> — WRN, helikáza RecQ s exonukleázou: replikácia, oprava, teloméry.</li><li><b>Riziko súrodenca</b> — 25 %.</li></ul>"
},
{
  id: "ercc6-ercc8", title: "ERCC6 a ERCC8", kde: "46_apoptoza_nekroza#sec-46-7",
  match: [], csMatch: ["ERCC6", "ERCC8"],
  short: "Gény bielkovín CSB a CSA, ktoré sa podieľajú na oprave prepisovanej DNA; ich porucha spôsobí Cockayneov syndróm.",
  body: ""
},
{
  id: "lonafarnib", title: "Lonafarnib", kde: "46_apoptoza_nekroza#sec-46-7",
  match: ["lonafarnib\\w*"],
  short: "Inhibítor farnezyltransferázy (schválený 2020): progerín stratí farnezyl a priemerný život pri HGPS sa predĺži na ≈ 18,7 roka.",
  body: ""
},
{
  id: "alps", title: "ALPS", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: ["autoimunitn\\w* lymfoproliferatívn\\w* syndróm\\w*"], csMatch: ["ALPS"],
  short: "Autoimunitný lymfoproliferatívny syndróm: zriedkavá imunitná choroba z chybnej apoptózy lymfocytov, najčastejšie pri variantoch génu FAS.",
  body: ""
},
{
  id: "domena-bh3", title: "Doména BH3", kde: "46_apoptoza_nekroza#sub-46-2-2",
  match: [], csMatch: ["BH3"],
  short: "Krátka doména rodiny Bcl-2. Proapoptotickí členovia, ktorí majú len ju (PUMA, NOXA, Bad, Bid), sa ňou naviažu na Bcl-2 a Bcl-XL a vyradia ich; venetoklax túto doménu napodobní.",
  body: ""
},
{
  id: "zmpste24", title: "ZMPSTE24", kde: "46_apoptoza_nekroza#sec-46-7",
  match: [], csMatch: ["ZMPSTE24"],
  short: "Proteáza, ktorá z prekurzora lamínu A odstrihne farnezyl aj s posledným úsekom bielkoviny; progerín týmto krokom neprejde a farnezyl si ponechá.",
  body: ""
}
);
