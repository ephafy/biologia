/* Glosár — kap. 29 Väzba génov a genetické mapy; fakty z pracovne/29_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "vazba-genov", title: "Väzba génov", kde: "29_vazba_genov#sec-29-1",
  match: ["väzb\\w* gén\\w*", "gene linkage"],
  short: "Spoločné dedenie lokusov ležiacich blízko seba na jednom chromozóme; výnimka z nezávislého kombinovania.",
  body: "<p class=\"chain\">lokusy na jednom chromozóme → idú do gaméty spolu → rozdelí ich len crossing-over → frekvencia rozdelení rastie so vzdialenosťou</p><p class=\"why\"><b>Prečo to je dôležité.</b> Z frekvencie rozdelení sa odvodí vzdialenosť lokusov a z nej mapa.</p>"
},
{
  id: "vazbova-skupina", title: "Väzbová skupina", kde: "29_vazba_genov#sec-29-2",
  match: ["väzbov\\w* skupin\\w*", "linkage group"],
  short: "Všetky lokusy jedného chromozómu; skupín je toľko, koľko je rôznych chromozómov sady – u človeka 23 u ženy a 24 u muža.",
  body: ""
},
{
  id: "syntenia", title: "Syntenické gény", kde: "29_vazba_genov#sec-29-2",
  match: ["syntenick\\w*"],
  short: "Gény ležiace na tom istom chromozóme; viazané sú len dosť blízke, ďaleké sa rozdelia ako gény rôznych chromozómov.",
  body: ""
},
{
  id: "faza-cis-trans", title: "Fáza cis a trans", kde: "29_vazba_genov#sec-29-2",
  match: ["fáz\\w* cis", "fáz\\w* trans", "\\bcis\\b", "\\btrans\\b"], csMatch: ["\\bcis\\b", "\\btrans\\b"],
  short: "Rozloženie alel dvojitého heterozygota na homológoch: cis (spojenie) AB/ab, trans (odpudenie) Ab/aB.",
  body: "<ul><li><b>Cis</b> — dominantné alely na jednom homológu.</li><li><b>Trans</b> — dominantné alely na rôznych homológoch.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Fáza určí, ktoré gaméty sú parentálne a ktoré rekombinantné.</p>"
},
{
  id: "parentalna-gameta", title: "Parentálna a rekombinantná gaméta", kde: "29_vazba_genov#sec-29-2",
  match: ["parentáln\\w*", "rekombinantn\\w*", "rekombinant\\w*"],
  short: "Parentálna gaméta nesie kombináciu alel, ktorú heterozygot dostal od rodiča; rekombinantná nesie novú, vzniknutú výmenou.",
  body: ""
},
{
  id: "morganove-zakony", title: "Morganove zákony", kde: "29_vazba_genov#sec-29-2",
  match: ["Morganov\\w* zákon\\w*"],
  short: "Tri závery z Morganovej práce, ktoré sa niekedy uvádzajú pod týmto menom: lineárne usporiadanie génov na chromozóme, väzbové skupiny a rastúca pravdepodobnosť výmeny so vzdialenosťou; ako pomenovaný celok sa v medzinárodných prameňoch nenašli.",
  body: ""
},
{
  id: "morgan", title: "Thomas Hunt Morgan", kde: "29_vazba_genov#sec-29-2",
  match: ["T\\. H\\. Morgan\\w*", "\\bMorgan\\w*"], csMatch: ["T\\. H\\. Morgan"],
  short: "Americký genetik, ktorý na drozofile vysvetlil väzbu blízkosťou génov na chromozóme; Nobelova cena za fyziológiu alebo medicínu 1933.",
  body: ""
},
{
  id: "bateson-punnett", title: "Bateson, Saunders, Punnett", kde: "29_vazba_genov#sec-29-2",
  match: ["Bateson\\w*", "Saunders\\w*"], csMatch: ["Bateson", "Saunders"],
  short: "Autori, ktorí v roku 1905 opísali spoločný prenos alel farby kvetu a tvaru peľu v hrachore voňavom.",
  body: ""
},
{
  id: "sturtevant", title: "Alfred Sturtevant", kde: "29_vazba_genov#sec-29-4",
  match: ["Sturtevant\\w*"], csMatch: ["Sturtevant"],
  short: "Morganov študent, ktorý v roku 1913 použil rekombinačnú frekvenciu ako mieru vzdialenosti a zostavil prvú mapu drozofily.",
  body: ""
},
{
  id: "rekombinacna-frekvencia", title: "Rekombinačná frekvencia (RF)", kde: "29_vazba_genov#sec-29-3",
  match: ["rekombinačn\\w* frekvenci\\w*", "recombination frequency"],
  short: "Podiel rekombinantných gamét na všetkých; pohybuje sa od 0 do 50 %.",
  body: "<p class=\"chain\">rekombinanty / všetky gaméty → RF 0 % (úplná väzba) … 50 % (bez väzby)</p><p class=\"why\"><b>Prečo to je dôležité.</b> RF je východisko mapovej vzdialenosti.</p>"
},
{
  id: "rf", title: "RF", kde: "29_vazba_genov#sec-29-3",
  match: [], csMatch: ["\\bRF\\b"],
  short: "Rekombinačná frekvencia.",
  body: ""
},
{
  id: "uplna-vazba", title: "Úplná väzba", kde: "29_vazba_genov#sec-29-3",
  match: ["úpln\\w* väzb\\w*"],
  short: "Väzba s RF 0 %: lokusy sú tak blízko, že sa výmena medzi nimi nezachytí; testovacie kríženie dá dve triedy 1 : 1.",
  body: ""
},
{
  id: "neuplna-vazba", title: "Neúplná väzba", kde: "29_vazba_genov#sec-29-3",
  match: ["neúpln\\w* väzb\\w*"],
  short: "Väzba s RF medzi 0 a 50 %: dve parentálne triedy sú časté, dve rekombinantné zriedkavé.",
  body: ""
},
{
  id: "centimorgan", title: "Centimorgan (cM)", kde: "29_vazba_genov#sec-29-4",
  match: ["centimorgan\\w*", "mapov\\w* jednotk\\w*"],
  short: "Mapová jednotka: vzdialenosť, pri ktorej sa dva lokusy rozdelia v 1 % gamét; RF v percentách sa jej rovná dobre len pri krátkych úsekoch.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> V ľudskom genóme jeden cM zodpovedá v priemere asi miliónu párov báz.</p>"
},
{
  id: "cm", title: "cM", kde: "29_vazba_genov#sec-29-4",
  match: [], csMatch: ["\\bcM\\b"],
  short: "Centimorgan.",
  body: ""
},
{
  id: "horuce-miesta", title: "Horúce miesta rekombinácie", kde: "29_vazba_genov#sec-29-4",
  match: ["horúc\\w* miest\\w* rekombinácie", "hotspots?"],
  short: "Úseky genómu, v ktorých sa výmeny hromadia; genetická mapa preto nie je fyzická.",
  body: ""
},
{
  id: "dvojite-rekombinanty", title: "Dvojité rekombinanty", kde: "29_vazba_genov#sec-29-4",
  match: ["dvojit\\w* rekombinant\\w*"],
  short: "Najvzácnejšie dve triedy trojbodového kríženia, v ktorých prebehli výmeny v oboch úsekoch; prehodená je alela prostredného génu.",
  body: ""
},
{
  id: "trojbodove-krizenie", title: "Trojbodové kríženie", kde: "29_vazba_genov#sec-29-4",
  match: ["trojbodov\\w* kríženi\\w*", "trojnásobn\\w* heterozygot\\w*"],
  short: "Testovacie kríženie trojnásobného heterozygota; dá poradie génov aj vzdialenosti v jednom pokuse.",
  body: ""
},
{
  id: "koincidencia", title: "Koeficient koincidencie", kde: "29_vazba_genov#sec-29-4",
  match: ["koeficient\\w* koincidencie", "koincidenci\\w*"],
  short: "Pozorované dvojité rekombinanty delené očakávanými (RF₁ × RF₂ × n); interferencia I = 1 − c.",
  body: ""
},
{
  id: "mapova-funkcia", title: "Mapová funkcia", kde: "29_vazba_genov#sec-29-4",
  match: ["mapov\\w* funkci\\w*", "Haldane\\w*", "Kosambi\\w*"], csMatch: ["Haldane\\w*", "Kosambi\\w*"],
  short: "Prepočet pozorovanej RF na mapovú vzdialenosť pri dlhých úsekoch: Haldaneova (d = −50 cM × ln(1 − 2r)) predpokladá nezávislé výmeny, Kosambiho započíta interferenciu.",
  body: ""
},
{
  id: "marker", title: "Genetický marker", kde: "29_vazba_genov#sec-29-5",
  match: ["marker\\w*"],
  short: "Miesto DNA so známou polohou a viacerými variantmi v populácii; podľa neho sa sleduje, ktorý úsek chromozómu sa zdedil.",
  body: ""
},
{
  id: "rflp", title: "RFLP", kde: "29_vazba_genov#sec-29-5",
  match: ["RFLP"], csMatch: ["RFLP"],
  short: "Polymorfizmus dĺžky reštrikčných fragmentov: variant, ktorý mení dĺžku úseku DNA po štiepení reštrikčným enzýmom.",
  body: ""
},
{
  id: "mikrosatelit", title: "Mikrosatelit", kde: "29_vazba_genov#sec-29-5",
  match: ["mikrosatelit\\w*"],
  short: "Tandemové opakovanie krátkej jednotky (1 – 6 bp, v markeroch zvyčajne do 4 bp) v 10 až 30 kópiách; počet opakovaní sa medzi ľuďmi líši, preto je dobrým markerom.",
  body: ""
},
{
  id: "snp", title: "SNP", kde: "29_vazba_genov#sec-29-5",
  match: ["\\bSNP\\b"], csMatch: ["\\bSNP\\b"],
  short: "Polymorfizmus jedného nukleotidu; najhojnejší marker, typuje sa bez elektroforézy, ale s dvoma alelami v rodine často neinformuje.",
  body: ""
},
{
  id: "lod", title: "LOD skóre", kde: "29_vazba_genov#sec-29-5",
  match: ["LOD\\w*", "logarithm of the odds"], csMatch: ["\\bLOD\\b"],
  short: "Dekadický logaritmus pomeru vierohodnosti väzby a nezávislosti; LOD 3 je pomer 1 000 : 1. Súčet z rodín ≥ 3,3 v celom genóme dokazuje väzbu, ≤ −2 ju vylučuje.",
  body: ""
},
{
  id: "d4s10", title: "D4S10", kde: "29_vazba_genov#sec-29-5",
  match: [], csMatch: ["D4S10"],
  short: "Marker na chromozóme 4 ležiaci asi 3 – 4 cM od génu Huntingtonovej choroby; podľa neho sa robili prvé prediktívne testy.",
  body: ""
},
{
  id: "poziciove-klonovanie", title: "Pozičné klonovanie", kde: "29_vazba_genov#sec-29-5",
  match: ["pozičn\\w* klonovani\\w*"],
  short: "Nájdenie génu podľa polohy: väzba určí oblasť na chromozóme a ďalšie markery ju zúžia až na gén; takto sa v roku 1989 našiel CFTR.",
  body: ""
},
{
  id: "vazbova-nerovnovaha", title: "Väzbová nerovnováha (LD)", kde: "29_vazba_genov#sec-29-6",
  match: ["väzbov\\w* nerovnováh\\w*", "linkage disequilibrium"],
  short: "Stav populácie, keď sa alely dvoch lokusov v gamétach vyskytujú spolu častejšie alebo zriedkavejšie než náhodou; rekombinácia ho generáciami rozpúšťa.",
  body: "<ul><li><b>Väzba</b> — jav v rodine.</li><li><b>LD</b> — stav populácie.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Variant z GWAS môže byť len v LD s príčinným variantom.</p>"
},
{
  id: "ld", title: "LD", kde: "29_vazba_genov#sec-29-6",
  match: [], csMatch: ["\\bLD\\b"],
  short: "Väzbová nerovnováha.",
  body: ""
},
{
  id: "d-prime-r2", title: "D′ a r²", kde: "29_vazba_genov#sec-29-6",
  match: ["D′", "r²"], csMatch: ["D′", "r²"],
  short: "Miery väzbovej nerovnováhy dvoch lokusov.",
  body: ""
},
{
  id: "hla-8-1", title: "Haplotyp HLA 8.1", kde: "29_vazba_genov#sec-29-6",
  match: ["haplotyp\\w* 8\\.1", "HLA 8\\.1"],
  short: "Dlhý haplotyp oblasti HLA so silnou väzbovou nerovnováhou.",
  body: ""
}
);
