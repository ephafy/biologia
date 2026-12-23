/* Glosár — kap. 54 Génová terapia a GM v medicíne; fakty z pracovne/54_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "genova-terapia", title: "Génová terapia", kde: "54_genova_terapia#sec-54-1",
  match: ["génov\\w* terapi\\w*"],
  short: "Liečba, pri ktorej sa do buniek pacienta vnesie funkčný gén alebo sa jeho gén či prepis upraví, umlčí alebo opraví.",
  body: "<p class=\"chain\">chyba génu → vnesená kópia, umlčaná mRNA alebo opravená DNA → bunka sama tvorí, čo chýba</p><p class=\"why\"><b>Prečo to je dôležité.</b> Dnes zahŕňa aj RNA lieky a editáciu genómu; menia sa len somatické bunky, zmenu deti nezdedia.</p>"
},
{
  id: "transfekcia", title: "Transfekcia a transdukcia", kde: "54_genova_terapia#sec-54-3",
  match: ["transfekc\\w*"],
  short: "Vnesenie nukleovej kyseliny do bunky: transdukcia ho robí vírusom, transfekcia nevírusovým nosičom.",
  body: "<ul><li><b>Transdukcia</b> — vírusový vektor.</li><li><b>Transfekcia</b> — plazmid, lipidová nanočastica, elektroporácia či génové delo.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Určuje, ako účinne a ako dlho gén v bunke pracuje.</p>"
},
{
  id: "integrujuci-vektor", title: "Integrujúci a neintegrujúci vektor", kde: "54_genova_terapia#sec-54-3",
  match: ["integrujúc\\w* vektor\\w*", "neintegrujúc\\w*"],
  short: "Vektor sa delí podľa toho, či vloží gén do chromozómu: integrujúci ho odovzdá dcérskym bunkám, neintegrujúci ho nechá ako episóm.",
  body: "<ul><li><b>Integrujúci</b> (retro-, lentivírus) — trvalý účinok, riziko vloženia pri onkogéne.</li><li><b>Neintegrujúci</b> (AAV, adenovírus, HSV-1) — gén sa pri delení riedi, v nedeliacich sa bunkách vydrží.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Krvotvorné bunky, ktoré sa delia celý život, vyžadujú integrujúci vektor; neuróny stačí AAV.</p>"
},
{
  id: "episom", title: "Episóm", kde: "54_genova_terapia#sub-54-3-2",
  match: ["episóm\\w*"],
  short: "Kruhová DNA v jadre, ktorá nie je vložená do chromozómu; pri delení bunky sa nekopíruje, a preto sa v deliacich sa bunkách postupne stráca.",
  body: ""
},
{
  id: "lentivektor", title: "Lentivírusový vektor", kde: "54_genova_terapia#sub-54-3-1",
  match: ["lentivír\\w*", "lentivektor\\w*"],
  short: "Vektor odvodený od HIV, ktorý vloží gén do chromozómu aj v nedeliacich sa kmeňových bunkách; je menej genotoxický než γ-retrovírusový.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto nahradil γ-retrovírusové vektory pri úprave krvotvorných buniek a T-lymfocytov.</p>"
},
{
  id: "aav", title: "AAV (adeno-asociovaný vírus)", kde: "54_genova_terapia#sub-54-3-2",
  match: [], csMatch: ["AAV\\d*"],
  short: "Neobalený vírus s jednovláknovou DNA, ktorý nevyvoláva žiadnu známu chorobu; ako vektor ostáva v jadre ako episóm.",
  body: "<ul><li><b>Kapacita</b> — asi 4,7 kb.</li><li><b>Sérotyp</b> kapsidy — určuje tropizmus: AAV9 mozog, AAV5 pečeň, AAV2 sietnica.</li><li><b>Protilátky</b> — podľa sérotypu a populácie ich má asi 30–70 % dospelých, liečba je jednorazová.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Najčastejší nežiaduci účinok je poškodenie pečene.</p>"
},
{
  id: "serotyp-aav", title: "Sérotyp AAV", kde: "54_genova_terapia#sub-54-3-2",
  match: ["sérotyp\\w*"],
  short: "Variant kapsidy AAV; kapsida určuje, do ktorých buniek vektor vstúpi.",
  body: ""
},
{
  id: "adenovirusovy-vektor", title: "Adenovírusový vektor", kde: "54_genova_terapia#sub-54-3-2",
  match: ["adenovír\\w*"],
  short: "Vektor z adenovírusu s dvojvláknovou DNA; gén vnesie do mnohých typov buniek, no nezačlení ho a silno dráždi imunitu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Imunitná odpoveď spôsobila smrť účastníka štúdie roku 1999; dnes slúži najmä vo vakcínach.</p>"
},
{
  id: "ex-vivo", title: "Ex vivo (nepriamy prenos)", kde: "54_genova_terapia#sub-54-4-1",
  match: ["ex vivo"],
  short: "Postup, pri ktorom sa bunky odoberú, upravia v kultúre a vrátia pacientovi; in vitro je len krok v kultúre, nie celý postup.",
  body: "<p class=\"chain\">odber CD34+ buniek → úprava vektorom či editáciou → myeloablatívna chemoterapia → infúzia</p><p class=\"why\"><b>Prečo to je dôležité.</b> Hodí sa na bunky, ktoré sa dajú odobrať a vrátiť: krvotvorné bunky a lymfocyty.</p>"
},
{
  id: "in-vivo-priamy-prenos", title: "In vivo (priamy prenos)", kde: "54_genova_terapia#sub-54-4-2",
  match: ["priam\\w* prenos\\w*"],
  short: "Vektor sa podá priamo do orgánu alebo do žily a upraví bunky v tele pacienta; hodí sa na oko, pečeň, nervy a sval.",
  body: ""
},
{
  id: "myeloablativna-kondicionacia", title: "Myeloablatívna kondicionácia", kde: "54_genova_terapia#sub-54-4-1",
  match: ["myeloablatívn\\w*"],
  short: "Vysokodávková chemoterapia, ktorá zničí dreň pacienta, aby upravené krvotvorné bunky mali miesto.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Génová terapia krvotvorných buniek darcu nepotrebuje, chemoterapiu však nevynechá.</p>"
},
{
  id: "cd34", title: "CD34+ bunky", kde: "54_genova_terapia#sub-54-4-1",
  match: ["CD34\\+?"], csMatch: ["CD34"],
  short: "Krvotvorné kmeňové a progenitorové bunky označené povrchovou bielkovinou CD34; odoberajú sa z drene alebo krvi a upravujú sa ex vivo.",
  body: ""
},
{
  id: "ada-scid", title: "ADA-SCID", kde: "54_genova_terapia#sub-54-4-1",
  match: [], csMatch: ["ADA-SCID"],
  short: "Ťažká kombinovaná imunodeficiencia z deficitu adenozíndeaminázy; prvá choroba, ktorú sa roku 1990 pokúsili liečiť génovou terapiou.",
  body: ""
},
{
  id: "strimvelis", title: "Strimvelis", kde: "54_genova_terapia#sub-54-4-1",
  match: ["Strimvelis"], csMatch: ["Strimvelis"],
  short: "Génová terapia ADA-SCID v EÚ od 2016: vlastné CD34+ bunky pacienta s génom ADA vneseným retrovírusovým vektorom.",
  body: ""
},
{
  id: "mld", title: "Metachromatická leukodystrofia", kde: "54_genova_terapia#sub-54-4-1",
  match: ["metachromatick\\w* leukodystrofi\\w*"], csMatch: ["ARSA", "Libmeldy"],
  short: "Dedičná porucha, ktorú lieči Libmeldy (EÚ 2020): vlastné CD34+ bunky s génom ARSA; účinkuje, ak sa podá pred príznakmi.",
  body: ""
},
{
  id: "zynteglo-lyfgenia", title: "Zynteglo a Lyfgenia", kde: "54_genova_terapia#sub-54-4-1",
  match: ["Zynteglo", "Lyfgenia"], csMatch: ["Zynteglo", "Lyfgenia"],
  short: "Lentivírusové génové terapie, ktoré dopĺňajú gén β-globínu pri β-talasémii (Zynteglo) a kosáčikovej chorobe (Lyfgenia); nie sú to editácia ani CRISPR.",
  body: ""
},
{
  id: "casgevy", title: "Casgevy", kde: "54_genova_terapia#sub-54-4-1",
  match: ["Casgevy"], csMatch: ["Casgevy"],
  short: "Prvý schválený liek s CRISPR/Cas9: ex vivo rozstrihne erytroidný zosilňovač génu BCL11A, a tak sa znova tvorí fetálny hemoglobín.",
  body: ""
},
{
  id: "leberova-amauroza", title: "Leberova vrodená amauróza", kde: "54_genova_terapia#sub-54-4-2",
  match: ["Leberov\\w* vrodená amauróza", "Leberov\\w* vrodenej amauróz\\w*"], csMatch: ["Leberov\\w*"],
  short: "Najťažší fenotyp autozómovo recesívnej degenerácie sietnice pri mutácii génu RPE65; lieči ju Luxturna.",
  body: ""
},
{
  id: "luxturna", title: "Luxturna", kde: "54_genova_terapia#sub-54-4-2",
  match: ["Luxturna"], csMatch: ["Luxturna", "RPE65"],
  short: "AAV s génom RPE65 podaný pod sietnicu pri autozómovo recesívnej degenerácii sietnice; pomôže len kým v sietnici ostali živé bunky.",
  body: ""
},
{
  id: "zolgensma", title: "Zolgensma", kde: "54_genova_terapia#sub-54-4-2",
  match: ["Zolgensma"], csMatch: ["Zolgensma", "SMN1"],
  short: "AAV9 s génom SMN1 podaný raz do žily pri spinálnej svalovej atrofii; najviac pomôže pred 6. mesiacom, stratené neuróny nevráti.",
  body: ""
},
{
  id: "elevidys", title: "Elevidys", kde: "54_genova_terapia#sub-54-4-2",
  match: ["Elevidys"], csMatch: ["Elevidys"],
  short: "AAV s génom skráteného mikrodystrofínu pri Duchennovej dystrofii; kapacita AAV nestačí na celý gén DMD.",
  body: ""
},
{
  id: "roctavian-hemgenix", title: "Roctavian a Hemgenix", kde: "54_genova_terapia#sub-54-4-2",
  match: ["Roctavian", "Hemgenix"], csMatch: ["Roctavian", "Hemgenix"],
  short: "AAV5 s génom faktora VIII (Roctavian, hemofília A) či faktora IX (Hemgenix, hemofília B); hepatocyty ho po jednej infúzii tvoria roky.",
  body: ""
},
{
  id: "givosiran", title: "Givosiran", kde: "54_genova_terapia#sec-54-5",
  match: ["Givosiran"], csMatch: ["Givosiran"],
  short: "siRNA s ligandom GalNAc, ktorá v hepatocyte umlčí gén ALAS1 a zníži kyselinu aminolevulovú a porfobilinogén pri akútnej hepatálnej porfýrii.",
  body: ""
},
{
  id: "galnac", title: "GalNAc", kde: "54_genova_terapia#sub-54-3-3",
  match: [], csMatch: ["GalNAc"],
  short: "N-acetylgalaktozamín, aminocukor, ktorým sa RNA liek naviaže na receptor hepatocytu a receptorovou endocytózou vstúpi do hepatocytu.",
  body: ""
},
{
  id: "hattr", title: "hATTR", kde: "54_genova_terapia#sec-54-5",
  match: [], csMatch: ["hATTR"],
  short: "Dedičná transtyretínová amyloidóza s polyneuropatiou; patisiran utlmí tvorbu transtyretínu v pečeni.",
  body: ""
},
{
  id: "risdiplam", title: "Risdiplam", kde: "54_genova_terapia#sec-54-5",
  match: ["risdiplam\\w*"],
  short: "Malá molekula (nie nukleová kyselina), ktorá mení zostrih mRNA génu SMN2, takže pribudne funkčnej bielkoviny SMN; nie je to génová terapia.",
  body: ""
},
{
  id: "vakcina-rekombinantna", title: "Rekombinantná podjednotková vakcína", kde: "54_genova_terapia#sec-54-6",
  match: ["rekombinantn\\w* podjednotkov\\w*", "rekombinantn\\w* vakcín\\w*"],
  short: "Vakcína z antigénu vyrobeného v upravenej výrobnej bunke; vakcína obsahuje len vyčistenú bielkovinu, upravená je kvasinka.",
  body: "<p class=\"chain\">gén antigénu → kvasinka → vyčistená bielkovina → vakcína</p><p class=\"why\"><b>Prečo to je dôležité.</b> Príklady: HBsAg z kvasinky, VLP z bielkoviny L1.</p>"
},
{
  id: "hbsag", title: "HBsAg", kde: "54_genova_terapia#sec-54-6",
  match: [], csMatch: ["HBsAg"],
  short: "Povrchový antigén vírusu hepatitídy B, ktorý sa vyrába v kvasinke a tvorí rekombinantnú vakcínu.",
  body: ""
},
{
  id: "vektorova-vakcina", title: "Vektorová vakcína", kde: "54_genova_terapia#sec-54-6",
  match: ["vektorov\\w* vakcín\\w*", "ChAdOx1", "Ad26"], csMatch: ["ChAdOx1", "Ad26"],
  short: "Vakcína, v ktorej nemnožiaci sa vírus nesie gén antigénu; bunka očkovaného antigén vyrobí a ukáže imunite.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príklady: šimpanzí adenovírus ChAdOx1 a ľudský Ad26 proti COVID-19; výnimkou je množiaci sa Ervebo.</p>"
},
{
  id: "mrna-vakcina", title: "mRNA vakcína", kde: "54_genova_terapia#sec-54-6",
  match: ["mRNA vakcín\\w*"],
  short: "Vakcína s mRNA kódujúcou antigén v lipidovej nanočastici; bunka očkovaného antigén prechodne vyrobí a mRNA sa rozloží.",
  body: "<ul><li><b>Prekážka</b> — mRNA pripravená in vitro dráždila dendritické bunky k zápalu.</li><li><b>Riešenie</b> — upravené bázy (N1-metylpseudouridín) zápal takmer odstránia; Nobelova cena 2023.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Do genómu sa nevloží.</p>"
},
{
  id: "dna-vakcina", title: "DNA vakcína", kde: "54_genova_terapia#sec-54-6",
  match: ["DNA vakcín\\w*"],
  short: "Vakcína, ktorá nesie gén antigénu na plazmide, vpraví sa do svalu, napríklad elektroporáciou; dvojvláknová DNA sama pôsobí ako adjuvans.",
  body: ""
},
{
  id: "adjuvans", title: "Adjuvans", kde: "54_genova_terapia#sec-54-6",
  match: ["adjuvans\\w*"],
  short: "Látka, ktorá zosilní imunitnú odpoveď na antigén vo vakcíne.",
  body: ""
},
{
  id: "onkoliticky-virus", title: "Onkolytický vírus", kde: "54_genova_terapia#sub-54-7-1",
  match: ["onkolytick\\w* vír\\w*"],
  short: "Vírus, ktorý sa selektívne množí v nádorových bunkách a zabíja ich; môže byť prirodzený (NDV) alebo geneticky upravený.",
  body: "<p class=\"chain\">vírus nakazí nádorovú bunku → namnoží sa → lýza → nové virióny a antigény → imunita</p><p class=\"why\"><b>Prečo to je dôležité.</b> Bod zvratu je zdravá bunka: upravený vírus sa v nej nemnoží, kruh sa zastaví.</p>"
},
{
  id: "t-vec", title: "T-VEC", kde: "54_genova_terapia#sub-54-7-1",
  match: ["talimogén\\w*"], csMatch: ["T-VEC"],
  short: "Talimogén laherparepvek: HSV-1 bez génov ICP34.5 a ICP47 s vloženým génom GM-CSF; vstrekuje sa do ložísk melanómu a FDA ho schválila 2015 ako prvý onkolytický vírus.",
  body: ""
},
{
  id: "gm-csf", title: "GM-CSF", kde: "54_genova_terapia#sub-54-7-1",
  match: [], csMatch: ["GM-CSF"],
  short: "Faktor stimulujúci kolónie granulocytov a makrofágov; T-VEC ním privolá dendritické bunky k antigénom z rozpadnutých nádorových buniek.",
  body: ""
},
{
  id: "car", title: "CAR (chimérický antigénový receptor)", kde: "54_genova_terapia#sub-54-7-2",
  match: ["chimérick\\w* antigénov\\w* receptor\\w*"], csMatch: ["CAR", "CAR-T"],
  short: "Umelý receptor T-lymfocytu poskladaný z častí rôznych molekúl: navonok scFv z protilátky, vnútri kostimulačná doména a CD3ζ; antigén rozpozná bez HLA.",
  body: "<p class=\"chain\">leukaferéza → lentivírusový vektor vnesie gén CAR → lymfodeplécia → infúzia → CAR-T zabije nádorovú bunku</p><p class=\"why\"><b>Prečo to je dôležité.</b> Generácie sa líšia počtom kostimulačných domén: schválené sú druhej (CD28 alebo 4-1BB).</p>"
},
{
  id: "scfv", title: "scFv", kde: "54_genova_terapia#sub-54-7-2",
  match: [], csMatch: ["scFv"],
  short: "Jednoreťazcový variabilný fragment protilátky; v CAR je vonkajšia časť, ktorá viaže antigén nádoru.",
  body: ""
},
{
  id: "cd19", title: "CD19", kde: "54_genova_terapia#sub-54-7-2",
  match: [], csMatch: ["CD19"],
  short: "Povrchová bielkovina B-lymfocytov a cieľ CAR-T pri akútnej lymfoblastovej leukémii a veľkobunkovom B-lymfóme.",
  body: ""
},
{
  id: "bcma", title: "BCMA", kde: "54_genova_terapia#sub-54-7-2",
  match: [], csMatch: ["BCMA"],
  short: "Antigén dozrievania B-buniek; cieľ CAR-T pri mnohopočetnom myelóme.",
  body: ""
},
{
  id: "lymfodeplecia", title: "Lymfodeplécia", kde: "54_genova_terapia#sub-54-7-2",
  match: ["lymfodeplécia\\w*", "lymfodeplécii\\w*"],
  short: "Chemoterapia (fludarabín s cyklofosfamidom) pred infúziou CAR-T, ktorá zníži počet vlastných lymfocytov pacienta.",
  body: ""
},
{
  id: "leukafereza", title: "Leukaferéza", kde: "54_genova_terapia#sub-54-7-2",
  match: ["leukaferéz\\w*"],
  short: "Odber bielych krviniek z krvi pacienta, z ktorých sa upravia T-lymfocyty.",
  body: ""
},
{
  id: "crs", title: "CRS (syndróm uvoľnenia cytokínov)", kde: "54_genova_terapia#sub-54-7-2",
  match: ["syndróm\\w* uvoľnenia cytokínov"], csMatch: ["CRS"],
  short: "Systémová zápalová reakcia po infúzii CAR-T, pri ktorej aktivované bunky uvoľnia veľa cytokínov, najmä IL-6.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Lieči sa tocilizumabom, antagonistom IL-6; kortikosteroidy (dexametazón) najmä pri neurotoxicite ICANS.</p>"
},
{
  id: "icans", title: "ICANS", kde: "54_genova_terapia#sub-54-7-2",
  match: [], csMatch: ["ICANS", "ASTCT"],
  short: "Neurotoxicita spojená s imunitnými efektorovými bunkami; vedľajší účinok CAR-T, stupňovaný podľa konsenzu ASTCT.",
  body: ""
},
{
  id: "il-6", title: "IL-6 (interleukín 6)", kde: "54_genova_terapia#sub-54-7-2",
  match: [], csMatch: ["IL-6"],
  short: "Cytokín, kľúčový mediátor zápalu pri CRS; jeho antagonista tocilizumab je liekom.",
  body: ""
},
{
  id: "tocilizumab", title: "Tocilizumab", kde: "54_genova_terapia#sub-54-7-2",
  match: ["tocilizumab\\w*"],
  short: "Protilátka, antagonista IL-6; lieči syndróm uvoľnenia cytokínov po CAR-T.",
  body: ""
},
{
  id: "fetalna-terapia", title: "Fetálna terapia", kde: "54_genova_terapia#sec-54-8",
  match: ["fetáln\\w* terapi\\w*", "liečb\\w* plodu"],
  short: "Liečba plodu pred narodením: liekom cez placentu, priamym zásahom (transfúzia, operácia) alebo zatiaľ len v pokusoch génom.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Predpokladá presnú prenatálnu diagnózu a nesie riziko aj pre matku.</p>"
},
{
  id: "intrauterinna-transfuzia", title: "Intrauterinná transfúzia", kde: "54_genova_terapia#sec-54-8",
  match: ["intrauterinn\\w* transfúzi\\w*"],
  short: "Podanie krvi priamo plodu pri výraznej anémii z aloimunizácie RhD; je invazívna a riziko straty plodu je najvyššie pred 20. týždňom.",
  body: ""
},
{
  id: "myelomeningokela", title: "Myelomeningokéla", kde: "54_genova_terapia#sec-54-8",
  match: ["myelomeningokél\\w*"],
  short: "Otvorený defekt chrbtice, pri ktorom vyčnieva miecha; operácia pred 26. týždňom zníži podiel detí so skratom mozgovomiechového moku.",
  body: ""
},
{
  id: "branicova-hernia", title: "Vrodená bránicová hernia", kde: "54_genova_terapia#sec-54-8",
  match: ["bránicov\\w* hernii\\w*", "bránicov\\w* hernia\\w*"],
  short: "Vrodený otvor v bránici, cez ktorý vystúpia orgány do hrudníka; pľúca nedorastú (hypoplázia).",
  body: ""
},
{
  id: "feto", title: "FETO", kde: "54_genova_terapia#sec-54-8",
  match: [], csMatch: ["FETO"],
  short: "Fetoskopické uzavretie priedušnice balónikom; podporí rast pľúc pri ťažkej bránicovej hernii (prežitie 40 % oproti 15 %).",
  body: ""
},
{
  id: "oblimersen", title: "Oblimersen", kde: "54_genova_terapia#sec-54-5",
  match: ["oblimersen\\w*"],
  short: "Antisense oligonukleotid proti mRNA BCL2; mal znížiť tvorbu bielkoviny, ktorá chráni nádorovú bunku pred apoptózou. Ako prvý protinádorový ASO prišiel do pokročilých klinických skúšok, vo fáze III neuspel.",
  body: ""
}
);
