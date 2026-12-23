/* Glosár — kap. 45 Onkogénne vírusy; fakty z pracovne/45_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "onkogenny-virus", title: "Onkogénny vírus", kde: "45_onkogenne_virusy#sec-45-1",
  match: ["onkogénn\\w* vír\\w*", "tumorogénn\\w* vír\\w*"],
  short: "Vírus, ktorý premení hostiteľskú bunku na nádorovú; bunka pritom prežije a delí sa, no potomstvo vírusu netvorí.",
  body: "<ul><li><b>Genóm</b> — môže byť DNA aj RNA; typ genómu cestu k nádoru neurčuje.</li><li><b>Pretrvanie</b> — genóm vírusu sa delí s bunkou ako provírus v chromozóme alebo ako epizóm.</li></ul>"
},
{
  id: "epizom", title: "Epizóm", kde: "45_onkogenne_virusy#sec-45-1",
  match: ["epizóm\\w*"],
  short: "Kruhová vírusová DNA, ktorá v jadre pretrváva mimo chromozómov a kopíruje sa spolu s bunkou; takto žije EBV a HPV v nenádorovej bunke.",
  body: ""
},
{
  id: "onkoprotein", title: "Vírusový onkoproteín", kde: "45_onkogenne_virusy#sec-45-4",
  match: ["onkoproteín\\w*"],
  short: "Bielkovina vírusového génu, ktorá vyradí bunkový supresor nádorov alebo zosilní rastový signál; nemá bunkového predka.",
  body: "<p class=\"chain\">onkoproteín → naviaže Rb alebo p53 → brzda cyklu vyradená → bunka sa delí</p><p class=\"why\"><b>Prečo to je dôležité.</b> Takto bunku k deleniu nepripravia mutácie, ale bielkovina vírusu.</p>"
},
{
  id: "lyticka-infekcia", title: "Lytická infekcia", kde: "45_onkogenne_virusy#sec-45-1",
  match: ["lytick\\w* infekci\\w*", "lytick\\w* fáz\\w*"],
  short: "Množenie vírusu, pri ktorom bunka vytvorí virióny a zanikne; vylučuje sa s transformáciou tej istej bunky.",
  body: ""
},
{
  id: "latencia", title: "Latencia vírusu", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: ["latenci\\w*", "latentn\\w*"],
  short: "Stav, v ktorom vírus žije v bunke ako epizóm, vyjadruje len pár génov a netvorí virióny.",
  body: "<ul><li><b>EBV</b> — latentne nakazený B-lymfocyt tvorí EBNA, LMP a EBER a delí sa; v pamäťovom B-lymfocyte ostanú len EBER (latencia 0).</li><li><b>Metylácia</b> — metylácia neprepisovaných častí genómu EBV latenciu udržiava.</li></ul>"
},
{
  id: "rsv", title: "Rousov sarkómový vírus (RSV)", kde: "45_onkogenne_virusy#sec-45-2",
  match: ["Rousov\\w* sarkómov\\w* vír\\w*", "Rousov\\w*"], csMatch: ["RSV"],
  short: "Retrovírus kurčiat, v ktorom bol prvýkrát definovaný vírusový onkogén *src*; vyvolá sarkóm do 1–2 týždňov.",
  body: "<ul><li><b>Gény</b> — okrem <i>gag</i>, <i>pol</i> a <i>env</i> nesie <i>src</i>.</li><li><b>Výnimka</b> — na rozdiel od väčšiny akútne transformujúcich retrovírusov sa množí aj sám.</li></ul>"
},
{
  id: "src", title: "Gén src", kde: "45_onkogenne_virusy#sec-45-2",
  match: [], csMatch: ["v-src", "c-src", "SRC", "Src"],
  short: "Onkogén RSV; jeho bielkovina je stále aktívna tyrozínkináza, na množenie vírusu netreba.",
  body: ""
},
{
  id: "protoonkogen", title: "Protoonkogén", kde: "45_onkogenne_virusy#sec-45-2",
  match: ["protoonkogén\\w*"], csMatch: ["c-onc"],
  short: "Normálny bunkový gén (napr. *SRC*, *RAS*, *RAF*), ktorý kóduje článok signálnej dráhy; jeho vírusová kópia sa volá v-onc.",
  body: ""
},
{
  id: "v-onc", title: "v-onc (vírusový onkogén)", kde: "45_onkogenne_virusy#sec-45-2",
  match: [], csMatch: ["v-onc"],
  short: "Vírusová kópia bunkového protoonkogénu, ktorú retrovírus zachytil rekombináciou; prepisuje ju promótor vírusu a stratila regulačný úsek.",
  body: ""
},
{
  id: "akutny-retrovirus", title: "Akútne transformujúci retrovírus", kde: "45_onkogenne_virusy#sec-45-2",
  match: ["akútn\\w* transformujúc\\w* retrovír\\w*"],
  short: "Retrovírus s vloženým onkogénom bunky, ktorý vyvolá nádor do týždňov; väčšinou je defektný a množí sa len s pomocným vírusom.",
  body: ""
},
{
  id: "neakutny-retrovirus", title: "Neakútny retrovírus", kde: "45_onkogenne_virusy#sec-45-3",
  match: ["neakútn\\w*"],
  short: "Retrovírus bez onkogénu (len *gag*, *pro*, *pol*, *env*), ktorý sa množí sám a nádor vyvolá až vložením provírusu pri protoonkogéne.",
  body: ""
},
{
  id: "alv", title: "Vírus vtáčej leukózy (ALV)", kde: "45_onkogenne_virusy#sec-45-3",
  match: ["vtáčej leukóz\\w*"], csMatch: ["ALV"],
  short: "Neakútny retrovírus kurčiat; B-lymfóm vyvolá vložením provírusu pri *MYC*.",
  body: ""
},
{
  id: "ltr", title: "LTR (dlhé koncové repetície)", kde: "45_onkogenne_virusy#sec-45-3",
  match: [], csMatch: ["LTR"],
  short: "Úseky na koncoch provírusu s promótorom a zosilňovačom; pri vložení pri protoonkogéne zvýšia jeho prepis.",
  body: ""
},
{
  id: "e6", title: "E6 (HPV)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["E6"],
  short: "Onkoproteín HPV; s ubikvitínligázou E6AP označí p53 na rozklad, takže bunka s poškodenou DNA sa nezastaví ani nezanikne.",
  body: ""
},
{
  id: "e7", title: "E7 (HPV)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["E7"],
  short: "Onkoproteín HPV; viaže Rb a uvoľní E2F, takže bunka vstúpi do S fázy bez mitogénu; silnejší onkogén než E6.",
  body: ""
},
{
  id: "e5", title: "E5 (HPV)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["E5"],
  short: "Malý membránový onkoproteín HPV; zosilní signál receptora EGF tým, že ho vracia na povrch bunky. Nie je to supresor, ale rastový signál.",
  body: ""
},
{
  id: "e6ap", title: "E6AP", kde: "45_onkogenne_virusy#sec-45-4",
  match: [], csMatch: ["E6AP"],
  short: "Bunková ubikvitínligáza, ktorú E6 pripojí k p53, aby ho označila ubikvitínom na rozklad.",
  body: ""
},
{
  id: "ubikvitinligaza", title: "Ubikvitínligáza", kde: "45_onkogenne_virusy#sec-45-4",
  match: ["ubikvitínligáz\\w*"],
  short: "Enzým, ktorý pripojí ubikvitín na cieľovú bielkovinu a označí ju na rozklad v proteazóme.",
  body: ""
},
{
  id: "e2-gen-hpv", title: "Gén E2 (HPV)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["E2"],
  short: "Vírusový gén, ktorého bielkovina tlmí prepis E6 a E7; pri vložení DNA HPV do chromozómu sa často preruší, a E6 a E7 sa tak tvoria v nadbytku.",
  body: ""
},
{
  id: "dysplazia-krcka", title: "Dysplázia krčka (CIN)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: ["dysplázi\\w* krčka"], csMatch: ["CIN\\d?"],
  short: "Stupňovaná zmena epitelu krčka maternice podľa podielu hrúbky s atypickými bunkami: CIN1 dolná tretina, CIN2 po strednú, CIN3 viac než dve tretiny.",
  body: ""
},
{
  id: "lsil", title: "LSIL", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["LSIL"],
  short: "Nízkostupňová intraepiteliálna lézia (≙ CIN1); produktívna infekcia HPV, väčšina ustúpi sama.",
  body: ""
},
{
  id: "hsil", title: "HSIL", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["HSIL"],
  short: "Vysokostupňová intraepiteliálna lézia (≙ CIN2/3); prepis E6 a E7 je rozladený a lézia sa lieči.",
  body: ""
},
{
  id: "sv40", title: "SV40", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["SV40"],
  short: "Polyómavírus makaka rézus; jeho veľký T-antigén viaže Rb aj p53. V bunkách opice infekcia prebehne lyticky, v bunkách hlodavca zriedka transformuje.",
  body: ""
},
{
  id: "velky-t-antigen", title: "Veľký T-antigén", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: ["veľk\\w* T-antigén\\w*", "T-antigén\\w*"],
  short: "Onkoproteín SV40, ktorý viaže Rb aj p53 a spúšťa replikáciu vírusovej DNA.",
  body: ""
},
{
  id: "mcpyv", title: "Polyómavírus Merkelových buniek (MCPyV)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: ["poly[oó]mavír\\w* Merkelov\\w* buniek"], csMatch: ["MCPyV"],
  short: "Polyómavírus, ktorého DNA sa vloží do chromozómu; vyvolá asi 80 % karcinómov z Merkelových buniek.",
  body: ""
},
{
  id: "merkelove-bunky", title: "Merkelove bunky", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: ["Merkelov\\w*"],
  short: "Bunky kože, z ktorých vzniká zriedkavý Merkelov karcinóm; pomenované podľa Friedricha Merkela.",
  body: ""
},
{
  id: "ebv-latentne-bielkoviny", title: "EBNA a LMP", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: [], csMatch: ["EBNA(?:-1)?", "LMP1?"],
  short: "Bielkoviny EBV v latentne nakazenom B-lymfocyte: EBNA-1 bráni apoptóze, LMP1 transformuje fibroblasty hlodavcov.",
  body: ""
},
{
  id: "eber", title: "EBER", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: [], csMatch: ["EBER(?:-\\d)?"],
  short: "Malé nekódujúce RNA EBV, ktoré sa tvoria aj v latencii 0 v pamäťovom B-lymfocyte.",
  body: ""
},
{
  id: "cd21", title: "CD21 (CR2)", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: [], csMatch: ["CD21"],
  short: "Receptor B-lymfocytov, cez ktorý do nich EBV vstupuje.",
  body: ""
},
{
  id: "infekcna-mononukleoza", title: "Infekčná mononukleóza", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: ["infekčn\\w* mononukleóz\\w*"],
  short: "Ochorenie po nákaze EBV: horúčka, zápal hltana a zväčšené krčné uzliny.",
  body: ""
},
{
  id: "nazofaryngealny-karcinom", title: "Nazofaryngeálny karcinóm", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: ["nazofaryngeáln\\w* karcinóm\\w*"],
  short: "Karcinóm nosohltana s endemickým výskytom v južnej Číne a juhovýchodnej Ázii; súvisí s EBV.",
  body: ""
},
{
  id: "hodgkinov-lymfom", title: "Hodgkinov lymfóm", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: ["Hodgkinov\\w* lymfóm\\w*"],
  short: "Lymfóm, na ktorého časti sa podieľa EBV.",
  body: ""
},
{
  id: "kshv", title: "KSHV", kde: "45_onkogenne_virusy#sub-45-4-2",
  match: ["herpesvír\\w* Kaposiho sarkómu"], csMatch: ["KSHV"],
  short: "Herpesvírus Kaposiho sarkómu; nutná, nie však postačujúca príčina Kaposiho sarkómu a primárneho efúzneho lymfómu. Jeho bielkovina LANA viaže Rb aj p53.",
  body: ""
},
{
  id: "kaposiho-sarkom", title: "Kaposiho sarkóm", kde: "45_onkogenne_virusy#sec-45-5",
  match: ["Kaposiho sarkóm\\w*"],
  short: "Nádor spojený s KSHV, najmä u ľudí s HIV; u nich je v USA asi 1 300-krát častejší.",
  body: ""
},
{
  id: "htlv-1", title: "HTLV-1", kde: "45_onkogenne_virusy#sub-45-4-3",
  match: [], csMatch: ["HTLV-1"],
  short: "Ľudský T-lymfotropný vírus 1; retrovírus bez ukradnutého onkogénu, ktorý vyvoláva leukémiu/lymfóm z T-buniek dospelých.",
  body: ""
},
{
  id: "atl", title: "ATL", kde: "45_onkogenne_virusy#sub-45-4-3",
  match: ["leukémi\\w*/lymfóm\\w* z T-buniek dospelých"], csMatch: ["ATL"],
  short: "Leukémia/lymfóm z T-buniek dospelých z CD4+ lymfocytov po nákaze HTLV-1; postihne 3–5 % nosičov, najskôr 20–30 rokov po nákaze.",
  body: ""
},
{
  id: "tax", title: "Tax", kde: "45_onkogenne_virusy#sub-45-4-3",
  match: [], csMatch: ["Tax"],
  short: "Regulačná bielkovina HTLV-1, ktorá mení prepis bunkových génov, cyklus aj apoptózu; v rozvinutej ATL často chýba.",
  body: ""
},
{
  id: "hbv", title: "HBV", kde: "45_onkogenne_virusy#sec-45-5",
  match: ["vír\\w* hepatitídy B"], csMatch: ["HBV"],
  short: "Vírus hepatitídy B; čiastočne dvojvláknová kruhová DNA ≈ 3,2 kb, množí sa reverznou transkripciou. U nosičov sa jeho DNA vkladá do chromozómov hepatocytov.",
  body: ""
},
{
  id: "hbx", title: "HBx", kde: "45_onkogenne_virusy#sec-45-5",
  match: [], csMatch: ["HBx"],
  short: "Bielkovina HBV, ktorá zapína dráhy PI3K–Akt a Wnt; u transgénnych myší podporuje HCC.",
  body: ""
},
{
  id: "hcc", title: "Hepatocelulárny karcinóm (HCC)", kde: "45_onkogenne_virusy#sec-45-5",
  match: ["hepatocelulárn\\w* karcinóm\\w*"], csMatch: ["HCC"],
  short: "Zhubný nádor hepatocytov; asi 55 % prípadov spôsobuje chronická infekcia HBV.",
  body: ""
},
{
  id: "hcv", title: "HCV", kde: "45_onkogenne_virusy#sec-45-5",
  match: ["vír\\w* hepatitídy C"], csMatch: ["HCV"],
  short: "Vírus hepatitídy C; RNA vírus čeľade Flaviviridae, ktorý sa do genómu nevkladá a k nádoru vedie najmä zápalom.",
  body: ""
},
{
  id: "hiv-1", title: "HIV-1", kde: "45_onkogenne_virusy#sec-45-5",
  match: [], csMatch: ["HIV-1"],
  short: "Vírus ľudskej imunitnej nedostatočnosti 1; v nádorových bunkách nie je, no oslabená imunita nezvládne EBV, HBV, HCV, HPV ani KSHV.",
  body: ""
},
{
  id: "ptld", title: "PTLD", kde: "45_onkogenne_virusy#sec-45-6",
  match: ["lymfoproliferatívn\\w* chorob\\w* po transplantácii"], csMatch: ["PTLD"],
  short: "Lymfoproliferatívna choroba po transplantácii; vzniká pri imunosupresii a jej vzniku môže predchádzať rastúca záťaž DNA EBV v krvi.",
  body: ""
},
{
  id: "vlp", title: "Vírusom podobné častice (VLP)", kde: "45_onkogenne_virusy#sec-45-6",
  match: ["vírusom podobn\\w* častic\\w*"], csMatch: ["VLP"],
  short: "Prázdne kapsidy zložené z bielkoviny L1, na ktorých stojí vakcína proti HPV; vírusovú DNA nenesú.",
  body: ""
},
{
  id: "daa", title: "DAA (priamo pôsobiace antivirotiká)", kde: "45_onkogenne_virusy#sec-45-6",
  match: ["priamo pôsobiac\\w* antivirotik\\w*"], csMatch: ["DAA"],
  short: "Lieky proti HCV; vyliečenie nimi zníži riziko HCC asi o 87 %, nie však na nulu.",
  body: ""
},
{
  id: "virogen", title: "Virogén", kde: "45_onkogenne_virusy#sec-45-1",
  match: ["virogén(?!i)\\w*"],
  short: "Zastaraná predstava (1968) zdedeného vírusového génu s onkogénom, ktorý zapne chemikália či žiarenie; onkogény retrovírusov v skutočnosti pochádzajú z bunkových génov.",
  body: ""
},
{
  id: "e1a-e1b", title: "E1A a E1B (adenovírus)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["E1A", "E1B(?:-55K)?"],
  short: "Skoré bielkoviny adenovírusu: E1A viaže Rb a uvoľní E2F, E1B-55K viaže p53; bunku transformujú len spolu.",
  body: ""
},
{
  id: "onyx-015", title: "ONYX-015 (dl1520)", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: [], csMatch: ["ONYX-015", "dl1520"],
  short: "Adenovírus bez génu E1B-55K, navrhnutý ako onkolytický vírus pre nádory bez funkčného p53; skúšal sa pri nádoroch hlavy a krku.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Výber nádorových buniek napokon neurčoval p53, ale export neskorej vírusovej RNA.</p>"
},
{
  id: "zur-hausen", title: "zur Hausen a HPV16", kde: "45_onkogenne_virusy#sub-45-4-1",
  match: ["zur Hausen\\w*"],
  short: "Harald zur Hausen v roku 1983 našiel hybridizáciou v biopsiách karcinómu krčka DNA nového typu HPV16; Nobelova cena 2008.",
  body: ""
}
);
