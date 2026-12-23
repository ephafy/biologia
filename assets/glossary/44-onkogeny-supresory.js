/* Glosár — kap. 44 Protoonkogény, onkogény a nádorové supresory; fakty z pracovne/44_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "benigny-nador", title: "Benígny nádor", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["benígn\\w*"],
  short: "Nádor, ktorý rastie expanzívne: drží v jednej mase, okolie odtláča a bazálnu laminu neprerazí; rakovinou nie je.",
  body: ""
},
{
  id: "maligny-nador", title: "Malígny nádor", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["malígn\\w*"],
  short: "Nádor, ktorý rastie infiltratívne, prerazí bazálnu laminu a zakladá metastázy; len on je rakovina.",
  body: ""
},
{
  id: "expanzivny-rast", title: "Expanzívny rast", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["expanzívn\\w*"],
  short: "Rast, pri ktorom nádor odtláča okolie a býva obalený puzdrom; typický pre benígny nádor.",
  body: ""
},
{
  id: "infiltrativny-rast", title: "Infiltratívny rast", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["infiltratívn\\w*"],
  short: "Rast, pri ktorom bunky nádoru prenikajú do okolitého väziva a ciev; typický pre malígny nádor.",
  body: ""
},
{
  id: "metastaza", title: "Metastáza", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["metastáz\\w*"],
  short: "Dcérske ložisko malígneho nádoru v inom orgáne; vzniká z buniek, ktoré prerazili bazálnu laminu a prešli lymfatickými alebo krvnými cievami.",
  body: ""
},
{
  id: "adenom", title: "Adenóm", kde: "44_onkogeny_supresory#sec-44-1",
  img: "assets/images/adenom-hrube-crevo.jpg",
  match: ["adenóm\\w*"],
  short: "Benígny nádor žľazového epitelu; v hrubom čreve ho tvorí polyp, z ktorého sa môže vyvinúť karcinóm.",
  body: ""
},
{
  id: "adenokarcinom", title: "Adenokarcinóm", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["adenokarcinóm\\w*"],
  short: "Malígny nádor žľazového epitelu; malígny náprotivok adenómu.",
  body: ""
},
{
  id: "nadorovy-supresor", title: "Nádorový supresor", kde: "44_onkogeny_supresory#sec-44-4",
  match: ["nádorov\\w* supresor\\w*", "supresor\\w*", "antionkogén\\w*"],
  short: "Gén, ktorého bielkovina delenie alebo prežitie bunky tlmí; nádor vznikne, až keď bunka stratí obe alely.",
  body: "<p class=\"chain\">mutácia → strata funkcie → brzda chýba → bunka sa delí</p><p class=\"why\"><b>Prečo to je dôležité.</b> V bunke je supresor recesívny, no sklon k nádoru sa v rodine dedí dominantne.</p>"
},
{
  id: "strazca-delenia", title: "Strážca delenia (gatekeeper)", kde: "44_onkogeny_supresory#sec-44-4",
  match: ["strážc\\w* delenia", "gatekeeper"],
  short: "Supresor, ktorý priamo brzdí množenie buniek (napr. RB1, APC, NF1); jeho strata dá klonu náskok.",
  body: ""
},
{
  id: "strazca-genomu", title: "Strážca genómu (caretaker)", kde: "44_onkogeny_supresory#sec-44-4",
  match: ["strážc\\w* genómu", "caretaker"],
  short: "Gén, ktorý udržiava DNA neporušenú (opravy chybného párovania, BRCA1/2); jeho strata nádor nespustí priamo, ale zvýši počet mutácií v iných génoch.",
  body: ""
},
{
  id: "amplifikacia", title: "Amplifikácia génu", kde: "44_onkogeny_supresory#sub-44-3-2",
  match: ["amplifikáci\\w*"],
  short: "Namnoženie génu vo viacerých kópiách; z normálneho protoonkogénu tak vznikne priveľa bielkoviny (MYCN, ERBB2).",
  body: ""
},
{
  id: "prevodnik-signalu", title: "Prevodník signálu", kde: "44_onkogeny_supresory#sec-44-2",
  match: ["prevodník\\w*"],
  short: "Článok dráhy medzi receptorom a jadrom (Ras, Raf, Src, Abl); prepína sa medzi zapnutým a vypnutým stavom.",
  body: ""
},
{
  id: "gap", title: "GAP", kde: "44_onkogeny_supresory#sub-44-3-1",
  match: [], csMatch: ["GAP"],
  short: "Bielkovina, ktorá urýchli štiepenie GTP viazaného na GTPázu, napríklad na Ras, a tým ju vypne.",
  body: ""
},
{
  id: "loh", title: "Strata heterozygotnosti (LOH)", kde: "44_onkogeny_supresory#sec-44-5",
  match: ["strat\\w* heterozygotnosti"], csMatch: ["LOH"],
  short: "Bunka stratí zdravú alelu a ostane s chybnou, napríklad deléciou alebo nahradením kópiou chromozómu s chybnou alelou; častý druhý zásah pri supresore.",
  body: "<p class=\"chain\">heterozygot Aa → strata A (delécia, nondisjunkcia, mitotická rekombinácia) → aa → nádor</p>"
},
{
  id: "knudson", title: "Knudsonova hypotéza dvoch zásahov", kde: "44_onkogeny_supresory#sec-44-5",
  match: ["Knudson\\w*"],
  short: "Z veku, v ktorom deti ochorejú na retinoblastóm, Knudson (1971) odvodil, že nádor potrebuje dva zásahy v jednej bunke; pri dedičnej forme je prvý v gaméte.",
  body: ""
},
{
  id: "lfs", title: "LFS", kde: "44_onkogeny_supresory#sub-44-8-4",
  match: ["Li–Fraumeni(?!ho)"], csMatch: ["LFS"],
  short: "Li–Fraumeniho syndróm: dedičný sklon k nádorom zo zárodočného variantu TP53, riziko nádoru asi 90 % u žien a 70 % u mužov.",
  body: ""
},
{
  id: "fap", title: "Familiárna adenomatózna polypóza (FAP)", kde: "44_onkogeny_supresory#sec-44-7",
  match: ["familiárn\\w* adenomatózn\\w* polypóz\\w*", "adenomatózn\\w* polypóz\\w*"], csMatch: ["FAP"],
  short: "Dedičný syndróm so zárodočným variantom APC: od priemerne 16 rokov vznikajú stovky až tisíce adenómov a bez odstránenia hrubého čreva príde karcinóm, priemerne v 39 rokoch.",
  body: "<p class=\"chain\">zárodočný variant APC → prvý zásah v každej bunke čreva → stovky adenómov → karcinóm</p>"
},
{
  id: "men2", title: "MEN2", kde: "44_onkogeny_supresory#sec-44-3",
  match: ["mnohopočetn\\w* endokrinn\\w* neoplázi\\w*"], csMatch: ["MEN2"],
  short: "Mnohopočetná endokrinná neoplázia typu 2: autozómovo dominantná choroba so zdedeným onkogénom RET.",
  body: ""
},
{
  id: "warburgov-efekt", title: "Warburgov efekt", kde: "44_onkogeny_supresory#sec-44-6",
  match: ["Warburgov\\w*", "aeróbn\\w* glykolýz\\w*"],
  short: "Spotreba veľa glukózy a jej kvasenie na laktát aj pri dostatku kyslíka; mitochondrie pritom väčšinou fungujú. Prečo to delenie podporuje, nie je úplne vysvetlené.",
  body: ""
},
{
  id: "fdg-pet", title: "FDG-PET", kde: "44_onkogeny_supresory#sec-44-6",
  match: [], csMatch: ["FDG-PET", "PET"],
  short: "Zobrazenie, pri ktorom sa fluórdeoxyglukóza značená 18F hromadí v tkanive, ktoré vychytáva najviac glukózy; nádor vynikne.",
  body: ""
},
{
  id: "rt-pcr", title: "RT-PCR", kde: "44_onkogeny_supresory#sub-44-8-1",
  match: [], csMatch: ["RT-PCR"],
  short: "PCR po prepise RNA na DNA; kvantitatívna verzia meria množstvo prepisu BCR::ABL1 a sleduje ústup klonu pri liečbe CML.",
  body: ""
},
{
  id: "cml", title: "Chronická myeloidná leukémia (CML)", kde: "44_onkogeny_supresory#sub-44-8-1",
  match: ["chronick\\w* myeloidn\\w* leukémi\\w*"], csMatch: ["CML"],
  short: "Leukémia z myeloidných buniek, v 90–95 % s Philadelphským chromozómom a fúznym génom BCR::ABL1; liek imatinib obsadí v kináze miesto pre ATP.",
  body: ""
},
{
  id: "anaplazia", title: "Anaplázia", kde: "44_onkogeny_supresory#sec-44-6",
  match: ["anaplázi\\w*", "anaplastick\\w*"],
  short: "Strata znakov pôvodného tkaniva: nediferencovaná bunka sa líši tvarom aj veľkosťou, jadro je veľké a tmavé.",
  body: ""
},
{
  id: "ploidia", title: "Ploidia", kde: "44_onkogeny_supresory#sec-44-6",
  match: ["ploidi\\w*"],
  short: "Počet súborov chromozómov v bunke; nádorové bunky strácajú a získavajú chromozómy a niektoré sú polyploidné.",
  body: ""
},
{
  id: "genomova-nestabilita", title: "Genómová nestabilita", kde: "44_onkogeny_supresory#sec-44-7",
  match: ["genómov\\w* nestabilit\\w*"],
  short: "Zvýšená miera mutácií a zmien chromozómov, ktorá klonu uľahčí získať ďalšie zásahy; Hanahan a Weinberg ju radia medzi vlastnosti umožňujúce nádoru ostatné znaky.",
  body: ""
},
{
  id: "leukokoria", title: "Leukokória", kde: "44_onkogeny_supresory#sub-44-8-3",
  match: ["leukokóri\\w*"],
  short: "Biely odraz zrenice namiesto červeného; prvý znak retinoblastómu.",
  body: ""
},
{
  id: "fovea", title: "Fovea centralis", kde: "44_onkogeny_supresory#sub-44-8-3",
  match: ["fovea centralis"],
  short: "Jamka sietnice, v ktorej sú husto len čapíky a videnie je najostrejšie.",
  body: ""
},
{
  id: "slepa-skvrna", title: "Slepá škvrna", kde: "44_onkogeny_supresory#sub-44-8-3",
  match: ["slep\\w* škvrn\\w*"],
  short: "Miesto sietnice, kde vystupuje zrakový nerv a chýbajú fotoreceptory.",
  body: ""
},
{
  id: "ret", title: "RET", kde: "44_onkogeny_supresory#sec-44-2",
  match: [], csMatch: ["RET"],
  short: "Protoonkogén receptorovej tyrozínkinázy; zdedený onkogén RET spôsobuje MEN2.",
  body: ""
},
{
  id: "apc-gen", title: "APC", kde: "44_onkogeny_supresory#sec-44-7",
  match: [], csMatch: ["APC"],
  short: "Nádorový supresor v epiteli hrubého čreva; jeho strata rozbehne delenie epitelu a vznikne adenóm, pri FAP je zárodočný variant APC v každej bunke.",
  body: ""
},
{
  id: "vhl-wt1", title: "VHL a WT1", kde: "44_onkogeny_supresory#sec-44-4",
  match: [], csMatch: ["VHL", "WT1"],
  short: "Supresory typu strážcu delenia: VHL v obličke a WT1 pri Wilmsovom nádore.",
  body: ""
},
{
  id: "dcc", title: "DCC", kde: "44_onkogeny_supresory#sec-44-7",
  match: [], csMatch: ["DCC"],
  short: "Kandidátsky supresor na úseku 18q, ktorý sa pri karcinóme hrubého čreva stráca po mutácii KRAS.",
  body: ""
},
{
  id: "ap1-fos-jun", title: "FOS, JUN (AP-1)", kde: "44_onkogeny_supresory#sec-44-2",
  match: [], csMatch: ["FOS", "JUN", "AP-1"],
  short: "Transkripčné faktory, ktoré spolu tvoria AP-1 a zapínajú gény rastu; onkogény z protoonkogénov.",
  body: ""
},
{
  id: "sis-int2", title: "SIS a INT2", kde: "44_onkogeny_supresory#sec-44-2",
  match: [], csMatch: ["SIS", "INT2"],
  short: "Onkogény rastových faktorov: SIS kóduje reťazec B rastového faktora z doštičiek, INT2 (FGF3) faktor FGF3; bunka vyrába faktor, na ktorý sama odpovedá.",
  body: ""
},
{
  id: "kit-erbb", title: "ERBB (EGFR), ERBB2 a KIT", kde: "44_onkogeny_supresory#sec-44-2",
  match: [], csMatch: ["ERBB2?", "EGFR", "KIT"],
  short: "Gény receptorových tyrozínkináz, ktoré signalizujú aj bez rastového faktora; ERBB2 (HER2) sa pri karcinóme prsníka amplifikuje.",
  body: ""
},
{
  id: "ccnd1", title: "CCND1", kde: "44_onkogeny_supresory#sec-44-2",
  match: [], csMatch: ["CCND1"],
  short: "Gén cyklínu D1; v nádore spúšťa bunkový cyklus.",
  body: ""
},
{
  id: "tnm", title: "Klasifikácia TNM", kde: "44_onkogeny_supresory#sec-44-1",
  match: ["klasifikáci\\w* TNM"],
  short: "Zápis rozsahu malígneho nádoru: T veľkosť a rozsah primárneho nádoru, N postihnuté blízke lymfatické uzliny, M vzdialené metastázy; čísla rozsah stupňujú.",
  body: "<ul><li><b>pT, pN</b> — určil patológ z odstráneného nádoru a uzlín.</li><li><b>cT, cN</b> — klinické určenie pred operáciou.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Podľa štádia sa volí liečba.</p>"
},
{
  id: "regulacna-mutacia", title: "Bodová mutácia v regulačnej oblasti", kde: "44_onkogeny_supresory#sub-44-3-2",
  match: ["bodov\\w* mutáci\\w* v regulačnej oblasti"],
  short: "Zámena nukleotidu mimo kódujúcej časti, napríklad v promótore; bielkovina ostane normálna, mení sa jej množstvo. Príklad: mutácia promótora TERT vytvorí väzbové miesto ETS a zapne telomerázu.",
  body: ""
},
{
  id: "smad4", title: "SMAD4 (DPC4)", kde: "44_onkogeny_supresory#sec-44-7",
  match: [], csMatch: ["SMAD4", "DPC4"],
  short: "Nádorový supresor na chromozóme 18; prenáša do jadra signál TGF-β, ktorý brzdí delenie. Chýba asi v polovici karcinómov pankreasu, stráca sa aj pri karcinóme hrubého čreva.",
  body: ""
}
);
