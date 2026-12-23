/* Glosár — kap. 25 Nekódujúce RNA a RNA interferencia; fakty z pracovne/25_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "ncrna", title: "Nekódujúca RNA (ncRNA)", kde: "25_nekodujuce_rna#sec-25-1",
  match: ["nekódujúc\\w* RNA"], csMatch: ["ncRNA"],
  short: "RNA, ktorá sa neprekladá do bielkoviny a sama je konečným produktom génu; riadi iné molekuly tým, že ich nájde párovaním báz.",
  body: "<ul><li><b>Malé</b> — miRNA, siRNA, piRNA, snoRNA.</li><li><b>Dlhé</b> — nad 200 nukleotidov: lncRNA, circRNA, Xist.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Gény pre bielkoviny tvoria len asi 1 % DNA; ncRNA vysvetľujú, prečo sa prepisuje oveľa viac.</p>"
},
{
  id: "mirna", title: "miRNA (mikroRNA)", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["mikroRNA\\w*"], csMatch: ["miRNA"],
  short: "Jednovláknová RNA dlhá 18–25 nt (väčšinou asi 22 nt) z vlastného génu; s Argonautom tlmí preklad mnohých mRNA, na ktoré sa páruje len čiastočne.",
  body: "<p class=\"chain\">pri-miRNA → Drosha s DGCR8 → pre-miRNA → exportín 5 → Dicer → AGO (RISC) → 3′UTR cieľovej mRNA</p><p class=\"why\"><b>Prečo to je dôležité.</b> Človek má vyše tisíc miRNA; ich nadbytok alebo strata poháňa nádory (onkomiR, supresorová miRNA).</p>"
},
{
  id: "sirna", title: "siRNA (malá interferujúca RNA)", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["mal\\w* interferujúc\\w* RNA"], csMatch: ["siRNA"],
  short: "Duplex 20–23 nt, ktorý Dicer vystrihne z dlhej dvojvláknovej RNA; s AGO2 rozštiepi mRNA, s ktorou sa páruje celou dĺžkou.",
  body: "<ul><li><b>Pôvod</b> — vírus, transpozón, pseudogén alebo laboratórium.</li><li><b>Syntetická</b> — duplex 21 nt s dvojnukleotidovými presahmi na 3′ koncoch.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Na tomto princípe stoja RNA lieky ako patisiran a inklisiran.</p>"
},
{
  id: "pirna", title: "piRNA", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["piRNA"],
  short: "Malá RNA dlhá 24–32 nt, ktorá vzniká z dlhých prepisov zhlukov bez Droshy aj Diceru a s bielkovinami PIWI tlmí transpozóny v zárodočnej línii.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Myš bez bielkovín PIWI nevytvorí spermie.</p>"
},
{
  id: "argonaut", title: "Argonaut (AGO)", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["argonaut\\w*"], csMatch: ["AGO"],
  short: "Rodina bielkovín, do ktorých sa uloží vlákno malej RNA; RNA určí cieľ, Argonaut ho umlčí, doménou PIWI ho môže rozštiepiť.",
  body: "<ul><li><b>AGO</b> — s miRNA a siRNA tvorí RISC.</li><li><b>PIWI</b> — podskupina, ktorá viaže piRNA.</li></ul>"
},
{
  id: "ago2", title: "AGO2", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["AGO2"],
  short: "Jediný zo štyroch Argonautov cicavcov, ktorý cieľovú mRNA reže účinne; nesie siRNA a je nevyhnutný pre vývin.",
  body: ""
},
{
  id: "piwi", title: "PIWI", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["PIWI"],
  short: "Podskupina Argonautov, ktorá viaže piRNA a v zárodočnej línii tlmí transpozóny.",
  body: ""
},
{
  id: "drosha", title: "Drosha a DGCR8 (mikroprocesor)", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["mikroprocesor\\w*"], csMatch: ["Drosh\\w*", "DGCR8"],
  short: "RNáza III Drosha s partnerom DGCR8 v jadre vystrihne z pri-miRNA vlásenku pre-miRNA dlhú 65–70 nt.",
  body: ""
},
{
  id: "dicer", title: "Dicer", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["Dicer\\w*"],
  short: "RNáza III v cytoplazme, ktorá strihá dvojvláknovú RNA: z pre-miRNA urobí duplex miRNA, z dlhej dsRNA siRNA.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Bez Diceru nevzniknú miRNA ani siRNA; piRNA ho nepotrebujú.</p>"
},
{
  id: "pri-pre-mirna", title: "Pri-miRNA a pre-miRNA", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["pri-miRNA", "pre-miRNA", "pri-let-7", "pre-let-7"],
  short: "Pri-miRNA je dlhý prepis RNA-polymerázy II s vlásenkou, pre-miRNA vlásenka 65–70 nt, ktorú z neho v jadre vystrihne Drosha.",
  body: ""
},
{
  id: "exportin-5", title: "Exportín 5", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["exportín\\w* 5"],
  short: "Bielkovina, ktorá prenesie pre-miRNA z jadra do cytoplazmy k Diceru.",
  body: ""
},
{
  id: "risc", title: "RISC", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["komplex\\w* umlčania"], csMatch: ["RISC"],
  short: "Komplex umlčania indukovaný RNA: Argonaut s vodiacim vláknom miRNA alebo siRNA, ktorý nájde a umlčí cieľovú mRNA.",
  body: ""
},
{
  id: "rnai", title: "RNA interferencia (RNAi)", kde: "25_nekodujuce_rna#sec-25-2",
  match: ["RNA interferenci\\w*"], csMatch: ["RNAi"],
  short: "Umlčanie génu dvojvláknovou RNA: Dicer z nej urobí siRNA a Argonaut rozštiepi zodpovedajúcu mRNA; objavili ju Fire a Mello (1998).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nobelova cena 2006; dnes laboratórny nástroj aj princíp RNA liekov.</p>"
},
{
  id: "cd-haca", title: "C/D box a H/ACA box", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["C/D box\\w*", "H/ACA box\\w*"],
  short: "Dve rodiny snoRNA: C/D privedie enzým, ktorý metyluje 2′-OH ribózy, H/ACA enzým, ktorý mení uridín na pseudouridín.",
  body: ""
},
{
  id: "epitranskriptom", title: "Epitranskriptóm", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["epitranskriptóm\\w*"],
  short: "Súhrn chemických úprav RNA po prepise; poznáme ich asi 170 a menia stabilitu, zostrih, preklad aj vznik miRNA.",
  body: "<ul><li><b>m6A</b> — najčastejšie skúmaná, zapisuje METTL3.</li><li><b>m5C, m7G, inozín, pseudouridín</b> — ďalšie úpravy.</li></ul>"
},
{
  id: "m6a", title: "m6A (N6-metyladenozín)", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["N6-metyladenozín\\w*"], csMatch: ["m6A", "METTL3"],
  short: "Metyl na adenozíne RNA, ktorý zapisuje METTL3; mení stabilitu, zostrih, export a preklad mRNA aj vznik miRNA a je aj v lncRNA.",
  body: ""
},
{
  id: "m5c-m7g", title: "m5C a m7G", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["7-metylguanozín\\w*"], csMatch: ["m5C", "m7G"],
  short: "m5C (5-metylcytozín v RNA) ovplyvňuje stabilitu a preklad; m7G (7-metylguanozín) tvorí čiapočku mRNA.",
  body: ""
},
{
  id: "adar", title: "ADAR (editácia A→I)", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["editáci\\w* A→I"], csMatch: ["ADAR\\w*"],
  short: "Enzýmy, ktoré v dvojvláknovej RNA menia adenozín na inozín; tým menia kódon aj vznik miRNA. Stavovce majú ADAR1–3.",
  body: ""
},
{
  id: "uridylacia", title: "Uridylácia", kde: "25_nekodujuce_rna#sec-25-3",
  match: ["uridyl\\w*"],
  short: "Pripojenie niekoľkých uridínov na koniec RNA; LIN28 ňou označí pre-let-7 na rozklad.",
  body: ""
},
{
  id: "tlr7", title: "TLR7", kde: "25_nekodujuce_rna#sec-25-3",
  match: [], csMatch: ["TLR7"],
  short: "Receptor vrodenej imunity pre jednovláknovú RNA; RNA s upravenými nukleotidmi, napríklad 1-metylpseudouridínom, ho dráždi slabšie.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto mRNA vakcíny nesú upravený uridín.</p>"
},
{
  id: "lncrna", title: "lncRNA (dlhá nekódujúca RNA)", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["dlh\\w* nekódujúc\\w* RNA"], csMatch: ["lncRNA"],
  short: "RNA dlhšia ako 200 nt s takmer žiadnym kódujúcim potenciálom, väčšinou od RNA-polymerázy II; viaže bielkoviny alebo RNA.",
  body: "<ul><li><b>Lešenie</b> — privedie PRC2, LSD1 alebo DNMT1 na chromatín.</li><li><b>Návnada</b> — vychytá miRNA ako špongia.</li><li><b>Zosilňovač</b> — eRNA potrebná pre jeho činnosť.</li><li><b>Oddiel jadra</b> — Xist.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Sekvencia sa mení rýchlo, funkcia ostáva; zmenené lncRNA sprevádzajú nádory.</p>"
},
{
  id: "circrna", title: "circRNA (kruhová RNA)", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["kruhov\\w* RNA"], csMatch: ["circRNA"],
  short: "Kruhová RNA, ktorá vzniká spätným zostrihom; býva v jadre a reguluje miRNA.",
  body: ""
},
{
  id: "hotair", title: "HOTAIR", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["HOTAIR"],
  short: "lncRNA dlhá asi 2,2 kb z lokusu HOXC, ktorá na inom chromozóme umlčí úsek HOXD: 5′ koniec viaže PRC2, 3′ koniec LSD1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> V glióme poháňa s EZH2 bunkový cyklus.</p>"
},
{
  id: "ptenpg1", title: "PTENpg1", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["PTENpg1"],
  short: "RNA pseudogénu PTEN, ktorá ako špongia vychytá miRNA cielené na PTEN, a tak chráni mRNA supresora.",
  body: ""
},
{
  id: "xist", title: "Xist", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["Xist", "XIST"],
  short: "lncRNA (u myši 8 exónov a ≈ 17 kb, u človeka ≈ 19 kb), ktorá obalí X, z ktorého sa prepisuje, priberie Polycomb a umlčí ho; vyrovnáva dávku génov X medzi pohlaviami.",
  body: "<p class=\"chain\">Xist → PRC2 → H3K27me3 (aj H3K9me3) → X mlčí</p><ul><li><b>Tsix</b> — antisense RNA, na aktívnom X Xist tlmí.</li><li><b>Jpx</b> — Xist zapína.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Plný výklad inaktivácie X a Barrovho telieska je v kap. 30.</p>"
},
{
  id: "tsix", title: "Tsix", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["Tsix"],
  short: "Antisense lncRNA k Xist, ktorá na X, ktorý ostane aktívny, Xist tlmí: bráni väzbe RNA RepA na PRC2 a prepis Tsix zanechá nad promótorom Xist H3K36me3.",
  body: ""
},
{
  id: "jpx", title: "Jpx", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["Jpx"],
  short: "lncRNA susediaca s Xist, ktorá Xist zapína; verzie človeka a myši sa sekvenciou nepodobajú, a predsa sa navzájom nahradia.",
  body: ""
},
{
  id: "rsx", title: "RSX", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["RSX"],
  short: "lncRNA vačkovcov, ktorá umlčí X, hoci s Xist nie je príbuzná: tú istú úlohu evolúcia vyriešila dvakrát.",
  body: ""
},
{
  id: "erna", title: "eRNA (RNA zo zosilňovača)", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["RNA zo zosilňovača"], csMatch: ["eRNA"],
  short: "Krátka RNA, ktorú prepisuje sám zosilňovač a ktorú potrebuje na svoju činnosť.",
  body: ""
},
{
  id: "lin28", title: "LIN28", kde: "25_nekodujuce_rna#sec-25-5",
  match: [], csMatch: ["LIN28"],
  short: "Bielkovina viažuca RNA, ktorá sadne na slučku prekurzora let-7, zablokuje Droshu aj Dicer a pre-let-7 dá uridylovať a rozložiť.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Embryonálna kmeňová bunka má LIN28 veľa a zrelú let-7 nemá.</p>"
},
{
  id: "let-7", title: "let-7", kde: "25_nekodujuce_rna#sec-25-5",
  match: [], csMatch: ["let-7\\w*"],
  short: "Rodina miRNA, ktorá pri diferenciácii stúpa a tlmí mRNA LIN28; s ňou tvorí spínač s dvojitým záporom.",
  body: ""
},
{
  id: "mir-34", title: "miR-34", kde: "25_nekodujuce_rna#sec-25-5",
  match: [], csMatch: ["miR-34\\w*"],
  short: "Rodina miRNA (miR-34a/b/c), ktorú zapína p53; brzdí Wnt signál, delenie aj BCL2.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> V kolorektálnom karcinóme ju vypne strata p53 alebo metylácia promótora.</p>"
},
{
  id: "onkomir", title: "OnkomiR a supresorová miRNA", kde: "25_nekodujuce_rna#sec-25-6",
  match: ["supresorov\\w* miRNA"], csMatch: ["[Oo]nkomiR\\w*"],
  short: "OnkomiR tlmí supresor, a tak jej nadbytok poháňa nádor; supresorová miRNA tlmí onkogén, a tak nádoru pomôže jej strata.",
  body: "<ul><li><b>OnkomiR</b> — miR-21, miR-155, zhluk mir-17-92.</li><li><b>Supresorové</b> — miR-15a/16-1, miR-34.</li></ul>"
},
{
  id: "metastamir", title: "MetastamiR", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["[Mm]etastamiR\\w*"],
  short: "miRNA, ktorá riadi metastázovanie, napríklad miR-21 a let-7i pri kolorektálnom karcinóme alebo rodina miR-200 pri karcinóme obličky.",
  body: ""
},
{
  id: "cll", title: "Chronická lymfocytová leukémia (CLL)", kde: "25_nekodujuce_rna#sec-25-6",
  match: ["chronick\\w* lymfocytov\\w* leukémi\\w*"], csMatch: ["CLL"],
  short: "Leukémia zo zrelých B-lymfocytov, ktoré neumierajú; asi u polovice chorých chýba alebo klesá zhluk miR-15a/miR-16-1 na 13q.",
  body: "<p class=\"chain\">strata miR-15a/16-1 → viac BCL2 → menej apoptózy → hromadenie B-lymfocytov</p>"
},
{
  id: "mir-15-16", title: "miR-15a a miR-16-1", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-15a\\w*", "miR-16-1"],
  short: "Zhluk miRNA na 13q, ktorý tlmí antiapoptotický BCL2; jeho strata je častá pri CLL.",
  body: ""
},
{
  id: "mir-21", title: "miR-21", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-21"],
  short: "OnkomiR zvýšená v glióme, lymfóme aj kolorektálnom karcinóme; tlmí PTEN a PDCD4 a chráni bunku pred apoptózou aj chemoterapiou.",
  body: ""
},
{
  id: "mir-155", title: "miR-155", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-155"],
  short: "miRNA, ktorá v difúznom veľkobunkovom B-lymfóme pôsobí ako onkomiR; v myšom modeli lupusu podporuje pomocné T-lymfocyty Th1 a Th17.",
  body: ""
},
{
  id: "mir-17-92", title: "Zhluk mir-17-92", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["mir-17-92"],
  short: "Zhluk miRNA, ktorý je zmnožený v pľúcnych nádoroch a B-lymfómoch a pôsobí ako onkomiR.",
  body: ""
},
{
  id: "mir-125b", title: "miR-125b", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-125b"],
  short: "miRNA, ktorej úloha závisí od tkaniva: rast buniek gliómu podporuje, v cievach nádoru klesá.",
  body: ""
},
{
  id: "pdcd4", title: "PDCD4", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["PDCD4"],
  short: "Nádorový supresor, ktorého mRNA tlmí miR-21.",
  body: ""
},
{
  id: "malat1", title: "MALAT1", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["MALAT1"],
  short: "lncRNA pomenovaná podľa metastáz pľúcneho adenokarcinómu; riadi pohyb buniek a cez fosforyláciu faktorov SR alternatívny zostrih.",
  body: ""
},
{
  id: "meg3", title: "MEG3", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["MEG3"],
  short: "lncRNA s úlohou supresora: aktivuje p53 a v glióme klesá.",
  body: ""
},
{
  id: "biomarker-ncrna", title: "Biomarker (ncRNA)", kde: "25_nekodujuce_rna#sec-25-6",
  match: ["biomarker\\w*"],
  short: "Merateľná molekula, ktorá pomáha diagnóze, prognóze alebo predpovedi odpovede na liečbu; miRNA sú vo vezikulách stabilné v sére aj likvore.",
  body: ""
},
{
  id: "tekuta-biopsia", title: "Tekutá biopsia", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["tekut\\w* biopsi\\w*"],
  short: "Vyšetrenie molekúl nádoru z krvi či likvoru namiesto tkaniva; nádor do nich uvoľňuje vezikuly s miRNA.",
  body: ""
},
{
  id: "sybr-taqman", title: "SYBR Green a TaqMan", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["SYBR Green", "TaqMan"],
  short: "Dva spôsoby signálu v qPCR: SYBR Green svieti na každej dsDNA, sonda TaqMan s farbivom a zhášačom svieti, až keď ju Taq na cieľovej sekvencii rozštiepi.",
  body: ""
},
{
  id: "rt-qpcr", title: "RT-qPCR", kde: "25_nekodujuce_rna#sec-25-7",
  match: [], csMatch: ["RT-qPCR", "qPCR"],
  short: "Prepis RNA do cDNA a jej kvantitatívna PCR; zmeria množstvo jednej RNA.",
  body: ""
},
{
  id: "shrna", title: "shRNA", kde: "25_nekodujuce_rna#sec-25-7",
  match: [], csMatch: ["shRNA"],
  short: "Vlásenka zo zmyslového a antisense úseku spojených slučkou, ktorú z vektora prepisuje promótor RNA-polymerázy III; Dicer z nej vystrihne siRNA.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vektor ju tvorí stále, preto umlčanie trvá dlhšie než po jednorazovej siRNA.</p>"
},
{
  id: "aso", title: "ASO (antisense oligonukleotid)", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["antisense oligonukleotid\\w*"], csMatch: ["ASO"],
  short: "Krátky jednovláknový oligonukleotid, ktorý sa páruje s RNA a buď privolá RNázu H, ktorá ju rozloží, alebo miesto zakryje a zastaví preklad či zmení zostrih.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príkladom je nusinersen pri spinálnej svalovej atrofii.</p>"
},
{
  id: "mimic", title: "Mimic miRNA", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["mimic\\w*"],
  short: "Vnesená kópia miRNA, ktorá nahradí chýbajúcu supresorovú miRNA; skúšku mimicu miR-34a ukončili vo fáze I pre syndróm uvoľnenia cytokínov.",
  body: ""
},
{
  id: "antagomir", title: "AntagomiR (anti-miR)", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["antagomiR\\w*", "anti-miR\\w*"],
  short: "Antisense oligonukleotid, ktorý zablokuje miRNA, najmä onkomiR.",
  body: ""
},
{
  id: "spongia-mirna", title: "Špongia miRNA", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["špongi\\w*"],
  short: "RNA s mnohými väzbovými miestami pre miRNA, ktorá ich vychytá; v bunke ju tvoria lncRNA a circRNA, v laboratóriu sa vnáša.",
  body: ""
},
{
  id: "patisiran", title: "Patisiran", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["patisiran\\w*"],
  short: "siRNA, ktorá tlmí tvorbu transtyretínu pri dedičnej transtyretínovej amyloidóze.",
  body: ""
},
{
  id: "nusinersen", title: "Nusinersen", kde: "25_nekodujuce_rna#sec-25-7",
  match: ["nusinersen\\w*"],
  short: "ASO, ktorý mení zostrih SMN2 pri spinálnej svalovej atrofii.",
  body: ""
},
{
  id: "trbp", title: "TRBP", kde: "25_nekodujuce_rna#sec-25-2",
  match: [], csMatch: ["TRBP"],
  short: "Bielkovina viažuca dvojvláknovú RNA, partner Diceru pri strihaní pre-miRNA a odovzdaní duplexu do Argonautu.",
  body: ""
},
{
  id: "fto", title: "FTO", kde: "25_nekodujuce_rna#sec-25-3",
  match: [], csMatch: ["FTO"],
  short: "Demetyláza, ktorá z RNA odstraňuje m6A; jej nadbytok udržiava niektoré akútne myeloidné leukémie.",
  body: ""
},
{
  id: "pol3-lncrna", title: "7SK a BC200", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["7SK", "BC200"],
  short: "Regulačné nekódujúce RNA, ktoré na rozdiel od väčšiny lncRNA prepisuje RNA-polymeráza III.",
  body: ""
},
{
  id: "promotorova-lncrna", title: "Promótorová lncRNA", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["promótorov\\w* \\(tesne pred štartom génu\\)"],
  short: "Dlhá RNA prepisovaná tesne pred štartom aktívneho génu, často oboma smermi; rýchlo sa rozkladá.",
  body: ""
},
{
  id: "neat1", title: "NEAT1 a paraspeckles", kde: "25_nekodujuce_rna#sec-25-4",
  match: ["paraspeckl\\w*"], csMatch: ["NEAT1"],
  short: "lncRNA, ktorá tvorí kostru jadrových teliesok paraspeckles; bez nej sa telieska rozpadnú.",
  body: ""
},
{
  id: "rbm15", title: "RBM15", kde: "25_nekodujuce_rna#sec-25-4",
  match: [], csMatch: ["RBM15B?"],
  short: "Bielkovina, ktorá privedie komplex zapisujúci m6A na určité miesta RNA, aj na Xist.",
  body: ""
},
{
  id: "mir10b", title: "miR-10b", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-10b"],
  short: "MetastamiR: v karcinóme prsníka podporuje pohyb buniek, inváziu a metastázy.",
  body: ""
},
{
  id: "mir675", title: "miR-675", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["miR-675"],
  short: "miRNA vystrihnutá z exónu lncRNA H19 – príklad dlhej RNA ako prekurzora malej.",
  body: ""
},
{
  id: "ccat2", title: "CCAT2", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["CCAT2"],
  short: "lncRNA z oblasti 8q24 pri géne MYC; v karcinóme hrubého čreva podporuje rast, metastázy a chromozómovú nestabilitu.",
  body: ""
},
{
  id: "maoa", title: "MAOA", kde: "25_nekodujuce_rna#sec-25-6",
  match: [], csMatch: ["MAOA"],
  short: "Gén monoaminooxidázy A, ktorá odbúra serotonín a noradrenalín; jeho metylácia sa pri depresii a po zneužívaní v detstve mení.",
  body: ""
},
{
  id: "os-hpa", title: "Os hypotalamus–hypofýza–nadoblička (HPA)", kde: "25_nekodujuce_rna#sec-25-6",
  match: ["os\\w* hypotalamus–hypofýza–nadoblička"], csMatch: ["HPA"],
  short: "Stresová os: CRH → ACTH → kortizol; kortizol ju cez receptor glukokortikoidov (gén NR3C1) spätne tlmí.",
  body: ""
},
{
  id: "chlorid-kobaltnaty", title: "Chlorid kobaltnatý (napodobnenie hypoxie)", kde: "25_nekodujuce_rna#sec-25-6",
  match: ["chlorid\\w* kobaltnat\\w*"], csMatch: ["CoCl₂", "HIF-1α"],
  short: "Soľ kobaltu, pri ktorej sa HIF-1α nerozloží ani pri dostatku kyslíka; v bunkovej kultúre tak napodobní hypoxiu.",
  body: ""
}
);
