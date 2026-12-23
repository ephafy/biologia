/* Glosár — kap. 49 Imunogenetika (receptory lymfocytov a HLA); fakty z pracovne/49_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "vrodena-imunita", title: "Vrodená (nešpecifická) imunita", kde: "49_imunogenetika#sec-49-1",
  match: ["vroden\\w* imunit\\w*", "nešpecifick\\w* imunit\\w*"],
  short: "Rýchla obrana v mieste infekcie; jej bunky mikrób pohltia a odnesú do periférneho lymfatického orgánu, kde ho ukážu lymfocytom.",
  body: ""
},
{
  id: "adaptivna-imunita", title: "Adaptívna (špecifická) imunita", kde: "49_imunogenetika#sec-49-1",
  match: ["adaptívn\\w* imunit\\w*", "špecifick\\w* imunit\\w*"],
  short: "Obrana mierená na konkrétny antigén; lymfocyty zvyčajne reagujú až po aktivácii vrodenej imunity.",
  body: "<ul><li><b>Humorálna odpoveď</b> — plazmatické bunky vylučujú protilátky.</li><li><b>Bunková odpoveď</b> — T-lymfocyty zabíjajú alebo pomáhajú.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Receptor lymfocytu si bunka skladá sama, preto je odpoveď špecifická aj pamäťová.</p>"
},
{
  id: "antigen", title: "Antigén", kde: "49_imunogenetika#sec-49-1",
  match: ["antigén\\w*(?! H)"],
  short: "Molekula, ktorú rozpozná protilátka alebo receptor lymfocytu; často bielkovina, významné sú aj polysacharidy puzdra baktérie.",
  body: ""
},
{
  id: "epitop", title: "Epitop (antigénna determinanta)", kde: "49_imunogenetika#sec-49-1",
  match: ["epitop\\w*", "antigénn\\w* determinant\\w*"],
  short: "Malá časť antigénu, ktorú viaže protilátka alebo receptor lymfocytu; antigén ich nesie spravidla viac.",
  body: ""
},
{
  id: "hapten", title: "Haptén", kde: "49_imunogenetika#sec-49-1",
  match: ["haptén\\w*"],
  short: "Malá molekula, ktorú protilátka naviaže, no protilátky proti nej vzniknú až po pripojení na väčšiu bielkovinu.",
  body: ""
},
{
  id: "centralne-lymfaticke-organy", title: "Centrálne lymfatické orgány", kde: "49_imunogenetika#sec-49-1",
  match: ["centráln\\w* lymfatick\\w* orgán\\w*"],
  short: "Miesto vzniku lymfocytov: kostná dreň (u plodu pečeň) pre B-lymfocyty a týmus pre T-lymfocyty.",
  body: ""
},
{
  id: "periferne-lymfaticke-organy", title: "Periférne lymfatické orgány", kde: "49_imunogenetika#sec-49-1",
  match: ["periférn\\w* lymfatick\\w* orgán\\w*"],
  short: "Uzliny a slezina, kde lymfocyt stretne antigén a môže sa aktivovať.",
  body: ""
},
{
  id: "humoralna-odpoved", title: "Humorálna odpoveď", kde: "49_imunogenetika#sec-49-1",
  match: ["humoráln\\w* odpoveď\\w*", "humoráln\\w* odpove\\w*"],
  short: "Odpoveď, pri ktorej plazmatické bunky vylučujú protilátky.",
  body: ""
},
{
  id: "bunkova-odpoved", title: "Bunková odpoveď", kde: "49_imunogenetika#sec-49-1",
  match: ["bunkov\\w* odpoveď\\w*"],
  short: "Odpoveď T-lymfocytov: cytotoxické zabíjajú infikované bunky, pomocné pomáhajú iným bunkám.",
  body: ""
},
{
  id: "nk-bunka", title: "NK bunka (prirodzený zabíjač)", kde: "49_imunogenetika#sec-49-1",
  match: ["NK bunk\\w*", "prirodzen\\w* zabíjač\\w*"], csMatch: ["NK"],
  short: "Cytotoxický lymfocyt vrodenej imunity bez receptora pre konkrétny antigén; apoptózou zabije bunku s vírusom či nádorovú, ktorá má na povrchu málo HLA triedy I.",
  body: ""
},
{
  id: "bcr-receptor", title: "BCR (receptor B-lymfocytu)", kde: "49_imunogenetika#sec-49-2",
  match: ["receptor\\w* B-lymfocyt\\w*"], csMatch: ["BCR", "\\(BCR\\)", "z BCR"],
  short: "Membránová forma protilátky na povrchu B-lymfocytu; od vylučovanej sa líši koncom ťažkého reťazca.",
  body: ""
},
{
  id: "tazky-lahky-retazec", title: "Ťažký a ľahký reťazec", kde: "49_imunogenetika#sec-49-2",
  match: ["ťažk\\w* reťaz\\w*", "ľahk\\w* reťaz\\w*"],
  short: "Protilátku tvoria dva zhodné ťažké (≈ 440 aminokyselín) a dva zhodné ľahké reťazce (≈ 220) zopnuté disulfidovými mostíkmi.",
  body: ""
},
{
  id: "variabilna-cast", title: "Variabilná a konštantná časť", kde: "49_imunogenetika#sec-49-2",
  match: ["variabiln\\w* čas\\w*", "konštantn\\w* čas\\w*"],
  short: "Prvých ≈ 110 aminokyselín od N-konca reťazca (V) určuje špecifitu, zvyšok (C) účinok a triedu.",
  body: ""
},
{
  id: "cdr", title: "CDR (hypervariabilné slučky)", kde: "49_imunogenetika#sec-49-2",
  match: [], csMatch: ["CDR\\d?(?:–3)?", "CDR1–3"],
  short: "Tri slučky z V-častí ťažkého aj ľahkého reťazca, ktoré skladajú väzbové miesto; CDR3 vzniká v spoji segmentov, preto nesie najviac rozmanitosti.",
  body: ""
},
{
  id: "fab-fc", title: "Fab a Fc", kde: "49_imunogenetika#sec-49-2",
  match: ["fragment\\w* Fab"], csMatch: ["Fab", "Fc"],
  short: "Papaín rozštiepi protilátku na dva Fab, ktoré viažu antigén (celý ľahký reťazec a V-časť a prvú konštantnú doménu (CH1) ťažkého reťazca), a Fc, ktorý nesie účinok.",
  body: "<p class=\"chain\">Fab → väzba epitopu · Fc → trieda a účinok</p><p class=\"why\"><b>Prečo to je dôležité.</b> Fab nie je ľahký reťazec; Fc tvorí zvyšok oboch ťažkých reťazcov.</p>"
},
{
  id: "kappa-lambda", title: "Ľahký reťazec κ a λ", kde: "49_imunogenetika#sec-49-2",
  match: ["ľahk\\w* reťaz\\w* [κλ]"], csMatch: ["κ", "λ"],
  short: "Dva druhy ľahkého reťazca, ktoré sú funkčne rovnaké; molekula nesie vždy dva rovnaké.",
  body: ""
},
{
  id: "izotyp", title: "Trieda (izotyp) protilátky", kde: "49_imunogenetika#sec-49-2",
  match: ["izotyp\\w*", "tried\\w* protilát\\w*"],
  short: "Určuje ju C-časť ťažkého reťazca: IgM (μ), IgD (δ), IgG (γ), IgE (ε), IgA (α).",
  body: ""
},
{
  id: "igd", title: "IgD", kde: "49_imunogenetika#sec-49-2",
  match: [], csMatch: ["IgD"],
  short: "Trieda protilátok, ktorá sa vylučuje len málo; spolu s IgM je receptorom B-lymfocytu.",
  body: ""
},
{
  id: "ige", title: "IgE", kde: "49_imunogenetika#sec-49-2",
  match: [], csMatch: ["IgE"],
  short: "Trieda protilátok, ktorej je v krvi len stopa, lebo sedí na žírnych bunkách; spúšťa alergiu a je vysoký pri Omennovom syndróme.",
  body: ""
},
{
  id: "genove-segmenty", title: "Génové segmenty V, D, J, C", kde: "49_imunogenetika#sub-49-3-1",
  match: ["génov\\w* segment\\w*", "segment\\w* [VDJC]\\b"],
  short: "Oddelené úseky DNA lokusu protilátky: V (variabilný), D (diverzitný, len ťažký reťazec), J (spájací) a C (konštantný).",
  body: "<p class=\"chain\">ťažký reťazec: V + D + J + C · ľahký: V + J + C</p>"
},
{
  id: "lokusy-ig", title: "Lokusy IGH, IGK, IGL", kde: "49_imunogenetika#sub-49-3-1",
  match: [], csMatch: ["IGH", "IGK", "IGL"],
  short: "Tri lokusy protilátok: IGH (ťažký reťazec, 14q32.33), IGK (κ, 2p11) a IGL (λ, 22q11).",
  body: ""
},
{
  id: "rss", title: "Rekombinačná signálna sekvencia (RSS)", kde: "49_imunogenetika#sub-49-3-2",
  match: ["rekombinačn\\w* signáln\\w* sekvenci\\w*"], csMatch: ["RSS"],
  short: "Značka pri segmente: heptamér CACAGTG, medzerník s 12 alebo 23 nukleotidmi a nonamér; v nej strihá RAG.",
  body: ""
},
{
  id: "pravidlo-12-23", title: "Pravidlo 12/23", kde: "49_imunogenetika#sub-49-3-2",
  match: ["pravidl\\w* 12/23"],
  short: "Spojí sa len segment s medzerníkom 12 so segmentom s medzerníkom 23.",
  body: "<p class=\"chain\">V (23) a J (23) ťažkého reťazca sa nespoja → D (12) musí ležať medzi nimi</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto V ťažkého reťazca nepreskočí D.</p>"
},
{
  id: "vdj-rekombinacia", title: "V(D)J rekombinácia", kde: "49_imunogenetika#sub-49-3-2",
  match: ["V\\(D\\)J(?: rekombináci\\w*)?"],
  short: "Skladanie V-exónu z jedného V, D a J segmentu v B- aj T-lymfocyte; strihá RAG1/2 a konce spojí NHEJ.",
  body: "<p class=\"chain\">D–J → V–DJ → vystrihnutie DNA medzi nimi → jedinečný V-exón</p>"
},
{
  id: "junkcna-diverzita", title: "Junkčná diverzita", kde: "49_imunogenetika#sub-49-3-2",
  match: ["junkčn\\w* diverzit\\w*"],
  short: "Rozmanitosť z nepresného spoja segmentov: konce strácajú nukleotidy a pribúdajú P- a N-nukleotidy.",
  body: ""
},
{
  id: "p-n-nukleotidy", title: "P- a N-nukleotidy", kde: "49_imunogenetika#sub-49-3-2",
  match: ["[PN]-nukleotid\\w*"],
  short: "Nukleotidy pridané v spoji: P z otvorenej vlásenky, N bez predlohy pridáva TdT.",
  body: ""
},
{
  id: "tdt-enzym", title: "TdT (terminálna deoxynukleotidyltransferáza)", kde: "49_imunogenetika#sub-49-3-2",
  match: ["terminálna deoxynukleotidyltransferáz\\w*", "termináln\\w* deoxynukleotidyltransferáz\\w*"], csMatch: ["TdT"],
  short: "Enzým, ktorý pridá N-nukleotidy bez predlohy do spoja segmentov, hlavne v ťažkom reťazci.",
  body: ""
},
{
  id: "alelicka-exkluzia", title: "Alelická a izotypová exklúzia", kde: "49_imunogenetika#sec-49-4",
  match: ["alelick\\w* exklúzi\\w*", "izotypov\\w* exklúzi\\w*"],
  short: "Po prvom funkčnom spoji sa preskupovanie vypne: z dvoch alel ťažkého reťazca sa použije jedna a ľahký reťazec je len κ, alebo len λ.",
  body: "<p class=\"chain\">funkčný spoj IGH → stop druhej alele → jeden klon, jedna špecifita</p><p class=\"why\"><b>Prečo to je dôležité.</b> Zaručí, že každý B-lymfocyt nesie receptor jedinej špecificity.</p>"
},
{
  id: "klonalna-selekcia", title: "Klonálna selekcia", kde: "49_imunogenetika#sec-49-4",
  match: ["klonáln\\w* selekci\\w*"],
  short: "Lymfocyt je zaviazaný k jednému epitopu skôr, než ho stretne; antigén vyberie klon, ktorý sa potom namnoží.",
  body: "<p class=\"chain\">rozpoznanie → množenie → efektorová fáza</p>"
},
{
  id: "pamatova-bunka", title: "Pamäťový lymfocyt", kde: "49_imunogenetika#sec-49-4",
  match: ["pamäťov\\w* (?:bunk\\w*|lymfocyt\\w*)"],
  short: "Potomok aktivovaného klonu, ktorý žije celý život a pri ďalšom stretnutí reaguje rýchlejšie; efektorové bunky žijú dni až týždne.",
  body: ""
},
{
  id: "aid", title: "AID (cytidíndeamináza)", kde: "49_imunogenetika#sec-49-5",
  match: ["aktiváciou indukovan\\w* cytidíndeaminá\\w*"], csMatch: ["AID", "AICDA"],
  short: "Enzým aktivovaného B-lymfocytu (gén AICDA), ktorý spúšťa somatickú hypermutáciu aj prepnutie triedy.",
  body: ""
},
{
  id: "shm", title: "Somatická hypermutácia (SHM)", kde: "49_imunogenetika#sec-49-5",
  match: ["somatick\\w* hypermutáci\\w*"], csMatch: ["SHM"],
  short: "Bodové mutácie vo V-časti protilátky v aktivovanom B-lymfocyte, asi milión-krát častejšie než inde; antigén potom vyberie pevnejšie viažuce klony.",
  body: ""
},
{
  id: "afinitne-dozrievanie", title: "Afinitné dozrievanie", kde: "49_imunogenetika#sec-49-5",
  match: ["afinitn\\w* dozrievani\\w*"],
  short: "Zlepšovanie väzby protilátok v priebehu odpovede, lebo sa delia bunky s lepším receptorom.",
  body: "<p class=\"chain\">hypermutácia → výber antigénom → delenie ⟳ → pevnejšia väzba</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto protilátky neskorej odpovede viažu pevnejšie než prvé.</p>"
},
{
  id: "csr", title: "Prepnutie triedy (CSR)", kde: "49_imunogenetika#sec-49-5",
  match: ["prepnuti\\w* tried\\w*", "prepínani\\w* tried\\w*"], csMatch: ["CSR"],
  short: "Rekombinácia medzi prepínacími oblasťami: V-exón ostane, mení sa C-časť, takže špecifita je rovnaká a účinok iný; je nevratné a vždy produktívne.",
  body: ""
},
{
  id: "prepinacie-oblasti", title: "Prepínacie oblasti", kde: "49_imunogenetika#sec-49-5",
  match: ["prepínaci\\w* oblast\\w*"],
  short: "Úseky DNA pred génmi C ťažkého reťazca, medzi ktorými prebehne prepnutie triedy.",
  body: ""
},
{
  id: "tcr", title: "TCR (receptor T-lymfocytu)", kde: "49_imunogenetika#sec-49-6",
  match: ["receptor\\w* T-lymfocyt\\w*"], csMatch: ["TCR"],
  short: "Receptor α:β (väčšina) alebo γ:δ, skladaný V(D)J ako protilátka; vidí peptid na HLA, len v membráne, nemutuje a triedu nemení.",
  body: ""
},
{
  id: "lokusy-tcr", title: "Lokusy TRA, TRB, TRG, TRD", kde: "49_imunogenetika#sec-49-6",
  match: [], csMatch: ["TRA", "TRB", "TRG", "TRD"],
  short: "Gény reťazcov TCR: TRA a TRD na 14q11.2, TRB na 7q34, TRG na 7p14; TRD leží vnútri TRA, preto ho preskupenie α vystrihne.",
  body: ""
},
{
  id: "pozitivna-selekcia", title: "Pozitívna selekcia T-lymfocytov", kde: "49_imunogenetika#sec-49-6",
  match: ["pozitívn\\w* selekci\\w*"],
  short: "V kôre týmusu prežije T-lymfocyt, ktorého TCR viaže vlastné HLA s vlastným peptidom.",
  body: ""
},
{
  id: "negativna-selekcia", title: "Negatívna selekcia T-lymfocytov", kde: "49_imunogenetika#sec-49-6",
  match: ["negatívn\\w* selekci\\w*"],
  short: "Apoptóza T-lymfocytu, ktorého TCR viaže vlastné HLA príliš silno.",
  body: ""
},
{
  id: "centralna-tolerancia", title: "Centrálna tolerancia", kde: "49_imunogenetika#sec-49-6",
  match: ["centráln\\w* tolerancia\\w*", "centráln\\w* toleranci\\w*"],
  short: "Tolerancia voči vlastnému, ktorá vznikne v týmuse vyradením bunky s príliš silnou väzbou na vlastné HLA.",
  body: ""
},
{
  id: "hla", title: "HLA (ľudský leukocytový antigén)", kde: "49_imunogenetika#sec-49-7",
  match: ["ľudsk\\w* leukocytov\\w* antigén\\w*"], csMatch: ["HLA"],
  short: "Ľudský hlavný histokompatibilný komplex (6p21.3, ≈ 260 génov na ≈ 4 Mb): zdedené gény molekúl, ktoré ukazujú peptid T-lymfocytom; najpolymorfnejšie gény človeka.",
  body: ""
},
{
  id: "mhc", title: "MHC (hlavný histokompatibilný komplex)", kde: "49_imunogenetika#sec-49-7",
  match: ["hlavn\\w* histokompatibiln\\w* komplex\\w*"], csMatch: ["MHC"],
  short: "Oblasť na 6p21.3 s génmi HLA triedy I a II a niektorými génmi triedy III (komplement, TNF).",
  body: ""
},
{
  id: "hla-trieda-i", title: "HLA triedy I", kde: "49_imunogenetika#sec-49-7",
  match: ["HLA triedy I(?!I)", "trieda I(?!I)"],
  short: "Molekuly HLA-A, -B, -C na všetkých bunkách s jadrom (nie na erytrocyte); ukážu peptid z cytosolu bunkám CD8.",
  body: ""
},
{
  id: "hla-trieda-ii", title: "HLA triedy II", kde: "49_imunogenetika#sec-49-7",
  match: ["HLA triedy II", "trieda II"],
  short: "Páry α a β DR, DQ, DP na bunkách prezentujúcich antigén; ukážu peptid z vezikúl bunkám CD4.",
  body: ""
},
{
  id: "apc-bunka", title: "Bunka prezentujúca antigén (APC)", kde: "49_imunogenetika#sec-49-7",
  match: ["bunk\\w* prezentujúc\\w* antigén\\w*"], csMatch: ["\\(APC\\)"],
  short: "Bunka s HLA triedy II – B-lymfocyt, makrofág, dendritická bunka –, ktorá ukáže peptid T-lymfocytom CD4.",
  body: ""
},
{
  id: "cd8", title: "CD8", kde: "49_imunogenetika#sec-49-7",
  match: [], csMatch: ["CD8"],
  short: "Bielkovina cytotoxických T-lymfocytov, ktorá viaže HLA triedy I.",
  body: ""
},
{
  id: "cd4", title: "CD4", kde: "49_imunogenetika#sec-49-7",
  match: [], csMatch: ["CD4"],
  short: "Bielkovina pomocných T-lymfocytov, ktorá viaže HLA triedy II.",
  body: ""
},
{
  id: "hla-typizacia", title: "Typizácia HLA", kde: "49_imunogenetika#sec-49-7",
  match: ["typizáci\\w* HLA", "sérologick\\w* typizáci\\w*"], csMatch: ["SSO", "SSP", "NGS"],
  short: "Zistenie alel HLA: do polovice 90. rokov protilátkami, potom PCR (SSO, SSP) a sekvenovaním, dnes NGS s vysokým rozlíšením.",
  body: ""
},
{
  id: "hla-identicky", title: "HLA-identický a haploidentický", kde: "49_imunogenetika#sub-49-8-1",
  match: ["HLA-identick\\w*", "haploidentick\\w*"],
  short: "HLA-identický súrodenec je zhodný v oboch haplotypoch (25 %), haploidentický v jednom (50 %); rodič a dieťa sú vždy haploidentickí.",
  body: "<p class=\"chain\">otec a/b × matka c/d → ac, ad, bc, bd po 1/4</p>"
},
{
  id: "gvhd", title: "Reakcia štepu proti hostiteľovi (GVHD)", kde: "49_imunogenetika#sub-49-8-3",
  match: ["reakci\\w* štepu proti hostiteľovi"], csMatch: ["GVHD"],
  short: "T-lymfocyty darcu napadnú tkanivá príjemcu pri HSCT; vznikne aj po HLA-identickom súrodencovi, lebo ich cieľom sú minoritné histokompatibilné antigény.",
  body: ""
},
{
  id: "minor-h-antigeny", title: "Minoritné histokompatibilné antigény", kde: "49_imunogenetika#sub-49-8-3",
  match: ["minoritn\\w* histokompatibiln\\w* antigén\\w*"],
  short: "Polymorfné peptidy z génov mimo HLA, proti ktorým reagujú T-lymfocyty darcu aj pri plnej zhode HLA.",
  body: ""
},
{
  id: "dsa", title: "DSA (protilátky proti HLA darcu)", kde: "49_imunogenetika#sub-49-8-3",
  match: ["protilátk\\w* proti HLA darcu"], csMatch: ["DSA"],
  short: "Protilátky príjemcu proti HLA darcu; pri HSCT sa treba vyhnúť takému darcovi, pri obličke ich hľadá krížová skúška.",
  body: ""
},
{
  id: "primarna-imunodeficiencia", title: "Primárna imunodeficiencia", kde: "49_imunogenetika#sub-49-9-1",
  match: ["primárn\\w* imunodeficienci\\w*", "vrodených poruchách imunity", "vrodené poruchy imunity"], csMatch: ["IUIS"],
  short: "Vrodená porucha imunity z variantov génov vývinu alebo práce imunity; IUIS (2024) pozná 508 génov.",
  body: ""
},
{
  id: "deficit-iga", title: "Selektívny deficit IgA", kde: "49_imunogenetika#sub-49-9-1",
  match: ["selektívn\\w* deficit\\w* IgA"],
  short: "Najčastejšia jednotlivá primárna imunodeficiencia: približne 1 z 300–700 ľudí európskeho pôvodu.",
  body: ""
},
{
  id: "scid", title: "Ťažká kombinovaná imunodeficiencia (SCID)", kde: "49_imunogenetika#sub-49-9-1",
  match: ["ťažk\\w* kombinovan\\w* imunodeficienci\\w*"], csMatch: ["SCID"],
  short: "Najťažšia porucha T-lymfocytov, často aj B a NK buniek; ≈ 1 z 58 000 novorodencov, bez HSCT alebo génovej terapie smrteľná.",
  body: ""
},
{
  id: "x-scid", title: "X-SCID (IL2RG)", kde: "49_imunogenetika#sub-49-9-1",
  match: ["X-SCID"], csMatch: ["IL2RG"],
  short: "X-viazaná forma z variantu génu IL2RG; chýbajú T a NK bunky, B-lymfocyty sú (T–B+NK–).",
  body: "<p class=\"chain\">variant IL2RG → chýba reťazec γ → bez signálu IL-7 a IL-15 → bez T a NK buniek</p>"
},
{
  id: "retazec-gamma", title: "Spoločný reťazec γ", kde: "49_imunogenetika#sub-49-9-1",
  match: ["spoločn\\w* reťaz\\w* γ"],
  short: "Súčasť cytokínových receptorov, ktorú kóduje IL2RG; prenáša signál IL-7 a IL-15.",
  body: ""
},
{
  id: "deficit-ada", title: "Deficit ADA", kde: "49_imunogenetika#sub-49-9-1",
  match: ["deficit\\w* ADA", "ADA-SCID"],
  short: "Autozomálne recesívny deficit enzýmu odbúravania purínov; toxické metabolity adenínu zabíjajú lymfocyty všetkých línií, asi 80 % chorých ochorie ako dojčatá.",
  body: ""
},
{
  id: "deficit-rag", title: "Deficit RAG a Omennov syndróm", kde: "49_imunogenetika#sub-49-9-1",
  match: ["deficit\\w* RAG", "Omennov\\w* syndróm\\w*"],
  short: "Bez V(D)J rekombinácie niet receptora, chýbajú T aj B-lymfocyty; hypomorfný variant dá „netesný“ SCID s erytrodermiou, eozinofíliou a vysokým IgE (Omenn).",
  body: ""
},
{
  id: "xla", title: "X-viazaná agamaglobulinémia (XLA)", kde: "49_imunogenetika#sub-49-9-1",
  match: ["X-viazan\\w* agamaglobulinémi\\w*"], csMatch: ["XLA", "BTK"],
  short: "Variant BTK zastaví zrenie B-lymfocytov: CD19+ buniek < 1 %, IgG typicky < 2 g/l; liečba substitúciou protilátok.",
  body: ""
},
{
  id: "hyper-igm", title: "Syndróm hyper-IgM", kde: "49_imunogenetika#sub-49-9-1",
  match: ["syndróm\\w* hyper-IgM"],
  short: "Porucha prepnutia triedy: najčastejšie X-viazaná, keď T-lymfocytu chýba ligand CD40 (gén CD40LG); vzácnejšie chýba enzým AID (AICDA). IgG a IgA nízke, IgM normálny alebo vysoký.",
  body: ""
},
{
  id: "mikroflora", title: "Mikroflóra (normálna)", kde: "49_imunogenetika#sec-49-1",
  match: ["mikroflór\\w*"],
  short: "Neškodné mikróby na koži a slizniciach; s pôvodcami chorôb súťažia o živiny a miesta prichytenia, preto ich úbytok po antibiotikách uľahčí nákazu.",
  body: ""
},
{
  id: "trec", title: "TREC a skríning SCID", kde: "49_imunogenetika#sub-49-9-1",
  match: ["kruh\\w* TREC"], csMatch: ["TREC"],
  short: "Kruhy DNA vystrihnuté pri preskupení TCR; PCR z kvapky krvi novorodenca ich zmeria, málo TREC = málo nových T-lymfocytov.",
  body: ""
},
{
  id: "molekulova-mimikria", title: "Molekulová mimikria", kde: "49_imunogenetika#sub-49-9-2",
  match: ["molekulov\\w* mimikri\\w*"],
  short: "Peptid mikróba podobný vlastnému antigénu spustí skríženú reakciu proti vlastnému tkanivu.",
  body: ""
},
{
  id: "hla-b27", title: "HLA-B27", kde: "49_imunogenetika#sub-49-9-2",
  match: [], csMatch: ["B27"],
  short: "Alela HLA triedy I u ≈ 90 % chorých s ankylozujúcou spondylitídou, no aj u ≈ 8 % ľudí v strednej Európe, z ktorých ochorie 1–5 %.",
  body: ""
},
{
  id: "ankylozujuca-spondylitida", title: "Ankylozujúca spondylitída", kde: "49_imunogenetika#sub-49-9-2",
  match: ["ankylozujúc\\w* spondylitíd\\w*"],
  short: "Zápalová choroba chrbtice spojená s HLA-B27; alela riziko zvýši, chorobu nespôsobí ani nevylúči.",
  body: ""
},
{
  id: "celiakia", title: "Celiakia a HLA-DQ2/DQ8", kde: "49_imunogenetika#sub-49-9-2",
  match: ["celiaki\\w*"],
  short: "Viac než 90 % chorých má HLA-DQ2, takmer všetci ostatní DQ8; typizácia nie je diagnostická, užitočný je najmä negatívny nález.",
  body: ""
},
{
  id: "dt1-hla", title: "Diabetes 1. typu a HLA", kde: "49_imunogenetika#sub-49-9-2",
  match: ["diabet\\w* 1\\. typu"],
  short: "HLA dáva asi polovicu genetického rizika; rizikové sú haplotypy DR3-DQ2 a DR4-DQ8.",
  body: ""
}
);
