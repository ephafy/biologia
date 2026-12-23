/* Glosár — kap. 14 Bunková signalizácia a receptory; fakty z pracovne/14_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "signalna-molekula", title: "Signálna molekula", kde: "14_signalizacia#sec-14-1",
  match: ["signáln\\w* molek[uú]l\\w*"],
  short: "Látka, ktorú jedna bunka vydá a iná zachytí receptorom; tým zmení, čo robí.",
  body: "<ul><li><b>Krvou</b> — hormón.</li><li><b>Cez synapsu</b> — neurotransmiter.</li><li><b>Na susedov alebo na seba</b> — miestne signály, napríklad oxid dusnatý.</li><li><b>Dotykom</b> — ostáva na povrchu bunky.</li></ul>"
},
{
  id: "transdukcia-signalu", title: "Recepcia a transdukcia signálu", kde: "14_signalizacia#sec-14-1",
  match: ["transdukci\\w* signálu", "recepci(?:a|e|u|ou)", "transdukci(?:a|e|u|ou)"],
  short: "Recepcia je väzba signálu na receptor, transdukcia jeho prenos bielkovinami v bunke až k odpovedi.",
  body: "<p class=\"chain\">signál → receptor → bielkoviny v bunke → odpoveď</p>"
},
{
  id: "endokrinny-signal", title: "Endokrinný signál", kde: "14_signalizacia#sec-14-1",
  match: ["endokrinn\\w*"],
  short: "Signál, ktorý ide krvou k vzdialeným bunkám; je to hormón.",
  body: "<p>V krvi je zriedený, preto ho receptor viaže pevne už pri veľmi malej koncentrácii.</p>"
},
{
  id: "parakrinny-signal", title: "Parakrinný signál", kde: "14_signalizacia#sec-14-1",
  match: ["parakrinn\\w*"],
  short: "Signál, ktorý pôsobí na bunky v bezprostrednom okolí.",
  body: ""
},
{
  id: "autokrinny-signal", title: "Autokrinný signál", kde: "14_signalizacia#sec-14-1",
  match: ["autokrinn\\w*"],
  short: "Signál, na ktorý odpovie tá istá bunka, ktorá ho vydala.",
  body: ""
},
{
  id: "kontaktny-signal", title: "Kontaktný signál", kde: "14_signalizacia#sec-14-1",
  match: ["kontaktn\\w* signál\\w*", "\\*\\*kontaktn\\w*"],
  short: "Signál ukotvený na povrchu bunky; zachytí ho len bunka, ktorá sa jej dotkne.",
  body: ""
},
{
  id: "synapticky-signal", title: "Synaptický signál", kde: "14_signalizacia#sec-14-1",
  match: ["synaptick\\w*"],
  short: "Signál z neurónu, ktorý prejde úzkou štrbinou k cieľovej bunke.",
  body: "<p>V štrbine ho je naraz veľa, receptor ho viaže slabšie a rýchlo pustí, preto je správa krátka.</p>"
},
{
  id: "neurotransmiter", title: "Neurotransmiter (neuromediátor)", kde: "14_signalizacia#sec-14-1",
  match: ["neurotransmiter\\w*", "neuromediátor\\w*"],
  short: "Látka, ktorou neurón odovzdá signál ďalšej bunke cez synaptickú štrbinu.",
  body: "<ul><li><b>Povzbudí alebo utlmí</b> — záleží na receptore, nie na samej látke.</li><li><b>Príklady</b> — acetylcholín, noradrenalín, GABA.</li></ul>"
},
{
  id: "afinita", title: "Afinita receptora", kde: "14_signalizacia#sec-14-1",
  match: ["afinit\\w*"],
  short: "Sila väzby medzi dvoma molekulami, napríklad receptorom a signálom; pri vysokej afinite stačí veľmi malá koncentrácia.",
  body: ""
},
{
  id: "chemoreceptor", title: "Chemoreceptor", kde: "14_signalizacia#sec-14-1",
  match: ["chemoreceptor\\w*"],
  short: "Receptor, ktorý odpovie na naviazanú molekulu, napríklad čuchový; nejaký má každá bunka.",
  body: ""
},
{
  id: "mechanoreceptor", title: "Mechanoreceptor", kde: "14_signalizacia#sec-14-1",
  match: ["mechanoreceptor\\w*"],
  short: "Receptor, ktorý odpovie na tlak, dotyk, vibráciu alebo ťah.",
  body: ""
},
{
  id: "fotoreceptor", title: "Fotoreceptor", kde: "14_signalizacia#sec-14-4",
  match: ["fotoreceptor\\w*"],
  short: "Bunka sietnice, ktorá zachytí svetlo rodopsínom alebo príbuznou bielkovinou.",
  body: "<p class=\"chain\">svetlo → rodopsín → transducín → menej cGMP → kanály sa zatvoria → hyperpolarizácia</p>"
},
{
  id: "glukokortikoid", title: "Glukokortikoidy", kde: "14_signalizacia#sec-14-2",
  match: ["glukokortikoid\\w*"],
  short: "Kortizol a jemu podobné lieky: receptor majú takmer vo všetkých bunkách, uvoľnia zásoby energie a tlmia zápal aj imunitu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Dlhé užívanie hrozí osteoporózou, cukrovkou a infekciami.</p>"
},
{
  id: "fibrilacia-predsieni", title: "Fibrilácia predsiení", kde: "14_signalizacia#sec-14-1",
  match: ["fibriláci\\w* predsiení"],
  short: "Arytmia, pri ktorej sa predsiene srdca nesťahujú súladne, len sa chvejú; prispieva k nej aj chybný konexín medzerových spojov.",
  body: ""
},
{
  id: "vnutrobunkovy-receptor", title: "Vnútrobunkový receptor", kde: "14_signalizacia#sec-14-2",
  match: ["vnútrobunkov\\w* receptor\\w*"],
  short: "Receptor v cytosole alebo v jadre pre hormón, ktorý prejde membránou; sám sadne na DNA a mení prepis génu.",
  body: "<ul><li><b>Kortizol</b> — receptor čaká v cytosole a s hormónom prejde do jadra.</li><li><b>Hormón štítnej žľazy</b> — receptor sedí na DNA už vopred.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Odpoveď trvá hodiny, lebo treba vyrobiť bielkovinu.</p>"
},
{
  id: "necitlivost-na-androgeny", title: "Necitlivosť na androgény", kde: "14_signalizacia#sec-14-2",
  match: ["necitlivos\\w* na androgén\\w*"],
  short: "Porucha receptora androgénov (gén <i>AR</i> na chromozóme X): telo testosterón má, ale nereaguje naň.",
  body: "<p>Pri úplnej forme má človek s karyotypom 46,XY ženské vonkajšie pohlavné orgány a semenníky v bruchu.</p>"
},
{
  id: "oxid-dusnaty", title: "Oxid dusnatý (NO)", kde: "14_signalizacia#sec-14-2",
  match: ["oxid\\w* dusnat\\w*"], csMatch: ["NO"],
  short: "Plyn z výstelky cievy, ktorý v susednom hladkom svale zapne guanylátcyklázu a cieva sa rozšíri.",
  body: "<p class=\"chain\">NO → guanylátcykláza → cGMP → uvoľnenie svalu</p><p>Vydrží len niekoľko sekúnd, preto pôsobí iba v okolí.</p>"
},
{
  id: "guanylatcyklaza", title: "Guanylátcykláza", kde: "14_signalizacia#sec-14-2",
  match: ["guanylátcykláz\\w*"],
  short: "Enzým, ktorý z GTP vyrobí cGMP; jedna forma je v cytosole a zapína ju NO, iná je súčasťou receptora v membráne.",
  body: ""
},
{
  id: "cgmp", title: "cGMP – cyklický GMP", kde: "14_signalizacia#sec-14-5",
  match: ["cyklick\\w* GMP"], csMatch: ["cGMP"],
  short: "Druhý posol: cez proteínkinázu G uvoľní hladký sval cievy, v tyčinke sietnice drží otvorené kanály.",
  body: "<p>Rozkladá ho fosfodiesteráza.</p>"
},
{
  id: "nitroglycerin", title: "Nitroglycerín", kde: "14_signalizacia#sec-14-2",
  match: ["nitroglycerín\\w*"],
  short: "Liek, ktorý sa v tele mení na oxid dusnatý a rozširuje cievy; používa sa pri chorobe srdca.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> So sildenafilom sa nesmie kombinovať, tlak by nebezpečne klesol.</p>"
},
{
  id: "sildenafil", title: "Sildenafil", kde: "14_signalizacia#sec-14-2",
  match: ["sildenafil\\w*"],
  short: "Liek, ktorý brzdí fosfodiesterázu 5, a tak zachová cGMP; podáva sa pri poruche erekcie a pľúcnej hypertenzii.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> S nitrátmi môže tlak klesnúť až smrteľne.</p>"
},
{
  id: "ionotropny-receptor", title: "Ionotropný receptor", kde: "14_signalizacia#sec-14-3",
  match: ["ionotropn\\w*"],
  short: "Receptor, ktorý je sám iónovým kanálom: ligand ho otvorí a odpoveď príde za milisekundy.",
  body: "<p>Patrí sem nikotínový receptor a receptor GABA-A.</p>"
},
{
  id: "depolarizacia", title: "Depolarizácia", kde: "14_signalizacia#sec-14-3",
  match: ["depolariz\\w*"],
  short: "Vnútro bunky stratí časť záporného náboja, napríklad keď dnu vnikne Na⁺.",
  body: ""
},
{
  id: "hyperpolarizacia", title: "Hyperpolarizácia", kde: "14_signalizacia#sec-14-3",
  match: ["hyperpolariz\\w*"],
  short: "Vnútro bunky je zápornejšie než v pokoji, preto sa bunka vybudí ťažšie; spôsobí ju Cl⁻ dnu alebo svetlo vo fotoreceptore.",
  body: ""
},
{
  id: "nasytenie-receptorov", title: "Nasýtenie receptorov", kde: "14_signalizacia#sec-14-1",
  match: ["nasýteni\\w* receptor\\w*"],
  short: "Stav, keď sú všetky receptory obsadené a ďalší signál odpoveď už nezvýši.",
  body: ""
},
{
  id: "nikotinovy-receptor", title: "Nikotínový receptor", kde: "14_signalizacia#sec-14-3",
  match: ["nikotínov\\w*(?: receptor\\w*)?"],
  short: "Acetylcholínový receptor, ktorý je kanálom z piatich podjednotiek; otvoria ho dve molekuly acetylcholínu.",
  body: "<ul><li><b>Kostrový sval</b> — Na⁺ vnikne dnu a začne sa sťah.</li><li><b>Myasthenia gravis</b> — napádajú ho vlastné protilátky.</li></ul>"
},
{
  id: "muskarinovy-receptor", title: "Muskarínový receptor", kde: "14_signalizacia#sec-14-3",
  match: ["muskarínov\\w*(?: receptor\\w*)?"],
  short: "Acetylcholínový receptor spojený s G proteínom, napríklad v srdci, ktoré spomaľuje.",
  body: ""
},
{
  id: "gaba-a", title: "Receptor GABA-A", kde: "14_signalizacia#sec-14-3",
  match: ["receptor\\w* GABA-A"], csMatch: ["GABA(?:-A)?"],
  short: "Chloridový kanál v mozgu, ktorý otvára kyselina γ-aminomaslová; chlorid vojde dnu a neurón sa utlmí.",
  body: "<p>Benzodiazepíny jeho otváranie uľahčujú.</p>"
},
{
  id: "benzodiazepin", title: "Benzodiazepíny", kde: "14_signalizacia#sec-14-3",
  match: ["benzodiazepín\\w*"],
  short: "Lieky, ktoré zosilňujú účinok GABA na receptor GABA-A.",
  body: ""
},
{
  id: "cholinergicky", title: "Cholinergický neurón", kde: "14_signalizacia#sec-14-3",
  match: ["cholinergick\\w*"],
  short: "Neurón, ktorý uvoľňuje acetylcholín: prvý neurón oboch vegetatívnych častí a druhý neurón parasympatika.",
  body: ""
},
{
  id: "adrenergicky", title: "Adrenergický neurón a receptor", kde: "14_signalizacia#sec-14-4",
  match: ["adrenergick\\w*"],
  short: "Neurón, ktorý uvoľňuje noradrenalín, alebo receptor pre noradrenalín a adrenalín.",
  body: "<ul><li><b>α₁</b> — G<sub>q</sub>, stiahne cievu.</li><li><b>α₂</b> — G<sub>i</sub>, zníži cAMP.</li><li><b>β</b> — G<sub>s</sub>, zvýši cAMP; β₁ v srdci zrýchli tep, β₂ rozšíri priedušky.</li></ul>"
},
{
  id: "sympatikus", title: "Sympatikus a parasympatikus", kde: "14_signalizacia#sec-14-3",
  match: ["(?:para)?sympati(?:kus|ka|kom|ku)"],
  short: "Dve časti vegetatívneho nervového systému; líšia sa neurotransmiterom druhého neurónu.",
  body: "<ul><li><b>Sympatikus</b> — druhý neurón uvoľňuje hlavne noradrenalín.</li><li><b>Parasympatikus</b> — druhý neurón uvoľňuje acetylcholín.</li></ul>"
},
{
  id: "noradrenalin", title: "Noradrenalín", kde: "14_signalizacia#sec-14-3",
  match: ["noradrenalín\\w*"],
  short: "Neurotransmiter väčšiny druhých neurónov sympatika; vydáva ho aj dreň nadobličiek.",
  body: ""
},
{
  id: "adrenalin", title: "Adrenalín", kde: "14_signalizacia#sec-14-3",
  match: ["(?<!nor)adrenalín\\w*"],
  short: "Hormón drene nadobličiek; účinok závisí od receptora, ktorý bunka má.",
  body: ""
},
{
  id: "myasthenia-gravis", title: "Myasthenia gravis", kde: "14_signalizacia#sec-14-3",
  match: ["myasthenia gravis", "myasténi\\w*"],
  short: "Autoimunitná choroba, pri ktorej protilátky vyradia receptory nervovosvalového spojenia, najčastejšie nikotínový.",
  body: "<ul><li><b>Prejav</b> — slabosť po námahe, pokles viečka, dvojité videnie.</li><li><b>Liečba príznakov</b> — pyridostigmín, po ktorom v štrbine pribudne acetylcholínu.</li></ul>"
},
{
  id: "pyridostigmin", title: "Pyridostigmín", kde: "14_signalizacia#sec-14-3",
  match: ["pyridostigmín\\w*"],
  short: "Liek, ktorý brzdí acetylcholínesterázu, a tak zvýši množstvo acetylcholínu v štrbine.",
  body: ""
},
{
  id: "g-protein", title: "G proteín", kde: "14_signalizacia#sec-14-4",
  match: ["G proteín\\w*"],
  short: "Prepínač z podjednotiek α, β a γ na vnútornej strane membrány: s GTP je zapnutý, s GDP vypnutý.",
  body: "<ul><li><b>G<sub>s</sub></b> — zapne adenylátcyklázu.</li><li><b>G<sub>i</sub></b> — brzdí ju.</li><li><b>G<sub>q</sub></b> — zapne fosfolipázu C.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Keď sa GTP neštiepi, signál trvá aj bez ligandu, napríklad pri cholere.</p>"
},
{
  id: "rgs", title: "Bielkoviny RGS", kde: "14_signalizacia#sec-14-4",
  match: [], csMatch: ["RGS"],
  short: "Bielkoviny, ktoré urýchľujú štiepenie GTP na G proteíne, a tým skracujú signál.",
  body: ""
},
{
  id: "adenylatcyklaza", title: "Adenylátcykláza", kde: "14_signalizacia#sec-14-4",
  match: ["adenylátcykláz\\w*"],
  short: "Enzým membrány, ktorý z ATP vyrobí cAMP; zapína ho G<sub>s</sub> a brzdí G<sub>i</sub>.",
  body: ""
},
{
  id: "camp", title: "cAMP – cyklický AMP", kde: "14_signalizacia#sec-14-5",
  match: ["cyklick\\w* AMP"], csMatch: ["cAMP"],
  short: "Druhý posol, ktorý zapína proteínkinázu A.",
  body: "<p class=\"chain\">G<sub>s</sub> → adenylátcykláza → cAMP → proteínkináza A → CREB → gény</p><p>Rozkladá ho fosfodiesteráza.</p>"
},
{
  id: "fosfolipaza-c", title: "Fosfolipáza C", kde: "14_signalizacia#sec-14-5",
  match: ["fosfolipáz\\w* C"],
  short: "Enzým, ktorý lipid membrány PIP₂ rozštiepi na dvoch poslov, IP₃ a DAG.",
  body: ""
},
{
  id: "rodopsin", title: "Rodopsín", kde: "14_signalizacia#sec-14-4",
  match: ["rodopsín\\w*"],
  short: "Receptor tyčiniek sietnice, ktorý zachytí svetlo a zapne G proteín transducín.",
  body: ""
},
{
  id: "retinal", title: "Retinal", kde: "14_signalizacia#sec-14-4",
  match: ["retinal(?:u|om|e)?"],
  short: "Derivát vitamínu A v rodopsíne; fotón zmení jeho tvar a tým zapne receptor.",
  body: "<p>Keď vitamín A chýba, rodopsín sa neobnovuje a človek v šere zle vidí.</p>"
},
{
  id: "transducin", title: "Transducín", kde: "14_signalizacia#sec-14-4",
  match: ["transducín\\w*"],
  short: "G proteín fotoreceptora; zapína enzým, ktorý rozkladá cGMP.",
  body: ""
},
{
  id: "mccune-albright", title: "McCuneov–Albrightov syndróm", kde: "14_signalizacia#sec-14-4",
  match: ["McCuneov\\w*[–-]Albrightov\\w*(?: syndr[óo]m\\w*)?"],
  short: "Mozaiková choroba: variant génu <i>GNAS</i> drží G proteín G<sub>s</sub> v časti buniek stále zapnutý.",
  body: "<ul><li><b>Koža</b> — škvrny farby bielej kávy s nepravidelným okrajom.</li><li><b>Kosť</b> — fibrózna dysplázia.</li><li><b>Hormóny</b> — napríklad predčasná puberta.</li></ul>"
},
{
  id: "gnas", title: "GNAS", kde: "14_signalizacia#sec-14-4",
  match: [], csMatch: ["GNAS"],
  short: "Gén podjednotky α stimulačného G proteínu; aktivačný variant v časti buniek spôsobuje McCuneov–Albrightov syndróm.",
  body: ""
},
{
  id: "fibrozna-dysplazia", title: "Fibrózna dysplázia kosti", kde: "14_signalizacia#sec-14-4",
  match: ["fibrózn\\w* dyspláz\\w*(?: kost\\w*)?"],
  short: "Časť kosti aj s dreňou nahradí väzivo s nezrelou kosťou, preto sa ľahšie láme. Príčinou je aktivačný variant <i>GNAS</i>; býva samostatne alebo pri McCuneovom–Albrightovom syndróme.",
  body: ""
},
{
  id: "skvrny-bielej-kavy", title: "Škvrny farby bielej kávy", kde: "14_signalizacia#sec-14-6",
  match: ["škv[ŕr]n\\w* farby bielej kávy"],
  short: "Ohraničené svetlohnedé škvrny kože (café au lait); šesť a viac je jedným z kritérií neurofibromatózy typu 1.",
  body: "<p>Pri McCuneovom–Albrightovom syndróme mávajú okraj nepravidelný, pri neurofibromatóze hladký.</p>"
},
{
  id: "cierny-kasel", title: "Toxín čierneho kašľa", kde: "14_signalizacia#sec-14-4",
  match: ["toxín\\w* čierneho kašľa", "čiern\\w* kaš\\w*"],
  short: "Bakteriálny toxín, ktorý odpojí inhibičný G proteín od receptora, takže receptor nemôže adenylátcyklázu pribrzdiť.",
  body: ""
},
{
  id: "cholerovy-toxin", title: "Cholerový toxín", kde: "14_signalizacia#sec-14-4",
  match: ["cholerov\\w* toxín\\w*"],
  short: "Toxín, po ktorom G<sub>s</sub> nerozštiepi GTP: v bunke čreva stúpa cAMP a do lúmenu tečú Cl⁻ a voda.",
  body: ""
},
{
  id: "druhy-posol", title: "Druhý posol", kde: "14_signalizacia#sec-14-5",
  match: ["druh\\w* pos(?:ol|la|lom|lovia|lov|li|le)"],
  short: "Malá molekula alebo ión, ktorý po signále v cytosole náhle pribudne a správu roznesie.",
  body: "<p>cAMP, cGMP, IP₃, DAG a Ca²⁺.</p>"
},
{
  id: "zosilnenie-signalu", title: "Zosilnenie signálu", kde: "14_signalizacia#sec-14-5",
  match: ["zosilneni\\w* signálu"],
  short: "Jedna molekula signálu spustí prácu mnohých enzýmov a tie vyrobia veľa druhých poslov.",
  body: ""
},
{
  id: "fosfodiesteraza", title: "Fosfodiesteráza", kde: "14_signalizacia#sec-14-5",
  match: ["fosfodiesteráz\\w*(?: 5)?"],
  short: "Enzým, ktorý rozkladá cAMP alebo cGMP a ukončí ich správu.",
  body: "<p>Typ 5 rozkladá cGMP a brzdí ho sildenafil.</p>"
},
{
  id: "proteinkinaza-a", title: "Proteínkináza A", kde: "14_signalizacia#sec-14-5",
  match: ["proteínkináz\\w* A"],
  short: "Kináza, ktorú zapína cAMP: oddelí jej činnú časť, ktorá pripája fosfát na serín alebo treonín, mení enzýmy a v jadre zapne CREB.",
  body: ""
},
{
  id: "proteinkinaza-c", title: "Proteínkináza C", kde: "14_signalizacia#sec-14-5",
  match: ["proteínkináz\\w* C"],
  short: "Kináza, ktorú zapína DAG spolu s Ca²⁺; fosfát pripája na serín alebo treonín.",
  body: ""
},
{
  id: "ip3", title: "IP₃ – inozitoltrifosfát", kde: "14_signalizacia#sec-14-5",
  match: ["inozitoltrifosfát\\w*"], csMatch: ["IP₃"],
  short: "Druhý posol z lipidu PIP₂; v membráne ER otvorí vápnikový kanál.",
  body: ""
},
{
  id: "dag", title: "DAG – diacylglycerol", kde: "14_signalizacia#sec-14-5",
  match: ["diacylglycerol\\w*"], csMatch: ["DAG"],
  short: "Druhý posol z lipidu PIP₂; ostáva v membráne a zapne proteínkinázu C.",
  body: ""
},
{
  id: "kalmodulin", title: "Kalmodulín", kde: "14_signalizacia#sec-14-5",
  match: ["kalmodulín\\w*"],
  short: "Bielkovina, ktorá naviaže štyri Ca²⁺ a potom zapne ďalšie enzýmy, hlavne kinázy.",
  body: ""
},
{
  id: "creb", title: "CREB", kde: "14_signalizacia#sec-14-5",
  match: [], csMatch: ["CREB"],
  short: "Transkripčný faktor, ktorý po signále cAMP zapne skupinu génov.",
  body: ""
},
{
  id: "receptorova-tyrozinkinaza", title: "Receptorová tyrozínkináza", kde: "14_signalizacia#sec-14-6",
  match: ["receptorov\\w* tyrozínkináz\\w*", "tyrozínkináz\\w*"],
  short: "Povrchový receptor, ktorý vnútornou časťou pripája fosfát na tyrozín; patria sem receptory EGF a inzulínu.",
  body: "<p class=\"chain\">ligand → dvojica receptorov → fosfát na tyrozíne → bielkoviny s SH2 → dráhy Ras–MAPK a PI3K</p>"
},
{
  id: "autofosforylacia", title: "Autofosforylácia", kde: "14_signalizacia#sec-14-6",
  match: ["autofosforyláci\\w*"],
  short: "Receptory vo dvojici si navzájom pripoja fosfáty na tyrozín.",
  body: ""
},
{
  id: "sh2", title: "Doména SH2", kde: "14_signalizacia#sec-14-6",
  match: ["domén\\w* SH2"], csMatch: ["SH2"],
  short: "Časť bielkoviny, ktorá rozozná fosfát na tyrozíne a sadne naň.",
  body: ""
},
{
  id: "ras", title: "Ras", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["K?R(?:as|AS)"],
  short: "Malá GTPáza v dráhe rastu: s GTP zapne kinázu RAF, po štiepení GTP sa vypne.",
  body: "<ul><li><b>Zapne ho</b> — SOS, keď receptor dostal rastový faktor.</li><li><b>Vypína ho</b> — štiepenie GTP, ktoré urýchľuje neurofibromín.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Mutácia, po ktorej sa GTP neštiepi, je asi u 19 % pacientov s nádorom.</p>"
},
{
  id: "ras-mapk", title: "Dráha Ras–MAPK", kde: "14_signalizacia#sec-14-6",
  match: ["dráh\\w* Ras[–-]MAPK"], csMatch: ["Ras[–-]MAPK"],
  short: "Reťaz kináz RAF, MEK a ERK, ktorú zapína Ras; vedie k rastu a deleniu bunky.",
  body: "<p class=\"chain\">receptor → Grb2 a SOS → Ras → RAF → MEK → ERK → gény rastu</p>"
},
{
  id: "grb2-sos", title: "Grb2 a SOS", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["Grb2", "SOS(?= a tá na)", "(?<=Grb2 a )SOS", "(?<=Grb2–)SOS"],
  short: "Grb2 sadne na fosfát receptora a privedie SOS, ktorá na Ras vymení GDP za GTP.",
  body: ""
},
{
  id: "raf-mek-erk", title: "RAF, MEK a ERK", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["B?RAF", "MEK", "ERK"],
  short: "Tri kinázy v rade za Ras; posledná, ERK, prejde do jadra a pripojí fosfát na transkripčné faktory.",
  body: "<p>ERK utlmí aj kroky pred sebou, preto signál po čase klesne.</p>"
},
{
  id: "pi3k-akt", title: "Dráha PI3K–Akt", kde: "14_signalizacia#sec-14-6",
  match: ["dráh\\w* PI3K"], csMatch: ["PI3K(?:[–-]Akt)?"],
  short: "Dráha prežitia: PI3K vyrobí lipid PIP₃, naň sadne Akt a bráni bunke zahynúť.",
  body: "<p>Brzdí ju fosfatáza PTEN.</p>"
},
{
  id: "akt", title: "Akt (proteínkináza B)", kde: "14_signalizacia#sec-14-6",
  match: ["proteínkináz\\w* B"], csMatch: ["Akt"],
  short: "Kináza, ktorá podporuje prežitie bunky; zapína sa na lipide PIP₃, nie cez cAMP.",
  body: ""
},
{
  id: "pip3", title: "PIP₂ a PIP₃", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["PIP[₂₃]"],
  short: "Lipidy vnútornej strany membrány: z PIP₂ vznikajú IP₃ a DAG, alebo mu PI3K pridá fosfát a vznikne PIP₃.",
  body: ""
},
{
  id: "pten", title: "PTEN", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["PTEN"],
  short: "Fosfatáza, ktorá z PIP₃ odoberie fosfát a brzdí dráhu PI3K.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jej strata signál prežitia predĺži a podporí vznik nádoru.</p>"
},
{
  id: "neurofibromin", title: "Neurofibromín", kde: "14_signalizacia#sec-14-6",
  match: ["neurofibromín\\w*"],
  short: "Bielkovina génu <i>NF1</i>, ktorá urýchľuje štiepenie GTP na Ras, a tak ho vypína.",
  body: ""
},
{
  id: "neurofibromatoza-1", title: "Neurofibromatóza typu 1", kde: "14_signalizacia#sec-14-6",
  match: ["neurofibromatóz\\w*(?: typu 1)?"], csMatch: ["NF1"],
  short: "Autozómovo dominantná choroba z chybného génu <i>NF1</i>: chýba neurofibromín a Ras ostáva dlho zapnutý.",
  body: "<ul><li><b>Koža</b> — škvrny farby bielej kávy, pehy v podpazuší, neurofibrómy.</li><li><b>Pôvod</b> — asi polovica z novej mutácie.</li><li><b>Liečba</b> — inhibítor MEK pri neoperovateľných neurofibrómoch.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dieťa chorého ju zdedí s rizikom 50 %.</p>"
},
{
  id: "neurofibrom", title: "Neurofibróm", kde: "14_signalizacia#sec-14-6",
  match: ["neurofibróm\\w*"],
  short: "Nezhubný nádor z buniek obalu nervu, typický pri neurofibromatóze typu 1; plexiformný býva rozsiahly a nedá sa vždy odstrániť.",
  body: ""
},
{
  id: "selumetinib", title: "Selumetinib", kde: "14_signalizacia#sec-14-6",
  match: ["selumetinib\\w*"],
  short: "Inhibítor kinázy MEK; zmenšuje neoperovateľné plexiformné neurofibrómy.",
  body: ""
},
{
  id: "trastuzumab", title: "Trastuzumab", kde: "14_signalizacia#sec-14-6",
  match: ["trastuzumab\\w*"], csMatch: ["HER2"],
  short: "Protilátka proti receptoru HER2; liek pri karcinóme prsníka, ktorý ho má.",
  body: ""
},
{
  id: "vemurafenib", title: "Vemurafenib", kde: "14_signalizacia#sec-14-6",
  match: ["vemurafenib\\w*"],
  short: "Liek, ktorý blokuje kinázu BRAF so zmenou V600E pri melanóme.",
  body: ""
},
{
  id: "sotorasib", title: "Sotorasib", kde: "14_signalizacia#sec-14-6",
  match: ["sotorasib\\w*"],
  short: "Liek, ktorý blokuje KRAS so zmenou G12C pri karcinóme pľúc.",
  body: ""
},
{
  id: "jak-stat", title: "Kináza JAK a faktor STAT", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["JAK", "STAT"],
  short: "Receptor bez vlastného enzýmu si drží kinázu JAK; tá zapne STAT a ten v jadre gény.",
  body: ""
},
{
  id: "smad", title: "SMAD", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["SMAD", "TGF-β"],
  short: "Transkripčný faktor, na ktorý pripojí fosfát receptor TGF-β; potom prejde do jadra.",
  body: ""
},
{
  id: "anp", title: "ANP – predsieňový nátriuretický peptid", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["ANP"],
  short: "Peptid zo srdca, ktorého receptor sám vyrába cGMP; rozširuje cievy.",
  body: ""
},
{
  id: "cd45", title: "CD45", kde: "14_signalizacia#sec-14-6",
  match: [], csMatch: ["CD45"],
  short: "Receptor leukocytov, ktorý je fosfatázou: odoberá fosfát z tyrozínu a je potrebný na zapnutie lymfocytov.",
  body: ""
},
{
  id: "erytropoetin", title: "Erytropoetín", kde: "14_signalizacia#sec-14-6",
  match: ["erytropoetín\\w*"],
  short: "Signálna bielkovina, ktorej receptor pracuje cez kinázu JAK a faktor STAT.",
  body: ""
},
{
  id: "desenzibilizacia", title: "Desenzibilizácia receptora", kde: "14_signalizacia#sec-14-7",
  match: ["desenzibilizáci\\w*"],
  short: "Receptor pri dlhom signáli prestane odpovedať.",
  body: "<p class=\"chain\">GRK pripojí fosfát → β-arestín sadne na receptor → endocytóza → návrat alebo rozklad v lyzozóme</p>"
},
{
  id: "beta-arestin", title: "β-arestín", kde: "14_signalizacia#sec-14-7",
  match: ["β-arestín\\w*"],
  short: "Bielkovina, ktorá sadne na receptor s fosfátom a ukončí jeho signál.",
  body: ""
},
{
  id: "grk", title: "GRK", kde: "14_signalizacia#sec-14-7",
  match: [], csMatch: ["GRK"],
  short: "Kináza, ktorá na zapnutý receptor spojený s G proteínom pripojí fosfát a pripraví ho na utlmenie.",
  body: ""
},
{
  id: "gravesova-choroba", title: "Gravesova choroba", kde: "14_signalizacia#sec-14-7",
  match: ["Gravesov\\w* chor[oô]b\\w*"],
  short: "Autoimunitná choroba, pri ktorej protilátka zapína receptor TSH a štítna žľaza pracuje nadmerne.",
  body: ""
},
{
  id: "tsh", title: "TSH – tyreotropín", kde: "14_signalizacia#sec-14-7",
  match: ["tyreotropín\\w*"], csMatch: ["TSH"],
  short: "Hormón hypofýzy, ktorý cez svoj receptor riadi štítnu žľazu.",
  body: ""
}
);
