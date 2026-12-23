/* Glosár — kap. 33 Polygénna a multifaktoriálna dedičnosť, dermatoglyfika; fakty z pracovne/33_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "neaditivne-ucinky", title: "Neaditívny účinok", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: ["neaditívn\\w*"],
  short: "Účinok alely, ktorý závisí od druhej alely alebo od iného lokusu: dominancia a epistáza; na potomka sa neprenáša spoľahlivo.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa výška dieťaťa odhaduje z priemeru rodičov, a nie z jednotlivých alel.</p>"
},
{
  id: "eumelanin", title: "Eumelanín", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: ["eumelanín\\w*"],
  short: "Čierny až hnedý melanín; jeho množstvo určuje, ako tmavé sú koža, vlasy a dúhovka.",
  body: ""
},
{
  id: "feomelanin", title: "Feomelanín", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: ["feomelanín\\w*"],
  short: "Ryšavý melanín, ktorý pred UV žiarením nechráni; oslabený receptor MC1R posúva tvorbu od eumelanínu k nemu.",
  body: "<p class=\"chain\">oslabený MC1R → menej eumelanínu, viac feomelanínu → ryšavé vlasy a svetlá koža</p>"
},
{
  id: "mitf", title: "MITF", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: [], csMatch: ["MITF"],
  short: "Transkripčný faktor, hlavný regulátor vývinu a funkcie melanocytov.",
  body: ""
},
{
  id: "slc45a2", title: "SLC45A2", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: [], csMatch: ["SLC45A2"],
  short: "Gén, ktorého varianty sa podieľajú na rozdiele medzi najtmavšou a najsvetlejšou kožou; účinok sa sčíta s ďalšími lokusmi (TYR, SLC24A5).",
  body: ""
},
{
  id: "slc24a5", title: "SLC24A5", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: [], csMatch: ["SLC24A5"],
  short: "Gén, ktorého varianty sa podieľajú na rozdiele medzi najtmavšou a najsvetlejšou kožou; účinok sa sčíta s ďalšími lokusmi.",
  body: ""
},
{
  id: "fgfr3", title: "FGFR3", kde: "33_polygenna_dermatoglyfika#sec-33-2",
  match: [], csMatch: ["FGFR3"],
  short: "Gén receptora rastového faktora fibroblastov 3; jeho zriedkavý variant spôsobuje achondropláziu, teda extrémne nízky vzrast, kým bežné rozdiely vo výške tvorí mnoho génov s malým účinkom.",
  body: ""
},
{
  id: "multifaktorialna-choroba", title: "Multifaktoriálna choroba", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["multifaktoriáln\\w*", "komplexn\\w* chorob\\w*"],
  short: "Choroba, na ktorej sa podieľa mnoho génov s malým účinkom spolu s prostredím; v rodinách sa opakuje častejšie než v populácii, no bez mendelovských pomerov.",
  body: "<p class=\"chain\">mnoho rizikových alel + prostredie → náchylnosť za prahom → choroba</p><p class=\"why\"><b>Prečo to je dôležité.</b> Riziko pre príbuzných sa preto neráta z Mendelových pravidiel, ale z pozorovania v rodinách.</p>"
},
{
  id: "prahovy-model", title: "Prahový model", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["prahov\\w* model\\w*"],
  short: "Náchylnosť je skrytý spojitý znak so zvonovým rozdelením; choroba sa prejaví, až keď ju prekročí prah, a podiel ľudí za prahom je výskyt v populácii.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo riziko rastie s blízkosťou príbuzenstva a s ťažkosťou choroby probanda.</p>"
},
{
  id: "carterov-efekt", title: "Carterov efekt", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["Carterov\\w* efekt\\w*"],
  short: "Pri multifaktoriálnej chorobe častejšej u jedného pohlavia majú príbuzní chorého z menej postihnutého pohlavia vyššie riziko: toto pohlavie má prah vyššie, takže chorý nesie viac rizikových alel.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príklad: pylorostenóza, pri ktorej chlapci prevažujú asi 4 : 1.</p>"
},
{
  id: "empiricke-riziko", title: "Empirické riziko", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["empirick\\w* rizik\\w*"],
  short: "Riziko pre príbuzných chorého prevzaté z pozorovaného výskytu v rodinách, nie vypočítané z mendelovských pomerov.",
  body: ""
},
{
  id: "ntd", title: "Rázštep neurálnej trubice (NTD)", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["rázštep\\w* neurálnej (?:trubice|rúry)", "defekt\\w* neurálnej (?:trubice|rúry)"], csMatch: ["NTD"],
  short: "Vrodená chyba uzáveru neurálnej trubice; súrodenec chorého dieťaťa má riziko okolo 2–5 %.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Kyselina listová pred počatím a v skorom tehotenstve riziko recidívy výrazne zníži – príklad prostredia, ktoré posúva náchylnosť od prahu.</p>"
},
{
  id: "prs", title: "Polygénne rizikové skóre (PRS)", kde: "33_polygenna_dermatoglyfika#sec-33-3",
  match: ["polygénn\\w* rizikov\\w* skóre"], csMatch: ["PRS"],
  short: "Súčet účinkov bežných variantov z celogenómových štúdií, ktorý odhaduje genetickú náchylnosť človeka; jeho prínos pre jednotlivého pacienta sa ešte overuje.",
  body: ""
},
{
  id: "mz-dvojcata", title: "Jednovaječné dvojčatá (MZ)", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["jednovaječn\\w* dvojčat\\w*", "jednovaječn\\w*", "monozygotn\\w*"], csMatch: ["MZ"],
  short: "Dvojčatá z jednej zygoty, ktorej zárodok sa rozdelil; majú takmer všetky alely spoločné a rovnaké pohlavie.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Ich väčšia podobnosť oproti DZ ukazuje podiel génov na znaku.</p>"
},
{
  id: "dz-dvojcata", title: "Dvojvaječné dvojčatá (DZ)", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["dvojvaječn\\w* dvojčat\\w*", "dvojvaječn\\w*", "dizygotn\\w*"], csMatch: ["DZ"],
  short: "Dvojčatá z dvoch vajíčok a dvoch spermií; majú v priemere polovicu alel spoločnú, ako súrodenci, a môžu mať rôzne pohlavie.",
  body: ""
},
{
  id: "heritabilita", title: "Heritabilita", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["heritabilit\\w*"],
  short: "Podiel rozptylu znaku v danej populácii a prostredí, ktorý vysvetlia genetické rozdiely; leží medzi 0 a 1 a o jedincovi nič nevraví.",
  body: "<ul><li><b>Široká (H²)</b> zahŕňa aj dominanciu a epistázu.</li><li><b>Úzka (h²)</b> len aditívny podiel.</li><li><b>Pozor:</b> vysoká heritabilita neznamená nemenný znak.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Odhaduje sa z podobnosti príbuzných, najmä z rozdielu medzi MZ a DZ dvojčatami.</p>"
},
{
  id: "konkordancia", title: "Konkordancia", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["konkordanci\\w*", "konkordantn\\w*"],
  short: "Podiel párov dvojčiat s chorým dvojčaťom, v ktorých je choré aj druhé; pri MZ pod 100 % ukazuje vplyv prostredia a náhody.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Z konkordancií MZ a DZ dáva hrubý odhad dedičnosti Holzingerov vzorec.</p>"
},
{
  id: "diskordancia", title: "Diskordancia", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["diskordan\\w*"],
  short: "Nezhoda páru dvojčiat: znak alebo chorobu má len jedno z nich.",
  body: ""
},
{
  id: "holzingerov-vzorec", title: "Holzingerov vzorec", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["Holzingerov\\w* vzor\\w*"],
  short: "Hrubý odhad dedičnosti z konkordancií MZ a DZ v %: H = (K_MZ − K_DZ) / (100 − K_DZ); H = 1 znak úplne daný génmi, H = 0 úplne prostredím.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri chorobách sa heritabilita uvádza z modelu prahu náchylnosti; pri schizofrénii dáva H asi 0,28, model asi 0,79.</p>"
},
{
  id: "siamske-dvojcata", title: "Siamské dvojčatá", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["siamsk\\w* dvojč\\w*"],
  short: "Telesne zrastené jednovaječné dvojčatá; zárodok sa rozdelil až asi 13.–17. deň po oplodnení. Či ide o neúplné rozdelenie, alebo druhotné zrastenie, je sporné.",
  body: ""
},
{
  id: "regulativny-vyvin", title: "Regulačný vývin", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["regulačn\\w* vývin\\w*", "regulatívn\\w* vývin\\w*", "mozaikov\\w* vývin\\w*"],
  short: "Vývin, pri ktorom si skoré bunky zárodku zachovajú schopnosť vytvoriť celý organizmus; umožňuje vznik jednovaječných dvojčiat. Pri mozaikovom vývine sa osud buniek určí skoro.",
  body: ""
},
{
  id: "falconerova-metoda", title: "Falconerova metóda", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["Falconerov\\w* metód\\w*", "Falconerov\\w* vzor\\w*"],
  short: "Odhad úzkej heritability h² (Falconer) z rozdielu korelácií párov MZ a DZ: h² = 2 × (rMZ − rDZ), lebo MZ zdieľajú takmer všetky alely a DZ polovicu. Predpokladá, že účinky génov sa sčítajú a že MZ a DZ majú rovnako podobné prostredie.",
  body: ""
},
{
  id: "adopcne-studie", title: "Adopčné štúdie", kde: "33_polygenna_dermatoglyfika#sec-33-4",
  match: ["adopčn\\w* štúdi\\w*"],
  short: "Porovnanie adoptovaného dieťaťa s biologickými a adoptívnymi rodičmi; oddelí vplyv génov od vplyvu rodinného prostredia.",
  body: ""
},
{
  id: "dermatoglyfy", title: "Dermatoglyfy", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: ["dermatoglyf\\w*", "papilárn\\w* líni\\w*"],
  short: "Vzory vyvýšených kožných línií na bruškách prstov, dlaniach a chodidlách; vznikajú pred narodením a po 6. mesiaci vývinu sa nemenia.",
  body: "<p class=\"chain\">vankúšiky na prstoch plodu → napätie bazálnej vrstvy pri ich ústupe → línie a vzor</p><p class=\"why\"><b>Prečo to je dôležité.</b> Odchýlky vzoru sprevádzajú niektoré chromozómové aberácie, takže slúžia ako pomocný nález.</p>"
},
{
  id: "triradius", title: "Triradius", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: ["triradi\\w*"],
  short: "Bod, v ktorom sa stretnú tri smery línií; od neho sa počítajú línie a určuje sa poloha vzoru na dlani.",
  body: ""
},
{
  id: "trc", title: "Počet línií (TRC)", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: ["počet\\w* línií", "total ridge count"], csMatch: ["TRC"],
  short: "Súčet počtov línií od triradia po stred vzoru na všetkých desiatich prstoch; silne dedičný znak (h² ≈ 0,8).",
  body: ""
},
{
  id: "ryhy-dlane", title: "Ryhy dlane", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: ["ryh\\w* dlane", "priečn\\w* ryh\\w*", "opič\\w* ryh\\w*"],
  short: "Ohybové ryhy dlane (distálna a proximálna priečna, tenarová); nie sú to papilárne línie. Jediná priečna ryha nahrádza obe priečne.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jediná priečna ryha je asi u tretiny ľudí s Downovým syndrómom, ale aj asi u 3 % zdravých – nestačí na diagnózu.</p>"
},
{
  id: "adermatoglyfia", title: "Adermatoglyfia", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: ["adermatoglyf\\w*"],
  short: "Zriedkavá autozómovo dominantná porucha, pri ktorej na prstoch chýbajú papilárne línie; spôsobujú ju varianty génu SMARCAD1.",
  body: ""
},
{
  id: "smarcad1", title: "SMARCAD1", kde: "33_polygenna_dermatoglyfika#sec-33-5",
  match: [], csMatch: ["SMARCAD1"],
  short: "Gén, ktorého varianty spôsobujú adermatoglyfiu; ukazuje, že tvorbu línií riadi aj jednotlivý gén.",
  body: ""
}
);
