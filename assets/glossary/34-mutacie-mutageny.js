/* Glosár — kap. 34 Mutácie: rozdelenie, príčiny a fenokópie; fakty z pracovne/34_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "mutagen", title: "Mutagén", kde: "34_mutacie_mutageny#sec-34-1",
  match: ["mutagén\\w*"],
  short: "Činiteľ alebo dej, ktorý mutáciu vyvolá alebo zvýši jej frekvenciu; delí sa na fyzikálny, chemický a biologický.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zo známeho mutagénu sa dá predpovedať typ poškodenia DNA, napríklad dimér po UVB.</p>"
},
{
  id: "mutagenneza", title: "Mutagenéza", kde: "34_mutacie_mutageny#sec-34-1",
  match: ["mutagenéz\\w*"],
  short: "Vznik mutácie; spontánna prebieha bez vonkajšieho činiteľa, indukovaná po pôsobení mutagénu.",
  body: ""
},
{
  id: "zarodocna-mutacia", title: "Zárodočná mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["zárodočn\\w* mutáci\\w*", "gametick\\w* mutáci\\w*"],
  short: "Zmena v pohlavnej bunke alebo v bunke, z ktorej vznikajú gaméty; z gaméty ju dostane každá bunka potomka, preto sa dedí.",
  body: ""
},
{
  id: "somaticka-mutacia", title: "Somatická mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["somatick\\w* mutáci\\w*"],
  short: "Zmena v bunke tela, ktorá ostane v klone jej potomkov a nededí sa; typickým príkladom je mutácia v nádore.",
  body: ""
},
{
  id: "genova-mutacia", title: "Génová mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["génov\\w* mutáci\\w*"],
  short: "Zmena bázy alebo niekoľkých báz v jednom géne; podrobnosti sú v kapitole o génových mutáciách.",
  body: ""
},
{
  id: "chromozomova-mutacia", title: "Chromozómová mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["chromozómov\\w* mutáci\\w*"],
  short: "Zmena stavby chromozómu, napríklad delécia či translokácia; vzniká aj po chybnom spojení zlomov DNA.",
  body: ""
},
{
  id: "genomova-mutacia", title: "Genómová mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["genómov\\w* mutáci\\w*"],
  short: "Zmena počtu chromozómov, napríklad po nondisjunkcii v meióze.",
  body: ""
},
{
  id: "vitalna-mutacia", title: "Vitálna mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["vitáln\\w* mutáci\\w*"],
  short: "Mutácia zlučiteľná so životom; môže byť priaznivá, neutrálna alebo nepriaznivá. Väčšina zámen báz znak nezmení.",
  body: ""
},
{
  id: "podmienene-letalna", title: "Podmienene letálna mutácia", kde: "34_mutacie_mutageny#sec-34-2",
  match: ["podmienene letáln\\w*"], csMatch: ["ts", "cs"],
  short: "Mutácia, ktorá škodí len za istých podmienok, napríklad pri vyššej (ts) alebo nižšej teplote (cs).",
  body: ""
},
{
  id: "spontanna-mutacia", title: "Spontánna mutácia", kde: "34_mutacie_mutageny#sec-34-3",
  match: ["spontánn\\w* mutáci\\w*"],
  short: "Mutácia bez vonkajšieho činiteľa; vzniká z chemickej nestálosti DNA a z chýb pri jej kopírovaní.",
  body: ""
},
{
  id: "indukovana-mutacia", title: "Indukovaná mutácia", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["indukovan\\w* mutáci\\w*"],
  short: "Mutácia, ktorú vyvolal mutagén – žiarenie, látka alebo vírus.",
  body: ""
},
{
  id: "tautomer", title: "Tautomér bázy", kde: "34_mutacie_mutageny#sec-34-3",
  match: ["tautomér\\w*"],
  short: "Vzácna chemická forma bázy, v ktorej sa protón presunie; báza v nej páruje s nesprávnym partnerom. Vyskytuje sa v pomere asi 1 : 10⁴ až 10⁵.",
  body: "<p class=\"chain\">vzácny tautomér → chybný pár → unikne korektúre → upevní sa ďalšou replikáciou</p>"
},
{
  id: "depurinacia", title: "Depurinácia", kde: "34_mutacie_mutageny#sec-34-3",
  match: ["depurináci\\w*"],
  short: "Hydrolýza väzby purínu s deoxyribózou, po ktorej v DNA vznikne miesto bez bázy; každá ľudská bunka tak stratí denne okolo 5 000 purínov.",
  body: ""
},
{
  id: "deaminacia", title: "Deaminácia bázy", kde: "34_mutacie_mutageny#sec-34-3",
  match: ["deamináci\\w*", "dezamináci\\w*"],
  short: "Strata aminoskupiny z bázy. Z cytozínu vznikne uracil, z metylovaného cytozínu tymín; druhý prípad oprava ťažko odhalí.",
  body: "<p class=\"chain\">C → U → pri replikácii oproti nemu A → G:C zmenený na A:T</p>"
},
{
  id: "lezia", title: "Lézia DNA", kde: "34_mutacie_mutageny#sec-34-6",
  match: ["lézi\\w*"],
  short: "Poškodenie bázy alebo väzby v jednom vlákne DNA (dimér, adukt, zlom jedného vlákna); mutáciou sa stane, až keď replikácia prebehne skôr ako oprava.",
  body: ""
},
{
  id: "tranzicia", title: "Tranzícia", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["tranzíci\\w*"],
  short: "Zámena bázy za inú z rovnakej skupiny: purín za purín alebo pyrimidín za pyrimidín.",
  body: ""
},
{
  id: "transverzia", title: "Transverzia", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["transverzi\\w*"],
  short: "Zámena purínu za pyrimidín alebo naopak.",
  body: ""
},
{
  id: "adukt", title: "Adukt DNA", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["adukt\\w*"],
  short: "Objemná molekula látky viazaná na bázu DNA; vzniká po metabolickej aktivácii mutagénu, napríklad z benzo[a]pyrénu.",
  body: ""
},
{
  id: "nepriamy-mutagen", title: "Nepriamy mutagén (premutagén)", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["nepriam\\w* mutagén\\w*", "premutagén\\w*"],
  short: "Látka, ktorá poškodzuje DNA až po premene enzýmami, najmä cytochrómom P450 v pečeni; aflatoxín B1, benzo[a]pyrén, nitrozamíny či aromatické amíny.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa v Amesovom teste pridáva pečeňová frakcia S9.</p>"
},
{
  id: "inzercna-mutagenaza", title: "Inzerčná mutagenéza", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["inzerčn\\w* mutagenéz\\w*"],
  short: "Mutácia, ktorú spôsobí vloženie cudzej alebo pohyblivej DNA do génu, napríklad retrovírusu, vektora či transpozónu.",
  body: ""
},
{
  id: "amesov-test", title: "Amesov test", kde: "34_mutacie_mutageny#sec-34-5",
  match: ["Amesov\\w* test\\w*"],
  short: "Test na mutagenitu s kmeňmi baktérie *Salmonella typhimurium*, ktoré si pre mutáciu nevyrobia histidín (his⁻); mutagénom je látka, ktorá dá na pôde bez histidínu aspoň dvakrát viac kolónií (revertantov) než spontánne.",
  body: "<ul><li><b>Mutácia, ktorú test zachytí:</b> reverzia his⁻ → his⁺.</li><li><b>S9:</b> pečeňová frakcia dodá enzýmy aktivácie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Negatívny výsledok karcinogenitu nevylúči: v prehľade z roku 1993 zachytil 77 % zo 65 potvrdených karcinogénov.</p>"
},
{
  id: "s9", title: "Frakcia S9", kde: "34_mutacie_mutageny#sec-34-5",
  match: [], csMatch: ["S9"],
  short: "Pečeňový extrakt z potkana s enzýmami metabolickej aktivácie, ktorý sa pridáva do Amesovho testu; bez neho by nepriamy mutagén ostal nezistený.",
  body: ""
},
{
  id: "reverzia", title: "Reverzia", kde: "34_mutacie_mutageny#sec-34-5",
  match: ["reverzi\\w*", "revertant\\w*"],
  short: "Spätná mutácia, ktorá vráti pôvodnú funkciu; v Amesovom teste his⁻ baktéria začne opäť tvoriť histidín a vytvorí kolóniu (revertant).",
  body: ""
},
{
  id: "his-minus", title: "his⁻ (kmeň závislý od histidínu)", kde: "34_mutacie_mutageny#sec-34-5",
  match: [], csMatch: ["his⁻", "his⁺"],
  short: "Baktéria s mutáciou génu pre syntézu histidínu; rastie len na pôde s histidínom, až reverzia (his⁺) jej dovolí rásť bez neho.",
  body: ""
},
{
  id: "genokopia", title: "Genokópia", kde: "34_mutacie_mutageny#sec-34-7",
  match: ["genokópi\\w*"],
  short: "Rovnaký obraz choroby, ktorý spôsobí iný gén; od pôvodnej poruchy ju oddelí genetické vyšetrenie.",
  body: ""
},
{
  id: "talidomid", title: "Talidomid", kde: "34_mutacie_mutageny#sec-34-7",
  match: ["talidomid\\w*", "thalidomid\\w*", "contergan\\w*"],
  short: "Liek, ktorý koncom 50. a začiatkom 60. rokov narušil vývin končatín u asi 10 000 detí; vzor fenokópie a teratogénu.",
  body: ""
},
{
  id: "amelia", title: "Amélia", kde: "34_mutacie_mutageny#sec-34-7",
  match: ["amélia", "amélii"],
  short: "Úplná absencia končatiny od narodenia.",
  body: ""
},
{
  id: "fokomelia", title: "Fokomélia", kde: "34_mutacie_mutageny#sec-34-7",
  match: ["fokomélia", "fokomélii"],
  short: "Vrodená vada so skrátenou končatinou: ruka či noha nasadá priamo na trup.",
  body: ""
},
{
  id: "sall4", title: "SALL4", kde: "34_mutacie_mutageny#sec-34-7",
  match: [], csMatch: ["SALL4"],
  short: "Gén transkripčného faktora; jeho zmena spôsobí skrátené končatiny, srdcovú, obličkovú, ušnú a očnú vadu, teda obraz podobný talidomidovej embryopatii.",
  body: ""
},
{
  id: "fbn1", title: "FBN1", kde: "34_mutacie_mutageny#sec-34-8",
  match: [], csMatch: ["FBN1"],
  short: "Gén fibrilínu-1 na chromozóme 15q21.1; jeho varianty spôsobujú Marfanov syndróm.",
  body: ""
},
{
  id: "fibrilin-1", title: "Fibrilín-1", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["fibrilín\\w*-1", "fibrilín\\w* 1"],
  short: "Bielkovina medzibunkovej hmoty, z ktorej sa skladajú mikrofibrily väziva; pri jeho poruche trpí aorta a srdcové chlopne, oko, kostra a pľúca.",
  body: ""
},
{
  id: "arachnodaktylia", title: "Arachnodaktýlia", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["arachnodaktýli\\w*"],
  short: "Nápadne dlhé a štíhle prsty; typický, ale nie špecifický znak Marfanovho syndrómu.",
  body: ""
},
{
  id: "diseksia-aorty", title: "Disekcia aorty", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["disekci\\w*"],
  short: "Roztrhnutie vnútornej vrstvy steny aorty, pri ktorom krv rozdelí vrstvy steny; pri Marfanovom syndróme hrozí, v tehotenstve skôr.",
  body: ""
},
{
  id: "luria-delbruck", title: "Pokus Luriu a Delbrücka", kde: "34_mutacie_mutageny#sec-34-1",
  match: ["Luri\\w* a Delbrück\\w*"], csMatch: ["Luria"],
  short: "Pokus z roku 1943, ktorý ukázal, že kolíše počet odolných kolónií baktérií medzi súbežnými kultúrami; mutácia teda vznikla náhodne pred stretnutím s fágom a fág odolné bunky len vybral.",
  body: ""
},
{
  id: "genotoxin", title: "Genotoxín", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["genotoxín\\w*"],
  short: "Činiteľ, ktorý poškodí DNA. Mutagénom sa stane, keď z poškodenia ostane dedičná zmena; léziu môže oprava ešte odstrániť.",
  body: ""
},
{
  id: "alkylacne-cinidlo", title: "Alkylačné činidlo", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["alkylačn\\w* činid\\w*", "alkylačn\\w* cytostatik\\w*"],
  short: "Látka, ktorá prenesie na bázu DNA alkyl, napríklad metyl či etyl; O⁶-metylguanín sa potom páruje s tymínom. Patrí sem etylmetánsulfonát aj cytostatiká ako dusíkatý yperit.",
  body: ""
},
{
  id: "interkalacne-cinidlo", title: "Interkalačné činidlo", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["interkalačn\\w* činid\\w*"],
  short: "Plochá molekula, ktorá sa vsunie medzi páry báz DNA a roztiahne ich; pri replikácii potom vznikne inzercia alebo delécia, teda posun rámca.",
  body: ""
},
{
  id: "akridin", title: "Akridín", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["akridín\\w*"],
  short: "Plochá molekula, ktorá sa vsúva medzi páry báz (interkalačné činidlo); akridíny, napríklad proflavín, vyvolávajú posun rámca.",
  body: ""
},
{
  id: "apertov-syndrom", title: "Apertov syndróm", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["Apertov\\w* syndróm\\w*"],
  short: "Vrodené predčasné zrastenie lebečných švov so zrastenými prstami rúk a nôh; spôsobuje ho dominantná mutácia génu FGFR2, väčšinou novovzniknutá.",
  body: ""
},
{
  id: "fetalny-alkoholovy-syndrom", title: "Fetálny alkoholový syndróm", kde: "34_mutacie_mutageny#sec-34-7",
  match: ["fetáln\\w* alkoholov\\w* syndróm\\w*", "alkoholov\\w* syndróm\\w*"],
  short: "Poškodenie plodu alkoholom, ktorý matka pila v tehotenstve: zaostávanie rastu, typické črty tváre a trvalé poškodenie mozgu. Nie je dedičné – je to fenokópia.",
  body: ""
},
{
  id: "onkogenny-ucinok-ziarenia", title: "Onkogénny účinok žiarenia", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["onkogénn\\w* účin\\w*"],
  short: "Vznik nádoru po ožiarení: zlom DNA v somatickej bunke zapne onkogén alebo vyradí supresor; nádor sa objaví o roky až desaťročia. Pod asi 100 mSv sa zvýšenie rizika preukázať nedá.",
  body: ""
},
{
  id: "ret-ptc", title: "RET/PTC", kde: "34_mutacie_mutageny#sec-34-4",
  match: [], csMatch: ["RET/PTC"],
  short: "Fúzny onkogén papilárneho karcinómu štítnej žľazy: časť génu RET pre tyrozínkinázu sa chybným spojením zlomov dostane za cudzí promótor a kináza je stále aktívna; častý po ožiarení v detstve (Černobyľ).",
  body: ""
},
{
  id: "indukovana-mutageneza", title: "Indukovaná mutagenéza", kde: "34_mutacie_mutageny#sec-34-4",
  match: ["indukovan\\w* mutagenéz\\w*"],
  short: "Zámerné vyvolanie mutácií mutagénom (UV, žiarenie, chemikália) a výber mutantov s požadovanou vlastnosťou, napríklad pri šľachtení priemyselných kmeňov mikróbov.",
  body: ""
},
{
  id: "znak-palca-zapastia", title: "Znak palca a znak zápästia", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["znak\\w* palca", "znak\\w* zápästia"],
  short: "Skúšky ruky pri Marfanovom syndróme: koncový článok palca pritiahnutého do dlane prečnieva cez jej okraj; palec a malíček obopnú druhé zápästie a palec prekryje necht malíčka. Ukazujú dlhé prsty a voľné kĺby.",
  body: ""
},
{
  id: "skolioza", title: "Skolióza", kde: "34_mutacie_mutageny#sec-34-8",
  match: ["skolióz\\w*"],
  short: "Bočné zakrivenie chrbtice; pri Marfanovom syndróme asi u 60 % chorých, od miernej po ťažkú, ktorá sa zhoršuje.",
  body: ""
}
);
