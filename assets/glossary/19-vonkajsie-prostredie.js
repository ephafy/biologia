/* Glosár — kap. 19 Vplyv vonkajšieho prostredia na bunku; fakty z pracovne/19_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "bunkovy-stres", title: "Bunkový stres", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["bunkov\\w* stres\\w*"],
  short: "Záťaž z okolia, ktorej sa bunka musí prispôsobiť, aby prežila.",
  body: "<p class=\"chain\">záťaž → prispôsobenie → vratné poškodenie → bod zlomu → smrť</p>"
},
{
  id: "stresove-bielkoviny", title: "Stresové bielkoviny", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["stresov\\w* (?:bielkov\\w*|proteín\\w*)"],
  short: "Bielkoviny, ktorých bunka pri záťaži vyrobí viac; chránia, rozoberajú alebo opravujú to, čo záťaž poškodila.",
  body: "<ul><li><b>Teplo</b> — Hsp.</li><li><b>Chlad</b> — CspA baktérie, CIRBP a RBM3 človeka.</li><li><b>Poškodená DNA</b> — bielkoviny SOS odpovede baktérie.</li></ul>"
},
{
  id: "stresova-odpoved", title: "Stresová odpoveď", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["stresov\\w* (?:odpove\\w*|reakci\\w*)"],
  short: "Zmena v činnosti génov, ktorou bunka na záťaž zareaguje; keď záťaž pominie, vypne sa.",
  body: ""
},
{
  id: "vratne-poskodenie", title: "Vratné poškodenie bunky", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["vratn\\w* poškoden\\w*"],
  short: "Zmena, z ktorej sa bunka zotaví, ak príčina zmizne včas.",
  body: ""
},
{
  id: "bod-zlomu", title: "Bod zlomu", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["bod\\w* zlomu"],
  short: "Hranica, za ktorou sa poškodená bunka už nevie opraviť a zahynie.",
  body: "<p>Na ceste k nej stúpa v cytosole Ca<sup>2+</sup> a preťaží mitochondrie.</p>"
},
{
  id: "ionizujuce-ziarenie", title: "Ionizujúce žiarenie", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["ionizujúc\\w* žiaren\\w*"],
  short: "Žiarenie s takou energiou, že z atómu vytrhne elektrón.",
  body: "<ul><li><b>Vlny</b> — röntgenové a gama žiarenie.</li><li><b>Častice</b> — alfa, beta, neutróny.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Najvážnejšou stopou je zlom oboch vlákien DNA.</p>"
},
{
  id: "pyrimidinovy-dimer", title: "Dimér pyrimidínov", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["dimér\\w* (?:pyrimidín|tymín)\\w*", "tymínov\\w* dimér\\w*"],
  short: "Dve susedné bázy T alebo C spojené kovalentnou väzbou po UV; kopírovanie aj prepis sa na nich zastavia.",
  body: ""
},
{
  id: "uv-ziarenie", title: "UVA, UVB a UVC", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["ultrafialov\\w*(?: \\(UV\\))? žiaren\\w*"], csMatch: ["UV[ABC]?"],
  short: "Tri pásma ultrafialového žiarenia podľa vlnovej dĺžky.",
  body: "<ul><li><b>UVA</b> (315–400 nm) — dôjde do zamše, pôsobí hlavne cez kyslík.</li><li><b>UVB</b> (280–315 nm) — pohltí ho pokožka, robí diméry pyrimidínov.</li><li><b>UVC</b> (100–280 nm) — slnečné zachytí atmosféra; lampa ním dezinfikuje vzduch.</li></ul>"
},
{
  id: "fotosenzibilizator", title: "Fotosenzibilizátor", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["fotosenzibiliz\\w*"],
  short: "Farbivo alebo liek, ktorý pohltí svetlo a jeho energiu odovzdá kyslíku.",
  body: "<p>Z tela porfyrín, z rastliny chlorofyl, z liekov doxycyklín, z laboratória akridínová oranž, eozín, erytrozín a fluoresceín.</p>"
},
{
  id: "singletovy-kyslik", title: "Singletový kyslík", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["singletov\\w* kyslík\\w*"],
  short: "Vybudená molekula kyslíka, ktorá hneď oxiduje lipidy membrán a bielkoviny.",
  body: ""
},
{
  id: "fotodynamicky-jav", title: "Fotodynamický jav", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["fotodynamick\\w* jav\\w*", "senzibilizovan\\w* fotooxidáci\\w*"],
  short: "Poškodenie bunky, na ktoré treba naraz farbivo, svetlo a kyslík.",
  body: "<p class=\"chain\">svetlo → vybudené farbivo → singletový kyslík → oxidovaná membrána</p>"
},
{
  id: "fotoreaktivacia", title: "Fotoreaktivácia", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["fotoreaktiváci\\w*"],
  short: "Oprava diméru pyrimidínov, pri ktorej enzým fotolyáza rozštiepi spoj energiou viditeľného svetla.",
  body: "<p>Má ju baktéria, kvasinka, rastlina aj niektoré živočíchy; placentálne cicavce vrátane človeka nie, tie dimér vystrihnú.</p>"
},
{
  id: "laser", title: "Laser", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["laser\\w*"],
  short: "Zdroj svetla jednej vlnovej dĺžky v úzkom zväzku. Tkanivo zohreje tam, kde jeho vlnovú dĺžku pohltí farbivo.",
  body: "<ul><li><b>Oko</b> — melanín pigmentového epitelu, zváranie sietnice pri diabetickej retinopatii.</li><li><b>Bunka</b> — mikrolúč prestrihne jediný chromozóm.</li></ul>"
},
{
  id: "melanin", title: "Melanín", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["melanín\\w*"],
  short: "Tmavé farbivo kože; v keratinocyte leží nad jadrom a chráni jeho DNA pred UV žiarením.",
  body: ""
},
{
  id: "porphyria-cutanea-tarda", title: "Porphyria cutanea tarda", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["porphyri\\w* cutane\\w* tard\\w*"],
  short: "Porucha výroby hemu, väčšinou nededičná: hromadí sa uroporfyrín a svetlo v koži vyvolá pľuzgiere.",
  body: "<ul><li><b>Príčina</b> — znížená činnosť enzýmu UROD; mutáciu v jeho géne má asi pätina chorých.</li><li><b>Spúšťače</b> — železo, alkohol, hepatitída C, estrogény.</li><li><b>Prejav</b> — krehká koža a pľuzgiere, hlavne na chrbte rúk, s oneskorením.</li><li><b>Liečba</b> — odbery krvi alebo hydroxychlorochín.</li></ul>"
},
{
  id: "urod", title: "UROD", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: [], csMatch: ["UROD"],
  short: "Enzým výroby hemu, uroporfyrinogéndekarboxyláza; keď slabne, hromadí sa uroporfyrín.",
  body: ""
},
{
  id: "porfyria", title: "Porfýria", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["porfýri\\w*"],
  short: "Porucha niektorého enzýmu na ceste k hemu; hromadí sa medziprodukt, ktorý enzým nespracuje.",
  body: "<ul><li><b>Porfyrín v koži</b> — pľuzgiere na svetle.</li><li><b>Skorý medziprodukt</b> — bolesť brucha a nervové príznaky.</li></ul>"
},
{
  id: "ferrochelataza", title: "Ferrochelatáza", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["ferrochelatáz\\w*"],
  short: "Posledný enzým cesty k hemu: v mitochondrii vloží do protoporfyrínu IX železo.",
  body: ""
},
{
  id: "vyroba-hemu", title: "Cesta k hemu", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["ces\\w* k hemu"],
  short: "Osem krokov od glycínu a sukcinyl-CoA k hemu.",
  body: "<ul><li><b>Mitochondria</b> — ALA-syntáza.</li><li><b>Cytosol</b> — ALA-dehydratáza, deamináza, kosyntáza, UROD.</li><li><b>Mitochondria</b> — koproporfyrinogénoxidáza, protoporfyrinogénoxidáza, ferrochelatáza.</li></ul>"
},
{
  id: "uroporfyrin", title: "Uroporfyrín", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["uroporfyrín\\w*"],
  short: "Porfyrín, ktorý sa hromadí pri nedostatočnom enzýme UROD; v koži funguje ako fotosenzibilizátor.",
  body: ""
},
{
  id: "aktinicka-keratoza", title: "Aktinická keratóza", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["aktinick\\w* keratóz\\w*"],
  short: "Ložisko nezvyčajných buniek v pokožke, ktorú poškodilo slnko; časť sa zmení na karcinóm.",
  body: ""
},
{
  id: "bazaliom", title: "Bazalióm", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["bazalióm\\w*"],
  short: "Nádor kože (bazocelulárny karcinóm), ku ktorému prispieva UV žiarenie.",
  body: ""
},
{
  id: "radiolyza", title: "Rádiolýza vody", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["rádiolýz\\w*"],
  short: "Rozpad molekuly vody po zásahu ionizujúcim žiarením; vznikne pri ňom hydroxylový radikál.",
  body: ""
},
{
  id: "hydroxylovy-radikal", title: "Hydroxylový radikál", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["hydroxylov\\w* radikál\\w*"], csMatch: ["OH•"],
  short: "OH s nespárovaným elektrónom; reaguje s prvou molekulou, na ktorú narazí, aj s DNA.",
  body: ""
},
{
  id: "sh-skupina", title: "SH-skupina (tiol)", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["SH-skupin\\w*", "tiol(?:u|y|ov|ová|ovej|ovú)?"],
  short: "Síra s vodíkom, ktorú nesie cysteín; radikálu odovzdá vodík a tým ho zneškodní.",
  body: ""
},
{
  id: "hustota-ionizacie", title: "Hustota ionizácie", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["hustot\\w* ionizáci\\w*"],
  short: "Koľko elektrónov vytrhne častica na krátkom úseku dráhy.",
  body: "<ul><li><b>Gama</b> — riedko, zlomy sú ďaleko od seba.</li><li><b>Alfa</b> — husto, zlomy v zhlukoch sa opravujú ťažko.</li></ul>"
},
{
  id: "oxidacny-stres", title: "Oxidačný stres", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["oxidačn\\w* stres\\w*"],
  short: "Stav, keď reaktívnych foriem kyslíka vzniká viac, než antioxidanty stihnú zneškodniť.",
  body: ""
},
{
  id: "gray", title: "Gray (Gy)", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["gray(?:e|ov|och|u)?"], csMatch: ["Gy"],
  short: "Jednotka pohltenej dávky žiarenia: 1 Gy = 1 J na 1 kg.",
  body: ""
},
{
  id: "sievert", title: "Sievert (Sv)", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["sievert\\w*"], csMatch: ["m?Sv"],
  short: "Jednotka, ktorá k pohltenej energii pridá druh žiarenia a citlivosť orgánov; vyjadruje riziko pre človeka.",
  body: ""
},
{
  id: "oxid-uholnaty", title: "Oxid uhoľnatý (CO)", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["oxid\\w* uhoľnat\\w*"],
  short: "Plyn z nedokonalého horenia; obsadí hemoglobín aj komplex IV, takže bunka nedostane kyslík ani ho nevyužije.",
  body: ""
},
{
  id: "toxin-zaskrtu", title: "Toxín záškrtu", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["toxín\\w* záškrtu"],
  short: "Jed baktérie <i>Corynebacterium diphtheriae</i>, ktorý vyradí elongačný faktor 2, a tým výrobu bielkovín.",
  body: "<p class=\"chain\">toxín → endocytóza → cytosol → ADP-ribóza na elongačnom faktore 2 → ribozóm stojí → bunka zahynie</p>"
},
{
  id: "xenobiotikum", title: "Xenobiotikum", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["xenobiotik\\w*"],
  short: "Látka, ktorú telo samo netvorí a ktorá do neho prišla zvonka: liek, jed, prísada v potrave.",
  body: ""
},
{
  id: "nespecificky-jed", title: "Nešpecifický a špecifický jed", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["nešpecifick\\w* jed\\w*", "špecifick\\w* jed\\w*"],
  short: "Nešpecifický zasiahne naraz mnohé bielkoviny, napríklad ortuť ich SH-skupiny. Špecifický obsadí jedno miesto a zastaví jeden dej.",
  body: ""
},
{
  id: "odpojovac", title: "Odpojovač (angl. uncoupler)", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["odpojovač\\w*"],
  short: "Látka, ktorá prenesie H<sup>+</sup> cez vnútornú membránu mitochondrie mimo ATP-syntázy, napríklad dinitrofenol. Dýchanie beží, ATP nevzniká.",
  body: ""
},
{
  id: "gramicidin-a", title: "Gramicidín A", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["gramicidín\\w*(?: A)?"],
  short: "Peptid baktérií, ktorý v membráne vytvorí kanál pre H<sup>+</sup>, Na<sup>+</sup> a K<sup>+</sup>; používa sa ako antibiotikum.",
  body: ""
},
{
  id: "ouabain", title: "Ouabaín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["ouabaín\\w*"],
  short: "Srdcový glykozid, ktorý zablokuje Na<sup>+</sup>/K<sup>+</sup>-ATPázu; v laboratóriu slúži na jej vypnutie.",
  body: ""
},
{
  id: "toyocamycin", title: "Toyocamycín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["toyocamycín\\w*"],
  short: "Napodobenina adenozínu: vstaví sa do predchodcu rRNA a ten nedozrie.",
  body: ""
},
{
  id: "fluoruracil", title: "5-fluóruracil", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["(?:5-)?fluóruracil\\w*"],
  short: "Falošný pyrimidín: brzdí tymidylátsyntázu, a tým výrobu tymidínu pre DNA, a vstavia sa z neho nukleotidy do RNA aj DNA.",
  body: ""
},
{
  id: "lyzofosfolipid", title: "Lyzofosfolipid", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["lyzofosfolipid\\w*"],
  short: "Fosfolipid bez jednej mastnej kyseliny; vzniká pôsobením fosfolipázy A<sub>2</sub> a rozpúšťa membránu ako saponát.",
  body: ""
},
{
  id: "elongacny-faktor-2", title: "Elongačný faktor 2", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["elongačn\\w* faktor\\w*(?: 2)?"],
  short: "Bielkovina eukaryotov, ktorá za GTP posunie ribozóm po mRNA na ďalší kodón.",
  body: ""
},
{
  id: "etopozid", title: "Etopozid", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["etopozid\\w*"],
  short: "Cytostatikum, ktoré zadrží topoizomerázu II na prestrihnutej DNA; ostane zlom oboch vlákien.",
  body: "<p>Po liečbe môže o niekoľko rokov vzniknúť leukémia.</p>"
},
{
  id: "rifampicin", title: "Rifampicín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["rifampic\\w*"],
  short: "Antibiotikum, ktoré zastaví RNA-polymerázu baktérie; lieči sa ním tuberkulóza.",
  body: ""
},
{
  id: "tiokyanat", title: "Tiokyanát", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["tiokyanát\\w*"],
  short: "Menej jedovatý produkt, na ktorý kyanid premení enzým rodanáza.",
  body: ""
},
{
  id: "nystatin", title: "Nystatín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["nystatín\\w*"],
  short: "Antimykotikum, ktoré sa usadí pri ergosterole v membráne huby a urobí v nej kanál.",
  body: "<p>Patrí k polyénom ako amfotericín B.</p>"
},
{
  id: "valinomycin", title: "Valinomycín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["valinomycín\\w*"],
  short: "Ionofór: pohyblivý nosič, ktorý cez membránu prenáša K<sup>+</sup>.",
  body: ""
},
{
  id: "fosfolipaza-a2", title: "Fosfolipáza A<sub>2</sub>", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["fosfolipáz\\w* A₂", "fosfolipáz\\w* A2"],
  short: "Enzým včelieho aj hadieho jedu, ktorý štiepi fosfolipidy membrány; po uštipnutí môže spôsobiť hemolýzu.",
  body: ""
},
{
  id: "etionin", title: "Etionín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["etionín\\w*"],
  short: "Falošný metionín: v pečeni potkana minie ATP, a tým zníži tvorbu bielkovín.",
  body: "<p>Bráni aj dozretiu RNA ribozómu.</p>"
},
{
  id: "lomofungin", title: "Lomofungín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["lomofungín\\w*"],
  short: "Antibiotikum, ktoré sa naviaže na RNA-polymerázu baktérie aj kvasinky a zastaví prepis.",
  body: ""
},
{
  id: "cykloheximid", title: "Cykloheximid", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["cykloheximid\\w*"],
  short: "Zastaví ribozómy v cytosole eukaryotov tak, že zablokuje ich posun po mRNA; baktériám a mitochondriám neškodí.",
  body: ""
},
{
  id: "puromycin", title: "Puromycín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["puromycín\\w*"],
  short: "Falošná tRNA s aminokyselinou: ribozóm ju pripojí na reťazec a ten sa skončí predčasne.",
  body: ""
},
{
  id: "merkaptopurin", title: "6-merkaptopurín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["(?:6-)?merkaptopurín\\w*"],
  short: "Falošný purín: brzdí výrobu purínov a jeho nukleotidy sa vstavia do DNA.",
  body: "<p>Používa sa pri udržiavacej liečbe akútnej lymfoblastovej leukémie.</p>"
},
{
  id: "vinblastin", title: "Vinblastín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["vinblastín\\w*"],
  short: "Cytostatikum príbuzné vinkristínu; viaže tubulín a bunka sa zastaví v metafáze.",
  body: ""
},
{
  id: "azaserin", title: "Azaserín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["azaserín\\w*"],
  short: "Látka, ktorá súperí s glutamínom, a tým brzdí novú výrobu purínov.",
  body: "<p>Výrobu pyrimidínov nebrzdí.</p>"
},
{
  id: "mitomycin-c", title: "Mitomycín C", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["mitomycín\\w*(?: C)?"],
  short: "Zošije obe vlákna DNA, takže sa nedajú rozpojiť a kopírovanie stojí.",
  body: ""
},
{
  id: "alfa-amanitin", title: "α-amanitín", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["α-amanitín\\w*", "amatoxín\\w*"],
  short: "Jed muchotrávky zelenej, ktorý zastaví RNA-polymerázu II, a tým výrobu mRNA.",
  body: ""
},
{
  id: "otrava-muchotravkou", title: "Otrava muchotrávkou zelenou", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["otrav\\w* muchotrávk\\w*(?: zelen\\w*)?", "muchotrávk\\w* zelen\\w*"],
  short: "Otrava α-amanitínom, pri ktorej odumiera hlavne pečeň.",
  body: "<p class=\"chain\">α-amanitín → OATP1B3 → pečeňová bunka → RNA-polymeráza II stojí → chýbajú bielkoviny → pečeň odumiera</p><ul><li><b>Liečba</b> — podpora a aktívne uhlie.</li><li><b>Zlyhanie pečene</b> — transplantácia.</li></ul>"
},
{
  id: "oatp1b3", title: "OATP1B3", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: [], csMatch: ["OATP1B3"],
  short: "Prenášač v membráne pečeňovej bunky; nosí dnu aj α-amanitín.",
  body: ""
},
{
  id: "cytochalazin-b", title: "Cytochalazín B", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["cytochalazín\\w*(?: B)?"],
  short: "Bráni skladaniu aktínu, preto sa bunka po mitóze nerozdelí a ostane dvojjadrová.",
  body: ""
},
{
  id: "cytostaticka-cytocidna", title: "Cytostatický a cytocídny účinok", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["cytostatick\\w*", "cytocídn\\w*"],
  short: "Cytostatický: bunka prežije, ale prestane sa deliť. Cytocídny: bunka zahynie.",
  body: ""
},
{
  id: "mitoklasticka", title: "Mitoklastická látka", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["mitoklastick\\w*"],
  short: "Účinok, pri ktorom sa delenie zastaví, lebo sa pokazí deliace vretienko; tak pôsobí napríklad kolchicín alebo paklitaxel.",
  body: ""
},
{
  id: "genotoxicka", title: "Genotoxický účinok", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["genotoxick\\w*", "genotoxín\\w*"],
  short: "Bunka prežije s poškodenou DNA a pri delení ju odovzdá ďalej.",
  body: ""
},
{
  id: "kancerogenny", title: "Kancerogénny (karcinogénny) účinok", kde: "19_vonkajsie_prostredie#sec-19-1",
  match: ["kancerogén\\w*", "karcinogénn\\w*"],
  short: "Zmena, ktorú bunka odovzdá potomstvu, z neho urobí nádor.",
  body: "<p>Príklady: aflatoxín (karcinóm pečene), etopozid (leukémia po liečbe).</p>"
},
{
  id: "mikrojadrovy-test", title: "Mikrojadrový test", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["mikrojadrov\\w* test\\w*"],
  short: "Skúška poškodenia chromozómov: rátajú sa mikrojadrá v dvojjadrových bunkách.",
  body: "<p class=\"chain\">lymfocyty v kultúre → mitóza s cytochalazínom B → dvojjadrové bunky → počet mikrojadier</p><p class=\"why\"><b>Prečo to je dôležité.</b> Dve jadrá dokazujú, že sa jadro po pridaní látky rozdelilo, no cytoplazma nie.</p>"
},
{
  id: "aflatoxin", title: "Aflatoxín B<sub>1</sub>", kde: "19_vonkajsie_prostredie#sec-19-3",
  match: ["aflatoxín\\w*"],
  short: "Jed plesne, z ktorého pečeň urobí epoxid; ten sa naviaže na guanín DNA a mutácia vedie ku karcinómu pečene.",
  body: "<p class=\"chain\">aflatoxín → cytochróm P450 → epoxid → guanín DNA → mutácia <i>TP53</i> → karcinóm pečene</p>"
},
{
  id: "tepelna-davka", title: "Tepelná dávka", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["tepeln\\w* dávk\\w*"],
  short: "Miera, ktorá spája teplotu a čas; vyjadruje sa ako minúty pri 43 °C.",
  body: ""
},
{
  id: "upal", title: "Úpal", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["úpal(?:u|om|e)?"],
  short: "Prehriatie tela spravidla nad 40 °C s poruchou mozgu.",
  body: "<p>Mozog sa prejaví zmätenosťou, kŕčmi alebo neistou chôdzou.</p>"
},
{
  id: "hypertermia", title: "Hypertermia (liečebná)", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["hyperterm\\w*"],
  short: "Zahriatie nádoru na 40–43 °C, ktoré zhorší opravu DNA a zlepší okysličenie; dopĺňa ožiarenie.",
  body: ""
},
{
  id: "kryobiologia", title: "Kryobiológia", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["kryobiológi\\w*"],
  short: "Odbor, ktorý skúma, čo robí s bunkou chlad a mráz a ako ju zmraziť a rozmraziť bez poškodenia.",
  body: ""
},
{
  id: "kryoprotektiv", title: "Kryoprotektív", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["kryoprotektív\\w*"], csMatch: ["DMSO"],
  short: "Látka, ktorá pri mrazení brzdí rast kryštálov ľadu a chráni bunku pred zahusteným roztokom, napríklad glycerol alebo DMSO.",
  body: ""
},
{
  id: "vitrifikacia", title: "Vitrifikácia", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["vitrifik\\w*"],
  short: "Voda pri nej stuhne ako sklo, bez kryštálov ľadu; používa sa na uchovanie oocytov.",
  body: ""
},
{
  id: "lyofilizacia", title: "Lyofilizácia", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["lyofiliz\\w*"],
  short: "Vysušenie zmrazenej vzorky.",
  body: ""
},
{
  id: "tekute-helium", title: "Tekuté hélium", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["tekut\\w* (?:<b>)?héli\\w*", "héli(?:um|a|u|om)"],
  short: "Kvapalina s teplotou −269 °C; prežitie po zmrazení na túto teplotu ukázal pokus s embryami myší.",
  body: ""
},
{
  id: "biokineticke-rozpatie", title: "Biokinetické rozpätie", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["biokinetick\\w* rozpät\\w*"],
  short: "Rozsah teplôt, pri ktorých bunka žije.",
  body: "<p>Krajné hodnoty života: −25 °C (baktérie v morskom ľade) a 122 °C (archeón <i>Methanopyrus kandleri</i>).</p>"
},
{
  id: "spora", title: "Spóra (endospóra) baktérie", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["(?:endo)?spór(?:a|y|u|e|ou|ach|ami)?"],
  short: "Spiace štádium baktérie takmer bez vody, ktoré vydrží aj vysokú teplotu.",
  body: ""
},
{
  id: "cysta-prvoka", title: "Cysta prvoka", kde: "19_vonkajsie_prostredie#sec-19-4",
  match: ["cyst(?:a|y|u|e|ou|ách)"],
  short: "Odolné štádium prvoka s pevnou stenou; vytvorí ho v nepriaznivých podmienkach.",
  body: ""
},
{
  id: "hsp90", title: "Hsp90", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["Hsp90"],
  short: "Chaperón, ktorý v pokojnej bunke s ďalšími chaperónmi drží faktor HSF1, a tak bráni zapnutiu génov Hsp.",
  body: ""
},
{
  id: "termotolerancia", title: "Termotolerancia", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["termotoleranci\\w*"],
  short: "Bunka po miernom zahriatí znesie ďalší tepelný šok ľahšie, lebo má v zásobe chaperóny.",
  body: ""
},
{
  id: "male-hsp", title: "Malé Hsp", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["mal\\w* Hsp"],
  short: "Chaperóny s doménou príbuznou α-kryštalínu šošovky; bránia zhlukom aj bez ATP.",
  body: ""
},
{
  id: "hsp100", title: "Hsp100", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["Hsp100"],
  short: "Chaperón baktérií, húb a rastlín, ktorý rozoberá hotové zhluky; človek ho nemá.",
  body: ""
},
{
  id: "cspa", title: "CspA", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: [], csMatch: ["CspA"],
  short: "Bielkovina chladového šoku baktérie <i>Escherichia coli</i>; rozpletá RNA, ktorá sa v chlade zle zložila.",
  body: ""
},
{
  id: "cirbp-rbm3", title: "CIRBP a RBM3", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: [], csMatch: ["CIRBP", "RBM3"],
  short: "Ľudské bielkoviny viažuce RNA, ktorých pri miernom podchladení pribudne.",
  body: ""
},
{
  id: "osmolyt", title: "Osmolyt", kde: "19_vonkajsie_prostredie#sec-19-5",
  match: ["osmolyt\\w*"],
  short: "Malá molekula, nie bielkovina, ktorú si bunka nahromadí, aby v slanom okolí nestratila vodu.",
  body: "<ul><li><b>Kvasinka</b> — glycerol.</li><li><b>Dreň obličky</b> — sorbitol.</li></ul>"
},
{
  id: "radiosenzitivita", title: "Rádiosenzitivita", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["rádiosenzitiv\\w*"],
  short: "Citlivosť bunky na ionizujúce žiarenie.",
  body: "<ul><li><b>Delia sa, citlivé</b> — kostná dreň, črevo, koža, spermatogónie, zárodok.</li><li><b>Stoja v G0, odolné</b> — mozog a sval dospelého, pokojové bunky nádoru.</li><li><b>Výnimka</b> — lymfocyt a oocyt sa nedelia, a predsa sú citlivé, lebo hneď spustia apoptózu.</li><li><b>V cykle</b> — najcitlivejšie sú G2 a mitóza.</li></ul>"
},
{
  id: "mitoticka-katastrofa", title: "Mitotická katastrofa", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["mitotick\\w* katastrof\\w*"],
  short: "Smrť bunky, ktorá vstúpi do mitózy s poškodenou DNA a nedokončí ju.",
  body: ""
},
{
  id: "bergonie-tribondeau", title: "Pravidlo Bergoniého a Tribondeaua", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["Bergoni\\w* a Tribondeau\\w*"],
  short: "Pravidlo z roku 1906: čím viac sa bunka delí, tým je na žiarenie citlivejšia. Platí len približne.",
  body: ""
},
{
  id: "kyslikovy-efekt", title: "Kyslíkový efekt", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["kyslíkov\\w* efekt\\w*"],
  short: "Okysličená bunka zahynie po dávke 2,5- až 3-krát menšej než bunka bez kyslíka.",
  body: "<p class=\"chain\">radikál v DNA + kyslík → trvalé poškodenie → zlom</p>"
},
{
  id: "radioprotektiv", title: "Rádioprotektív", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["rádioprotektív\\w*"],
  short: "Látka, ktorá zmierni účinok žiarenia na zdravé tkanivo, napríklad amifostín.",
  body: ""
},
{
  id: "amifostin", title: "Amifostín", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["amifostín\\w*"],
  short: "Liek so SH-skupinou; pri ožarovaní hlavy a krku zmierni suchosť v ústach.",
  body: ""
},
{
  id: "frakcionacia", title: "Frakcionácia", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["frakcionáci\\w*"],
  short: "Rozdelenie dávky žiarenia na malé časti s prestávkami, bežne po 1,8–2 Gy.",
  body: "<ul><li><b>Zdravé bunky</b> — medzi dávkami DNA opravia.</li><li><b>Nádor</b> — bunky bez kyslíka sa okysličia a odolné prejdú do citlivej fázy.</li></ul>"
},
{
  id: "ucinok-s-prahom", title: "Účinok s prahom a bez prahu", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["účin\\w* (?:<b>)?s prahom", "účin\\w* (?:<b>)?bez prahu", "deterministick\\w*", "stochastick\\w*"],
  short: "S prahom (deterministický): nastane až od istej dávky a potom silnie. Bez prahu (stochastický): s dávkou rastie len pravdepodobnosť.",
  body: "<ul><li><b>S prahom</b> — popálenina, sivý zákal, neplodnosť.</li><li><b>Bez prahu</b> — nádor.</li></ul>"
},
{
  id: "akutna-choroba-z-oziarenia", title: "Akútna choroba z ožiarenia", kde: "19_vonkajsie_prostredie#sec-19-6",
  match: ["akútn\\w* chorob\\w* z ožiaren\\w*"],
  short: "Zlyhanie orgánov po veľkej dávke na celé telo; poradie určuje dávka.",
  body: "<ul><li><b>Od ≈ 1 Gy</b> — krvotvorba.</li><li><b>Od ≈ 8 Gy</b> — črevo.</li><li><b>Nad 30 Gy</b> — mozog.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Čím rýchlejšie klesajú lymfocyty, tým bola dávka väčšia.</p>"
},
{
  id: "akutne-kozne-porfyrie", title: "Akútne a kožné porfýrie", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["akútn\\w* porfýri\\w*", "kožn\\w* porfýri\\w*"],
  short: "Dve skupiny porfýrií podľa toho, čo sa hromadí a kde to škodí.",
  body: "<ul><li><b>Akútne</b> — prekurzory ALA a PBG; záchvaty bolesti brucha a nervové príznaky, spúšťajú ich lieky, hladovanie, alkohol.</li><li><b>Kožné</b> — porfyríny; svetlo ich v koži vybudí a vzniknú pľuzgiere.</li></ul>"
},
{
  id: "aip", title: "Akútna intermitentná porfýria", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["akútn\\w* intermitentn\\w* porfýri\\w*"], csMatch: ["HMBS"],
  short: "Najčastejšia akútna porfýria: jedna chybná kópia génu HMBS (porfobilinogéndeamináza), dedičnosť AD s nízkou penetranciou (ochorie 0,5–1 % nositeľov).",
  body: "<p class=\"chain\">liek indukujúci cytochróm P450, alkohol, hladovanie → ALA-syntáza v pečeni ↑ → polovičná deamináza nestačí → <b>ALA a PBG ↑ → záchvat</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Záchvat lieči hemín, opakované záchvaty givosiran; dôkaz je veľa PBG v moči počas záchvatu.</p>"
},
{
  id: "ala", title: "Kyselina δ-aminolevulová (ALA)", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["kyselin\\w* δ-aminolevulov\\w*"], csMatch: ["ALA"],
  short: "Prvý medziprodukt cesty k hemu; tvorí ju ALA-syntáza z glycínu a sukcinyl-CoA. Pri akútnych porfýriách sa hromadí.",
  body: ""
},
{
  id: "porfobilinogen", title: "Porfobilinogén (PBG)", kde: "19_vonkajsie_prostredie#sec-19-2",
  match: ["porfobilinogén(?!deamin)\\w*"], csMatch: ["PBG"],
  short: "Medziprodukt cesty k hemu, ktorý ďalej spracuje porfobilinogéndeamináza; pri akútnom záchvate porfýrie je ho v moči veľa.",
  body: ""
}
);
