/* Glosár — kap. 43 Provírus, lyzogénia a prenos génov u baktérií; fakty z pracovne/43_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "reverzna-transkripcia", title: "Reverzná transkripcia", kde: "43_mobilna_dna#sec-43-2",
  match: ["reverzn\\w* transkripci\\w*"],
  short: "Syntéza DNA podľa predlohy z RNA; obracia obvyklý smer toku informácie a robí ju reverzná transkriptáza.",
  body: "<p class=\"chain\">RNA genómu retrovírusu → reverzná transkriptáza → DNA s LTR na oboch koncoch</p>"
},
{
  id: "reverzna-transkriptaza", title: "Reverzná transkriptáza (RT)", kde: "43_mobilna_dna#sec-43-2",
  match: ["reverzn\\w* transkriptáz\\w*"], csMatch: ["RT"],
  short: "Enzým, ktorý podľa RNA syntetizuje DNA; má aj činnosť RNázy H a nemá korektúru, preto sa pri kopírovaní často mýli.",
  body: "<ul><li><b>Dve činnosti</b> — DNA polymeráza (číta RNA aj DNA) a RNáza H (rozkladá RNA spárovanú s DNA).</li><li><b>Bez korektúry</b> — HIV-1 RT sa mýli oveľa častejšie než bunkové DNA polymerázy s korektúrou.</li><li><b>Ďalšia RT</b> — katalytická časť telomerázy.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Rýchla zmena vírusu je dôvod, prečo sa HIV lieči kombináciou liekov.</p>"
},
{
  id: "provirus", title: "Provírus", kde: "43_mobilna_dna#sec-43-2",
  match: ["provírus\\w*"],
  short: "DNA vírusu vložená do genómu hostiteľa; kopíruje sa s bunkovou DNA a prejde do dcérskych buniek. Retrovírus ho vystrihnúť nevie; profág je provírus baktérie.",
  body: "<p class=\"chain\">RNA → reverzná transkriptáza → DNA → integráza → provírus v chromozóme</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa infekcia HIV doteraz nedá vyliečiť: tichý provírus prežíva v bunkách.</p>"
},
{
  id: "virogenia", title: "Virogénia", kde: "43_mobilna_dna#sec-43-2",
  match: ["virogéni\\w*"],
  short: "Starší názov stavu, keď bunka nesie vírusový genóm vložený v chromozóme ako provírus alebo profág; neplieť si s virogénom, zastaranou predstavou zdedeného vírusového onkogénu.",
  body: ""
},
{
  id: "integraza", title: "Integráza", kde: "43_mobilna_dna#sec-43-2",
  match: ["integráz\\w*"],
  short: "Enzým retrovírusu, ktorý na koncoch vírusovej DNA uvoľní skupiny 3′-OH a tie napadnú chromozóm; podobá sa transpozáze.",
  body: ""
},
{
  id: "ltr-opakovania", title: "Dlhé koncové opakovania (LTR)", kde: "43_mobilna_dna#sec-43-2",
  match: ["dlh\\w* koncov\\w* opakovan\\w*"],
  short: "Rovnaké úseky na oboch koncoch DNA retrovírusu, ktoré v genómovej RNA nie sú; majú regulačné prvky pre RNA polymerázu II.",
  body: ""
},
{
  id: "endogenny-retrovirus", title: "Endogénny retrovírus", kde: "43_mobilna_dna#sec-43-2",
  match: ["endogénn\\w* retrovír\\w*"],
  short: "Provírus vložený do zárodočnej bunky, ktorý sa dedí v rodine ako súčasť chromozómu.",
  body: ""
},
{
  id: "hiv", title: "HIV", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["HIV"],
  short: "Vírus ľudskej imunitnej nedostatočnosti, retrovírus z rodu Lentivirus; virión má asi 120 nm, dve kópie RNA a enzýmy RT, integrázu a proteázu.",
  body: ""
},
{
  id: "gp120-gp41", title: "gp120 a gp41", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["gp120", "gp41"],
  short: "Povrchové glykoproteíny obalu HIV z génu env; gp120 sa naviaže na CD4 a koreceptor, potom nasleduje splynutie membrán.",
  body: ""
},
{
  id: "gag-pol-env", title: "Gény gag, pol a env", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["gag", "pol", "env"],
  short: "Tri hlavné gény retrovírusu: gag kóduje matricu p17 a kapsidu p24, pol kóduje RT, integrázu a proteázu, env kóduje gp120 a gp41.",
  body: "<ul><li><b>gag</b> — matrica p17, kapsida p24.</li><li><b>pol</b> — reverzná transkriptáza, integráza, proteáza.</li><li><b>env</b> — gp120, gp41.</li></ul>"
},
{
  id: "ccr5-cxcr4", title: "CCR5 a CXCR4", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["CCR5", "CXCR4"],
  short: "Koreceptory HIV: po naviazaní gp120 na CD4 ho jeden z nich zmení tvar obalu, čo vedie k splynutiu membrán.",
  body: ""
},
{
  id: "ccr5-delta32", title: "CCR5Δ32", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["CCR5Δ32"],
  short: "Delécia 32 bp v géne CCR5; homozygot nemá receptor na povrchu buniek a CCR5-tropný HIV ho nenakazí.",
  body: "<ul><li><b>Remisia</b> — z desiatich pacientov v remisii HIV po transplantácii krvotvorných buniek malo osem darcu s homozygotnou CCR5Δ32.</li></ul>"
},
{
  id: "latentny-rezervoar", title: "Latentný rezervoár HIV", kde: "43_mobilna_dna#sec-43-2",
  match: ["latentn\\w* rezervoár\\w*"],
  short: "Integrovaný transkripčne tichý provírus v pokojových CD4+ T-lymfocytoch, ktorý prežije liečbu a bráni vyliečeniu.",
  body: ""
},
{
  id: "antiretrovirusove-liecivo", title: "NRTI, NNRTI, INSTI a PI", kde: "43_mobilna_dna#sec-43-2",
  match: [], csMatch: ["NRTI", "NNRTI", "INSTI", "PI"],
  short: "Štyri skupiny liekov proti HIV podľa cieľa: reverzná transkriptáza (NRTI, NNRTI), integráza (INSTI) a proteáza (PI).",
  body: "<ul><li><b>NRTI, NNRTI</b> — zasahujú reverznú transkriptázu.</li><li><b>INSTI</b> — zasahujú integrázu.</li><li><b>PI</b> — zasahujú proteázu, vznikajú nezrelé neinfekčné častice.</li></ul>"
},
{
  id: "virulentny-fag", title: "Virulentný fág", kde: "43_mobilna_dna#sec-43-3",
  match: ["virulentn\\w* fág\\w*"],
  short: "Fág, ktorý sa po vstupe DNA do baktérie len pomnoží a baktériu rozpustí.",
  body: ""
},
{
  id: "temperovany-fag", title: "Temperovaný fág", kde: "43_mobilna_dna#sec-43-3",
  match: ["temperovan\\w* fág\\w*"],
  short: "Fág, ktorý po vstupe DNA môže baktériu rozpustiť, alebo vložiť DNA do chromozómu ako profág a mlčať; príklad je fág λ.",
  body: ""
},
{
  id: "lyticky-cyklus", title: "Lytický cyklus", kde: "43_mobilna_dna#sec-43-3",
  match: ["lytick\\w* cykl\\w*"],
  short: "Dej fága, pri ktorom sa vstupná DNA pomnoží, zloží sa z nej fág a baktéria sa rozpustí.",
  body: "<p class=\"chain\">prichytenie → vstup DNA → pomnoženie → skladanie → lýza</p>"
},
{
  id: "profag", title: "Profág", kde: "43_mobilna_dna#sec-43-3",
  match: ["profág\\w*"],
  short: "DNA temperovaného fága vložená do bakteriálneho chromozómu; kopíruje sa s ním a lytické gény mlčia.",
  body: "<p class=\"chain\">fág λ → integrácia attP × attB → profág → delenie baktérie → lyzogénny klon</p>"
},
{
  id: "lyzogenia", title: "Lyzogénia", kde: "43_mobilna_dna#sec-43-3",
  match: ["lyzogéni\\w*"],
  short: "Latentná infekcia, pri ktorej sa genóm fága kopíruje ako profág a infekčný fág nevzniká.",
  body: ""
},
{
  id: "lyzogenny-klon", title: "Lyzogénny klon", kde: "43_mobilna_dna#sec-43-3",
  match: ["lyzogénn\\w* klon\\w*"],
  short: "Potomstvo jednej lyzogénnej baktérie; profág sa kopíruje s chromozómom, preto ho nesú všetky bunky klonu.",
  body: ""
},
{
  id: "fag-lambda", title: "Fág λ", kde: "43_mobilna_dna#sec-43-3",
  match: ["fág\\w* λ"],
  short: "Temperovaný fág baktérie Escherichia coli; jeho lineárna DNA sa v bunke uzavrie do kruhu a miestovo špecificky vloží do chromozómu.",
  body: ""
},
{
  id: "att-miesta", title: "Miesta attP a attB", kde: "43_mobilna_dna#sec-43-3",
  match: [], csMatch: ["attP", "attB", "att"],
  short: "Miesta rekombinácie pri vložení fága λ: attP na fágovej DNA (asi 240 nt) a attB na chromozóme baktérie (asi 25 nt).",
  body: ""
},
{
  id: "excizionaza", title: "Excizionáza (Xis)", kde: "43_mobilna_dna#sec-43-3",
  match: ["excizionáz\\w*"],
  short: "Fágový enzým, ktorý spolu s integrázou vystrihne profág z chromozómu; fág ho tvorí len pri strese baktérie.",
  body: ""
},
{
  id: "ci-cro", title: "Represor cI a bielkovina Cro", kde: "43_mobilna_dna#sec-43-3",
  match: [], csMatch: ["cI", "Cro"],
  short: "Dva bielkovinové vypínače fága λ: cI drží profág a zapína vlastný gén, Cro obsadí iné miesto operátora a vypne gén pre cI.",
  body: "<p class=\"chain\">cI na operátore → Cro vypnuté → profág drží ⟳ cI sa zapína sám</p><p class=\"why\"><b>Prečo to je dôležité.</b> Prechod z lyzogénie na lýzu je preto prepínač s dvoma stálymi stavmi.</p>"
},
{
  id: "indukcia-profagu", title: "Indukcia profágu", kde: "43_mobilna_dna#sec-43-3",
  match: ["indukci\\w* profág\\w*"],
  short: "Prechod profága do lytického cyklu po poškodení DNA; samovoľne nastane len v malej časti buniek.",
  body: "<p class=\"chain\">UV alebo mitomycín C → poškodená DNA → RecA → cI sa rozštiepi → profág sa vystrihne → lýza</p>"
},
{
  id: "lyzogenna-konverzia", title: "Lyzogénna konverzia", kde: "43_mobilna_dna#sec-43-3",
  match: ["lyzogénn\\w* konverzi\\w*"],
  short: "Získanie nového znaku baktériou, keď profág nesie gén, ktorý fág sám nepotrebuje – napríklad gén toxínu.",
  body: ""
},
{
  id: "tox-gen", title: "Gén tox a korynefág β", kde: "43_mobilna_dna#sec-43-3",
  match: ["fág\\w* β"], csMatch: ["tox"],
  short: "Gén záškrtového toxínu, ktorý prináša lyzogénny fág β; toxín tvorí len kmeň Corynebacterium diphtheriae s týmto fágom, aj keď niektoré kmene gén majú a toxín netvoria.",
  body: ""
},
{
  id: "ctx-fag", title: "CTXφ", kde: "43_mobilna_dna#sec-43-3",
  match: [], csMatch: ["CTXφ"],
  short: "Vláknitý fág Vibrio cholerae, ktorý nesie gény cholerového toxínu a miestovo špecificky sa vkladá do chromozómu.",
  body: ""
},
{
  id: "stx", title: "Shigov toxín (Stx)", kde: "43_mobilna_dna#sec-43-3",
  match: ["Shigov\\w* toxín\\w*"], csMatch: ["Stx", "stx"],
  short: "Toxín enterohemoragickej E. coli, ktorého gény nesú lyzogénne fágy; vzniká len po indukcii profága.",
  body: ""
},
{
  id: "ehec", title: "Enterohemoragická E. coli (EHEC)", kde: "43_mobilna_dna#sec-43-3",
  match: ["enterohemoragick\\w* E\\. coli"], csMatch: ["EHEC"],
  short: "Kmeň E. coli, ktorý tvorí Shigov toxín z génov profága; ciprofloxacín môže tvorbu toxínu zvýšiť.",
  body: ""
},
{
  id: "erytrogenny-toxin", title: "Erytrogénny toxín", kde: "43_mobilna_dna#sec-43-3",
  match: ["erytrogénn\\w* toxín\\w*"],
  short: "Toxín baktérie Streptococcus pyogenes, ktorého gén prináša lyzogénny fág.",
  body: ""
},
{
  id: "hgt", title: "Horizontálny prenos génov (HGT)", kde: "43_mobilna_dna#sec-43-4",
  match: ["horizontáln\\w* prenos\\w* génov"], csMatch: ["HGT"],
  short: "Prenos génov medzi baktériami, aj rôznych druhov; DNA príde voľná (transformácia), vo fágu (transdukcia) alebo mostíkom medzi bunkami (konjugácia).",
  body: "<ul><li><b>Transformácia</b> — voľná DNA.</li><li><b>Transdukcia</b> — DNA vo fágu.</li><li><b>Konjugácia</b> — plazmid cez mostík.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Takto sa šíria gény rezistencie na antibiotiká.</p>"
},
{
  id: "r-plazmid", title: "R plazmid", kde: "43_mobilna_dna#sec-43-4",
  match: ["R plazmid\\w*"],
  short: "Plazmid s génmi rezistencie na antibiotiká; vznikol zo staršieho plazmidu, ktorý tieto gény nabral.",
  body: ""
},
{
  id: "konjugativny-plazmid", title: "Konjugatívny plazmid", kde: "43_mobilna_dna#sec-43-4",
  match: ["konjugatívn\\w* plazmid\\w*"],
  short: "Plazmid, ktorý kóduje aj vlastný prenos do inej baktérie; nekonjugatívny to nedokáže.",
  body: ""
},
{
  id: "kompetencia", title: "Kompetencia baktérie", kde: "43_mobilna_dna#sec-43-4",
  match: ["kompetenci\\w*", "kompetentn\\w* baktéri\\w*"],
  short: "Stav baktérie, v ktorom prijme voľnú DNA; závisí od jej fyziologického stavu.",
  body: ""
},
{
  id: "transformacia-dna", title: "Transformácia (príjem voľnej DNA)", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["Transformácia(?=\\.)"],
  short: "Príjem voľnej DNA dlhej aspoň 500 nukleotidov baktériou v stave kompetencie; Griffith ju opísal na pneumokokovi a Avery ukázal, že ju prenáša DNA.",
  body: ""
},
{
  id: "transdukcia-fagom", title: "Transdukcia (prenos DNA fágom)", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["Transdukcia(?=\\.)"],
  short: "Prenos DNA baktérie do inej baktérie vo fágu, ktorý ju zabalil; môže byť všeobecná alebo špecializovaná.",
  body: ""
},
{
  id: "vseobecna-transdukcia", title: "Všeobecná transdukcia", kde: "43_mobilna_dna#sec-43-4",
  match: ["všeobecn\\w* transdukci\\w*"],
  short: "Fág zabalí DNA baktérie „na plnú hlavičku“ a prenesie hocijaký úsek s približne rovnakou pravdepodobnosťou.",
  body: ""
},
{
  id: "specializovana-transdukcia", title: "Špecializovaná transdukcia", kde: "43_mobilna_dna#sec-43-4",
  match: ["špecializovan\\w* transdukci\\w*"],
  short: "Profág temperovaného fága sa pri indukcii zriedka vystrihne nepresne a vezme len gény pri mieste att.",
  body: ""
},
{
  id: "konjugacia-bakterii", title: "Konjugácia baktérií", kde: "43_mobilna_dna#sec-43-4",
  match: ["bakteriáln\\w* konjugáci\\w*"], csMatch: ["Konjugácia(?=\\.)"],
  short: "Prenos plazmidu z darcu F⁺ do príjemcu F⁻ mostíkom medzi bunkami; darcovia nesú plazmid F.",
  body: "<p class=\"chain\">F pily → kontakt buniek → mostík → plazmid F do príjemcu → príjemca sa stane darcom</p>"
},
{
  id: "plazmid-f", title: "Plazmid F (F⁺, F⁻)", kde: "43_mobilna_dna#sec-43-4",
  match: ["plazmid\\w* F(?!\\w)(?!′)"], csMatch: ["F⁺", "F⁻"],
  short: "Konjugatívny plazmid; bunka s ním je darca F⁺, bunka bez neho príjemca F⁻.",
  body: ""
},
{
  id: "f-pily", title: "F-pili", kde: "43_mobilna_dna#sec-43-4",
  match: ["F-pil\\w*"],
  short: "1–3 vlákna na darcovskej bunke, ktorými sa uchytí na príjemcovi; kódujú ich gény tra.",
  body: ""
},
{
  id: "tra-geny", title: "Gény tra", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["tra"],
  short: "Aspoň 25 génov plazmidu F, ktoré kódujú F pily a prenos plazmidu.",
  body: ""
},
{
  id: "hfr", title: "Hfr", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["Hfr"],
  short: "Kmeň baktérie s plazmidom F vloženým do chromozómu; prenáša chromozómové gény s vysokou účinnosťou, ale oblasť tra prejde až za celým chromozómom, preto príjemca väčšinou ostane F⁻.",
  body: ""
},
{
  id: "plazmid-f-prime", title: "Plazmid F′", kde: "43_mobilna_dna#sec-43-4",
  match: ["plazmid\\w* F′"],
  short: "Plazmid F s kúskom chromozómu, ktorý vznikne nepresným vystrihnutím z chromozómu.",
  body: ""
},
{
  id: "integron", title: "Integrón", kde: "43_mobilna_dna#sec-43-4",
  match: ["integrón\\w*"],
  short: "Genetický prvok, ktorý miestovo špecifickou rekombináciou zachytáva génové kazety; mobilné integróny šíria rezistenciu.",
  body: ""
},
{
  id: "genova-kazeta", title: "Génová kazeta", kde: "43_mobilna_dna#sec-43-4",
  match: ["génov\\w* kazet\\w*"],
  short: "Mobilný úsek s génom, ktorý integrón zachytí; takto sa gény rezistencie preskupujú a šíria.",
  body: ""
},
{
  id: "tn3", title: "Tn3", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["Tn3"],
  short: "Transpozón s génom rezistencie na ampicilín; v 70. rokoch rozšíril rezistenciu k Haemophilus influenzae a Neisseria gonorrhoeae.",
  body: ""
},
{
  id: "mrsa", title: "MRSA", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["MRSA"],
  short: "Zlatý stafylokok rezistentný na meticilín; gén vanA z enterokokov môže urobiť takú baktériu odolnú aj na vankomycín.",
  body: ""
},
{
  id: "vana", title: "vanA", kde: "43_mobilna_dna#sec-43-4",
  match: [], csMatch: ["vanA"],
  short: "Gén rezistencie na vankomycín z enterokokov, ktorý sa môže preniesť na iné baktérie.",
  body: ""
},
{
  id: "transpozon", title: "Transpozón", kde: "43_mobilna_dna#sec-43-5",
  match: ["transpozón\\w*"],
  short: "Úsek DNA, ktorý sa v genóme presúva; delí sa podľa toho, či sa presúva ako DNA (DNA transpozón), alebo cez RNA (retrotranspozón).",
  body: ""
},
{
  id: "transpozaza", title: "Transpozáza", kde: "43_mobilna_dna#sec-43-5",
  match: ["transpozáz\\w*"],
  short: "Enzým DNA transpozónu, ktorý ho vystrihne z jedného miesta a vloží inam; cieľ si takmer nevyberá.",
  body: ""
},
{
  id: "replikativna-transpozicia", title: "Replikatívna transpozícia", kde: "43_mobilna_dna#sec-43-5",
  match: ["replikatívn\\w* transpozíci\\w*"],
  short: "Transpozícia, pri ktorej originál ostane na pôvodnom mieste a nová kópia sa vloží inde.",
  body: ""
},
{
  id: "inzercna-sekvencia", title: "Inzerčná sekvencia (IS)", kde: "43_mobilna_dna#sec-43-5",
  match: ["inzerčn\\w* sekvenci\\w*"],
  short: "Najjednoduchší bakteriálny transpozón dlhý 800–2 000 nukleotidov: len gén transpozázy medzi obrátenými opakovaniami asi po 20 nt.",
  body: ""
},
{
  id: "zlozeny-transpozon", title: "Zložený transpozón", kde: "43_mobilna_dna#sec-43-5",
  match: ["zložen\\w* transpozón\\w*"],
  short: "Dve inzerčné sekvencie okolo iných génov, ktoré sa presúvajú spolu; takto cestujú gény rezistencie.",
  body: ""
},
{
  id: "herv", title: "HERV", kde: "43_mobilna_dna#sec-43-5",
  match: ["ľudsk\\w* endogénn\\w* retrovír\\w*"], csMatch: ["HERV"],
  short: "Ľudské endogénne retrovírusy, zvyšky infekcií zárodočnej línie, asi 8 % genómu; sú to retrotranspozóny s LTR, väčšinou epigeneticky utlmené.",
  body: ""
},
{
  id: "mmtv", title: "MMTV (vírus nádoru mliečnej žľazy myši)", kde: "43_mobilna_dna#sec-43-6",
  match: ["vírus\\w* nádoru mliečnej žľazy myši"], csMatch: ["MMTV"],
  short: "Retrovírus myši; jeho provírus vložený pred promótor génu Wnt-1 ho prepisuje od LTR.",
  body: ""
},
{
  id: "wnt1", title: "Wnt-1", kde: "43_mobilna_dna#sec-43-6",
  match: [], csMatch: ["Wnt-1"],
  short: "Gén, ktorý sa po vložení provírusu MMTV pred jeho promótor prepisuje od LTR.",
  body: ""
},
{
  id: "hemolyticko-uremicky-syndrom", title: "Hemolyticko-uremický syndróm", kde: "43_mobilna_dna#sec-43-3",
  match: ["hemolyticko-uremick\\w* syndróm\\w*"],
  short: "Komplikácia infekcie kmeňom E. coli tvoriacim Shigov toxín; názov hovorí o rozpade červených krviniek (hemolýza) a zlyhaní obličiek (urémia). Antibiotiká jeho riziko zvyšujú.",
  body: ""
},
{
  id: "sva", title: "SVA", kde: "43_mobilna_dna#sec-43-5",
  match: [], csMatch: ["SVA"],
  short: "Zložený retrotranspozón SINE-VNTR-Alu, ktorý majú len hominidy; patrí k mobilným prvkom ľudského genómu, ktoré sa ešte presúvajú.",
  body: ""
},
{
  id: "lmo2", title: "LMO2", kde: "43_mobilna_dna#sec-43-6",
  match: [], csMatch: ["LMO2"],
  short: "Protoonkogén, pri ktorom sa retrovírusový vektor génovej terapie v klinických štúdiách vložil a vyvolal leukémiu.",
  body: ""
}
);
