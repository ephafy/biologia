/* Glosár — kap. 28 Interakcie nealelických génov; fakty z pracovne/28_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "nealelicke-geny", title: "Nealelické gény", kde: "28_interakcie_genov#sec-28-1",
  match: ["nealelick\\w* gén\\w*"],
  short: "Gény na rôznych lokusoch; ich produkty môžu spoločne určovať jeden znak.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri nich sa pomer 9 : 3 : 3 : 1 z dihybridného kríženia môže zdanlivo zmeniť.</p>"
},
{
  id: "genova-interakcia", title: "Génová interakcia", kde: "28_interakcie_genov#sec-28-1",
  match: ["génov\\w* interakci\\w*", "interakci\\w* (?:nealelick\\w* )?gén\\w*"],
  short: "Spoločné pôsobenie produktov dvoch lokusov na jeden znak.",
  body: "<ul><li><b>Genotypy</b> — v F2 sa rozchádzajú ďalej nezávisle, 9 : 3 : 3 : 1.</li><li><b>Fenotypy</b> — niektoré skupiny splynú, preto je tried menej.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pomer tried F2 ukáže, ako sú produkty génov zapojené.</p>"
},
{
  id: "epistaza", title: "Epistáza", kde: "28_interakcie_genov#sec-28-1",
  match: ["epistáz\\w*", "epistatick\\w* interakci\\w*"],
  short: "Interakcia, pri ktorej alely jedného lokusu prekryjú prejav alel iného lokusu; pojem zaviedol Bateson v roku 1909.",
  body: "<ul><li><b>Dominancia</b> — vzťah alel v jednom lokuse.</li><li><b>Epistáza</b> — vzťah dvoch lokusov.</li><li><b>Dnes</b> — pomenúva aj iné interakcie génov, nielen prekrytie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z upraveného pomeru F2 sa dá odvodiť, ako sú gény zapojené v jednej dráhe.</p>"
},
{
  id: "epistaticky-gen", title: "Epistatický a hypostatický gén", kde: "28_interakcie_genov#sec-28-1",
  match: ["epistatick\\w* gén\\w*", "hypostatick\\w*", "\\bepistatick\\w*"],
  short: "Epistatický gén prekrýva prejav druhého lokusu; prekrytý gén sa nazýva hypostatický.",
  body: ""
},
{
  id: "komplementarita-genov", title: "Komplementarita génov (9 : 7)", kde: "28_interakcie_genov#sec-28-2",
  match: ["komplementarit\\w*"],
  short: "Interakcia, pri ktorej sa znak ukáže, len keď má jedinec funkčnú alelu oboch génov; v F2 vychádza 9 : 7.",
  body: "<p class=\"chain\">biela odroda 1 (CCpp) × biela odroda 2 (ccPP) → F1 CcPp purpurová → F2 9 purpurových : 7 bielych</p><p class=\"why\"><b>Prečo to je dôležité.</b> Dve biele línie môžu dať farebné potomstvo, ak im chýba rôzny krok dráhy.</p>"
},
{
  id: "f1-f2", title: "Generácie F₁ a F₂", kde: "28_interakcie_genov#sec-28-1",
  match: ["\\bF1\\b", "\\bF2\\b", "\\bF<sub>[12]</sub>"], csMatch: ["\\bF1\\b", "\\bF2\\b"],
  short: "F₁ je prvá generácia potomkov po kríži rodičov; F₂ vznikne skrížením jedincov F₁ medzi sebou.",
  body: ""
},
{
  id: "dominantna-epistaza", title: "Dominantná epistáza (12 : 3 : 1)", kde: "28_interakcie_genov#sec-28-3",
  match: ["dominantn\\w* epistáz\\w*"],
  short: "Dominantná alela jedného lokusu prekryje druhý lokus a má vlastný fenotyp; v F2 vychádza 12 : 3 : 1.",
  body: ""
},
{
  id: "inhibicia-genov", title: "Inhibícia (dominantná supresia, 13 : 3)", kde: "28_interakcie_genov#sec-28-3",
  match: ["inhibíci\\w* \\(dominantn\\w*", "dominantn\\w* supresi\\w*", "\\binhibíci\\w*(?=:| 13)"],
  short: "Dominantná alela génu-inhibítora potlačí prejav iného génu a sama nemá žiadny znak; v F2 vychádza 13 : 3.",
  body: ""
},
{
  id: "duplicitne-geny", title: "Duplicitné gény", kde: "28_interakcie_genov#sec-28-4",
  match: ["duplicitn\\w* gén\\w*"],
  short: "Dva gény s rovnakým účinkom na ten istý znak; ich delenie závisí od toho, čo pridá ďalšia dominantná alela.",
  body: "<ul><li><b>Nekumulatívne</b> — stačí jedna dominantná alela, 15 : 1.</li><li><b>Kumulatívne s dominanciou</b> — účinky génov sa sčítajú, 9 : 6 : 1.</li><li><b>Aditívne</b> — dávka rastie s počtom alel, 1 : 4 : 6 : 4 : 1.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Rovnaká pšenica dá 15 : 1 alebo päť tried podľa toho, či rozlišujeme odtiene.</p>"
},
{
  id: "nekumulativne-geny", title: "Nekumulatívne gény (15 : 1)", kde: "28_interakcie_genov#sec-28-4",
  match: ["nekumulatívn\\w*"],
  short: "Duplicitné gény, pri ktorých znak dá dominantná alela ktoréhokoľvek z nich; bez znaku je len aabb.",
  body: ""
},
{
  id: "kumulativne-geny", title: "Kumulatívne gény (9 : 6 : 1)", kde: "28_interakcie_genov#sec-28-4",
  match: ["kumulatívn\\w* s dominanci\\w*"],
  short: "Dva gény, v ktorých stačí jedna dominantná alela, no účinky oboch sa sčítajú: A_B_ plný prejav, A_bb a aaB_ slabší, aabb žiadny.",
  body: ""
},
{
  id: "aditivne-geny", title: "Aditívne gény (1 : 4 : 6 : 4 : 1)", kde: "28_interakcie_genov#sec-28-4",
  match: ["aditívn\\w*"],
  short: "Gény bez dominancie, v ktorých každá dominantná alela pridá rovnakú dávku; o fenotype rozhoduje počet dominantných alel.",
  body: ""
},
{
  id: "polygenna-dedicnost", title: "Polygénna dedičnosť", kde: "28_interakcie_genov#sec-28-4",
  match: ["polygénn\\w*"],
  short: "Dedičnosť znaku, ktorý určuje veľa génov so sčítaným účinkom; stupne splývajú do plynulého rozpätia, napríklad farba kože.",
  body: ""
},
{
  id: "psenica-farba", title: "Farba zrna pšenice", kde: "28_interakcie_genov#sec-28-4",
  match: ["zrn\\w* pšenic\\w*", "pšenic\\w*"],
  short: "Klasický príklad duplicitných génov: farebné a biele zrná v F2 dávajú 15 : 1, no zohľadnenie odtieňov dá 1 : 4 : 6 : 4 : 1.",
  body: ""
},
{
  id: "kompenzacia-genov", title: "Kompenzácia", kde: "28_interakcie_genov#sec-28-4",
  match: ["kompenzáci\\w*"],
  short: "Údajná interakcia dvoch génov s opačným účinkom na ten istý znak, ktoré sa vyrovnajú; v prečítaných učebniciach sa nenašla ako samostatný typ.",
  body: ""
},
{
  id: "hrachor-vonavy", title: "Hrachor voňavý (Lathyrus odoratus)", kde: "28_interakcie_genov#sec-28-2",
  match: ["hrachor\\w*"], csMatch: ["Lathyrus odoratus"],
  short: "Rastlina, na ktorej Bateson a Punnett pozorovali pomer 9 : 7: po skrížení dvoch bielych odrôd mali purpurové F1.",
  body: ""
},
{
  id: "labrador", title: "Labrador a farba srsti", kde: "28_interakcie_genov#sec-28-2",
  match: ["labrador\\w*"],
  short: "Pes, ktorého farbu srsti určujú dva lokusy: B (čierna, čokoládová) a E (žltá pri ee); ee prekryje lokus B.",
  body: ""
},
{
  id: "mc1r", title: "MC1R", kde: "28_interakcie_genov#sec-28-2",
  match: [], csMatch: ["MC1R"],
  short: "Gén lokusu E labradora; pes s dvoma recesívnymi alelami je žltý bez ohľadu na lokus B.",
  body: ""
},
{
  id: "tyrp1", title: "TYRP1", kde: "28_interakcie_genov#sec-28-2",
  match: [], csMatch: ["TYRP1"],
  short: "Gén lokusu B labradora: pes B_ je čierny, bb čokoládový; gén je hypostatický voči lokusu E.",
  body: ""
},
{
  id: "tyr", title: "TYR (tyrozináza)", kde: "28_interakcie_genov#sec-28-2",
  match: ["tyrozináz\\w*"], csMatch: ["TYR"],
  short: "Enzým prvého kroku tvorby melanínu; väčšina mutácií génu TYR aktivitu zruší, a preto melanín nevznikne.",
  body: ""
},
{
  id: "hbf", title: "Hemoglobín F (HbF)", kde: "28_interakcie_genov#sec-28-6",
  match: [], csMatch: ["HbF"],
  short: "Fetálny hemoglobín α₂γ₂; po narodení ho nahradí dospelý typ, na prepnutie je potrebný gén BCL11A.",
  body: ""
},
{
  id: "hba", title: "Hemoglobín A a A₂ (HbA, HbA₂)", kde: "28_interakcie_genov#sec-28-6",
  match: [], csMatch: ["HbA(?![0-9])"],
  short: "Hlavný hemoglobín dospelých α₂β₂, asi 97–98 % hemoglobínu; vedľajší HbA₂ (α₂δ₂) tvorí asi 2–3 %.",
  body: ""
},
{
  id: "hbs", title: "Hemoglobín S, C, E (HbS, HbC, HbE)", kde: "28_interakcie_genov#sec-28-6",
  match: [], csMatch: ["HbS", "HbC", "HbE"],
  short: "Varianty β-reťazca hemoglobínu; ich výklad je v kapitole o hemoglobinopatiách.",
  body: ""
},
{
  id: "alfa-globinove-geny", title: "Gény globínov α a β", kde: "28_interakcie_genov#sec-28-6",
  match: ["gén\\w* globín\\w*"],
  short: "Gény α-typu (ζ a dva α) ležia na chromozóme 16 (16p13.3), gény β-typu (ε, Gγ, Aγ, δ, β) na chromozóme 11 (11p15.4) v poradí, v akom sa počas vývinu zapínajú.",
  body: ""
},
{
  id: "hbs1l-myb", title: "HBS1L-MYB", kde: "28_interakcie_genov#sec-28-6",
  match: [], csMatch: ["HBS1L-MYB"],
  short: "Lokus na 6q23, ktorý spolu s BCL11A vysvetľuje 20–30 % rozdielov v HbF medzi zdravými dospelými.",
  body: ""
},
{
  id: "modifikator", title: "Modifikátor", kde: "28_interakcie_genov#sec-28-6",
  match: ["modifikátor\\w*"],
  short: "Gén alebo variant, ktorý zmení ťažkosť choroby spôsobenej iným génom.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pacienti s rovnakou mutáciou môžu mať rôzny priebeh; α-talasémia zmierni β-talasémiu.</p>"
},
{
  id: "alfa-talasemia", title: "α-talasémia", kde: "28_interakcie_genov#sec-28-6",
  match: ["α-talasémi\\w*"],
  short: "Porucha tvorby reťazcov α-globínu, napríklad delécia 3,7 kb; zmierňuje β-talasémiu aj kosáčikovú anémiu.",
  body: ""
}
);
