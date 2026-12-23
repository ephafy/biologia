/* Glosár — kap. 51 PCR, klonovanie a sekvenovanie DNA; fakty z pracovne/51_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "taq-polymeraza", title: "Taq polymeráza", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-2",
  match: ["Taq polymeráz\\w*"], csMatch: ["Taq"],
  short: "DNA-polymeráza termofilnej baktérie Thermus aquaticus, ktorá vydrží opakované zahriatie, a tak cykly PCR bežia bez dopĺňania enzýmu.",
  body: ""
},
{
  id: "termocykler", title: "Termocyklér", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-2",
  match: ["termocykl\\w*"],
  short: "Prístroj, ktorý podľa programu mení teplotu a jej trvanie, takže cyklus PCR sa opakuje sám.",
  body: ""
},
{
  id: "pripojenie-primerov", title: "Pripojenie primerov", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-2",
  match: ["pripojeni\\w* primerov", "pripojeni\\w* primer\\w*"],
  short: "Krok cyklu PCR po ochladení na ≈ 50–65 °C: každý primer sa spáruje so svojím miestom na rozpojenej matrici; teplotu určuje Tm primerov.",
  body: ""
},
{
  id: "plato-pcr", title: "Plató PCR", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-2",
  match: ["plató\\w*"],
  short: "Spomalenie zdvojovania po 30–40 cykloch, keď dochádzajú primery a dNTP, hromadia sa vedľajšie produkty a enzým slabne.",
  body: "<p class=\"chain\">dochádzajú zložky → zdvojenie sa spomalí → množstvo na konci neprezradí, koľko bolo na začiatku</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa množstvo meria počas exponenciálnej fázy, nie na konci reakcie.</p>"
},
{
  id: "cdna", title: "cDNA – komplementárna DNA", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-3",
  match: ["komplementárn\\w* DNA"], csMatch: ["cDNA"],
  short: "DNA kópia zrelej mRNA, ktorú vyrobí reverzná transkriptáza; nemá intróny ani promótor.",
  body: "<p class=\"chain\">mRNA → reverzná transkriptáza → 1. vlákno → DNA-polymeráza → dvojvláknová cDNA</p><p class=\"why\"><b>Prečo to je dôležité.</b> Baktéria intróny nevystrihne, preto sa ľudská bielkovina v nej vyrába podľa cDNA.</p>"
},
{
  id: "expresny-vektor", title: "Expresný vektor", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-3",
  match: ["expresn\\w* vektor\\w*"],
  short: "Plazmid s aktívnym promótorom, podľa ktorého baktéria, kvasinka alebo cicavčia bunka prepíše veľa mRNA a vyrobí bielkovinu; promótor dodá cDNA, ktorá ho nemá.",
  body: ""
},
{
  id: "synteza-genu", title: "Syntéza génu in vitro", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-3",
  match: ["syntéz\\w* génu in vitro"],
  short: "Výroba génu mimo bunky: celý gén dá reverzná transkripcia mRNA do cDNA, krátke úseky (primery, sondy) sa syntetizujú chemicky.",
  body: ""
},
{
  id: "cq", title: "Cq (Ct) – kvantifikačný cyklus", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-4",
  match: ["kvantifikačn\\w* cyklus\\w*"], csMatch: ["Cq", "Ct"],
  short: "Cyklus, v ktorom fluorescencia v qPCR prekročí prah; čím viac matrice bolo na začiatku, tým nižšie Cq.",
  body: "<ul><li><b>Rozdiel 3 cykly</b> — pri plnej účinnosti 2³ = 8-krát viac východiskových kópií.</li><li><b>Výsledok</b> — relatívny: porovnáva sa so štandardom alebo kontrolným génom (ΔCq, ΔΔCq).</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Nízke Cq pri covide znamená veľa vírusovej RNA.</p>"
},
{
  id: "dpcr", title: "Digitálna PCR (dPCR)", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-4",
  match: ["digitáln\\w* PCR"], csMatch: ["dPCR"],
  short: "PCR, pri ktorej sa zmes rozdelí do mnohých oddielov (napríklad kvapôčok) s 0, 1 alebo niekoľkými molekulami; z podielu pozitívnych sa podľa Poissonovho rozdelenia vypočíta počet kópií bez kalibračnej krivky.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Je presnejšia ako qPCR, ale v jednej reakcii zmeria menej cieľov.</p>"
},
{
  id: "arms", title: "ARMS – alelovo špecifická PCR", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-4",
  match: ["alelovo špecifick\\w* PCR"], csMatch: ["ARMS"],
  short: "PCR s primerom, ktorého 3′ koniec leží presne na mieste variantu: na inej alele ostane nespárený, polymeráza ho nepredĺži a produkt nevznikne.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Lacno rozlíši alely, napríklad pri genotypizácii SNP.</p>"
},
{
  id: "multiplex-pcr", title: "Multiplexová PCR", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-4",
  match: ["multiplexov\\w* PCR", "multiplex\\w*"],
  short: "PCR s viacerými pármi primerov v jednej skúmavke, ktorá dokáže naraz viac cieľov, napríklad dva vírusy.",
  body: ""
},
{
  id: "selekcny-marker", title: "Selekčný marker", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: ["selekčn\\w* marker\\w*"],
  short: "Gén vo vektore, najčastejšie rezistencie na antibiotikum, vďaka ktorému na médiu s ním rastú len bunky, ktoré vektor prijali.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Antibiotikum plazmid nezmnoží, len vyberie bunky, ktoré ho majú.</p>"
},
{
  id: "klonovanie", title: "Klonovanie génu", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: ["klonovani\\w*"],
  short: "Namnoženie úseku DNA v živej bunke: vložka spojená s vektorom sa replikuje spolu s ním a pri delení prejde do oboch dcérskych buniek.",
  body: "<p class=\"chain\">vložka + vektor → hostiteľ → selekcia → klon → veľa kópií alebo bielkovina</p>"
},
{
  id: "kozmid", title: "Kozmid", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: ["kozmid\\w*"],
  short: "Plazmid s miestom cos fága λ; unesie vložku do ≈ 44 kb.",
  body: ""
},
{
  id: "bac", title: "BAC – bakteriálny umelý chromozóm", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: [], csMatch: ["BAC"],
  short: "Vektor vyrobený z plazmidu F v baktérii E. coli, ktorý unesie vložku 300 kb a viac.",
  body: ""
},
{
  id: "yac", title: "YAC – kvasinkový umelý chromozóm", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: [], csMatch: ["YAC"],
  short: "Vektor do kvasinky, ktorý štandardne unesie ≈ 600 kb, osobitné až 1 400 kb.",
  body: ""
},
{
  id: "kniznica", title: "Knižnica klonov", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-5",
  match: ["knižnic\\w*"],
  short: "Súbor klonov, ktorý v ideálnom prípade nesie aspoň raz každú sekvenciu východiskového materiálu; hľadaný klon sa v nej nájde sondou.",
  body: "<ul><li><b>Genómová</b> — fragmenty z celej DNA vrátane intrónov, dlhé podľa vektora (desiatky kb vo fágu λ či kozmide, stovky kb v BAC či YAC); rovnaká z ktorejkoľvek bunky.</li><li><b>cDNA</b> — len gény prepisované v danom tkanive, type bunky alebo štádiu vývinu.</li></ul>"
},
{
  id: "ddntp", title: "ddNTP – dideoxynukleotid", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["dideoxynukleotid\\w*"], csMatch: ["ddNTP"],
  short: "Štruktúrny analóg dNTP bez 3′-OH: polymeráza ho zabuduje, ale ďalší nukleotid sa nemá na čo naviazať, a tak reťazec skončí.",
  body: "<p class=\"chain\">ddNTP zabudovaný → chýba 3′-OH → reťazec skončí na známej báze</p>"
},
{
  id: "sanger", title: "Sangerovo sekvenovanie", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["Sangerov\\w*"],
  short: "Metóda z roku 1977, pri ktorej ddNTP ukončia reťazec na náhodnom mieste; fragmenty usporiadané podľa dĺžky dajú poradie báz, ako ho číta kapilárna elektroforéza s fluorescenciou.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Prečíta jeden úsek do ≈ 1 000 báz; dnes slúži najmä na overenie variantu.</p>"
},
{
  id: "ngs", title: "Sekvenovanie novej generácie (NGS)", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["sekvenovani\\w* novej generácie"], csMatch: ["NGS"],
  short: "Čítanie miliónov rôznych molekúl naraz: z každého kúska DNA vznikne klaster ≈ 1 000 kópií a klastre sa čítajú v cykloch paralelne.",
  body: ""
},
{
  id: "dlhe-citania", title: "Dlhé čítania", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["dlh\\w* čítani\\w*"],
  short: "Sekvenovanie jednotlivých molekúl s desiatkami kb (PacBio, Oxford Nanopore); zachytí štruktúrne varianty a oblasti, ktoré krátke čítania nezarovnajú.",
  body: ""
},
{
  id: "pokrytie-seq", title: "Pokrytie", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["pokryti\\w* 30×", "pokryti\\w*"],
  short: "Koľkokrát sa každé miesto genómu priemerne prečíta; pri 30× zachytí NGS aj variant, ktorý nesie len menšina molekúl.",
  body: ""
},
{
  id: "panel", title: "Panel génov", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: ["panel\\w* gén\\w*", "panel\\w*"],
  short: "Sekvenovanie vybraných génov jednej skupiny chorôb; užšie než exóm a genóm.",
  body: ""
},
{
  id: "t2t", title: "T2T-CHM13", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-6",
  match: [], csMatch: ["T2T-CHM13", "T2T"],
  short: "Prvá sekvencia ľudského genómu bez medzier pre všetky chromozómy okrem Y (2022; 3,055 mld. bp); doplnila ≈ 8 %, ktoré chýbali v sekvencii z roku 2003.",
  body: ""
},
{
  id: "mrd", title: "MRD – zvyšková choroba", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-7",
  match: ["zvyškov\\w* leukémi\\w*", "zvyškov\\w* chorob\\w*"], csMatch: ["MRD"],
  short: "Malý počet nádorových buniek, ktorý po liečbe ostane a bežné vyšetrenie ho nezachytí; PCR ho sleduje s citlivosťou ≈ 10⁻⁵, fúzny transkript až 10⁻⁶.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Stúpajúca hladina ohlási relaps.</p>"
},
{
  id: "ctdna", title: "ctDNA – cirkulujúca nádorová DNA", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-7",
  match: ["cirkulujúc\\w* nádorov\\w* DNA"], csMatch: ["ctDNA"],
  short: "Úseky nádorovej DNA v krvi; vyšetrujú sa qPCR, dPCR a NGS.",
  body: ""
},
{
  id: "poisson", title: "Poissonovo rozdelenie", kde: "51_pcr_klonovanie_sekvenovanie#sec-51-4",
  match: ["Poissonov\\w*"],
  short: "Rozdelenie, ktoré opisuje, koľko molekúl pripadne do jedného oddielu, keď sa zmes rozdelí náhodne; z podielu pozitívnych (a teda prázdnych) oddielov sa vypočíta priemerný počet kópií na oddiel.",
  body: ""
},
{
  id: "referencny-gen", title: "Referenčný (kontrolný) gén", kde: "51_pcr_klonovanie_sekvenovanie#sub-51-4-2",
  match: ["referenčn\\w* (?:\\(kontroln\\w*\\) )?gén\\w*", "kontroln\\w* gén\\w*"],
  short: "Udržiavací gén, ktorý bunka prepisuje stále (napríklad GAPDH, ACTB); v qPCR sa k nemu vzťahuje cieľový gén, aby sa vyrovnalo rôzne množstvo RNA vo vzorkách.",
  body: "<p class=\"chain\">ΔCq = Cq cieľa − Cq referencie</p><p class=\"why\"><b>Prečo to je dôležité.</b> Stálosť referencie treba overiť pre tkanivo; nestála skreslí výsledok.</p>"
},
{
  id: "gapdh", title: "GAPDH", kde: "51_pcr_klonovanie_sekvenovanie#sub-51-4-2",
  match: [], csMatch: ["GAPDH", "ACTB"],
  short: "Gén glyceraldehyd-3-fosfátdehydrogenázy, enzýmu glykolýzy; bunka ho prepisuje stále, preto slúži ako referenčný gén v qPCR.",
  body: ""
},
{
  id: "skladovanie-vzorky", title: "Skladovanie vzorky", kde: "51_pcr_klonovanie_sekvenovanie#sub-51-4-2",
  match: ["skladovan\\w* vzor\\w*"],
  short: "Čas a teplota medzi odberom a meraním; RNA v teple rozkladajú RNázy, preto sa vzorky mrazia (−80 °C).",
  body: ""
}
);
