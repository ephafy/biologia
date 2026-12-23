/* Glosár — kap. 2 Mikroskop a mikroskopické preparáty: svetelný mikroskop, rozlíšenie a imerzia, kontrastné metódy,
   elektrónový mikroskop, natívny a fixovaný preparát, farbivá, krvný náter, diferenciálny rozpočet, meranie buniek.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1); fakty z pracovne/02_fakty.md. */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "svetelny-mikroskop", title: "Svetelný mikroskop", kde: "02_mikroskopia_preparaty#sec-2-2",
  match: ["svetel\\w* mikroskop\\w*", "mikroskop(?:u|e|om|y|ov|och|mi)?"],
  short: "Prístroj, ktorý dvoma sústavami šošoviek – objektívom a okulárom – zväčší obraz preparátu presvieteného viditeľným svetlom a rozlíši detaily do ≈ 0,2 µm.",
  body:
    "<ul>" +
      "<li><b>Osvetľovacia časť</b> — zdroj svetla a kondenzor sústredia svetlo na preparát.</li>" +
      "<li><b>Optická časť</b> — objektív tvorí skutočný medziobraz, okulár ho zväčší ako lupa.</li>" +
      "<li><b>Mechanická časť</b> — statív, stolček, revolverový menič, makroskrutka a mikroskrutka.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Celkové zväčšenie je súčin objektívu a okulára, ale detail pridáva len objektív – jeho numerická apertúra.</p>'
},
{
  id: "rozlisenie", title: "Rozlíšenie (rozlišovacia schopnosť)",
  match: ["rozlíšeni\\w*", "rozlišovac\\w* schopnos\\w*"],
  short: "Najmenšia vzdialenosť dvoch bodov, ktoré mikroskop ešte ukáže oddelene; bližšie body sa ohybom vlnenia zlejú do jednej škvrny.",
  body:
    '<p class="chain">kratšia vlnová dĺžka λ + väčšia numerická apertúra → <b>menšia vzdialenosť d</b> = lepšie rozlíšenie</p>' +
    "<ul>" +
      "<li><b>Svetelný mikroskop</b> — ≈ 0,2 µm (svetlo 0,4–0,7 µm, NA do ≈ 1,4).</li>" +
      "<li><b>TEM</b> — biologická vzorka ≈ 1–2 nm; <b>SEM</b> ≈ 10 nm.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Zväčšenie v rovnici rozlíšenia nie je – silnejší okulár nepridá žiadny detail.</p>'
},
{
  id: "numericka-apertura", title: "Numerická apertúra (NA)",
  match: ["numerick\\w* apertúr\\w*"], csMatch: ["NA"],
  short: "Miera toho, ako šikmé lúče objektív ešte prijme; čím je väčšia, tým jemnejší detail rozlíši. Počíta sa ako n · sin α.",
  body:
    "<ul>" +
      "<li><b>Suchý objektív</b> — vo vzduchu najviac ≈ 0,95.</li>" +
      "<li><b>Olejový objektív</b> — až ≈ 1,4, lebo olej má index lomu skla.</li>" +
      "<li>Na objektíve je za lomkou: 40×/0,65 znamená zväčšenie 40× a NA 0,65.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> NA určuje rozlíšenie aj hranicu užitočného zväčšenia (1000 × NA).</p>'
},
{
  id: "kondenzor", title: "Kondenzor", match: ["kondenzor\\w*"],
  short: "Šošovková sústava pod stolčekom, ktorá sústredí svetlo na preparát; jej apertúra sa pripočítava k apertúre objektívu, preto ovplyvňuje rozlíšenie.",
  body: ""
},
{
  id: "objektiv", title: "Objektív",
  match: ["objektív(?:u|e|om|y|ov|och|mi|ový|ové|ová|ového|ovej|ových)?"],
  short: "Šošovková sústava blízko preparátu, ktorá vytvorí skutočný zväčšený medziobraz; nesie údaj o zväčšení a numerickej apertúre, a tým aj o rozlíšení.",
  body: ""
},
{
  id: "okular", title: "Okulár", match: ["okulár(?:u|e|om|y|ov|och|mi)?"],
  short: "Šošovka pri oku, ktorá ako lupa zväčší medziobraz z objektívu na zdanlivý obraz; zväčšuje, ale nerozlišuje.",
  body: ""
},
{
  id: "zdanlivy-obraz", title: "Zdanlivý (virtuálny) obraz",
  match: ["zdanliv\\w* obraz\\w*", "obraz zdanliv\\w*", "zdanlivý"],
  short: "Obraz, ktorý sa nedá zachytiť na tienidle ani snímači – oko ho vidí za šošovkou; v mikroskope je zdanlivý a prevrátený obraz v okulári, skutočný je len medziobraz z objektívu.",
  body: ""
},
{
  id: "imerzia", title: "Imerzia a imerzný olej",
  match: ["imerzn\\w* olej\\w*", "imerzn\\w* objektív\\w*", "imerzi\\w*"],
  short: "Kvapka oleja s indexom lomu skla (≈ 1,515) medzi krycím sklom a objektívom: lúče prejdú bez lomu a úplného odrazu, takže NA vzrastie až na ≈ 1,4.",
  body:
    '<p class="chain">vzduch medzi sklom a objektívom → lom a úplný odraz šikmých lúčov → NA ≤ 0,95<br>olej s indexom lomu skla → lúče idú rovno → <b>NA ≈ 1,4</b></p>' +
    "<ul>" +
      "<li><b>Olejové objektívy</b> (napríklad 100×) nesú nápis Oil a čierny krúžok.</li>" +
      "<li><b>Kedysi</b> cédrový olej (tvrdol, žltol), <b>dnes</b> syntetické oleje podľa normy ISO 8036.</li>" +
    "</ul>"
},
{
  id: "uzitocne-zvacsenie", title: "Užitočné a prázdne zväčšenie",
  match: ["užitočn\\w* zväčšen\\w*", "prázdn\\w* zväčšen\\w*"],
  short: "Užitočné zväčšenie (500 × NA až 1000 × NA objektívu) ukáže oku všetko, čo objektív rozlíšil; vyššie zväčšenie je prázdne – obraz rastie, detail nie.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Keď detail chýba, pomôže objektív s vyššou NA (imerzia), nie silnejší okulár.</p>'
},
{
  id: "pracovna-vzdialenost", title: "Pracovná vzdialenosť", match: ["pracovn\\w* vzdialenos\\w*"],
  short: "Odstup čelnej šošovky zaostreného objektívu od krycieho skla; so zväčšením klesá (10×: ≈ 7 mm, olejový 100×: ≈ 0,2 mm), preto sa pozorovanie začína najslabším objektívom.",
  body: ""
},
{
  id: "kontrast", title: "Kontrast obrazu", kde: "02_mikroskopia_preparaty#sec-2-4", match: ["kontrast(?:u|om)?"],
  short: "Rozdiel jasu alebo farby medzi detailom a pozadím; nezafarbená bunka je takmer priehľadná, preto sa kontrast musí vytvoriť farbivom, posunom fázy alebo fluorescenciou.",
  body: ""
},
{
  id: "fazovy-kontrast", title: "Fázový kontrast", match: ["fázov\\w* kontrast\\w*"],
  short: "Metóda, ktorá posun fázy svetla v hustejších častiach bunky premení interferenciou na rozdiel jasu – ukáže živé nezafarbené bunky.",
  body:
    '<p class="chain">hustejšie jadro spomalí svetlo → posun ≈ ¼ vlnovej dĺžky (oko ho nevidí) → prstencová clona v kondenzore + fázová doštička v objektíve → interferencia → <b>rozdiel jasu</b></p>' +
    '<p class="why"><b>Prečo to je dôležité.</b> Bunky v kultúre, ich delenie a pohyb sa dajú sledovať bez farbiva, ktoré by ich zabilo.</p>'
},
{
  id: "polarizacny-mikroskop", title: "Polarizačný mikroskop", match: ["polarizačn\\w* mikroskop\\w*"],
  short: "Svetelný mikroskop s dvoma navzájom kolmými polarizačnými filtrami; na tmavom pozadí svieti len dvojlomný materiál.",
  body:
    "<ul>" +
      "<li><b>Polarizátor</b> — pod stolčekom, prepustí kmity len v jednom smere.</li>" +
      "<li><b>Analyzátor</b> — nad objektívom, otočený o 90°, prejde ním len svetlo, ktoré zmenila vzorka.</li>" +
      "<li><b>V medicíne</b> — ihličkovité kryštály urátu pri dne, amyloid po farbení Kongo červenou.</li>" +
    "</ul>"
},
{
  id: "dvojlom", title: "Dvojlom", match: ["dvojlom\\w*"],
  short: "Vlastnosť pravidelne usporiadaného materiálu, ktorý svetlo rozdelí na dva lúče; medzi skríženými polarizačnými filtrami preto svieti.",
  body: ""
},
{
  id: "amyloid", title: "Amyloid", match: ["amyloid(?!\\w*β)\\w*"],
  short: "Bielkovinové vlákna, ktoré sa ukladajú medzi bunkami; po zafarbení Kongo červenou svietia v polarizovanom svetle jablkovozeleno.",
  body: ""
},
{
  id: "zernike", title: "Frits Zernike", match: ["Zernik\\w*"],
  short: "Autor fázového kontrastu, ktorý túto metódu opísal v roku 1934.",
  body: ""
},
{
  id: "fluorescencia", title: "Fluorescencia", match: ["fluorescen\\w*"],
  short: "Látka pohltí svetlo kratšej vlnovej dĺžky a takmer hneď vyžiari svetlo dlhšej; fluorescenčný mikroskop filtrami nechá k oku len vyžiarené svetlo, takže značka svieti na tmavom pozadí.",
  body:
    '<p class="chain">zdroj → excitačný filter → dichroické zrkadlo → preparát → vyžiarená dlhšia vlna → bariérový filter → <b>oko alebo kamera</b></p>' +
    '<p class="why"><b>Prečo to je dôležité.</b> Na tmavom pozadí stačí nepatrné množstvo značky – preto sa fluorescenciou dá nájsť jediná bielkovina alebo úsek DNA.</p>'
},
{
  id: "fluorochrom", title: "Fluorochróm (fluoresceín, rodamín, Hoechst)",
  match: ["fluorochróm\\w*", "fluoresceín\\w*", "rodamín\\w*", "Hoechst"],
  short: "Fluorescenčná molekula používaná ako značka: fluoresceín svieti zeleno, rodamín červeno, Hoechst sa viaže na DNA a svieti modro.",
  body: ""
},
{
  id: "fluorescencne-filtre", title: "Excitačný filter, dichroické zrkadlo, bariérový filter",
  match: ["excitačn\\w* filt\\w*", "dichroick\\w* zrkadl\\w*", "bariérov\\w* filt\\w*"],
  short: "Tri optické prvky fluorescenčného mikroskopu: excitačný filter prepustí len budiacu vlnu, dichroické zrkadlo odrazí kratšie a prepustí dlhšie vlny, bariérový filter zadrží zvyšok budiaceho svetla.",
  body: ""
},
{
  id: "imunofluorescencia", title: "Imunofluorescencia (priama a nepriama)",
  match: ["imunofluorescen\\w*"],
  short: "Metóda, pri ktorej protilátka nesúca fluorochróm nájde v bunke jedinú bielkovinu; ukáže, kde v bunke alebo tkanive leží.",
  body:
    '<div class="fork">' +
      "<div><b>Priama</b><br>značku nesie primárna protilátka proti hľadanej bielkovine – jedna značka na cieľ</div>" +
      "<div><b>Nepriama</b><br>na neznačenú primárnu sa naviaže viac značených sekundárnych protilátok – signál zosilnie</div>" +
    "</div>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Nepriamou imunofluorescenciou sa v klinike hľadajú napríklad protilátky proti jadru (ANA).</p>'
},
{
  id: "gfp", title: "GFP – zelený fluorescenčný proteín",
  match: ["zelen\\w* fluorescenčn\\w* proteín\\w*"], csMatch: ["GFP"],
  short: "Fluorescenčná bielkovina z medúzy, ktorá svieti zeleno; jej gén sa pripojí ku génu sledovanej bielkoviny a tá potom svieti v živej bunke (Nobelova cena za chémiu 2008).",
  body: ""
},
{
  id: "konfokalny-mikroskop", title: "Konfokálny mikroskop", match: ["konfokáln\\w*"],
  short: "Fluorescenčný mikroskop, ktorý laserom osvetľuje bod po bode jednu rovinu a clonkou pred detektorom zadrží svetlo spoza nej – vznikne ostrý optický rez.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Zo série optických rezov sa poskladá trojrozmerný obraz bunky bez krájania.</p>'
},
{
  id: "opticky-rez", title: "Optický rez", match: ["optick\\w* rez\\w*"],
  short: "Ostrý obraz jednej roviny hrubšieho preparátu, ktorý konfokálny mikroskop získa bez krájania tým, že svetlo z ostatných rovín zadrží.",
  body: ""
},
{
  id: "superrozlisenie", title: "Superrozlišovacia mikroskopia",
  match: ["superrozlišovac\\w*", "expanzn\\w* mikroskopi\\w*"], csMatch: ["STED"],
  short: "Fluorescenčné metódy, ktoré obchádzajú klasickú hranicu ≈ 0,2 µm (napríklad STED alebo lokalizácia jednotlivých molekúl; Nobelova cena 2014); expanzná mikroskopia namiesto toho vzorku fyzicky zväčší gélom.",
  body: ""
},
{
  id: "ana", title: "ANA – protilátky proti jadru",
  match: ["protilát\\w* proti jadr\\w*", "antinukleárn\\w* protilát\\w*"], csMatch: ["ANA"],
  short: "Autoprotilátky proti zložkám bunkového jadra; hľadajú sa nepriamou imunofluorescenciou na bunkách HEp-2 a vzor svietenia napovie cieľ.",
  body:
    "<ul>" +
      "<li><b>Vzory</b> — homogénny (dsDNA, históny), škvrnitý, jadierkový, centroméry.</li>" +
      "<li><b>Pozor</b> — ANA má 20–30 % bežnej populácie, systémové autoimunitné choroby len 3–5 %.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Pozitívny výsledok sám nie je diagnóza – rozhoduje spolu s príznakmi.</p>'
},
{
  id: "hep-2", title: "HEp-2", csMatch: ["HEp-2"], match: [],
  short: "Línia ľudských buniek z karcinómu hrtana; od 70. rokov 20. storočia štandardný podklad na hľadanie protilátok proti jadru.",
  body: ""
},
{
  id: "elektronovy-mikroskop", title: "Elektrónový mikroskop", match: ["elektrónov\\w* mikroskop\\w*"],
  short: "Mikroskop, ktorý namiesto svetla používa zväzok elektrónov s vlnovou dĺžkou ≈ 0,004 nm a magnetické šošovky; rozlíši stokrát jemnejšie detaily, ale len v mŕtvej vzorke vo vákuu.",
  body:
    '<div class="fork">' +
      "<div><b>TEM</b><br>elektróny prejdú tenkým rezom – vnútro bunky, ≈ 1–2 nm</div>" +
      "<div><b>SEM</b><br>elektróny z povrchu pokrytého kovom – trojrozmerný dojem, ≈ 10 nm</div>" +
    "</div>"
},
{
  id: "tem", title: "TEM – transmisný elektrónový mikroskop",
  match: ["transmisn\\w* \\(prežarovac\\w*\\) elektrónov\\w* mikroskop\\w*", "transmisn\\w* elektrónov\\w* mikroskop\\w*"], csMatch: ["TEM"],
  short: "Elektrónový mikroskop, v ktorom elektróny prechádzajú rezom hrubým 50–100 nm; husté miesta ich rozptýlia a sú tmavé, preto ukáže organely a membrány zvnútra.",
  body: '<p class="chain">glutaraldehyd + oxid osmičelý → odvodnenie → živica → ultramikrotóm → soli uránu a olova → <b>obraz vo vákuu</b></p>'
},
{
  id: "sem", title: "SEM – rastrovací elektrónový mikroskop",
  match: ["rastrovac\\w* \\(skenovac\\w*\\) elektrónov\\w* mikroskop\\w*", "rastrovac\\w* elektrónov\\w* mikroskop\\w*"], csMatch: ["SEM"],
  short: "Elektrónový mikroskop, ktorý vedie zväzok po povrchu pokrytom tenkou vrstvou kovu a zachytáva elektróny z povrchu; obraz má veľkú hĺbku ostrosti a pôsobí trojrozmerne.",
  body: ""
},
{
  id: "ultramikrotom", title: "Ultramikrotóm", match: ["ultramikrotóm\\w*"],
  short: "Prístroj, ktorý sklenými alebo diamantovými nožmi krája vzorku zaliatu v živici na rezy hrubé 50–100 nm pre transmisný elektrónový mikroskop.",
  body: ""
},
{
  id: "mikrotom", title: "Mikrotóm", match: ["mikrotóm(?:e|u|om|y|ov)?"],
  short: "Prístroj, ktorý krája tkanivo zaliate v parafíne na tenké rezy (v histológii zvyčajne 4–5 µm) pre svetelný mikroskop.",
  body: ""
},
{
  id: "kryo-em", title: "Kryoelektrónová mikroskopia",
  match: ["kryoelektrónov\\w* mikroskopi\\w*"],
  short: "Elektrónová mikroskopia vzorky bleskovo zmrazenej do sklovitého ľadu; obraz dáva samotná molekula bez farbiva a spriemerovaním tisícov obrazov vzniká štruktúra bielkoviny až v atómovom rozlíšení.",
  body: ""
},
{
  id: "preparat", title: "Mikroskopický preparát", kde: "02_mikroskopia_preparaty#sec-2-5",
  match: ["preparát(?:u|e|om|y|ov|och|mi)?"],
  short: "Pozorovaný objekt pripravený na mikroskop: podložné sklíčko, objekt, médium a krycie sklíčko.",
  body:
    '<div class="fork">' +
      "<div><b>Natívny</b><br>živý, ukáže dej, vydrží krátko</div>" +
      "<div><b>Fixovaný</b><br>zastavený v okamihu, trvalý</div>" +
    "</div>" +
    "<ul><li>Podľa spracovania objektu: náter, roztlak, celý malý objekt, rez.</li></ul>"
},
{
  id: "nativny-preparat", title: "Natívny (živý) preparát",
  match: ["natívn\\w* \\(živ\\w*\\) preparát\\w*", "natívn\\w* preparát\\w*", "natívn(?:y|eho|om)"],
  short: "Preparát zo živých buniek bez fixácie; ukáže pohyb a deje, ale len krátko – pozoruje sa hneď, najlepšie fázovým kontrastom alebo s vitálnym farbivom.",
  body: ""
},
{
  id: "fixovany-preparat", title: "Fixovaný (trvalý) preparát",
  match: ["fixovan\\w* \\(trval\\w*\\) preparát\\w*", "fixovan\\w* preparát\\w*", "trval\\w* preparát\\w*", "fixovaný"],
  short: "Preparát, v ktorom fixácia bunku usmrtila a zastavila v jednom okamihu; dá sa farbiť a vydrží roky.",
  body: '<p class="chain">fixácia → odvodnenie alkoholom → xylén → parafín → rez 4–5 µm → späť do vody → farbenie → uzatvorenie pod krycie sklíčko</p>'
},
{
  id: "nater", title: "Náter (krvný náter)", match: ["krvn\\w* náter\\w*", "náter(?:u|e|om|y|ov)?"],
  short: "Preparát, v ktorom sa kvapka tekutiny – najčastejšie krvi – roztiahne druhým sklíčkom do jednej vrstvy buniek; krvný náter sa fixuje metanolom a farbí podľa Romanowského.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Z náteru sa určuje diferenciálny rozpočet leukocytov a tvar erytrocytov a hľadajú sa krvné parazity.</p>'
},
{
  id: "explantat", title: "Explantát", match: ["explantát\\w*", "explantáci\\w*"],
  short: "Úlomok tkaniva odobratý z organizmu a prenesený (explantácia) do kultivačného média, z ktorého vyrastá primárna kultúra; dnes sa kultúry častejšie zakladajú z uvoľnených buniek.",
  body: ""
},
{
  id: "roztlak", title: "Roztlak", match: ["roztlak\\w*"],
  short: "Preparát z mäkkého tkaniva (napríklad koreňovej špičky), ktoré sa pod krycím sklíčkom rozpučí tlakom prsta; tak sa pozorujú napríklad chromozómy deliacich sa buniek.",
  body: ""
},
{
  id: "vitalne-farbivo", title: "Vitálne farbivo", match: ["vitáln\\w* farb\\w*"],
  short: "Farbivo, ktoré bunku nezabije a nahromadí sa v určitom oddiele – napríklad neutrálna červená v lyzozómoch alebo Janusova zelená B v mitochondriách.",
  body:
    "<ul>" +
      "<li><b>Intravitálne</b> — farbivo dostane živý organizmus.</li>" +
      "<li><b>Supravitálne</b> — farbia sa živé bunky po odbere (retikulocyty).</li>" +
    "</ul>"
},
{
  id: "intravitalne", title: "Intravitálne farbenie", match: ["intravitáln\\w*"],
  short: "Vitálne farbenie, pri ktorom sa farbivo podá živému organizmu a bunky ho zachytia ešte v tele.",
  body: ""
},
{
  id: "supravitalne", title: "Supravitálne farbenie", match: ["supravitáln\\w*"],
  short: "Vitálne farbenie živých buniek po odbere z tela – napríklad krv zmiešaná s novou metylénovou modrou na počítanie retikulocytov.",
  body: ""
},
{
  id: "neutralna-cervena", title: "Neutrálna červená", match: ["neutráln\\w* červen\\w*"],
  short: "Slabé katiónové vitálne farbivo, ktoré živé bunky zachytia v lyzozómoch (v rastlinnej bunke vo vakuole); mŕtva bunka ho neudrží, preto slúži aj ako test životnosti.",
  body: ""
},
{
  id: "janusova-zelen", title: "Janusova zelená B", match: ["Janusov\\w* zelen\\w*(?: B)?"],
  short: "Vitálne farbivo, ktoré v živej bunke farbí mitochondrie.",
  body: ""
},
{
  id: "lugolov-roztok", title: "Lugolov roztok", match: ["Lugolov\\w*(?: roztok\\w*)?"],
  short: "Jódový roztok; jód farbí škrob a glykogén nahnedo. Ako farbivo jadra natívneho preparátu sa uvádza, kniha to však v dvoch nezávislých prameňoch neoverila.",
  body: ""
},
{
  id: "retikulocyty", title: "Retikulocyty", match: ["retikulocyt\\w*"],
  short: "Mladé erytrocyty so zvyškami RNA, ktoré supravitálne farbivo (nová metylénová modrá) vyzráža do modrej sieťky; ich podiel ukazuje, ako kostná dreň odpovedá na chudokrvnosť.",
  body: ""
},
{
  id: "fixacia", title: "Fixácia (chemická a fyzikálna)",
  match: ["chemick\\w* fixáci\\w*", "fyzikáln\\w* fixáci\\w*", "fixáci\\w*"],
  short: "Krok, ktorý bunku usmrtí a znehybní, zosieťuje jej makromolekuly a sprístupní ju farbivám.",
  body:
    '<div class="fork">' +
      "<div><b>Chemická</b><br>aldehydy (formaldehyd, glutaraldehyd) spoja susedné bielkoviny kovalentnými mostíkmi; staršie alkohol, kyselina octová</div>" +
      "<div><b>Fyzikálna</b><br>rýchle zmrazenie – zachová molekuly, ľadové kryštály však poškodia jemnú stavbu</div>" +
    "</div>"
},
{
  id: "bouinov-roztok", title: "Bouinov roztok", match: ["Bouinov\\w* roztok\\w*", "Bouinov\\w*"],
  short: "Staršia fixačná zmes s kyselinou pikrovou.",
  body: ""
},
{
  id: "zenkerov-roztok", title: "Zenkerov roztok", match: ["Zenkerov\\w* roztok\\w*"],
  short: "Staršia fixačná zmes s chloridom ortuťnatým, dichrómanom draselným a kyselinou octovou; pre ortuť sa ťažko likviduje.",
  body: ""
},
{
  id: "formalin", title: "Formaldehyd a formalín", match: ["formalín\\w*", "formaldehyd\\w*"],
  short: "Formaldehyd je aldehyd, ktorý zosieťuje bielkoviny cez ich aminoskupiny; formalín je jeho vodný roztok – v klinike neutrálny pufrovaný, štandardný fixatív biopsií.",
  body: ""
},
{
  id: "zasadite-kysle-farbivo", title: "Zásadité, kyslé a neutrálne farbivo",
  match: ["zásadit\\w* \\(bázick\\w*\\) farbiv\\w*", "zásadit\\w* farbiv\\w*", "kysl\\w* farbiv\\w*", "neutráln\\w* farbiv\\w*"],
  short: "Delenie farbív podľa náboja: zásadité (hematoxylín) sa viaže na kyslé, záporne nabité štruktúry ako DNA a RNA, kyslé (eozín) na zásadité bielkoviny cytoplazmy; neutrálne je ich zmes.",
  body:
    '<p class="chain">zásadité farbivo → kyslé štruktúry (jadro, ribozómy) → <b>bazofília</b>, modrofialová<br>kyslé farbivo → zásadité bielkoviny cytoplazmy → <b>eozinofília</b>, ružová</p>'
},
{
  id: "bazofilia", title: "Bazofília (bazofilný)", match: ["bazofíli\\w*", "bazofiln\\w*", "ergastoplazm\\w*"],
  short: "Afinita štruktúry k zásaditému farbivu – majú ju kyslé, záporne nabité štruktúry (DNA v jadre, RNA ribozómov a drsného ER), ktoré sa po hematoxylíne farbia modrofialovo.",
  body: ""
},
{
  id: "eozinofilia", title: "Eozinofília (eozinofilný)", match: ["eozinofíli\\w*", "eozinofiln\\w*"],
  short: "Afinita štruktúry ku kyslému farbivu eozínu – majú ju zásadité bielkoviny cytoplazmy, ktoré sa farbia ružovo.",
  body: ""
},
{
  id: "hematoxylin-eozin", title: "Hematoxylín-eozín (HE)",
  match: ["hematoxylín\\w*-eozín\\w*", "hematoxylín\\w* a eozín\\w*", "hematoxylín\\w*", "eozín\\w*"], csMatch: ["HE"],
  short: "Najčastejšie farbenie v histológii a patológii: zásaditý hematoxylín farbí jadrá modrofialovo, kyslý eozín cytoplazmu ružovo.",
  body: ""
},
{
  id: "romanowsky", title: "Farbenie podľa Romanowského",
  match: ["Romanowsk\\w*", "May-Grünwald\\w*(?:-Giemsa)?", "Giems\\w*", "Wright\\w*"],
  short: "Neutrálne farbenie krvi zmesou metylénovej modrej, z nej vzniknutých azúrov a eozínu; jadrá aj granuly leukocytov sa farbia podľa svojho náboja. Varianty: May-Grünwald-Giemsa, Giemsa, Wright.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Podľa farby granúl sa rozlišujú typy granulocytov; Giemsa je odporúčané farbenie na krvné parazity (malária).</p>'
},
{
  id: "leukocyty", title: "Leukocyty (biele krvinky)", match: ["leukocyt\\w*"],
  short: "Krvinky s jadrom, ktoré bránia telo; v krvi ich je ≈ 4–11 × 10⁹/l a podľa granúl po farbení sa delia na granulocyty a agranulocyty.",
  body:
    "<ul>" +
      "<li><b>Granulocyty</b> — neutrofil, eozinofil, bazofil.</li>" +
      "<li><b>Agranulocyty</b> — lymfocyt, monocyt.</li>" +
    "</ul>"
},
{
  id: "granulocyty", title: "Granulocyty", match: ["granulocyt\\w*"],
  short: "Leukocyty s granulami viditeľnými po farbení – neutrofily, eozinofily a bazofily; rozlišujú sa podľa farby granúl a tvaru jadra.",
  body: ""
},
{
  id: "agranulocyty", title: "Agranulocyty", match: ["agranulocyt\\w*"],
  short: "Leukocyty bez nápadných granúl – lymfocyty a monocyty.",
  body: ""
},
{
  id: "neutrofil", title: "Neutrofil", match: ["neutrofil(?:y|ov|om|mi|u|e|ný|né)?"],
  short: "Najčastejší leukocyt (12–15 µm) s jadrom z 3–5 segmentov a bledoružovou cytoplazmou; jeho počet stúpa najmä pri akútnej bakteriálnej infekcii.",
  body: ""
},
{
  id: "neutrofilia", title: "Neutrofília", match: ["neutrofíli\\w*"],
  short: "Zvýšený absolútny počet neutrofilov v krvi – typicky pri akútnej bakteriálnej infekcii, zápale alebo strese.",
  body: ""
},
{
  id: "eozinofil", title: "Eozinofil", match: ["eozinofil(?:y|ov|om|mi|u|e)?"],
  short: "Leukocyt s dvojlaločným jadrom a veľkými červenoružovými granulami; jeho počet stúpa pri alergii a parazitárnych infekciách.",
  body: ""
},
{
  id: "bazofil", title: "Bazofil", match: ["bazofil(?:y|ov|om|mi|u|e)?"],
  short: "Najvzácnejší leukocyt (< 1 %) s modrofialovými granulami obsahujúcimi heparín a histamín; jeho počet stúpa pri myeloproliferatívnych chorobách.",
  body: ""
},
{
  id: "lymfocyt", title: "Lymfocyt", match: ["lymfocyt\\w*"],
  short: "Agranulocyt veľký zhruba ako erytrocyt, s okrúhlym tmavým jadrom a úzkym lemom cytoplazmy; typy B a T sa tvarom nerozlíšia, počet stúpa pri vírusových infekciách.",
  body: ""
},
{
  id: "monocyt", title: "Monocyt", match: ["monocyt(?:y|ov|om|mi|u|e)?"],
  short: "Najväčší leukocyt (12–20 µm) s obličkovitým jadrom a sivomodrou cytoplazmou; v tkanive sa mení na makrofág.",
  body: ""
},
{
  id: "erytrocyt", title: "Erytrocyt (červená krvinka)", match: ["erytrocyt\\w*"],
  short: "Červená krvinka s priemerom ≈ 7,5 µm; v dobre roztiahnutom nátere má svetlý stred a malý lymfocyt je zhruba rovnako veľký.",
  body: ""
},
{
  id: "trombocyty", title: "Krvné doštičky (trombocyty)", match: ["krvn\\w* doštič\\w*", "trombocyt\\w*"],
  short: "Najmenšie útvary v krvnom nátere, väčšinou 1–3 µm.",
  body: ""
},
{
  id: "diferencialny-rozpocet", title: "Diferenciálny rozpočet leukocytov", match: ["diferenciáln\\w* rozpoč\\w*"],
  short: "Podiel jednotlivých typov leukocytov v krvi, spočítaný v nátere alebo prístrojom; posudzuje sa podľa absolútnych počtov.",
  body:
    "<ul>" +
      "<li>Neutrofily ≈ 40–70 %, lymfocyty ≈ 20–40 %, monocyty ≈ 2–8 %, eozinofily ≈ 1–4 %, bazofily &lt; 1 % (rozpätia sa medzi laboratóriami líšia).</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Vzostup jedného typu zníži percento ostatných, hoci ich v krvi neubudlo.</p>'
},
{
  id: "absolutny-pocet", title: "Absolútny počet", match: ["absolútn\\w* poč\\w*"],
  short: "Počet buniek daného typu v litri krvi = podiel z rozpočtu × celkový počet leukocytov; informatívnejší než samotné percento.",
  body: ""
},
{
  id: "hruba-kapka", title: "Hrubá kapka", match: ["hrub\\w* kapk\\w*"],
  short: "Nefixovaná vrstva krvi, v ktorej sa erytrocyty vo vode rozpustia; na tej istej ploche nesie ≈ 30× viac krvi než tenký náter, preto parazity nájde citlivejšie.",
  body: ""
},
{
  id: "malaria", title: "Malária", match: ["malári\\w*", "Plasmodi\\w*"],
  short: "Infekcia krvnými parazitmi rodu <i>Plasmodium</i>; dokazuje sa hrubou kapkou (citlivé hľadanie) a tenkým náterom (určenie druhu), farbenými podľa Giemsu.",
  body: ""
},
{
  id: "meranie-buniek", title: "Meranie buniek", match: ["meran\\w* bun\\w*"],
  short: "Určenie veľkosti bunky v mikroskope stupnicou okulárového mikrometra, ktorej dielik sa najprv kalibruje objektívovým mikrometrom pre daný objektív.",
  body: '<p class="chain">objektívový mikrometer → hodnota dielika okulárovej stupnice → počet dielikov na bunke × hodnota dielika → <b>veľkosť v µm</b></p>'
},
{
  id: "okularovy-mikrometer", title: "Okulárový mikrometer", match: ["okulárov\\w* mikrometr\\w*", "okulárov\\w* mikrometer"],
  short: "Sklenená doštička so stupnicou vložená do okulára; hodnota jej dielika závisí od objektívu, preto sa pre každý objektív kalibruje.",
  body: ""
},
{
  id: "objektivovy-mikrometer", title: "Objektívový mikrometer", match: ["objektívov\\w* mikrometr\\w*", "objektívov\\w* mikrometer"],
  short: "Podložné sklíčko s presnou stupnicou (dieliky 0,01 mm), ktorým sa kalibruje okulárový mikrometer.",
  body: ""
},
{
  id: "zmrazeny-rez", title: "Zmrazený rez", match: ["zmrazen\\w* rez\\w*", "kryostat\\w*"],
  short: "Rez z rýchlo zmrazeného tkaniva, krájaný v kryostate pri ≈ −20 °C; hotový je rýchlo, preto slúži na rýchlu diagnózu počas operácie, ale ľadové kryštály zhoršia detail.",
  body: ""
},
{
  id: "alportov-syndrom", title: "Alportov syndróm", match: ["Alportov\\w* syndróm\\w*", "Alportov\\w*"],
  short: "Dedičná porucha kolagénu IV v bazálnych membránach; v elektrónovom mikroskope je glomerulová bazálna membrána stenčená a pri rozvinutej forme rozštiepená na prepletené vlákna.",
  body: '<p class="why"><b>Prečo to je dôležité.</b> Diagnózu dnes potvrdzuje genetický test; biopsia obličky s TEM ostáva tam, kde test nie je dostupný alebo nič nenašiel.</p>'
},
{
  id: "projektiv", title: "Projektív", kde: "02_mikroskopia_preparaty#sec-2-3", match: ["projektív\\w*"],
  short: "Posledná šošovka elektrónového mikroskopu: obraz, ktorý zväčšil objektív a medzišošovka, ešte zväčší a premietne na tienidlo alebo snímač.",
  body: ""
},
{
  id: "odtlacok", title: "Odtlačkový preparát", kde: "02_mikroskopia_preparaty#sec-2-5", match: ["odtlač\\w*"],
  short: "Preparát, pri ktorom sa sklíčko priloží k povrchu čerstvého tkaniva a bunky na ňom ostanú; bunky z biopsie tak ukáže ešte počas výkonu.",
  body: ""
},
{
  id: "postvitalne", title: "Postvitálne farbenie", kde: "02_mikroskopia_preparaty#sub-2-5-1", match: ["postvitáln\\w*"],
  short: "Farbenie, ktoré zafarbí len odumierajúcu alebo mŕtvu bunku: farbivo, napríklad trypánová modrá, prejde len porušenou membránou.",
  body: ""
},
{
  id: "akridinova-oranz", title: "Akridínová oranž", kde: "02_mikroskopia_preparaty#sub-2-5-1", match: ["akridínov\\w* oranž\\w*"],
  short: "Fluorescenčné farbivo, ktoré prenikne do živej bunky; naviazané na DNA svieti zeleno, na RNA červenooranžovo.",
  body: ""
},
{
  id: "uzatvaracie-medium", title: "Uzatváracie médium", kde: "02_mikroskopia_preparaty#sub-2-5-2", match: ["uzatvárac\\w* médi\\w*"],
  short: "Látka medzi rezom a krycím sklíčkom (kanadský balzam, syntetická živica); rez chráni roky a indexom lomu blízkym sklu ho prejasní.",
  body: ""
},
{
  id: "carnoyov-roztok", title: "Carnoyov roztok", kde: "02_mikroskopia_preparaty#sub-2-5-2", match: ["Carnoyov\\w*( roztok\\w*)?"],
  short: "Rýchle fixatívum z etanolu, chloroformu a ľadovej kyseliny octovej; dobre zachová jadrá, ale rozpustí tuky a tkanivo zmrští.",
  body: ""
},
{
  id: "van-gieson", title: "Farbenie podľa van Giesona", kde: "02_mikroskopia_preparaty#sub-2-5-2", match: ["van Gieson\\w*"],
  short: "Zmes kyseliny pikrovej a kyslého fuchsínu: kolagén zafarbí červeno, cytoplazmu žlto.",
  body: ""
},
{
  id: "krvotvorne-linie", title: "Myeloidná a lymfoidná línia", kde: "02_mikroskopia_preparaty#sec-2-6", match: ["myeloidn\\w* alebo lymfoidn\\w* lín\\w*", "myeloidn\\w* lín\\w*", "lymfoidn\\w* lín\\w*"],
  short: "Dve vetvy krvotvorby z kmeňovej bunky kostnej drene: z myeloidnej vznikajú erytrocyty, granulocyty, monocyty a megakaryocyty, z lymfoidnej lymfocyty B, T a bunky NK.",
  body: ""
},
{
  id: "pasovy-neutrofil", title: "Pásový (tyčkový) neutrofil", kde: "02_mikroskopia_preparaty#sec-2-6", match: ["pásov\\w* neutrofil\\w*", "tyčkov\\w* neutrofil\\w*"],
  short: "Mladší neutrofil, ktorého jadro ešte nie je rozdelené na segmenty; v krvi ich je len niekoľko percent.",
  body: ""
}
);
