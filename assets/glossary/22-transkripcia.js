/* Glosár — kap. 22 Transkripcia a úpravy mRNA; fakty z pracovne/22_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "transkripcia", title: "Transkripcia (prepis)", kde: "22_transkripcia#sec-22-1",
  match: ["transkripci\\w*"],
  short: "Syntéza RNA podľa poradia báz jedného vlákna DNA; prvý krok cesty DNA → RNA → bielkovina.",
  body: "<p class=\"chain\">promótor → RNA-polymeráza → RNA (mRNA, rRNA, tRNA) → úpravy → preklad</p>"
},
{
  id: "templatove-vlakno", title: "Templátové a kódujúce vlákno", kde: "22_transkripcia#sec-22-1",
  match: ["templátov\\w* vlákn\\w*", "kódujúc\\w* vlákn\\w*"],
  short: "Templát je vlákno DNA, ktoré polymeráza číta (3′→5′); kódujúce vlákno má poradie báz ako RNA, len s T namiesto U.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Z kódujúceho vlákna sa dá mRNA prečítať priamo; ktoré vlákno je templát, určí smer promótora.</p>"
},
{
  id: "proti-prudu", title: "Proti prúdu a po prúde", kde: "22_transkripcia#sec-22-1",
  match: ["proti prúdu", "po prúde", "upstream\\w*", "downstream\\w*"],
  short: "Smer od prvej prepísanej bázy (+1): pred ňou proti prúdu (záporné čísla), za ňou po prúde.",
  body: ""
},
{
  id: "promotor", title: "Promótor", kde: "22_transkripcia#sec-22-2",
  match: ["promótor\\w*"],
  short: "Úsek DNA pred začiatkom génu, na ktorý sadne RNA-polymeráza; určí, kde a ktorým smerom prepis začne.",
  body: "<ul><li><b>Baktéria</b> — úseky −35 a −10, číta ich σ.</li><li><b>Eukaryot (Pol II)</b> — TATA box alebo Inr, blízko CAAT a GC box.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Mutácia v promótore nezmení bielkovinu, ale jej množstvo (napr. TATA box <i>HBB</i> pri β-talasémii).</p>"
},
{
  id: "rna-polymeraza", title: "RNA-polymeráza", kde: "22_transkripcia#sec-22-2",
  match: ["RNA-polymeráz\\w*"],
  short: "Enzým, ktorý podľa templátu DNA spája ribonukleotidy do RNA; na rozdiel od DNA-polymerázy nepotrebuje primer.",
  body: "<ul><li><b>Baktéria</b> — jedna polymeráza pre všetky gény, s podjednotkou σ.</li><li><b>Eukaryot</b> — Pol I (veľké rRNA), Pol II (mRNA), Pol III (tRNA, 5S rRNA), v mitochondrii POLRMT.</li></ul>"
},
{
  id: "sigma", title: "Podjednotka σ (sigma)", kde: "22_transkripcia#sub-22-2-1",
  match: ["podjednotk\\w* σ", "sigma"],
  short: "Odpojiteľná podjednotka bakteriálnej RNA-polymerázy, ktorá rozpozná promótor; s jadrom enzýmu tvorí holoenzým.",
  body: "<p class=\"chain\">σ + jadro (2 α, β, β′, ω) → holoenzým → úseky −35 a −10 → asi po 10 nukleotidoch sa σ uvoľní</p>"
},
{
  id: "usek-35-10", title: "Úseky −35 a −10 (Pribnowov box)", kde: "22_transkripcia#sub-22-2-1",
  match: ["úsek\\w* −35", "úsek\\w* −10", "Pribnow\\w*"],
  short: "Dva šesťnukleotidové úseky bakteriálneho promótora: −35 (TTGACA) na nasadnutie polymerázy, −10 (TATAAT, Pribnowov box) na otvorenie DNA.",
  body: ""
},
{
  id: "vseobecne-tf", title: "Všeobecné transkripčné faktory", kde: "22_transkripcia#sub-22-2-2",
  match: ["všeobecn\\w* transkripčn\\w* faktor\\w*", "preiniciačn\\w* komplex\\w*"], csMatch: ["TFII[A-H]", "TBP"],
  short: "Bielkoviny TFIIA, B, D, E, F a H, ktoré na jadrovom promótore privedú RNA-polymerázu II a otvoria DNA.",
  body: "<p class=\"chain\">TFIID (TBP) na TATA → TFIIB → Pol II + TFIIF → TFIIE, TFIIH → otvorenie DNA (ATP) a fosforylácia CTD</p>"
},
{
  id: "jadrovy-promotor", title: "Jadrový promótor", kde: "22_transkripcia#sub-22-2-2",
  match: ["jadrov\\w* promótor\\w*"],
  short: "Najkratší úsek okolo začiatku prepisu, na ktorom sa zloží preiniciačný komplex Pol II: TATA box alebo iniciátor (Inr).",
  body: ""
},
{
  id: "tata-box", title: "TATA box", kde: "22_transkripcia#sub-22-2-2",
  match: ["TATA box\\w*", "Goldberg\\w*"],
  short: "Úsek asi 25–30 nukleotidov pred začiatkom prepisu, na ktorý sadne TBP; náprotivok úseku −10 baktérií.",
  body: "<p>Starší názov: Goldbergov–Hognessov box. Mnohé ľudské promótory TATA nemajú.</p>"
},
{
  id: "inr", title: "Iniciátor (Inr)", kde: "22_transkripcia#sub-22-2-2",
  match: ["iniciátor\\w*"], csMatch: ["Inr"],
  short: "Prvok jadrového promótora priamo na začiatku prepisu; aj promótory len s Inr potrebujú TFIID.",
  body: ""
},
{
  id: "caat-gc", title: "CAAT box a GC box", kde: "22_transkripcia#sub-22-2-2",
  match: ["GC box\\w*"], csMatch: ["C?CAAT"],
  short: "Blízke prvky do 100 párov báz pred TATA boxom (CCAAT, GGGCGG); na GC box sadá aktivátor Sp1.",
  body: ""
},
{
  id: "sp1", title: "Sp1", kde: "22_transkripcia#sub-22-2-2",
  match: [], csMatch: ["Sp1"],
  short: "Aktivátor prepisu, ktorý sa viaže na GC box; jeho väzbové miesta sú časté v promótoroch bez TATA.",
  body: ""
},
{
  id: "ctd", title: "CTD – chvost RNA-polymerázy II", kde: "22_transkripcia#sub-22-2-2",
  match: [], csMatch: ["CTD"],
  short: "Dlhý chvost z opakovaných krátkych úsekov na najväčšej podjednotke Pol II; po fosforylácii pustí promótor a naloží enzýmy úprav RNA.",
  body: "<p class=\"chain\">TFIIH fosforyluje CTD → Pol II opustí promótor → čiapočka, zostrih a 3′ koniec sa robia počas prepisu</p>"
},
{
  id: "mediator", title: "Mediátor (prepisu)", kde: "22_transkripcia#sec-22-6",
  match: ["(?<!neuro)mediátor\\w*"],
  short: "Bielkovinový komplex, ktorý spojí aktivátory na zosilňovači s RNA-polymerázou II a všeobecnými faktormi.",
  body: ""
},
{
  id: "bublina", title: "Transkripčná bublina", kde: "22_transkripcia#sub-22-3-1",
  match: ["transkripčn\\w* bublin\\w*"],
  short: "Otvorený úsek DNA v polymeráze, v ktorom sa krátky kus RNA páruje s templátom; za enzýmom sa DNA znova spojí.",
  body: ""
},
{
  id: "abortivna", title: "Abortívna iniciácia", kde: "22_transkripcia#sub-22-3-1",
  match: ["abortívn\\w* iniciáci\\w*"],
  short: "Začiatok prepisu, pri ktorom polymeráza opakovane vyrobí a zahodí krátke kúsky RNA, kým neopustí promótor.",
  body: ""
},
{
  id: "terminator", title: "Terminátor prepisu", kde: "22_transkripcia#sub-22-3-2",
  match: ["terminátor\\w*"],
  short: "Signál, pri ktorom prepis končí: u baktérie vlásenka s radom U alebo Rho, u Pol II štiepenie pri signáli poly(A).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Terminátor nie je stop kodón – ten ukončuje preklad.</p>"
},
{
  id: "vnutorne-ukoncenie", title: "Vnútorné ukončenie prepisu", kde: "22_transkripcia#sub-22-3-2",
  match: ["vnútorn\\w* ukončen\\w*"],
  short: "Ukončenie prepisu baktérie bez Rho: súmerný úsek bohatý na GC sa v RNA zloží do vlásenky, za ňou rad U; slabý hybrid U–A sa rozpadne a polymeráza odpadne.",
  body: ""
},
{
  id: "rho", title: "Rho (ukončenie prepisu baktérie)", kde: "22_transkripcia#sub-22-3-2",
  match: ["závisl\\w* od Rho"], csMatch: ["Rho\\b"],
  short: "Kruhová helikáza zo šiestich podjednotiek, poháňaná ATP; posúva sa po RNA a vytlačí bakteriálnu polymerázu.",
  body: ""
},
{
  id: "signal-polya", title: "Signál poly(A)", kde: "22_transkripcia#sub-22-4-1",
  match: ["signál\\w* poly\\(A\\)"], csMatch: ["AAUAAA"],
  short: "Úsek AAUAAA v pre-mRNA; za ním CPSF a CstF RNA prestrihnú a poly(A)-polymeráza pridá chvost.",
  body: ""
},
{
  id: "xrn2", title: "XRN2", kde: "22_transkripcia#sub-22-3-2",
  match: [], csMatch: ["XRN2"],
  short: "Exonukleáza, ktorá rozkladá RNA bez čiapočky od 5′ konca; po dobehnutí Pol II ju zhodí z DNA (model torpéda).",
  body: ""
},
{
  id: "wilms", title: "Wilmsov nádor", kde: "22_transkripcia#sub-22-3-3",
  match: ["Wilms\\w*"],
  short: "Nádor detského veku; daktinomycín (aktinomycín D), ktorý brzdí prepis, patrí do jeho liečby.",
  body: ""
},
{
  id: "pre-mrna", title: "Pre-mRNA (hnRNA)", kde: "22_transkripcia#sec-22-4",
  match: ["pre-mRNA", "primárn\\w* prepis\\w*"], csMatch: ["hnRNA", "hnRNP"],
  short: "Primárny prepis génu eukaryota pred úpravami; staršie hnRNA, v jadre obalená bielkovinami hnRNP.",
  body: "<p class=\"chain\">pre-mRNA → čiapočka + poly(A) + zostrih → kontrola → export zrelej mRNA</p>"
},
{
  id: "polycistronova", title: "Polycistrónová a monocistrónová mRNA", kde: "22_transkripcia#sec-22-5",
  match: ["polycistrónov\\w*", "monocistrónov\\w*"],
  short: "Polycistrónová mRNA nesie návod na viac bielkovín (operón baktérie), monocistrónová spravidla na jednu (eukaryot).",
  body: ""
},
{
  id: "capicka", title: "Čiapočka (cap)", kde: "22_transkripcia#sub-22-4-1",
  match: ["čiapočk\\w*", "7-metylguanozín\\w*"], csMatch: ["CBC", "eIF4E"],
  short: "7-metylguanozín pripojený obrátene väzbou 5′–5′ cez tri fosfáty na začiatok mRNA.",
  body: "<ul><li><b>Chráni</b> 5′ koniec pred exonukleázou.</li><li><b>V jadre</b> cez CBC pomáha exportu.</li><li><b>V cytoplazme</b> cez eIF4E privedie mRNA k ribozómu.</li></ul>"
},
{
  id: "polyadenylacia", title: "Polyadenylácia", kde: "22_transkripcia#sub-22-4-1",
  match: ["polyadenyláci\\w*", "poly\\(A\\)-polymeráz\\w*"], csMatch: ["CPSF", "PABP"],
  short: "Prestrihnutie pre-mRNA za signálom AAUAAA a pridanie asi 200–250 adenínov bez templátu.",
  body: "<p>Chvost viaže PABP; v cytoplazme sa skracuje a jeho skrátenie začína rozpad mRNA.</p>"
},
{
  id: "utr", title: "Nepreložené oblasti (UTR)", kde: "22_transkripcia#sub-22-4-1",
  match: ["nepreložen\\w* oblas\\w*", "nepreložen\\w* kon\\w*"], csMatch: ["UTR"],
  short: "Úseky mRNA pred štartom (5′ UTR) a za koncom kódujúceho úseku (3′ UTR); úseky bohaté na AU v 3′ UTR urýchlia rozpad.",
  body: ""
},
{
  id: "zostrih", title: "Zostrih", kde: "22_transkripcia#sub-22-4-2",
  match: ["zostrih\\w*"],
  short: "Vystrihnutie intrónov z pre-mRNA a spojenie exónov dvoma transesterifikáciami; robí ho spliceozóm.",
  body: "<p class=\"chain\">U1 na 5′ miesto, U2 na vetviaci bod → 1. transesterifikácia (laso) → 2. transesterifikácia (exóny spojené)</p>"
},
{
  id: "miesta-zostrihu", title: "Miesta zostrihu a vetviaci bod", kde: "22_transkripcia#sub-22-4-2",
  match: ["vetviac\\w* bod\\w*", "polypyrimidínov\\w* úsek\\w*"], csMatch: ["U2AF"],
  short: "Signály intrónu: 5′ miesto (GU), vetviaci bod s adenínom, polypyrimidínový úsek a 3′ miesto (AG).",
  body: ""
},
{
  id: "transesterifikacia", title: "Transesterifikácia", kde: "22_transkripcia#sub-22-4-2",
  match: ["transesterifikáci\\w*"],
  short: "Výmena fosfodiesterovej väzby za inú bez zmeny ich počtu; zostrih ich robí dve za sebou.",
  body: ""
},
{
  id: "laso", title: "Laso (lariat)", kde: "22_transkripcia#sub-22-4-2",
  match: ["lariat\\w*"],
  short: "Intrón vystrihnutý v tvare slučky: jeho začiatok je naviazaný na vetviaci adenín.",
  body: ""
},
{
  id: "spliceozom", title: "Spliceozóm", kde: "22_transkripcia#sub-22-4-2",
  match: ["spliceozóm\\w*", "mal\\w* jadrov\\w* RNA"], csMatch: ["snRNP"],
  short: "Zostava piatich snRNA (U1, U2, U4, U5, U6) s bielkovinami (snRNP), ktorá vystrihne intróny; katalýzu nesú U2 a U6.",
  body: ""
},
{
  id: "samozostrih", title: "Samozostrih", kde: "22_transkripcia#sub-22-4-2",
  match: ["samozostrih\\w*"],
  short: "Vystrihnutie intrónu bez spliceozómu – katalyzuje ho sama RNA (ribozým); niektoré intróny (prekurzor rRNA nálevníka <i>Tetrahymena</i>) sa vystrihnú samy.",
  body: ""
},
{
  id: "alt-zostrih", title: "Alternatívny zostrih", kde: "22_transkripcia#sub-22-4-3",
  match: ["alternatívn\\w* zostrih\\w*"],
  short: "Spojenie rôznych exónov z tej istej pre-mRNA; týka sa asi 95 % ľudských génov s viacerými exónmi.",
  body: "<ul><li><b>Typy</b> — vynechaný exón, iné 5′ alebo 3′ miesto, ponechaný intrón, vzájomne sa vylučujúce exóny.</li><li><b>Príklad</b> — kalcitonín v štítnej žľaze, CGRP v neurónoch.</li></ul>"
},
{
  id: "ejc-nmd", title: "EJC a NMD", kde: "22_transkripcia#sub-22-4-3",
  match: [], csMatch: ["EJC", "NMD"],
  short: "EJC je komplex, ktorý zostrih nechá na hranici exónov; predčasný stop kodón pred ním spustí rozklad mRNA (NMD).",
  body: ""
},
{
  id: "nxf1", title: "NXF1 a TREX", kde: "22_transkripcia#sub-22-4-3",
  match: [], csMatch: ["NXF1", "TREX"],
  short: "Receptor a komplex, ktoré vyvezú zrelú mRNA jadrovým pórom.",
  body: ""
},
{
  id: "kalcitonin-cgrp", title: "Kalcitonín a CGRP", kde: "22_transkripcia#sub-22-4-3",
  match: ["kalcitonín\\w*"], csMatch: ["CGRP"],
  short: "Dve bielkoviny z jedného génu: alternatívny zostrih dá v C-bunkách štítnej žľazy kalcitonín, v neurónoch CGRP.",
  body: ""
},
{
  id: "sma", title: "Spinálna svalová atrofia", kde: "22_transkripcia#sub-22-4-3",
  match: ["spinál\\w* svalov\\w* atrofi\\w*", "nusinersen\\w*"], csMatch: ["SMN2?", "ISS-N1"],
  short: "Choroba motorických neurónov; záložný gén <i>SMN2</i> väčšinou vynecháva exón 7 a dá málo plnej bielkoviny SMN.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nusinersen zakryje tlmič ISS-N1 v intróne 7 a exón 7 sa vráti – liečba cez zostrih.</p>"
},
{
  id: "hbb", title: "HBB", kde: "22_transkripcia#sec-22-6",
  match: [], csMatch: ["HBB", "IVS1-110"],
  short: "Gén β-globínu; β-talasémiu spôsobujú aj varianty mimo kódujúcich úsekov – v TATA boxe alebo v intróne (IVS1-110).",
  body: ""
},
{
  id: "operon", title: "Operón", kde: "22_transkripcia#sec-22-5",
  match: ["operón\\w*"],
  short: "Gény baktérie prepisované spolu od jedného promótora do polycistrónovej mRNA a riadené jedným prepínačom.",
  body: "<p class=\"chain\">represor na operátore ⊣ prepis; induktor represor zhodí → prepis</p><p>Model: Jacob a Monod, 1961. Operóny má aj háďatko <i>C. elegans</i>.</p>"
},
{
  id: "jacob-monod", title: "Jacobov–Monodov model", kde: "22_transkripcia#sec-22-5",
  match: ["Jacob\\w*", "Monod\\w*"],
  short: "Model operónu (1961): regulačný gén tvorí represor, ten sadne na operátor a induktor ho odstráni.",
  body: ""
},
{
  id: "operator", title: "Operátor", kde: "22_transkripcia#sec-22-5",
  match: ["operátor\\w*"],
  short: "Úsek DNA pri promótore operónu, na ktorý sadne represor a zabráni prepisu; pôsobí len v cis.",
  body: ""
},
{
  id: "lac-geny", title: "Gény lacZ, lacY, lacA a lacI", kde: "22_transkripcia#sec-22-5",
  match: [], csMatch: ["lac[ZYAIO]"],
  short: "Operón lac: <i>lacZ</i> β-galaktozidáza, <i>lacY</i> permeáza, <i>lacA</i> transacetyláza; <i>lacI</i> s vlastným promótorom tvorí represor.",
  body: ""
},
{
  id: "alolaktoza", title: "Alolaktóza a IPTG", kde: "22_transkripcia#sec-22-5",
  match: ["alolaktóz\\w*"], csMatch: ["IPTG"],
  short: "Alolaktóza vzniká z laktózy β-galaktozidázou a odstráni represor z operátora; IPTG je umelý induktor, ktorý bunka nerozloží.",
  body: ""
},
{
  id: "cap", title: "CAP – aktivátor operónu lac", kde: "22_transkripcia#sec-22-5",
  match: [], csMatch: ["CAP\\b"],
  short: "Aktivátor (CRP), ktorý s cAMP sadne pred promótor a pritiahne RNA-polymerázu; pri dostatku glukózy je cAMP málo.",
  body: ""
},
{
  id: "katabolicka-represia", title: "Katabolická represia", kde: "22_transkripcia#sec-22-5",
  match: ["katabolick\\w* represi\\w*"],
  short: "Útlm operónov pre iné cukry pri dostatku glukózy: málo cAMP, CAP nesadne pred promótor.",
  body: ""
},
{
  id: "cis-trans", title: "Pôsobenie v cis a v trans", kde: "22_transkripcia#sec-22-5",
  match: ["pôsob\\w* v (?:cis|trans)\\b"],
  short: "V cis pôsobí úsek DNA len na gény tej istej molekuly (operátor); v trans voľná bielkovina na gény kdekoľvek (represor).",
  body: ""
},
{
  id: "ampc", title: "AmpC", kde: "22_transkripcia#sec-22-5",
  match: ["Enterobacter\\w*"], csMatch: ["AmpC", "AmpR"],
  short: "Indukovateľná β-laktamáza baktérií rodu <i>Enterobacter</i> pod regulátorom AmpR; cefalosporíny 3. generácie vyberú mutanty, ktoré ju tvoria stále.",
  body: ""
},
{
  id: "enhancer", title: "Zosilňovač a tlmič (enhancer, silencer)", kde: "22_transkripcia#sec-22-6",
  match: ["zosilňovač\\w*", "enhancer\\w*", "silencer\\w*", "tlmič\\w*"],
  short: "Regulačné úseky DNA, aj vyše 10 000 párov báz od génu; na zosilňovač sadajú aktivátory, na tlmič represory.",
  body: "<p class=\"chain\">aktivátor na zosilňovači → slučka DNA → mediátor → Pol II na promótore</p>"
},
{
  id: "izolator", title: "Izolátor (insulator)", kde: "22_transkripcia#sec-22-6",
  match: ["izolátor\\w*", "insulator\\w*"],
  short: "Hranica s bielkovinou CTCF, ktorá s kohezínom vymedzí slučku DNA (TAD), v ktorej sa zosilňovač stretne s promótorom.",
  body: ""
},
{
  id: "proximalne", title: "Blízke a vzdialené regulačné prvky", kde: "22_transkripcia#sec-22-6",
  match: ["blízk\\w* \\(proximáln\\w*\\) prvk\\w*", "proximáln\\w* prvk\\w*"],
  short: "Blízke prvky (TATA, CAAT, GC) sedia pri promótore, vzdialené (zosilňovač, tlmič) aj tisíce párov báz od génu.",
  body: ""
},
{
  id: "transkripcny-faktor", title: "Transkripčný faktor", kde: "22_transkripcia#sec-22-6",
  match: ["transkripčn\\w* faktor\\w*"],
  short: "Bielkovina, ktorá sa viaže na regulačný úsek DNA a prepis zapína alebo tlmí; človek ich má asi 1 600.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Gén odpovedá na kombináciu faktorov – tak vzniká tkanivová špecifickosť.</p>"
},
{
  id: "oct", title: "Oct-1 a Oct-2", kde: "22_transkripcia#sec-22-6",
  match: [], csMatch: ["Oct-[12]", "Oct3/4"],
  short: "Faktory, ktoré viažu oktamér: Oct-1 je vo väčšine buniek, Oct-2 v B-lymfocytoch.",
  body: ""
},
{
  id: "sap1", title: "Sap-1a a SRF", kde: "22_transkripcia#sec-22-6",
  match: [], csMatch: ["Sap-1a?", "SRF"],
  short: "Sap-1a sedí s faktorom SRF na sérovom prvku génu <i>c-fos</i> a sprostredkuje odpoveď na rastový signál.",
  body: ""
},
{
  id: "tert", title: "Promótor TERT", kde: "22_transkripcia#sec-22-6",
  match: [], csMatch: ["TERT", "GABP"],
  short: "Promótor génu telomerázy; mutácia v ňom vytvorí miesto pre faktor GABP a nádorová bunka si zapne telomerázu.",
  body: ""
},
{
  id: "bcl11a", title: "BCL11A a exa-cel", kde: "22_transkripcia#sec-22-6",
  match: ["exa-cel\\w*"], csMatch: ["BCL11A", "GATA1"],
  short: "BCL11A tlmí gény γ-globínu; exa-cel (CRISPR, 2023) preruší miesto GATA1 v jeho erytroidovom zosilňovači a stúpne fetálny hemoglobín.",
  body: ""
},
{
  id: "polrmt", title: "POLRMT", kde: "22_transkripcia#sub-22-2-2",
  match: [], csMatch: ["POLRMT"],
  short: "Mitochondriová RNA-polymeráza, podobná bakteriálnej; prepisuje mtDNA.",
  body: ""
},
{
  id: "centralna-dogma", title: "Centrálna dogma molekulovej biológie", kde: "22_transkripcia#sec-22-1",
  match: ["centráln\\w* dogm\\w*"],
  short: "Crickovo pravidlo smeru informácie: DNA sa kopíruje, prepisuje do RNA a z RNA sa prekladá bielkovina; z bielkoviny sa poradie späť nedostane.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Výnimky sú len medzi nukleovými kyselinami: reverzná transkripcia (RNA → DNA) a kopírovanie RNA podľa RNA pri RNA-vírusoch; prión prenáša tvar, nie poradie.</p>"
},
{
  id: "prekryvajuce-geny", title: "Prekrývajúce sa gény (φX174)", kde: "22_transkripcia#sec-22-1",
  match: ["prekrývajúc\\w* sa gén\\w*"], csMatch: ["φX174"],
  short: "Gény, ktoré čítajú ten istý úsek DNA v inom čítacom rámci; fág φX174 tak má v 5 386 nukleotidoch 11 génov (gén E leží celý v géne D).",
  body: ""
}
);
