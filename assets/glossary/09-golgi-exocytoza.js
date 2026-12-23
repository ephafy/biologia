/* Glosár — kap. 9 Golgiho komplex a exocytóza; fakty z pracovne/09_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "golgiho-komplex", title: "Golgiho komplex", kde: "09_golgi_exocytoza#sec-9-3",
  match: ["Golgiho komplex\\w*", "Golgiho aparát\\w*"],
  short: "Stĺpec plochých cisterien medzi ER a plazmatickou membránou; dokončuje cukry na bielkovinách a lipidoch a triedi náklad do lyzozómu, na povrch a do sekrečných granúl.",
  body: "<ul><li><b>Cis strana</b> — prijíma náklad z ER.</li><li><b>Trans strana a trans sieť</b> — triedi a vydáva.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď lyzozómový enzým nedostane v Golgiho komplexe značku, odíde von z bunky (I-bunková choroba).</p>"
},
{
  id: "sekrecna-draha", title: "Sekrečná dráha", kde: "09_golgi_exocytoza#sec-9-1",
  match: ["sekrečn\\w* dráh\\w*"],
  short: "Cesta bielkoviny z ER cez Golgiho komplex vo vezikulách až na povrch bunky alebo von z nej.",
  body: ""
},
{
  id: "gerl", title: "GERL", kde: "09_golgi_exocytoza#sec-9-1",
  match: [], csMatch: ["GERL"],
  short: "Starší názov úseku na trans strane, kde sa stretáva Golgiho komplex, ER a lyzozómy; dnes sa mu hovorí trans sieť.",
  body: ""
},
{
  id: "vezikula", title: "Vezikula", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["vezikul\\w*", "vezikúl"],
  short: "Mechúrik z membrány, ktorý z jednej organely vypučí a s druhou splynie; prenáša náklad aj kus membrány.",
  body: "<p class=\"chain\">obal vyberie náklad → vezikula sa odškrtí → obal odpadne → Rab ju dovedie k cieľu → <b>SNARE spoja membrány</b></p>"
},
{
  id: "copii", title: "COPII", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["COPII"],
  short: "Obal vezikúl, ktoré pučia z výstupných miest ER a nesú náklad ku Golgiho komplexu; na membránu ho nasadzuje GTPáza Sar1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Porucha génu <i>SAR1B</i> zadrží chylomikróny v enterocyte.</p>"
},
{
  id: "copi", title: "COPI (koatomér)", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["koatomér\\w*"], csMatch: ["COPI(?!I)"],
  short: "Obal zo siedmich podjednotiek; vezikuly s ním vracajú náklad z Golgiho komplexu do ER a medzi cisternami; na membránu ho nasadzuje GTPáza ARF1.",
  body: ""
},
{
  id: "klatrin", title: "Klatrín", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["klatrín\\w*"],
  short: "Bielkovina obalu vezikúl, ktoré pučia z trans siete a z plazmatickej membrány; jeho trojramenné jednotky sa skladajú do koša.",
  body: "<ul><li><b>Adaptíny</b> — pripájajú ho k membráne a držia receptory s nákladom.</li><li><b>Dynamín</b> — odškrtí vezikulu.</li><li><b>Hsc70</b> — obal po odškrtení strhne.</li></ul>"
},
{
  id: "triskelion", title: "Triskelión", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["triskelión\\w*"],
  short: "Jednotka klatrínu v tvare trojramennej hviezdice z troch ťažkých a troch ľahkých reťazcov; triskelióny sa skladajú do koša zo šesť- a päťuholníkov.",
  body: ""
},
{
  id: "adaptin", title: "Adaptíny (AP1, AP2)", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["adaptín\\w*"], csMatch: ["AP[12]"],
  short: "Bielkoviny, ktoré viažu klatrín na membránu a zároveň držia receptory s nákladom; AP1 pracuje na trans sieti, AP2 na plazmatickej membráne.",
  body: ""
},
{
  id: "dynamin", title: "Dynamín", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["dynamín\\w*"],
  short: "GTPáza, ktorá obopne krček klatrínového púčika a odškrtí vezikulu od membrány.",
  body: ""
},
{
  id: "hsc70", title: "Hsc70", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["Hsc70"],
  short: "Chaperón cytosolu, ktorý z hotovej vezikuly strhne klatrínový obal; energiu berie z ATP.",
  body: ""
},
{
  id: "sar1", title: "Sar1", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["Sar1(?!B)"],
  short: "Malá GTPáza: s naviazaným GTP sa zasunie do membrány ER a nasadí obal COPII; po rozštiepení GTP obal odpadne.",
  body: ""
},
{
  id: "arf1", title: "ARF1", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["ARF1"],
  short: "Malá GTPáza, ktorá na membránach Golgiho komplexu nasadzuje obal COPI a klatrín.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Brefeldín A bráni jej zapnutiu, a tým rozloží celý Golgiho komplex.</p>"
},
{
  id: "rab", title: "Rab", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["Rab(?:1|3|27)?(?!\\w)"],
  short: "Rodina asi 70 malých GTPáz; každá organela má vlastnú a tá s naviazaným GTP určuje, s ktorou membránou sa vezikula spojí.",
  body: "<ul><li><b>Rab1</b> — od ER ku Golgiho komplexu.</li><li><b>Rab3 a Rab27</b> — riadená exocytóza granúl.</li></ul>"
},
{
  id: "putacia-bielkovina", title: "Pútacia bielkovina", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["pútac\\w* bielkovin\\w*"],
  short: "Bielkovina cieľovej membrány, ktorej sa chytí Rab s GTP a pritiahne vezikulu, skôr než sa zapletú SNARE.",
  body: ""
},
{
  id: "snare", title: "SNARE", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["(?:[vt]-)?SNARE"],
  short: "Bielkoviny, ktorých závitnice sa ovinú do zväzku a pritiahnu dve membrány k sebe, až splynú; v-SNARE je na vezikule, t-SNARE na cieli.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Botulotoxín a tetanotoxín ich štiepia, preto sa obsah vezikúl neuvoľní.</p>"
},
{
  id: "kroky-splynutia", title: "Kroky splynutia vezikuly", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["tethering", "docking", "priming"],
  short: "Poradie, v akom sa vezikula spojí s cieľom: pútanie (tethering), ukotvenie (docking), príprava (priming) a splynutie (fusion).",
  body: "<ul><li><b>Pútanie</b> — Rab s GTP sa chytí pútacej bielkoviny.</li><li><b>Ukotvenie</b> — vezikula dosadne na membránu.</li><li><b>Príprava</b> — zväzok SNARE sa zapletie spolovice.</li><li><b>Splynutie</b> — zväzok spojí dvojvrstvy.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Sekrečné granulum sa po príprave zastaví a čaká na Ca<sup>2+</sup>.</p>"
},
{
  id: "nsf", title: "NSF", kde: "09_golgi_exocytoza#sec-9-2",
  match: [], csMatch: ["NSF"],
  short: "ATPáza, ktorá po splynutí membrán rozpletie zväzok SNARE, aby sa dali použiť znova.",
  body: ""
},
{
  id: "mutanty-sec", title: "Mutanty sec", kde: "09_golgi_exocytoza#sec-9-2",
  match: ["mutant\\w* sec(?!\\w)"], csMatch: ["Sec(?:23|4)"],
  short: "Kvasinky s poruchou niektorého kroku sekrécie; podľa nich sa volajú bielkoviny dráhy, napríklad Sec23 v obale COPII a Sec4, ktorý je GTPázou Rab.",
  body: ""
},
{
  id: "dyktiozom", title: "Dyktiozóm", kde: "09_golgi_exocytoza#sec-9-3",
  match: ["dyktiozóm\\w*"],
  short: "Jeden stĺpec cisterien Golgiho komplexu; v živočíšnej bunke spájajú susedné stĺpce rúrky do stuhy pri jadre.",
  body: ""
},
{
  id: "cis-strana", title: "Cis strana a cis sieť", kde: "09_golgi_exocytoza#sec-9-3",
  match: ["cis stran\\w*", "cis sie\\w+", "cis čas\\w+"],
  short: "Vstupná (tvoriaca) strana Golgiho komplexu, vypuklá a obrátená k ER; membrána je tenká ako v ER. Sem prichádza náklad a tu dostanú lyzozómové enzýmy prvú časť značky M6P.",
  body: ""
},
{
  id: "trans-siet", title: "Trans strana a trans sieť (TGN)", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["trans stran\\w*", "trans sie\\w+"], csMatch: ["TGN"],
  short: "Výstupná (dozrievajúca) strana Golgiho komplexu, vydutá a s hrubšou membránou, a sieť rúrok za ňou; tu sa náklad triedi do lyzozómu, na stálu a na riadenú sekréciu.",
  body: ""
},
{
  id: "dozrievanie-cisterien", title: "Dozrievanie cisterien", kde: "09_golgi_exocytoza#sec-9-3",
  match: ["dozrievan\\w* cisterien"],
  short: "Model, podľa ktorého sa cisterna posúva z cis strany na trans stranu aj s nákladom a vezikuly COPI jej vracajú enzýmy do mladších cisterien.",
  body: ""
},
{
  id: "posttranslacne-upravy", title: "Posttranslačné úpravy", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["posttranslačn\\w* úprav\\w*"],
  short: "Zmeny bielkoviny po dokončení reťazca: pripojenie a prestavba cukrov, fosfát, sulfát, štiepenie reťazca.",
  body: ""
},
{
  id: "komplexny-oligosacharid", title: "Komplexný a vysokomanózový oligosacharid", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["komplexn\\w* oligosacharid\\w*", "vysokomanózov\\w*"],
  short: "Dve podoby stromu na asparagíne po prechode Golgiho komplexom: komplexný má orezané manózy a pridaný N-acetylglukózamín, galaktózu a kyselinu sialovú, vysokomanózový ostal bez nových cukrov.",
  body: ""
},
{
  id: "n-acetylglukozamin", title: "N-acetylglukózamín", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["N-acetylglukózamín\\w*"],
  short: "Aminocukor, ktorý sa v cis a mediálnych cisternách pridáva na strom bielkoviny; s fosfátom slúži aj pri tvorbe značky M6P.",
  body: ""
},
{
  id: "n-acetylgalaktozamin", title: "N-acetylgalaktózamín", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["N-acetylgalaktózamín\\w*"],
  short: "Aminocukor, ktorým sa v Golgiho komplexe začína cukrový reťazec na seríne alebo treoníne.",
  body: ""
},
{
  id: "mucin", title: "Mucíny", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["mucín\\w*"],
  short: "Bielkoviny hlienu, v ktorých cukry na seríne a treoníne tvoria 50–80 % hmotnosti; viažu vodu a dávajú hlienu viskozitu.",
  body: ""
},
{
  id: "m6p", title: "Manóza-6-fosfát (M6P)", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["manóz\\w*-6-fosfát\\w*"], csMatch: ["M6P"],
  short: "Značka lyzozómových hydroláz: fosfát na manóze ich cukrového stromu, podľa ktorého ich receptor v trans sieti pošle do lyzozómu.",
  body: "<p class=\"chain\">fosfotransferáza v cis časti → N-acetylglukózamín s fosfátom na manózu → v trans sieti sa N-acetylglukózamín odstráni → <b>odkrytý M6P</b> → receptor → klatrínová vezikula → endozóm</p><p class=\"why\"><b>Prečo to je dôležité.</b> Bez značky enzým odíde stálou sekréciou von z bunky.</p>"
},
{
  id: "fosfotransferaza-glcnac", title: "Fosfotransferáza (GlcNAc-1-fosfotransferáza)", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["fosfotransferáz\\w*"],
  short: "Enzým cis časti Golgiho komplexu, ktorý rozpozná lyzozómovú hydrolázu podľa plochy na jej povrchu a začne tvorbu značky M6P; kódujú ho gény GNPTAB a GNPTG.",
  body: ""
},
{
  id: "hydrolaza", title: "Hydroláza", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["hydroláz\\w*"],
  short: "Enzým, ktorý štiepi väzbu pomocou vody; lyzozóm ich obsahuje desiatky a každá dostáva v Golgiho komplexe značku M6P.",
  body: ""
},
{
  id: "prohormon", title: "Prohormón", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["prohormón\\w*"],
  short: "Neúčinný predchodca hormónu; účinná časť sa z neho vystrihne v trans sieti a v sekrečnom granule.",
  body: ""
},
{
  id: "proinzulin", title: "Proinzulín", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["proinzulín\\w*"],
  short: "Neúčinný predchodca inzulínu; v dozrievajúcom granule z neho konvertázy vystrihnú C-peptid a ostane inzulín.",
  body: ""
},
{
  id: "c-peptid", title: "C-peptid", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["C-peptid\\w*"],
  short: "Spojovací úsek proinzulínu; uvoľňuje sa z granula v rovnakom množstve ako inzulín, preto meria vlastnú tvorbu inzulínu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vysoký inzulín s nízkym C-peptidom znamená inzulín podaný zvonka.</p>"
},
{
  id: "inzulinom", title: "Inzulinóm", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["inzulinóm\\w*"],
  short: "Nádor, ktorý sám tvorí inzulín; pri hypoglykémii je preto vysoký inzulín aj C-peptid (rovnako ako po liekoch, ktoré sekréciu inzulínu podnecujú).",
  body: ""
},
{
  id: "ceramid", title: "Ceramid", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["ceramid\\w*"],
  short: "Lipid, ktorý vzniká v ER; v lúmene Golgiho komplexu sa z neho tvorí sfingomyelín a glykolipidy.",
  body: ""
},
{
  id: "receptor-m6p", title: "Receptor M6P", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["receptor\\w* M6P"],
  short: "Bielkovina membrány trans siete, ktorá naviaže hydrolázu so značkou M6P, odvezie ju v klatrínovej vezikule do endozómu a vráti sa.",
  body: ""
},
{
  id: "stala-sekrecia", title: "Stála (konštitutívna) sekrécia", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["stál\\w* sekréci\\w*", "konštitutívn\\w* (?:sekréci|exocytóz)\\w*", "stál\\w* \\(konštitutívn\\w*\\) sekréci\\w*"],
  short: "Nepretržitý výdaj vezikúl z trans siete na povrch vo všetkých bunkách; nepotrebuje značku ani signál, je to predvolená cesta.",
  body: ""
},
{
  id: "riadena-sekrecia", title: "Riadená (regulovaná) sekrécia", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["riaden\\w* sekréci\\w*", "regulovan\\w* (?:sekréci|exocytóz)\\w*", "riaden\\w* \\(regulovan\\w*\\) sekréci\\w*"],
  short: "Výdaj obsahu sekrečných granúl až po signáli, ktorý zvýši Ca<sup>2+</sup> v cytosole; majú ju endokrinné, nervové a žľazové bunky.",
  body: "<p class=\"chain\">náklad sa zhlukne v trans sieti → granulum dozreje a čaká pri membráne → signál → Ca<sup>2+</sup> → <b>splynutie</b></p>"
},
{
  id: "exocytoza", title: "Exocytóza", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["exocytóz\\w*"],
  short: "Splynutie vezikuly s plazmatickou membránou: obsah sa vyleje von a membrána vezikuly sa stane súčasťou povrchu.",
  body: ""
},
{
  id: "sekrecne-granulum", title: "Sekrečné granulum", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["sekrečn\\w* granul\\w*", "sekrečn\\w* vezikul\\w*"],
  short: "Veľká vezikula riadenej sekrécie so zahusteným obsahom; čaká pri plazmatickej membráne na signál.",
  body: ""
},
{
  id: "synaptotagmin", title: "Synaptotagmín", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["synaptotagmín\\w*"],
  short: "Senzor vápnika na sekrečnej vezikule; v pokoji drží napoly zapletené SNARE a po naviazaní Ca<sup>2+</sup> dovolí splynutie.",
  body: ""
},
{
  id: "cholecystokinin", title: "Cholecystokinín", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["cholecystokinín\\w*"],
  short: "Hormón tenkého čreva, ktorý spolu s acetylcholínom z nervu spúšťa výdaj tráviacich enzýmov z acinárnych buniek pankreasu.",
  body: ""
},
{
  id: "acetylcholin", title: "Acetylcholín", kde: "09_golgi_exocytoza#sec-9-5",
  match: ["acetylcholín(?:u|om|e)?(?!\\w)"],
  short: "Prenášač, ktorým motorický nerv dáva svalu povel na sťah; uvoľňuje sa riadenou exocytózou synaptických vezikúl.",
  body: ""
},
{
  id: "kdel", title: "Signál KDEL", kde: "09_golgi_exocytoza#sec-9-6",
  match: [], csMatch: ["KDEL"],
  short: "Štyri aminokyseliny na konci reťazca vlastných bielkovín ER; receptor v Golgiho komplexe ich podľa nich zabalí do vezikuly COPI a vráti do ER.",
  body: ""
},
{
  id: "brefeldin-a", title: "Brefeldín A", kde: "09_golgi_exocytoza#sec-9-6",
  match: ["brefeldín\\w* A"],
  short: "Látka, ktorá bráni zapnutiu ARF1; obal COPI sa nenasadí a Golgiho komplex sa zleje s ER.",
  body: ""
},
{
  id: "i-bunkova-choroba", title: "I-bunková choroba (mukolipidóza II)", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["I-bunkov\\w* chorob\\w*", "mukolipidóz\\w*(?: II+)?"],
  short: "Autozómovo recesívna porucha fosfotransferázy (gén GNPTAB): lyzozómové enzýmy nedostanú značku M6P, odídu z bunky a lyzozómy sa plnia nestráveným materiálom.",
  body: "<ul><li><b>Nález</b> — lyzozómové enzýmy v plazme zvýšené, vo fibroblastoch znížené.</li><li><b>Obraz</b> — od narodenia hrubé črty, zmeny kostí, zastavenie rastu v druhom roku.</li><li><b>Mukolipidóza III</b> — zvyšok aktivity enzýmu, miernejší priebeh.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Riziko pre každého súrodenca je 25 %.</p>"
},
{
  id: "gnptab", title: "GNPTAB", kde: "09_golgi_exocytoza#sec-9-7",
  match: [], csMatch: ["GNPTAB"],
  short: "Gén dvoch podjednotiek fosfotransferázy, ktorá tvorí značku M6P; jeho porucha je I-bunková choroba alebo miernejšia mukolipidóza III.",
  body: ""
},
{
  id: "sar1b", title: "SAR1B", kde: "09_golgi_exocytoza#sec-9-7",
  match: [], csMatch: ["SAR1B", "Sar1B"],
  short: "Gén GTPázy Sar1B obalu COPII; pri jeho poruche chylomikróny neopustia ER enterocytu.",
  body: ""
},
{
  id: "retencia-chylomikronov", title: "Choroba z retencie chylomikrónov", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["chorob\\w* z retencie chylomikrónov"],
  short: "Autozómovo recesívna porucha génu SAR1B: tuk z potravy ostáva v enterocytoch, dojča má hnačku, neprospieva a chýbajú mu vitamíny rozpustné v tukoch.",
  body: ""
},
{
  id: "chylomikron", title: "Chylomikrón", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["chylomikrón\\w*"],
  short: "Častica, ktorú enterocyt tvorí pri trávení na vstrebanie tukov a vitamínov rozpustných v tukoch; z ER ju vynáša obal COPII.",
  body: ""
},
{
  id: "lambert-eaton", title: "Lambertov–Eatonov syndróm", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["Lambertov\\w*[–-]Eatonov\\w* syndróm\\w*"],
  short: "Protilátky proti napäťovým kanálom Ca²⁺ nervového zakončenia: vápnik nevnikne, acetylcholín sa uvoľní málo a svaly slabnú; často sprevádza malobunkový karcinóm pľúc.",
  body: ""
},
{
  id: "botulotoxin", title: "Botulotoxín", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["botulotoxín\\w*", "botulizm\\w*"],
  short: "Jed baktérie <i>Clostridium botulinum</i>, proteáza štiepiaca SNARE v motorickom zakončení; acetylcholín sa neuvoľní a sval ochabne.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Typ A, ktorý štiepi SNAP-25, sa v malých dávkach používa ako liek pri dystónii a spasticite.</p>"
},
{
  id: "tetanotoxin", title: "Tetanotoxín", kde: "09_golgi_exocytoza#sec-9-7",
  match: ["tetanotoxín\\w*", "tetan(?:us|e|u|om)(?!\\w)"],
  short: "Jed baktérie <i>Clostridium tetani</i>, proteáza štiepiaca SNARE; axónom vystúpi do miechy a zastaví uvoľnenie tlmivých prenášačov, sval ostane v kŕči.",
  body: ""
},
{
  id: "snap-25", title: "SNAP-25", kde: "09_golgi_exocytoza#sec-9-7",
  match: [], csMatch: ["SNAP-25"],
  short: "Bielkovina SNARE nervového zakončenia; štiepi ju botulotoxín A.",
  body: ""
},
{
  id: "pomc", title: "Proopiomelanokortín (POMC)", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["proopiomelanokortín\\w*"], csMatch: ["POMC"],
  short: "Spoločný prekurzor hormónov; štiepením podľa tkaniva z neho vznikne ACTH, hormóny stimulujúce melanocyty (MSH) a β-endorfín.",
  body: ""
},
{
  id: "acth", title: "ACTH (adrenokortikotropný hormón)", kde: "09_golgi_exocytoza#sec-9-4",
  match: ["adrenokortikotrop\\w*"], csMatch: ["ACTH"],
  short: "Hormón hypofýzy vystrihnutý z POMC; v kôre nadobličky spustí tvorbu kortizolu.",
  body: ""
},
{
  id: "msh", title: "MSH (hormón stimulujúci melanocyty)", kde: "09_golgi_exocytoza#sec-9-4",
  match: [], csMatch: ["MSH(?!\\d)"],
  short: "Peptidy α-, β- a γ-MSH vystrihnuté z POMC; α-MSH v koži podnecuje tvorbu melanínu.",
  body: ""
}
);
