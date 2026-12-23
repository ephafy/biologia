/* Glosár — kap. 38 Enzymopatie a farmakogenetika; fakty z pracovne/38_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "enzymopatia", title: "Enzymopatia", kde: "38_enzymopatie_farmakogenetika#sec-38-1",
  match: ["enzymopati\\w*"],
  short: "Porucha, pri ktorej mutácia génu pokazí enzým a zastaví jeden krok látkovej premeny.",
  body: "<p class=\"chain\">mutácia génu → chybný enzým → blok jedného kroku → <b>substrát pred blokom ↑, produkt za blokom ↓</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Podľa toho, odkiaľ prichádza látka, ktorú blok nespracuje (vlastná dráha a potrava, oxidant, liek), sa dá predpovedať, kedy sa porucha prejaví.</p>"
},
{
  id: "pah", title: "Fenylalanínhydroxyláza (PAH)", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["fenylalanínhydroxylá\\w*"], csMatch: ["PAH"],
  short: "Hlavne pečeňový enzým, ktorý mení fenylalanín na tyrozín; potrebuje tetrahydrobiopterín, kyslík a železo.",
  body: "<p class=\"chain\">fenylalanín → PAH (BH4, O₂, Fe) → tyrozín → melanín a ďalšie odbúravanie</p><ul><li>Gén <i>PAH</i> leží na 12q23.2 a má stovky patogénnych variantov.</li></ul>"
},
{
  id: "bh4", title: "Tetrahydrobiopterín (BH4)", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["tetrahydrobiopterín\\w*"], csMatch: ["BH4"],
  short: "Kofaktor fenylalanínhydroxylázy; jeho syntetická podoba sapropterín zvýši u časti pacientov zvyškovú aktivitu enzýmu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Asi 2 % novorodencov so zvýšeným fenylalanínom majú PAH v poriadku a chýba im BH4, preto sa každý s pretrvávajúcou hyperfenylalanémiou vyšetrí aj na jeho deficit.</p>"
},
{
  id: "hyperfenylalanemia", title: "Hyperfenylalanémia", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["hyperfenylalanémi\\w*"],
  short: "Zvýšený fenylalanín v krvi; pri fenylketonúrii vzniká chýbaním PAH, zriedkavejšie chýbaním kofaktora BH4.",
  body: ""
},
{
  id: "sapropterin", title: "Sapropterín, sepiapterín a pegvaliáza", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["sapropterín\\w*", "sepiapterín\\w*", "pegvaliáz\\w*"],
  short: "Lieky pri fenylketonúrii: sapropterín (syntetický BH4) a sepiapterín zvýšia u časti pacientov zvyškovú aktivitu PAH, pegvaliáza chýbajúci enzým nahrádza.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Ku každému bloku sa dá priradiť zásah: menej substrátu, viac zvyškovej aktivity, náhrada enzýmu.</p>"
},
{
  id: "tandemova-ms", title: "Tandemová hmotnostná spektrometria", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["tandemov\\w* hmotnostn\\w* spektrometri\\w*"],
  short: "Metóda, ktorá v kvapke krvi z päty (po 24–72 h od narodenia) zmeria fenylalanín aj pomer fenylalanín/tyrozín; používa sa pri skríningu fenylketonúrie.",
  body: ""
},
{
  id: "hpppd", title: "4-hydroxyfenylpyruvátdioxygenáza", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["4-hydroxyfenylpyruvátdioxygenáz\\w*"],
  short: "Enzým, ktorý v dráhe odbúrania tyrozínu tvorí kyselinu homogentizovú; nitizinón ho brzdí.",
  body: ""
},
{
  id: "hypertyrozinemia", title: "Hypertyrozinémia", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["hypertyrozinémi\\w*"],
  short: "Zvýšený tyrozín; vedľajší účinok nitizinónu, lebo sa hromadí pred zablokovaným krokom, a ohrozuje oko.",
  body: ""
},
{
  id: "chlorid-zelezity", title: "Skúška moču s chloridom železitým", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["chlorid\\w* železit\\w*"],
  short: "Stará skúška moču pri fenylketonúrii: s chloridom železitým sa moč sfarbí zeleno a farba asi po 5 minútach zbledne.",
  body: ""
},
{
  id: "berlingova-skuska", title: "Berlingova skúška", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["Berlingov\\w* skúšk\\w*"],
  short: "Skúška moču pri fenylketonúrii, o ktorej môžeš počuť (farba zelená či modrá); v medzinárodných prameňoch sme ju nenašli. Doložená je skúška s chloridom železitým.",
  body: ""
},
{
  id: "nosic-enzymu", title: "Nosič poruchy enzýmu", kde: "38_enzymopatie_farmakogenetika#sec-38-2",
  match: ["nosičov\\w*", "Nosič\\b"],
  short: "Heterozygot s jednou funkčnou alelou; jeho enzým väčšinou stačí, aby dráha tiekla, a preto neochorie.",
  body: ""
},
{
  id: "tyrozinemia-1", title: "Tyrozinémia typu I", kde: "38_enzymopatie_farmakogenetika#sec-38-3",
  match: ["tyrozinémi\\w* typu I\\b"], csMatch: ["FAH"],
  short: "AR porucha posledného kroku odbúrania tyrozínu: chýba fumarylacetoacetát-hydroláza (gén <i>FAH</i>), hromadí sa toxický fumarylacetoacetát a sukcinylacetón a bez liečby ťažko trpí pečeň a obličky. Lieči sa nitizinónom.",
  body: ""
},
{
  id: "guthrieho-test", title: "Guthrieho test", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["Guthrieho\\b"],
  short: "Starý bakteriálny inhibičný test na fenylketonúriu: β-2-tienylalanín brzdí na agare rast <i>Bacillus subtilis</i>, fenylalanín z disku s kvapkou krvi brzdu zruší a okolo disku vyrastie prstenec kolónií. Dnes ho nahradila tandemová hmotnostná spektrometria.",
  body: ""
},
{
  id: "okularny-albinizmus", title: "Okulárny albinizmus (OA1)", kde: "38_enzymopatie_farmakogenetika#sub-38-3-2",
  match: ["okulárn\\w* albinizm\\w*"], csMatch: ["OA1", "GPR143"],
  short: "Albinizmus, pri ktorom pigment chýba hlavne v zrakovej dráhe; X-viazaný, gén <i>GPR143</i>, postihne aspoň 1 z 60 000 mužov.",
  body: ""
},
{
  id: "oca-geny", title: "Gény okulokutánneho albinizmu", kde: "38_enzymopatie_farmakogenetika#sub-38-3-2",
  match: [], csMatch: ["OCA1", "OCA2", "OCA3", "OCA4", "SLC45A2", "LRMDA", "SLC24A5"],
  short: "Typy sa delia podľa génu: OCA1 – <i>TYR</i> (tyrozináza), OCA2 – <i>OCA2</i>, OCA3 – <i>TYRP1</i>, OCA4 – <i>SLC45A2</i>; ďalšie sú <i>LRMDA</i> a <i>SLC24A5</i>, spolu aspoň 21 génov.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Albinizmus sa triedi podľa génu, nie podľa vzhľadu; v Európe je najčastejší OCA1, v Afrike OCA2.</p>"
},
{
  id: "alkaptonuria", title: "Alkaptonúria", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["alkaptonúri\\w*"],
  short: "Vrodená porucha odbúrania tyrozínu pri chýbajúcej homogentizát-1,2-dioxygenáze; hromadí sa kyselina homogentizová.",
  body: "<p class=\"chain\">chýba HGD → kyselina homogentizová ↑ → močom von, v tkanivách oxidácia na tmavý pigment → <b>tmavý moč, ochronóza, artritída</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Prototyp autozómovo recesívnej choroby, ktorú opísal Garrod.</p>"
},
{
  id: "hgd", title: "Homogentizát-1,2-dioxygenáza (HGD)", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["homogentizát-1,2-dioxygenáz\\w*"], csMatch: ["HGD"],
  short: "Enzým, ktorý v dráhe odbúrania tyrozínu mení kyselinu homogentizovú na maleylacetoacetát; produkt nie je fumarát. Gén <i>HGD</i> leží na 3q13.33.",
  body: ""
},
{
  id: "hga", title: "Kyselina homogentizová (HGA)", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["kyselin\\w* homogentizov\\w*"], csMatch: ["HGA"],
  short: "Medziprodukt odbúrania tyrozínu, ktorý pri alkaptonúrii vzniká, ale nerozloží sa; odchádza močom a v tkanivách sa oxiduje na tmavý pigment.",
  body: ""
},
{
  id: "ochronoza", title: "Ochronóza", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["ochronóz\\w*"],
  short: "Modročierny pigment v spojivovom tkanive (bielko oka, chrupka ušnice, koža), ktorý vzniká po 30. roku pri alkaptonúrii. Je to nález, nie iný názov choroby.",
  body: ""
},
{
  id: "nitizinon", title: "Nitizinón", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["nitizinón\\w*"],
  short: "Liek, ktorý zastaví krok pred blokom: brzdí 4-hydroxyfenylpyruvátdioxygenázu, takže vzniká menej kyseliny homogentizovej a choroba postupuje pomalšie; v Európe schválený.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Cena zásahu: hromadí sa tyrozín a hypertyrozinémia ohrozuje oko.</p>"
},
{
  id: "ochronoticka-artropatia", title: "Ochronotická artropatia", kde: "38_enzymopatie_farmakogenetika#sub-38-3-3",
  match: ["ochronotick\\w* artropati\\w*"],
  short: "Postihnutie chrbtice a veľkých kĺbov pri alkaptonúrii; chrbtica sa zapája zvyčajne v 3. dekáde a röntgen ukáže sploštené, kalcifikované medzistavcové platničky.",
  body: ""
},
{
  id: "galaktozemia", title: "Galaktozémia", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["galaktozémi\\w*"],
  short: "AR porucha premeny galaktózy na glukózu; galaktóza a jej metabolity sa hromadia do toxických hladín. Podľa chýbajúceho enzýmu ide o typ I (GALT), II (galaktokináza) alebo III (epimeráza).",
  body: "<ul><li><b>Typ I</b> — klasická, do niekoľkých dní po mlieku: pečeň, sepsa, katarakta.</li><li><b>Typ II</b> — katarakta, inak málo komplikácií.</li><li><b>Typ III</b> — od formy bez príznakov po ťažkú.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Diéta bez laktózy začatá v prvých 3–10 dňoch zabráni zlyhaniu pečene, sepse a smrti; dlhodobé následky (katarakta, reč, vaječníky) celkom nezastaví.</p>"
},
{
  id: "laktoza", title: "Laktóza a laktáza", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["laktóz\\w*", "laktáz\\w*"],
  short: "Laktóza (mliečny cukor) je glukóza spojená s galaktózou; laktáza ju rozštiepi. Galaktóza prichádza hlavne z laktózy mliečnych výrobkov a dojčenských formúl.",
  body: ""
},
{
  id: "galt", title: "Galaktóza-1-fosfáturidyltransferáza (GALT)", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["galaktóza-1-fosfáturidyltransferáz\\w*"], csMatch: ["GALT"],
  short: "Enzým, ktorý spracuje galaktóza-1-fosfát; pri jeho takmer nulovej aktivite v erytrocytoch vzniká klasická galaktozémia (typ I). Gén <i>GALT</i>.",
  body: ""
},
{
  id: "galaktokinaza", title: "Galaktokináza (GALK1)", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["galaktokináz\\w*"], csMatch: ["GALK1"],
  short: "Enzým, ktorý z galaktózy robí galaktóza-1-fosfát; jeho deficit dáva typ II galaktozémie – kataraktu, inak málo komplikácií. Gén <i>GALK1</i>.",
  body: ""
},
{
  id: "epimeraza", title: "Epimeráza (GALE)", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["epimeráz\\w*"], csMatch: ["GALE"],
  short: "Tretí enzým premeny galaktózy na glukózu: premieňa UDP-galaktózu na UDP-glukózu a späť. Jeho deficit dáva typ III galaktozémie, od formy bez príznakov po ťažkú. Gén <i>GALE</i> (1p36.11).",
  body: ""
},
{
  id: "galaktoza-1-fosfat", title: "Galaktóza-1-fosfát", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["galaktóza-1-fosfát\\w*"],
  short: "Medziprodukt premeny galaktózy, ktorý sa pri deficite GALT hromadí; nad 10 mg/dl v erytrocytoch je znakom klasickej formy.",
  body: ""
},
{
  id: "galaktitol", title: "Galaktitol", kde: "38_enzymopatie_farmakogenetika#sec-38-4",
  match: ["galaktitol\\w*"],
  short: "Metabolit galaktózy, ktorý sa pri galaktozémii hromadí; v šošovke ho tvorí aldosareduktáza a spája sa s kataraktou, v moči sa sleduje pri liečbe.",
  body: ""
},
{
  id: "nadph", title: "NADPH", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: [], csMatch: ["NADPH"],
  short: "Prenášač redukčnej sily, ktorý G6PD tvorí v pentózovom cykle; glutatiónreduktáza s ním vracia glutatión do redukovanej podoby.",
  body: "<p class=\"chain\">G6PD → NADPH → glutatiónreduktáza → redukovaný glutatión → H₂O₂ na vodu</p><p class=\"why\"><b>Prečo to je dôležité.</b> Bez NADPH nemá erytrocyt rezervu proti oxidácii a nový enzým si nevyrobí.</p>"
},
{
  id: "pentozovy-cyklus", title: "Pentózový cyklus", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["pentózov\\w* cykl\\w*"],
  short: "Dráha, ktorej prvý a rýchlosť určujúci krok robí G6PD; tvorí NADPH.",
  body: ""
},
{
  id: "favizmus", title: "Favizmus", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["favizm\\w*", "fava bô\\w*"],
  short: "Hemolýza po zjedení fava bôbov pri deficite G6PD; zodpovedajú za ňu látky vicín a convicín.",
  body: ""
},
{
  id: "spustace-g6pd", title: "Spúšťače hemolýzy pri deficite G6PD", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["dapsón\\w*", "primachín\\w*", "tafenochín\\w*", "rasburikáz\\w*", "pegloticáz\\w*", "naftalén\\w*"],
  short: "Látky, po ktorých erytrocyt s deficitom G6PD hemolyzuje: dapsón, primachín v štandardnej dávke, tafenochín, rasburikáza, pegloticáza, naftalén; spúšťačom je aj infekcia.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pred rizikovým liekom treba stav G6PD poznať: po rasburikáze môže pacient s neznámym stavom hemolyzovať a mať methemoglobinémiu.</p>"
},
{
  id: "metylenova-modra", title: "Metylénová modrá", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["metylénov\\w* modr\\w*"],
  short: "Pri deficite G6PD nepomôže, lebo na účinok potrebuje NADPH, a hemolýzu zhorší – pri deficite sa nepodáva.",
  body: ""
},
{
  id: "farmakogenetika", title: "Farmakogenetika", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["farmakogenetik\\w*"],
  short: "Odbor, ktorý spája rozdiely v génoch s rozdielmi v odpovedi na liek: prečo ten istý liek v tej istej dávke jednému pomôže, druhému nie a tretiemu ublíži.",
  body: "<ul><li><b>Farmakokinetika</b> — gén mení, koľko lieku pôsobí a ako dlho.</li><li><b>Farmakodynamika</b> — gén mení, ako tkanivo na liek odpovie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Variant nie je choroba: prejaví sa až s liekom.</p>"
},
{
  id: "farmakogenomika", title: "Farmakogenomika", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["farmakogenomik\\w*"],
  short: "Skúma vplyv celého genómu naraz na odpoveď na liek; farmakogenetika sleduje jeden gén. NHGRI oba pojmy používa aj ako synonymá.",
  body: ""
},
{
  id: "personalizovana-medicina", title: "Personalizovaná medicína", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["personalizovan\\w* medicín\\w*"],
  short: "Voľba lieku a dávky podľa vlastností pacienta vrátane genotypu, ktorý sa zistí vopred (preemptívne) alebo až pri potrebe lieku (reaktívne).",
  body: ""
},
{
  id: "farmakokinetika", title: "Farmakokinetika", kde: "38_enzymopatie_farmakogenetika#sec-38-7",
  match: ["farmakokinetik\\w*"],
  short: "Čo telo robí s liekom: vstrebanie, premena a vylúčenie; gén tu mení hladinu a trvanie účinku lieku.",
  body: ""
},
{
  id: "farmakodynamika", title: "Farmakodynamika", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["farmakodynamik\\w*"],
  short: "Čo liek robí s telom; gén tu mení bielkovinu, na ktorú liek pôsobí, a hladina lieku býva obvyklá.",
  body: ""
},
{
  id: "polymorfizmus", title: "Polymorfizmus", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["polymorfizm\\w*"],
  short: "Dve a viac variantných podôb tej istej sekvencie v populácii; pri jednonukleotidovom polymorfizme (SNP) aspoň u 1 % ľudí. Zriedkavejší variant sa za polymorfizmus nepočíta.",
  body: ""
},
{
  id: "alozym", title: "Alozým", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["alozým\\w*"],
  short: "Variant jedného génu, ktorý po zámene aminokyselín zmení pohyblivosť enzýmu a elektroforéza ho rozlíši. Izoenzýmy kódujú rôzne gény, alozýmy sú alely jedného génu.",
  body: ""
},
{
  id: "fenotyp-metabolizatora", title: "Fenotyp metabolizátora", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["(?:slab\\w*|intermediárn\\w*|rýchl\\w*|ultrarýchl\\w*|normáln\\w*) metabolizátor\\w*", "metabolizátor\\w*"],
  short: "Skupina ľudí podľa aktivity enzýmu, ktorý liek premieňa: slabý, intermediárny, normálny, rýchly a ultrarýchly metabolizátor.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Riziko závisí od toho, či enzým liek tvorí, alebo odbúra: pri účinnom lieku hrozí slabý metabolizátor, pri prolieku ultrarýchly.</p>"
},
{
  id: "aktivitne-skore", title: "Aktivitné skóre (CPIC)", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: ["aktivitn\\w* skóre\\w*"], csMatch: ["CPIC"],
  short: "Súčet aktivity oboch alel génu; pri CYP2D6 podľa neho CPIC určuje fenotyp. Ultrarýchly má skóre nad 2,25, lebo nesie viac než dve kópie funkčnej alely.",
  body: ""
},
{
  id: "proliek", title: "Proliek", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: ["prolie(?:k|ku|ky|kov|čiv\\w*)"],
  short: "Liek, ktorý začne pôsobiť až po premene enzýmom; pri ňom sa riziká fenotypov obrátia oproti účinnému lieku (kodeín, tamoxifén, klopidogrel).",
  body: "<p class=\"chain\">proliek → enzým → účinná látka</p><p class=\"why\"><b>Prečo to je dôležité.</b> Slabý metabolizátor má málo účinnej látky (slabý účinok), ultrarýchly priveľa (toxicita).</p>"
},
{
  id: "ugt1a1", title: "UGT1A1", kde: "38_enzymopatie_farmakogenetika#sec-38-6",
  match: [], csMatch: ["UGT1A1"],
  short: "Gén, pri ktorom sa v súbore 100 000 genómov našiel variant použiteľný v liečbe spolu s DPYD, NUDT15 a TPMT.",
  body: ""
},
{
  id: "cyp2d6", title: "CYP2D6", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: [], csMatch: ["CYP2D6"],
  short: "Cytochróm P450, ktorý mení kodeín na morfín a tamoxifén na endoxifén; podľa aktivity skóre sa určí fenotyp od slabého po ultrarýchleho metabolizátora.",
  body: ""
},
{
  id: "cyp2c19", title: "CYP2C19", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: [], csMatch: ["CYP2C19"],
  short: "Cytochróm P450, ktorý aktivuje klopidogrel; slabí metabolizátori majú po koronárnej intervencii viac kardiovaskulárnych príhod.",
  body: ""
},
{
  id: "cyp2c9", title: "CYP2C9", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: [], csMatch: ["CYP2C9"],
  short: "Cytochróm P450, ktorý odbúrava S-warfarín, účinnejší z dvoch izomérov; pri alele so zníženou funkciou stačí nižšia dávka.",
  body: ""
},
{
  id: "nat2", title: "NAT2 — N-acetyltransferáza 2", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["N-acetyltransferáz\\w*"], csMatch: ["NAT2"],
  short: "Enzým pečene a čreva, ktorý inaktivuje izoniazid acetyláciou; podľa jeho aktivity sú ľudia rýchli, intermediárni alebo pomalí acetylátori.",
  body: "<p class=\"chain\">izoniazid → NAT2 → inaktívny acetylovaný liek</p>"
},
{
  id: "izoniazid", title: "Izoniazid", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["izoniazid\\w*"],
  short: "Liek na tuberkulózu; pri pomalej acetylácii je jeho hladina v krvi vyššia, a preto častejšie poškodí pečeň.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pomalý acetylátor po izoniazide pravidelne neumiera: má vyššiu hladinu lieku a častejšie hepatotoxicitu a lupus; neuropatia je zriedkavá a súvisí s vitamínom B6.</p>"
},
{
  id: "acetylhydrazin", title: "Acetylhydrazín", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["acetylhydrazín\\w*"],
  short: "Metabolit izoniazidu, z ktorého CYP2E1 tvorí hepatotoxické látky; pomalí acetylátori ho majú viac.",
  body: ""
},
{
  id: "acetylator", title: "Pomalý a rýchly acetylátor", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["(?:rýchl\\w*|pomal\\w*|intermediárn\\w*) acetylátor\\w*", "acetylátor\\w*"],
  short: "Človek podľa aktivity NAT2: pomalý má vyššiu hladinu lieku a väčšie riziko toxicity, rýchly nemusí na liek odpovedať. Pomalých je v mnohých populáciách okolo polovice.",
  body: ""
},
{
  id: "bche", title: "Butyrylcholínesteráza (BChE)", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["butyrylcholínesteráz\\w*", "pseudocholínesteráz\\w*"], csMatch: ["BChE", "BCHE"],
  short: "Plazmatický enzým, ktorý rozkladá sukcinylcholín aj mivakúrium; pri jej deficite trvá svalová blokáda a apnoe aj niekoľko hodín. Gén <i>BCHE</i> leží na 3q26.1–q26.2.",
  body: "<ul><li>Deficit sa dedí najčastejšie AR: homozygotov je 1 z 2 000–5 000, heterozygotov podľa Hardyho–Weinbergovej rovnováhy ≈ 1 z 25 (v biobanke 4,7 %).</li><li>Býva aj získaný (choroba pečene či obličiek, tehotenstvo, popáleniny).</li><li>Náhradou je napríklad rokurónium.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Deficit účinok myorelaxancia predĺži; s „dominantným homozygotom a poddávkovaním“ nesúvisí.</p>"
},
{
  id: "sukcinylcholin", title: "Sukcinylcholín (suxametónium)", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["sukcinylcholín\\w*", "suxametóni\\w*"],
  short: "Depolarizujúce myorelaxans, ktoré v plazme rozkladá butyrylcholínesteráza; nie je „typu kurare“. Môže spustiť aj malígnu hypertermiu.",
  body: ""
},
{
  id: "mivakurium", title: "Mivakúrium", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["mivakúri\\w*"],
  short: "Nedepolarizujúce myorelaxans, ktoré v plazme rozkladá butyrylcholínesteráza.",
  body: ""
},
{
  id: "dibukainove-cislo", title: "Dibukaínové číslo", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["dibukaínov\\w* čísl\\w*"],
  short: "Údaj o tom, o koľko percent dibukaín utlmí butyrylcholínesterázu v sére: norma nad 70, heterozygot 30–70, homozygot atypickej alely 0–30.",
  body: ""
},
{
  id: "tpmt", title: "TPMT — tiopurínmetyltransferáza", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["tiopurínmetyltransferáz\\w*"], csMatch: ["TPMT"],
  short: "Enzým, ktorý spolu s NUDT15 odbúrava tiopuríny; pri nízkej aktivite pribudne aktívnych metabolitov a hrozí ťažký útlm kostnej drene.",
  body: ""
},
{
  id: "nudt15", title: "NUDT15", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: [], csMatch: ["NUDT15"],
  short: "Enzým, ktorý spolu s TPMT odbúrava tiopuríny; pri nízkej aktivite hrozí ťažký útlm kostnej drene.",
  body: ""
},
{
  id: "tiopuriny", title: "Tiopuríny (merkaptopurín, azatioprín)", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["tiopurín\\w*", "azatioprín\\w*"],
  short: "Lieky, ktoré odbúrava TPMT a NUDT15. Homozygot s deficitom vyžaduje ≤ 10 % štandardnej dávky (označenie FDA); CPIC pri malignite: dávka 10-krát nižšia a 3× týždenne.",
  body: ""
},
{
  id: "dpd", title: "DPD — dihydropyrimidíndehydrogenáza", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["dihydropyrimidíndehydrogenáz\\w*"], csMatch: ["DPD", "DPYD"],
  short: "Enzým (gén <i>DPYD</i>), ktorý odbúrava fluoropyrimidíny; jeho deficit spôsobí závažnú až život ohrozujúcu toxicitu, preto sa variant hľadá pred liečbou.",
  body: ""
},
{
  id: "fluoropyrimidiny", title: "5-fluorouracil a kapecitabín", kde: "38_enzymopatie_farmakogenetika#sub-38-7-1",
  match: ["fluorouracil\\w*", "kapecitabín\\w*"],
  short: "Lieky, ktoré odbúrava DPD; pri jej deficite hrozí závažná toxicita.",
  body: ""
},
{
  id: "warfarin", title: "Warfarín", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["warfarín\\w*"],
  short: "Liek, ktorý pôsobí na VKORC1; S-warfarín odbúrava CYP2C9. CPIC počíta dávku z genotypov CYP2C9, VKORC1 a ďalších.",
  body: ""
},
{
  id: "vkorc1", title: "VKORC1", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: [], csMatch: ["VKORC1"],
  short: "Enzým recyklácie vitamínu K a cieľ warfarínu; nositeľ variantu c.-1639G>A potrebuje nižšiu dávku.",
  body: ""
},
{
  id: "kodein", title: "Kodeín", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: ["kodeín\\w*"],
  short: "Proliek, ktorý CYP2D6 mení na morfín: slabému metabolizátorovi bolesť takmer neuľaví, ultrarýchly vytvorí morfínu priveľa.",
  body: "<p class=\"chain\">kodeín → CYP2D6 → morfín → u ultrarýchleho <b>útlm dýchania</b></p><p class=\"why\"><b>Prečo to je dôležité.</b> Po kodeíne zomreli deti po vytrhnutí mandlí; CPIC ultrarýchlym kodeín neodporúča.</p>"
},
{
  id: "tamoxifen", title: "Tamoxifén", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: ["tamoxifén\\w*"],
  short: "Hormonálny proliek, ktorý CYP2D6 mení na účinnejší endoxifén; slabší metabolizátor ho má menej a CPIC mu odporúča inhibítor aromatázy (pred menopauzou spolu s útlmom funkcie vaječníkov).",
  body: ""
},
{
  id: "klopidogrel", title: "Klopidogrel", kde: "38_enzymopatie_farmakogenetika#sub-38-7-2",
  match: ["klopidogrel\\w*"],
  short: "Proliek, ktorý aktivuje CYP2C19; slabí metabolizátori majú po koronárnej intervencii viac kardiovaskulárnych príhod a CPIC im odporúča alternatívu (prasugrel, tikagrelor).",
  body: ""
},
{
  id: "prchave-anestetika", title: "Prchavé anestetiká", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["prchav\\w* anestetik\\w*", "halotán\\w*", "izoflurán\\w*", "sevoflurán\\w*", "desflurán\\w*", "enflurán\\w*"],
  short: "Halotan, izoflurán, sevoflurán, desflurán a enflurán; pri malígnej hypertermii spustia reakciu samy alebo so sukcinylcholínom.",
  body: ""
},
{
  id: "cacna1s", title: "CACNA1S", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: [], csMatch: ["CACNA1S"],
  short: "Gén vápnikového kanála kostrového svalu; zriedkavá príčina malígnej hypertermie (≈ 1 %).",
  body: ""
},
{
  id: "stac3", title: "STAC3", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: [], csMatch: ["STAC3"],
  short: "Gén, v ktorom variant spôsobuje malígnu hypertermiu menej než v 1 % prípadov.",
  body: ""
},
{
  id: "abakavir", title: "Abakavir", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["abakavir\\w*"],
  short: "Liek, pri ktorom hrozí reakcia z precitlivenosti u nositeľa HLA-B*57:01; pred liečbou sa testuje každý pacient a nositeľovi sa nepodá.",
  body: ""
},
{
  id: "hla-b5701", title: "HLA-B*57:01", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: [], csMatch: ["HLA-B\\*57:01"],
  short: "Alela HLA, po ktorej abakavir vyvolá reakciu z precitlivenosti; test vyžaduje FDA aj EMA, no reagovať môže aj negatívny pacient.",
  body: ""
},
{
  id: "hla-b1502", title: "HLA-B*15:02", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: [], csMatch: ["HLA-B\\*15:02"],
  short: "Alela HLA, ktorá silne zvyšuje riziko Stevensovho–Johnsonovho syndrómu a toxickej epidermálnej nekrolýzy po karbamazepíne; častá je v juhovýchodnej Ázii (miestami vyše 15 %), v južnej Ázii 2–4 %, mimo Ázie takmer chýba.",
  body: ""
},
{
  id: "karbamazepin", title: "Karbamazepín", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["karbamazepín\\w*"],
  short: "Liek, po ktorom nositeľ HLA-B*15:02 ťažko reaguje kožou (Stevensov–Johnsonov syndróm, toxická epidermálna nekrolýza).",
  body: ""
},
{
  id: "sjs-ten", title: "Stevensov–Johnsonov syndróm a toxická epidermálna nekrolýza", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["Stevensov\\w*[–-]Johnsonov\\w* syndróm\\w*", "toxick\\w* epidermáln\\w* nekrolýz\\w*"],
  short: "Ťažké reakcie kože a slizníc po lieku; po karbamazepíne ich silne zvyšuje alela HLA-B*15:02.",
  body: ""
},
{
  id: "deficit-g6pd", title: "Deficit G6PD", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["glukóza-6-fosfátdehydrogenáz\\w*", "G6PD"],
  short: "Porucha viazaná na X: erytrocyt nemá dosť NADPH, oxidáciu nezastaví a po infekcii, bôbe alebo niektorých liekoch sa rozpadne.",
  body: ""
},
{
  id: "heinzove-telieska", title: "Heinzove telieska", kde: "38_enzymopatie_farmakogenetika#sec-38-5",
  match: ["Heinzov\\w* telies\\w*"],
  short: "Zrazený oxidovaný hemoglobín v erytrocyte; vidno ho po supravitálnom farbení, napríklad pri deficite G6PD.",
  body: ""
},
{
  id: "maligna-hypertermia", title: "Malígna hypertermia", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["malígn\\w* hypertermi\\w*"],
  short: "Dedičná pohotovosť, pri ktorej inhalačné anestetikum alebo sukcinylcholín vyvolá nekontrolovaný výtok vápnika v svale.",
  body: "<p class=\"chain\">chybný ryanodínový receptor → Ca<sup>2+</sup> tečie → stuhnutie svalov a spotreba ATP → <b>prehriatie, acidóza</b></p>"
},
{
  id: "dantrolen", title: "Dantrolén", kde: "38_enzymopatie_farmakogenetika#sec-38-8",
  match: ["dantrolén\\w*"],
  short: "Liek pri malígnej hypertermii; brzdí ryanodínový receptor, a tým výtok vápnika.",
  body: ""
},
{
  id: "fenylketonuria", title: "Fenylketonúria", kde: "38_enzymopatie_farmakogenetika#sub-38-3-1",
  match: ["fenylketonúri\\w*"], csMatch: ["PKU"],
  short: "Dedičná porucha premeny fenylalanínu; bez liečby trvalo poškodí mozog.",
  body: "<p>Strava s málom fenylalanínu od narodenia väčšinu poškodenia odvráti. Genotyp sa nezmení, zmení sa jeho prejav.</p>"
},
{
  id: "albinizmus", title: "Albinizmus", kde: "38_enzymopatie_farmakogenetika#sub-38-3-2",
  match: ["albinizm\\w*"],
  short: "Dedičná porucha tvorby melanínu; pri type 1 chýba aktivita tyrozinázy a neprejavia sa ani gény odtieňa.",
  body: ""
}
);
