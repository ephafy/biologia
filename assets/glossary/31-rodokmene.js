/* Glosár — kap. 31 Rodokmene a koeficient inbrídingu; fakty z pracovne/31_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "genealogicka-metoda", title: "Genealogická metóda", kde: "31_rodokmene#sec-31-1",
  match: ["genealogick\\w* metód\\w*"],
  short: "Určenie typu dedičnosti a rizika z rodokmeňa, lebo človeka nemožno krížiť podľa plánu a rodiny majú málo detí.",
  body: "<p class=\"chain\">človeka nemožno krížiť → zostaví sa rodokmeň → z ciest, ktorými sa znak šíri, sa usúdi poloha génu a dominancia</p><p class=\"why\"><b>Prečo to je dôležité.</b> Prvé vyšetrenie genetickej poradne je rodinná anamnéza zapísaná ako rodokmeň.</p>"
},
{
  id: "rodokmen", title: "Rodokmeň (pedigree)", kde: "31_rodokmene#sec-31-1",
  match: ["rodokmeň\\w*", "rodokmen\\w*", "pedigree"],
  short: "Kresba príbuzných so značkami, kto je kto a kto znak má; z jeho obrazu sa usudzuje typ dedičnosti a riziko pre dieťa.",
  body: "<ul><li><b>Tvar</b> — pohlavie osoby.</li><li><b>Výplň</b> — stav osoby.</li><li><b>Čiary</b> — vzťahy, rad = generácia.</li></ul>"
},
{
  id: "nsgc", title: "NSGC", kde: "31_rodokmene#sec-31-2",
  match: ["Národn\\w* spoločnos\\w* genetických poradcov"], csMatch: ["NSGC"],
  short: "Americká spoločnosť genetických poradcov, ktorej názvoslovie rodokmeňa (1995, aktualizácie 2008 a 2022) sa používa na zápis rodiny.",
  body: ""
},
{
  id: "proband", title: "Proband", kde: "31_rodokmene#sec-31-2",
  match: ["proband\\w*", "propositus"],
  short: "Postihnutý, kvôli ktorému rodina prišla ku genetikovi; v rodokmeni má šípku s písmenom P, kto prišiel bez choroby, má šípku bez P.",
  body: ""
},
{
  id: "postihnuty", title: "Postihnutý (v rodokmeni)", kde: "31_rodokmene#sec-31-2",
  match: ["postihnut(?:ého|ému|ých|ými|ým|ej|om|ou|ý|á|é|í|ú)"],
  short: "Osoba, ktorá znak alebo chorobu má; v rodokmeni má plne vyplnený symbol.",
  body: ""
},
{
  id: "nositel", title: "Nositeľ", kde: "31_rodokmene#sec-31-2",
  match: ["nositeľ\\w*", "nositeľk\\w*"],
  short: "Osoba s alelou choroby, ktorá neochorie; pri AR je to heterozygot, pri XR zdravá žena s jedným zmeneným X. V norme NSGC má bodku v strede symbolu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nositeľ sa v rodokmeni prezradí až potomkami, preto riziko pre dieťa vychádza z pravdepodobnosti nositeľstva.</p>"
},
{
  id: "sb", title: "SB (mŕtvonarodené dieťa)", kde: "31_rodokmene#sec-31-2",
  match: ["mŕtvonarodené\\w*"], csMatch: ["\\bSB\\b"],
  short: "Skratka v rodokmeni pri prečiarknutom symbole: dieťa sa narodilo mŕtve (z angl. stillbirth).",
  body: ""
},
{
  id: "brachydaktylia-a1", title: "Brachydaktýlia typu A1", kde: "31_rodokmene#sec-31-3",
  match: ["brachydaktýli\\w*"],
  short: "Skrátenie prstov pri AD dedičnosti, opísané pri variante vloženia v géne IHH.",
  body: ""
},
{
  id: "synpolydaktylia", title: "Synpolydaktýlia", kde: "31_rodokmene#sec-31-3",
  match: ["synpolydaktýli\\w*"],
  short: "AD znak so spojenými a nadpočetnými prstami, často s neúplnou penetranciou, preto v rodokmeni „preskočí“ generáciu.",
  body: ""
},
{
  id: "okulokutanny-albinizmus", title: "Okulokutánny albinizmus", kde: "31_rodokmene#sec-31-3",
  match: ["okulokután\\w* albinizm\\w*"],
  short: "Choroba s AR dedičnosťou, pri ktorej chýba farbivo v koži a oku; v rodokmeni typický AR obraz.",
  body: ""
},
{
  id: "achromatopsia", title: "Achromatopsia", kde: "31_rodokmene#sec-31-3",
  match: ["achromatops\\w*"],
  short: "Úplná farbosleposť s AR dedičnosťou; nezamieňať s červeno-zelenou (XR) a modro-žltou (AD).",
  body: ""
},
{
  id: "xr-choroba", title: "XR choroba", kde: "31_rodokmene#sec-31-3",
  match: ["XR chorob\\w*"],
  short: "Choroba s X-viazanou recesívnou dedičnosťou: ochorejú takmer len muži a alelu nesú zdravé matky a sestry; hemofília je učebnicový príklad.",
  body: ""
},
{
  id: "nova-mutacia", title: "Nová mutácia (de novo)", kde: "31_rodokmene#sec-31-4",
  match: ["nov\\w* mutáci\\w*", "de novo"],
  short: "Zmena, ktorá vznikla až v zárodočnej bunke rodiča alebo v zárodku; chorý s AD chorobou preto nemá chorých predkov.",
  body: "<ul><li><b>Achondroplázia</b> — asi 80 % chorých má rodičov priemernej výšky.</li><li><b>Neurofibromatóza 1</b> — asi polovica chorých.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Riziko pre súrodenca je nízke, no nie nulové.</p>"
},
{
  id: "germinalny-mozaicizmus", title: "Germinálny mozaicizmus", kde: "31_rodokmene#sec-31-4",
  match: ["germinálny\\w* mozaicizm\\w*", "mozaicizm\\w* zárodočn\\w*"],
  short: "Zdravý rodič nesie mutáciu len v časti zárodočných buniek, a tak sa zdanlivo nová mutácia zopakuje u súrodenca.",
  body: ""
},
{
  id: "neprave-otcovstvo", title: "Nepravé otcovstvo", kde: "31_rodokmene#sec-31-4",
  match: ["nepravé otcovstv\\w*"],
  short: "Biologický otec nie je muž zapísaný v rodokmeni; vo švédskej celoštátnej kohorte išlo o 1,7 % detí, v posledných ročníkoch asi o 1 %.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Chybný zápis otca zmení typ aj riziko vypočítané z rodokmeňa.</p>"
},
{
  id: "vyber-rodin", title: "Úplný a neúplný výber rodín", kde: "31_rodokmene#sec-31-4",
  match: ["úpln\\w* výber\\w*", "neúpln\\w* výber\\w*", "výber rodín"],
  short: "Pri úplnom výbere sa zaradia všetky rodiny s aspoň jedným chorým dieťaťom, pri neúplnom sa rodina nájde len s istou pravdepodobnosťou, zvyčajne cez jedno choré dieťa; rodiny nositeľov bez chorého chýbajú v oboch, preto podiel chorých vyjde nad 1/4.",
  body: "<p class=\"chain\">do výberu sa dostanú len rodiny s chorým dieťaťom → chýbajú rodiny nositeľov bez chorého → podiel chorých vyjde nad 1/4 (pri dvoch deťoch a úplnom výbere 4/7 vrátane probanda)</p><p class=\"why\"><b>Prečo to je dôležité.</b> Podiel 4/7 je vlastný výpočet; bez korekcie by sa AR choroba mýlne pokladala za inú.</p>"
},
{
  id: "obligatny-nositel", title: "Obligátny nositeľ", kde: "31_rodokmene#sec-31-5",
  match: ["obligátn\\w* nositeľ\\w*", "obligátn\\w* nositeľk\\w*"],
  short: "Osoba, ktorá nositeľom musí byť podľa rodokmeňa: rodič dieťaťa s AR chorobou alebo dcéra muža s XR chorobou.",
  body: ""
},
{
  id: "bayesova-analyza", title: "Bayesova analýza", kde: "31_rodokmene#sec-31-5",
  match: ["Bayesov\\w* analýz\\w*", "Bayes\\w*"],
  short: "Prepočet pravdepodobnosti nositeľstva z rodinných údajov a výsledkov testov; zdravé deti alebo negatívny test ju znížia.",
  body: "<p class=\"chain\">hypotéza nositeľka alebo nie → pravdepodobnosť údajov podľa každej hypotézy → pomer sa posunie → nové riziko</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto dvaja zdraví synovia pri možnej nositeľke hemofílie znížia jej riziko z 1/2 na 1/5.</p>"
},
{
  id: "inbridingovy-koeficient", title: "Koeficient inbrídingu (F)", kde: "31_rodokmene#sec-31-7",
  match: ["koeficient\\w* inbrídingu"], csMatch: ["\\bF\\b"],
  short: "Pravdepodobnosť, že dieťa má na lokuse obe alely zhodné pôvodom, čiže podiel lokusov, na ktorých je takto homozygotné; F = Σ(1/2)ⁿ.",
  body: "<p class=\"chain\">spoločný predok → alela sa skopíruje do dvoch vetiev → v dieťati sa obe kópie stretnú</p><p class=\"why\"><b>Prečo to je dôležité.</b> Pri bratrancovi a sesternici F = 1/16, preto riziko vzácnej AR choroby vzrastie.</p>"
},
{
  id: "koeficient-pribuznosti", title: "Koeficient príbuznosti (r)", kde: "31_rodokmene#sec-31-7",
  match: ["koeficient\\w* príbuznosti"],
  short: "Podiel alel, ktoré majú dve osoby zhodné pôvodom (súrodenci 1/2); F dieťaťa je polovica r rodičov, čiže r = 2F.",
  body: ""
},
{
  id: "zhodne-povodom", title: "Zhodné pôvodom (IBD)", kde: "31_rodokmene#sec-31-7",
  match: ["zhodn\\w* pôvodom", "identical by descent"], csMatch: ["IBD"],
  short: "Dve kópie alely sú zhodné pôvodom, keď pochádzajú z jednej kópie spoločného predka.",
  body: ""
},
{
  id: "slucka-rodokmen", title: "Slučka v rodokmeni", kde: "31_rodokmene#sec-31-7",
  match: [],
  short: "Cesta od jedného rodiča hore k spoločnému predkovi a dole k druhému rodičovi; slučka s n osobami prispeje k F hodnotou (1/2)ⁿ.",
  body: ""
},
{
  id: "konsangvinne", title: "Príbuzenské (konsangvinné) manželstvo", kde: "31_rodokmene#sec-31-7",
  match: ["konsangvinn\\w*", "príbuzensk\\w* manželstv\\w*"],
  short: "Manželstvo osôb so spoločným predkom; u človeka sa za ne berie vzťah bratrancov druhého stupňa alebo bližší (F ≥ 1/64).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Páry príbuzné ako bratranci 2. stupňa alebo bližšie a ich potomstvo tvoria asi 10,4 % svetovej populácie (2010); riziko vrodenej vady je o 2–3 percentuálne body nad pozadím.</p>"
},
{
  id: "inbredna-depresia", title: "Inbrédna depresia", kde: "31_rodokmene#sec-31-7",
  match: ["inbrédn\\w* depresi\\w*"],
  short: "Pokles životaschopnosti potomstva príbuzných, keď pribudne homozygotov pre škodlivé, čiastočne recesívne varianty.",
  body: ""
}
);
