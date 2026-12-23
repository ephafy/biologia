/* Glosár — kap. 52 Fúzia buniek a monoklonálne protilátky; fakty z pracovne/52_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "antiserum", title: "Antisérum (polyklonálna protilátka)", kde: "52_fuzia_monoklonalne#sec-52-1",
  match: ["antisér\\w*", "polyklonáln\\w*"],
  short: "Sérum imunizovaného zvieraťa: zmes protilátok mnohých klonov, z ktorých sa každá viaže na antigén trochu inak.",
  body: "<p class=\"chain\">imunizácia → mnoho klonov B-lymfocytov → zmes protilátok s rôznym väzbovým miestom</p><p class=\"why\"><b>Prečo to je dôležité.</b> Kto chce jedinú, vždy rovnakú protilátku, musí vyjsť z jedného klonu.</p>"
},
{
  id: "monoklonalna-protilatka", title: "Monoklonálna protilátka", kde: "52_fuzia_monoklonalne#sec-52-1",
  match: ["monoklonáln\\w*"],
  short: "Protilátka z jedného klonu B-lymfocytu: všetky molekuly majú rovnaké väzbové miesto aj izotyp.",
  body: "<ul><li><b>Zdroj</b> — hybridóm, trvalá línia, ktorá ju tvorí stále.</li><li><b>Použitie</b> — sonda na dôkaz antigénu a liek.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Jedna špecificita dáva opakovateľný test aj cielenú liečbu.</p>"
},
{
  id: "hybridom", title: "Hybridóm (hybridómová technika)", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["hybridóm\\w*"],
  short: "Bunka vzniknutá spojením protilátkotvorného B-lymfocytu s myelómovou bunkou; zdedí špecificitu od jednej a neobmedzený rast od druhej.",
  body: "<p class=\"chain\">imunizácia → slezina + myelóm → PEG → HAT → limitné riedenie → klon → protilátka</p><p class=\"why\"><b>Prečo to je dôležité.</b> Dala prvý trvalý zdroj jedinej protilátky; Köhler a Milstein ju zaviedli roku 1975 a dostali Nobelovu cenu 1984.</p>"
},
{
  id: "kohler-milstein", title: "Köhler a Milstein", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["Köhler\\w*", "Milstein\\w*"], csMatch: ["Köhler", "Milstein"],
  short: "Autori hybridómovej techniky (1975); Nobelova cena za fyziológiu alebo medicínu 1984.",
  body: ""
},
{
  id: "fuzogen", title: "Fuzogén", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["fuzogén\\w*"],
  short: "Činidlo, ktoré zmení plazmatickú membránu tak, že dve bunky v kultúre splynú: polyetylénglykol, inaktivovaný vírus alebo elektrický prúd.",
  body: ""
},
{
  id: "elektrofuzia", title: "Elektrofúzia", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["elektrofúzi\\w*"],
  short: "Splynutie buniek vyvolané krátkym elektrickým prúdom namiesto chemického alebo vírusového fuzogénu.",
  body: ""
},
{
  id: "heterokaryon", title: "Heterokaryón", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["heterokaryón\\w*"],
  short: "Bunka s jadrami dvoch rôznych buniek v jednej cytoplazme; pri najbližšej mitóze sa chromozómy oboch zídu v jednom jadre.",
  body: ""
},
{
  id: "synkaryon", title: "Synkaryón", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["synkaryón\\w*"],
  short: "Jedno jadro, v ktorom sa po mitóze heterokaryónu zišli chromozómy oboch rodičovských buniek; vznikne jednojadrová hybridná bunka.",
  body: ""
},
{
  id: "hybridna-bunka", title: "Hybridná bunka", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["hybridn\\w* bun\\w*"],
  short: "Jednojadrová bunka s chromozómami dvoch buniek; hybrid myši a človeka stráca náhodne najmä ľudské chromozómy.",
  body: ""
},
{
  id: "mapovanie-genov", title: "Mapovanie génov hybridmi", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["mapovani\\w* gén\\w*"],
  short: "Určenie polohy génu podľa toho, ktorý ľudský chromozóm musí línia hybridov mať, aby gén tvorila.",
  body: "<p class=\"chain\">línie s jedným či málo ľudskými chromozómami → bielkovina len u línií s chromozómom 11 → gén inzulínu leží na ňom</p><p class=\"why\"><b>Prečo to je dôležité.</b> Pred sekvenovaním to bol hlavný spôsob, ako gén priradiť chromozómu.</p>"
},
{
  id: "radiacny-hybrid", title: "Radiačný hybrid", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["radiačn\\w* hybrid\\w*"],
  short: "Hlodavčia bunka s úlomkami ľudských chromozómov; panel takých hybridov dáva jemnejšiu mapu než celé chromozómy.",
  body: ""
},
{
  id: "syncytin", title: "Syncytín", kde: "52_fuzia_monoklonalne#sec-52-2",
  match: ["syncytín\\w*"],
  short: "Bielkovina vírusového pôvodu, ktorá riadi splývanie buniek trofoblastu do syncytiotrofoblastu placenty.",
  body: ""
},
{
  id: "hat-medium", title: "HAT médium", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["HAT médi\\w*", "médi\\w* HAT"], csMatch: ["HAT"],
  short: "Kultivačné médium s hypoxantínom, aminopterínom a tymidínom; prežije v ňom len bunka, ktorá má záchrannú dráhu (HGPRT) a delí sa.",
  body: "<p class=\"chain\">aminopterín zablokuje syntézu de novo → bunka potrebuje HGPRT → myelóm (bez HGPRT) zahynie, lymfocyt sa nedelí → rastie hybridóm</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa z miliónov spojených aj nespojených buniek vyberie hybrid bez ďalšieho triedenia.</p>"
},
{
  id: "hgprt", title: "HGPRT", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["hypoxantín-guanín-fosforibozyltransferáz\\w*"], csMatch: ["HGPRT"],
  short: "Enzým záchrannej dráhy purínov, ktorý recykluje hypoxantín a guanín; bunka bez neho v HAT nerastie.",
  body: ""
},
{
  id: "azaguanin", title: "8-azaguanín", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["8-azaguanín\\w*"],
  short: "Látka, s ktorou sa myelómová línia pestuje pred fúziou, aby jej chýbal HGPRT a v HAT zahynula.",
  body: ""
},
{
  id: "limitne-riedenie", title: "Limitné riedenie", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["limitn\\w* riedeni\\w*"],
  short: "Zrieďovanie suspenzie tak, aby v jamke rástol najviac jeden klon; z jednej bunky potom vznikne klon s jedinou protilátkou.",
  body: ""
},
{
  id: "ascites", title: "Ascites (výroba protilátky v myši)", kde: "52_fuzia_monoklonalne#sec-52-3",
  match: ["ascit\\w*"],
  short: "Tekutina v bruchu myši s hybridómom, z ktorej sa odoberá protilátka; zviera zaťažuje, preto sa dáva prednosť kultúre.",
  body: ""
},
{
  id: "hama", title: "HAMA", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: [], csMatch: ["HAMA"],
  short: "Ľudské protilátky proti myšej protilátke; po opakovanom podaní liečivo rýchlejšie odstránia a môžu vyvolať infúznu reakciu či anafylaxiu.",
  body: ""
},
{
  id: "ada", title: "ADA (protilátky proti liečivu)", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["protilátk\\w* proti liečiv\\w*"], csMatch: ["ADA"],
  short: "Protilátky, ktoré pacient tvorí proti podanej protilátke; znižujú jej hladinu a účinok.",
  body: ""
},
{
  id: "chimericka-protilatka", title: "Chimérická protilátka (-ximab)", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["chimérick\\w* protilát\\w*"],
  short: "Variabilné úseky ostanú myšie, konštantné časti sú ľudské (rituximab, infliximab, cetuximab).",
  body: ""
},
{
  id: "humanizovana-protilatka", title: "Humanizovaná protilátka (-zumab)", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["humanizovan\\w*"],
  short: "Z myšej ostanú len slučky väzbového miesta, vložené do ľudského imunoglobulínu (trastuzumab, pembrolizumab).",
  body: ""
},
{
  id: "ludska-protilatka", title: "Plne ľudská protilátka (-umab)", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["plne ľudsk\\w* protilát\\w*", "ľudsk\\w* protilát\\w*"],
  short: "Nemá myší podiel; vzniká v transgénnej myši s ľudskými génmi alebo fágovým displejom (adalimumab, panitumumab).",
  body: ""
},
{
  id: "fagovy-displej", title: "Fágový displej", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["fágov\\w* displej\\w*"],
  short: "Knižnica fágov, z ktorých každý nesie na povrchu inú väzbovú doménu; vyberie sa ten, ktorý viaže antigén.",
  body: ""
},
{
  id: "inn", title: "INN (medzinárodný nechránený názov)", kde: "52_fuzia_monoklonalne#sec-52-4",
  match: ["názvoslovi\\w* INN"], csMatch: ["INN"],
  short: "Medzinárodný nechránený názov liečiva; protilátky mali od roku 1991 kmeň -mab, revízia 2021–2022 ho nahradila kmeňmi podľa stavby.",
  body: ""
},
{
  id: "elisa", title: "ELISA", kde: "52_fuzia_monoklonalne#sec-52-5",
  match: ["imunoenzymatick\\w* test\\w*"], csMatch: ["ELISA"],
  short: "Test na doštičke, kde väzbu protilátky na antigén ukáže enzým, ktorý bezfarebný substrát premení na farebný.",
  body: ""
},
{
  id: "afinitna-chromatografia", title: "Afinitná chromatografia", kde: "52_fuzia_monoklonalne#sec-52-5",
  match: ["afinitn\\w* chromatografi\\w*"],
  short: "Čistenie bielkoviny protilátkou pripevnenou na nosič, ktorá zo zmesi zachytí svoj antigén.",
  body: ""
},
{
  id: "rituximab", title: "Rituximab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["rituximab\\w*"],
  short: "Chimérická protilátka proti CD20 B-lymfocytov; ničí ich ADCC, komplementom a fagocytózou, lieči B-lymfómy.",
  body: ""
},
{
  id: "infliximab", title: "Infliximab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["infliximab\\w*"],
  short: "Chimérická protilátka, ktorá vychytá TNF-α pri reumatoidnej artritíde, Crohnovej chorobe či psoriáze; podáva sa s metotrexátom.",
  body: ""
},
{
  id: "adalimumab", title: "Adalimumab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["adalimumab\\w*"],
  short: "Ľudská protilátka proti TNF-α z fágového displeja; pred liečbou treba vylúčiť latentnú tuberkulózu.",
  body: ""
},
{
  id: "cetuximab", title: "Cetuximab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["cetuximab\\w*"],
  short: "Chimérická protilátka proti EGFR, ktorá spúšťa aj ADCC; účinkuje pri kolorektálnom karcinóme s divokým typom RAS a BRAF.",
  body: ""
},
{
  id: "panitumumab", title: "Panitumumab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["panitumumab\\w*"],
  short: "Plne ľudská protilátka proti EGFR; liečba pri divokom RAS a BRAF, najmä pri ľavostrannom nádore.",
  body: ""
},
{
  id: "pembrolizumab", title: "Pembrolizumab", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["pembrolizumab\\w*"],
  short: "Humanizovaná protilátka proti PD-1; uvoľní brzdu T-lymfocytu, ktorý potom napadne nádor, napríklad melanóm.",
  body: ""
},
{
  id: "adcc", title: "ADCC", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["cytotoxicit\\w* závislá od protilátky"], csMatch: ["ADCC"],
  short: "Zabitie bunky obsadenej protilátkou, ktorú rozpozná stopka (Fc) na bunke imunity.",
  body: ""
},
{
  id: "cd20", title: "CD20", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: [], csMatch: ["CD20"],
  short: "Povrchová bielkovina B-lymfocytov, cieľ rituximabu.",
  body: ""
},
{
  id: "egfr", title: "EGFR", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: [], csMatch: ["EGFR"],
  short: "Receptor rastového faktora, ktorý zapína dráhu Ras → RAF → MEK → ERK; cieľ cetuximabu a panitumumabu pri kolorektálnom karcinóme.",
  body: ""
},
{
  id: "tnf-alfa", title: "TNF-α", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: [], csMatch: ["TNF-α"],
  short: "Prozápalový cytokín, ktorý vychytáva infliximab a adalimumab pri autoimunitných zápaloch.",
  body: ""
},
{
  id: "pd1-ctla4", title: "PD-1 a CTLA-4", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: [], csMatch: ["PD-1", "CTLA-4"],
  short: "Brzdy T-lymfocytov; protilátka, ktorá ich zablokuje, uvoľní imunitnú odpoveď proti nádoru (Nobelova cena 2018).",
  body: ""
},
{
  id: "braf", title: "BRAF", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: [], csMatch: ["BRAF"],
  short: "Gén kinázy RAF v dráhe pod Ras; jeho mutácia spolu s mutáciou RAS znamená, že anti-EGFR liečba nepomôže.",
  body: ""
},
{
  id: "crohnova-choroba", title: "Crohnova choroba", kde: "52_fuzia_monoklonalne#sec-52-6",
  match: ["Crohnov\\w* chorob\\w*"], csMatch: ["Crohn\\w*"],
  short: "Chronický zápal čreva, pri ktorom sa podáva protilátka proti TNF-α (infliximab, adalimumab).",
  body: ""
},
{
  id: "luminalny-karcinom", title: "Luminálny karcinóm prsníka (A, B)", kde: "52_fuzia_monoklonalne#sec-52-5",
  match: ["luminálny\\w*", "luminálnu"],
  short: "Podskupina karcinómu prsníka s receptormi pre estrogén a progesterón: typ A bez HER2 a s nízkym Ki-67, typ B s vysokým Ki-67 alebo s HER2. Lieči sa hormonálne (tamoxifén, inhibítor aromatázy).",
  body: ""
},
{
  id: "tnbc", title: "Trojito negatívny karcinóm prsníka (TNBC)", kde: "52_fuzia_monoklonalne#sec-52-5",
  match: ["trojito negatívn\\w*"], csMatch: ["TNBC"],
  short: "Karcinóm prsníka bez receptorov pre estrogén a progesterón a bez HER2; liek s cieľom na receptor preto chýba, lieči sa chemoterapiou a má horšiu prognózu.",
  body: ""
}
);
