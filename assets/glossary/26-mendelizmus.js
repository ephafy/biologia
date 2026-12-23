/* Glosár — kap. 26 Mendelovská dedičnosť; fakty z pracovne/26_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "superdominancia", title: "Superdominancia (overdominancia)", kde: "26_mendelizmus#sec-26-4",
  match: ["superdominanci\\w*", "overdominanci\\w*"],
  short: "Heterozygot je zdatnejší (prežije a rozmnoží sa lepšie) než oba homozygoti; selekcia preto v populácii udrží obe alely.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo sa škodlivá alela (napr. HbS v oblasti malárie) v populácii nestratí – výpočet rovnováhy je v 32.7.</p>"
},
{
  id: "genotyp", title: "Genotyp", kde: "26_mendelizmus#sec-26-2",
  match: ["genotyp\\w*"],
  short: "Dvojica aliel jedinca na lokuse, jedna od každého rodiča; zapisuje sa písmenami (AA, Aa, aa).",
  body: "<ul><li><b>Zápis</b> — veľké písmeno dominantná alela, malé recesívna.</li><li><b>Gaméta</b> — z páru nesie jednu alelu.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z genotypu rodičov sa vypočíta riziko pre dieťa; z fenotypu ho vždy nevidno.</p>"
},
{
  id: "fenotyp", title: "Fenotyp", kde: "26_mendelizmus#sec-26-2",
  match: ["fenotyp\\w*"],
  short: "Pozorovateľný znak jedinca; vzniká z genotypu a prostredia.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Rovnaký genotyp môže mať rôzny fenotyp (penetrancia, expresivita) – preto sa mendelovské pomery počítajú najprv z genotypov.</p>"
},
{
  id: "homozygot", title: "Homozygot", kde: "26_mendelizmus#sec-26-2",
  match: ["homozygot\\w*"],
  short: "Jedinec s dvoma rovnakými alelami na lokuse (AA alebo aa).",
  body: ""
},
{
  id: "heterozygot", title: "Heterozygot", kde: "26_mendelizmus#sec-26-2",
  match: ["heterozygot\\w*"],
  short: "Jedinec s dvoma rôznymi alelami na lokuse (Aa); práve jeho fenotyp ukáže vzťah aliel.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri recesívnej chorobe je zdravý nositeľ heterozygot a odovzdá alelu polovici gamét.</p>"
},
{
  id: "dominancia", title: "Dominancia a recesivita", kde: "26_mendelizmus#sec-26-2",
  match: ["dominanci\\w*", "dominantn\\w* alel\\w*", "recesívn\\w* alel\\w*", "recesivit\\w*"],
  short: "Vzťah dvoch znakov: dominantný sa prejaví už pri jednej kópii alely, recesívny len pri dvoch rovnakých.",
  body: "<ul><li><b>Je to vlastnosť znaku</b> — tá istá alela môže byť pre farbu dominantná a pre prežitie recesívna.</li><li><b>Určuje ho heterozygot</b> — pozri neúplnú dominanciu a kodominanciu.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Dominantný fenotyp neprezradí, či je jedinec AA alebo Aa.</p>"
},
{
  id: "hybrid", title: "Hybrid (kríženec)", kde: "26_mendelizmus#sec-26-2",
  match: ["hybrid(?:a|y|ovi|om|ov|mi|och)?\\b", "kríženec\\w*"],
  short: "Potomok rodičov, ktorí sa líšia v sledovanom znaku; pri kríži AA × aa je to heterozygot Aa.",
  body: ""
},
{
  id: "monogenovy-znak", title: "Monogénový znak", kde: "26_mendelizmus#sec-26-2",
  match: ["monogénov\\w*"],
  short: "Znak, ktorý určuje najmä jeden gén s veľkým účinkom; len taký sleduje mendelovské pomery.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Farba očí ani ľaváctvo takým znakom nie sú.</p>"
},
{
  id: "polygenovy-znak", title: "Polygénový znak", kde: "26_mendelizmus#sec-26-2",
  match: ["polygénov\\w*"],
  short: "Znak, ktorý určuje viac génov spolu s prostredím; mendelovské pomery nesleduje.",
  body: ""
},
{
  id: "kvalitativny-znak", title: "Kvalitatívny a kvantitatívny znak", kde: "26_mendelizmus#sec-26-2",
  match: ["kvalitatívn\\w* znak\\w*", "kvantitatívn\\w* znak\\w*"],
  short: "Kvalitatívny znak sa zaradí do kategórie (farba očí), kvantitatívny sa meria na stupnici (výška, krvný tlak).",
  body: ""
},
{
  id: "gregor-mendel", title: "Gregor Mendel", kde: "26_mendelizmus#sec-26-3",
  match: [], csMatch: ["Mendel(?:a|ovi|om|ov)?\\b"],
  short: "Zakladateľ genetiky: kríženiami hrachu siateho (<i>Pisum sativum</i>) v siedmich pároch protikladných znakov odvodil pravidlá dedenia; výsledky predniesol v Brne roku 1865.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Jeho pravidlá znova objavili roku 1900 de Vries, Correns a Tschermak.</p>"
},
{
  id: "mendelove-pravidla", title: "Mendelove pravidlá", kde: "26_mendelizmus#sec-26-3",
  match: ["Mendelov\\w* (?:pravidl\\w*|pravidiel|zákon\\w*)"],
  short: "Medzinárodné prehľady menujú segregáciu aliel, nezávislú kombinovateľnosť a dominanciu; jednotná F1 plynie zo segregácie.",
  body: "<p class=\"chain\">pár aliel → anafáza I → gaméta s jednou alelou → náhodné oplodnenie → pomery 3 : 1, 9 : 3 : 3 : 1</p>"
},
{
  id: "segregacia", title: "Segregácia aliel", kde: "26_mendelizmus#sec-26-3",
  match: ["segregáci\\w*", "segreguj\\w*"],
  short: "Rozchod aliel páru do rôznych gamét: každá gaméta nesie jednu z nich, s pravdepodobnosťou ½.",
  body: "<ul><li><b>Základ</b> — v anafáze I sa rozložia kohezíny na ramenách a homológy idú k opačným pólom.</li><li><b>Narušenie</b> — nondisjunkcia dá gamétu s oboma alelami alebo bez nej.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Z nej vyplýva pomer 1 : 2 : 1 v F2.</p>"
},
{
  id: "nezavisla-kombinovatelnost", title: "Nezávislá kombinovateľnosť", kde: "26_mendelizmus#sec-26-3",
  match: ["nezávisl\\w* kombinovateľnos\\w*"],
  short: "Alely génov na rôznych chromozómoch sa do gamét dostávajú nezávisle, lebo páry chromozómov sa v metafáze I natočia náhodne.",
  body: "<ul><li><b>Počet gamét</b> — 2<sup>n</sup> pri n heterozygotných génoch.</li><li><b>Porušenie</b> — väzba génov na jednom chromozóme.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Na nej stojí pomer 9 : 3 : 3 : 1.</p>"
},
{
  id: "monohybridizmus", title: "Monohybridizmus", kde: "26_mendelizmus#sec-26-3",
  match: ["monohybridizm\\w*"],
  short: "Kríženie sledujúce jeden gén: AA × aa dá jednotnú F1 (Aa), F1 × F1 dá genotypy 1 : 2 : 1.",
  body: ""
},
{
  id: "dihybridizmus", title: "Dihybridizmus", kde: "26_mendelizmus#sec-26-3",
  match: ["dihybrid\\w*"],
  short: "Kríženie sledujúce dva gény; dihybrid AaBb tvorí štyri druhy gamét a pri nezávislých génoch dá fenotypy 9 : 3 : 3 : 1.",
  body: "<ul><li><b>Genotypy</b> — deväť; najčastejší AaBb (4/16).</li><li><b>Výpočet</b> — súčin dvoch pomerov 3 : 1.</li></ul>"
},
{
  id: "punnettov-stvorec", title: "Punnettov štvorec", kde: "26_mendelizmus#sec-26-3",
  match: ["Punnett\\w*"],
  short: "Tabuľka, v ktorej sa gaméty jedného rodiča skladajú s gamétami druhého; pre dva gény má 4 × 4 políčka.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vetvenie (súčin pomerov) dá to isté a ľahšie sa rozšíri na viac génov.</p>"
},
{
  id: "reciprocke-krizenie", title: "Reciproké kríženie", kde: "26_mendelizmus#sec-26-3",
  match: ["reciprok\\w* kríženi\\w*"],
  short: "Kríženie s vymenenými pohlaviami rodičov; pri géne na autozóme dá rovnaký výsledok.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Výnimky: gén na X (otec ho synovi nedá) a mitochondriová DNA (len od matky).</p>"
},
{
  id: "uniformna-f1", title: "Jednotná (uniformná) F1", kde: "26_mendelizmus#sec-26-3",
  match: ["jednotn\\w* \\(uniformn\\w*\\)", "uniformn\\w*"],
  short: "Všetci potomkovia prvej generácie majú rovnaký genotyp, keď sú rodičia homozygoti (AA × aa → samé Aa).",
  body: ""
},
{
  id: "neuplna-dominancia", title: "Neúplná dominancia (semidominancia)", kde: "26_mendelizmus#sec-26-4",
  match: ["neúpln\\w* dominanci\\w*", "semidominan\\w*"],
  short: "Heterozygot stojí fenotypom medzi oboma homozygotmi, lebo účinky alel sa sčítajú; F2 dá fenotypy 1 : 2 : 1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> U človeka je semidominantná familiárna hypercholesterolémia.</p>"
},
{
  id: "haplosuficiencia", title: "Haplosuficiencia", kde: "26_mendelizmus#sec-26-4",
  match: ["haplosuficienci\\w*"],
  short: "Stav, keď polovica normálnej bielkoviny z jednej alely stačí: heterozygot je zdravý a strata funkcie je recesívna.",
  body: ""
},
{
  id: "haploinsuficiencia", title: "Haploinsuficiencia", kde: "26_mendelizmus#sec-26-4",
  match: ["haploinsuficienci\\w*"],
  short: "Stav, keď polovica normálnej bielkoviny nestačí, takže sa choroba prejaví už pri jednej chybnej kópii.",
  body: ""
},
{
  id: "dominantne-negativny", title: "Dominantne negatívny účinok", kde: "26_mendelizmus#sec-26-4",
  match: ["dominantn\\w* negatívn\\w*"],
  short: "Chybná bielkovina ruší funkciu normálnej, a preto sa prejaví aj pri jednej chybnej alele.",
  body: ""
},
{
  id: "sbei", title: "SBEI (enzým vetviaci škrob)", kde: "26_mendelizmus#sec-26-4",
  match: ["enzým\\w* vetviac\\w* škrob\\w*"], csMatch: ["SBEI"],
  short: "Enzým, ktorého gén má u zvráskavených semien Mendelovho hrachu vložený transpozón; jedna funkčná kópia stačí na hladké semeno.",
  body: ""
},
{
  id: "mnohonasobne-alely", title: "Mnohonásobné alely", kde: "26_mendelizmus#sec-26-4",
  match: ["mnohonásobn\\w* alel\\w*"],
  short: "Gén s viac než dvoma alelami v populácii; jedinec ich nesie najviac dve, lebo má lokus dvakrát.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príkladom je ABO s tromi bežnými alelami.</p>"
},
{
  id: "alelova-seria", title: "Alelová séria", kde: "26_mendelizmus#sec-26-4",
  match: ["alelov\\w* séri\\w*"],
  short: "Mnohonásobné alely, v ktorých každá prekryje alely za sebou; u cicavcov ju tvoria alely génu tyrozinázy (plné sfarbenie, činčila, himalájska, albínska).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Himalájska alela robí enzým citlivým na teplo, takže pigment pribúda v chladnejších častiach tela.</p>"
},
{
  id: "elektroforeza", title: "Elektroforéza", kde: "26_mendelizmus#sec-26-4",
  match: ["elektroforéz\\w*"],
  short: "Rozdelenie molekúl v elektrickom poli podľa náboja a veľkosti; hemoglobín nositeľa tak ukáže HbA aj HbS.",
  body: ""
},
{
  id: "hplc", title: "HPLC", kde: "26_mendelizmus#sec-26-4",
  match: ["vysokoúčinn\\w* kvapalinov\\w* chromatografi\\w*"], csMatch: ["HPLC"],
  short: "Vysokoúčinná kvapalinová chromatografia (<i>high-performance liquid chromatography</i>); hemoglobín nositeľa ukáže HbA aj HbS.",
  body: ""
},
{
  id: "letalna-alela", title: "Letálna alela", kde: "26_mendelizmus#sec-26-5",
  match: ["letáln\\w* alel\\w*"],
  short: "Alela, ktorej homozygot zahynie, často ako zárodok; potomstvo sa preto štiepi v pomere 2 : 1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Ak sa smrť zárodku zráta ako fenotyp, vráti sa genotypový pomer 1 : 2 : 1.</p>"
},
{
  id: "agouti", title: "Agouti (lokus A<sup>Y</sup>)", kde: "26_mendelizmus#sec-26-5",
  match: ["agouti"],
  short: "Lokus farby srsti myši; alela A<sup>Y</sup> zafarbí myš nažlto, ale jej homozygot zahynie ako zárodok.",
  body: ""
},
{
  id: "ptc", title: "PTC a gén TAS2R38", kde: "26_mendelizmus#sec-26-5",
  match: ["fenyltiokarbamid\\w*"], csMatch: ["PTC", "TAS2R38"],
  short: "Fenyltiokarbamid, látka, ktorej horkosť človek vníma podľa haplotypu génu <i>TAS2R38</i>: PAV horkosť cíti, AVI nie.",
  body: ""
},
{
  id: "oca2", title: "OCA2 a HERC2", kde: "26_mendelizmus#sec-26-5",
  match: [], csMatch: ["OCA2", "HERC2"],
  short: "Gény farby očí: <i>OCA2</i> ju riadi najmä cez regulačný úsek v géne <i>HERC2</i>; k tomu ďalšie gény, takže vzniká plynulá škála.",
  body: ""
},
{
  id: "testovacie-krizenie", title: "Testovacie kríženie", kde: "26_mendelizmus#sec-26-6",
  match: ["testovac\\w* kríženi\\w*"],
  short: "Kríženie jedinca neznámeho genotypu s recesívnym homozygotom; fenotyp potomka priamo ukáže gamétu neznámeho rodiča.",
  body: "<ul><li><b>AA</b> — všetci potomkovia s dominantným znakom.</li><li><b>Aa</b> — polovica potomkov recesívnych (1 : 1).</li><li><b>AaBb</b> — pomer 1 : 1 : 1 : 1.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Takto Cuénot dokázal, že každá jeho žltá myš bola heterozygot.</p>"
},
{
  id: "spatne-krizenie", title: "Spätné kríženie", kde: "26_mendelizmus#sec-26-6",
  match: ["spätn\\w* kríženi\\w*"],
  short: "Kríženie F1 s jedným z rodičov (generácia B); s recesívnym homozygotom je zároveň testovacie.",
  body: ""
},
{
  id: "penetrancia", title: "Penetrancia", kde: "26_mendelizmus#sec-26-7",
  match: ["penetranci\\w*"],
  short: "Podiel nositeľov genotypu, u ktorých sa znak prejaví (áno, či nie); zvyčajne v percentách.",
  body: "<ul><li><b>Neúplná</b> — niektorí nositelia ostanú zdraví, choroba v rodokmeni vynechá generáciu.</li><li><b>Riziko</b> — pri AD variante ½ × penetrancia.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Zdravý rodič môže mať choré dieťa a rodokmeň bez chorého rodiča dominantnú chorobu nevylučuje.</p>"
},
{
  id: "expresivita", title: "Expresivita", kde: "26_mendelizmus#sec-26-7",
  match: ["expresivit\\w*"],
  short: "Sila a rozsah prejavu u tých, ktorí znak majú; pri variabilnej expresivite je prejav v rodine od miernych znakov po ťažké.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Príčinou sú modifikujúce gény, prostredie, vek, pohlavie, náhoda a mozaika.</p>"
},
{
  id: "huntingtonova-choroba", title: "Huntingtonova choroba", kde: "26_mendelizmus#sec-26-7",
  match: ["Huntington\\w* chorob\\w*"], csMatch: ["CAG"],
  short: "Autozómovo dominantná choroba; alela s 36–39 opakovaniami CAG preniká neúplne, so 40 a viac úplne.",
  body: ""
},
{
  id: "marfanov-syndrom", title: "Marfanov syndróm", kde: "26_mendelizmus#sec-26-7",
  match: ["Marfanov\\w* syndróm\\w*"],
  short: "Autozómovo dominantná choroba z variantu génu <i>FBN1</i> s vysokou penetranciou a veľkou vnútrorodinnou variabilitou: od miernych znakov po ťažké ochorenie novorodenca.",
  body: ""
},
{
  id: "hemochromatoza", title: "Hemochromatóza a gén HFE", kde: "26_mendelizmus#sec-26-7",
  match: ["hemochromatóz\\w*"], csMatch: ["HFE"],
  short: "Autozómovo recesívna choroba z variantov génu <i>HFE</i>; u homozygotov C282Y je klinická penetrancia nízka a u žien pred menopauzou ešte nižšia.",
  body: ""
},
{
  id: "ektrodaktylia", title: "Ektrodaktýlia (rozštiepená ruka a noha)", kde: "26_mendelizmus#sec-26-7",
  match: ["ektrodaktýli\\w*"],
  short: "Autozómovo dominantná vývinová porucha rúk a nôh so zníženou penetranciou a variabilnou expresivitou.",
  body: ""
},
{
  id: "autozomovo-dominantna", title: "Autozómovo dominantná dedičnosť (AD)", kde: "26_mendelizmus#sec-26-9",
  match: ["autozómovo dominantn\\w*", "AD chorob\\w*"], csMatch: ["AD"],
  short: "Na prejav stačí jedna zmenená kópia génu na autozóme; chorý rodič odovzdá chorobu polovici detí.",
  body: "<ul><li><b>Rodičia chorého</b> — zvyčajne jeden chorý; inak nová mutácia, mozaika, neúplná penetrancia.</li><li><b>Homozygot</b> — zriedkavý a ťažší.</li></ul>"
},
{
  id: "autozomovo-recesivna", title: "Autozómovo recesívna dedičnosť (AR)", kde: "26_mendelizmus#sec-26-9",
  match: ["autozómovo recesívn\\w*", "AR chorob\\w*"], csMatch: ["AR"],
  short: "Na prejav treba dve zmenené kópie; rodičia chorého sú zvyčajne zdraví nositelia a každé dieťa má 25 % šancu na chorobu, 50 % na nositeľstvo.",
  body: ""
},
{
  id: "pleiotropia", title: "Pleiotropia", kde: "26_mendelizmus#sec-26-2",
  match: ["pleiotrop\\w*"],
  short: "Jeden gén ovplyvní viac znakov, lebo jeho produkt pracuje vo viacerých tkanivách alebo dejoch; porucha génu sa potom prejaví vo viacerých orgánoch.",
  body: "<ul><li><b>Marfanov syndróm</b> — chybný fibrilín-1: aorta, šošovka, kostra.</li><li><b>Kosáčiková anémia</b> — HbS: rozpad erytrocytov, upchaté cievy a u heterozygota ochrana pred maláriou.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo jedna monogénová choroba postihne naraz viac orgánov a prečo sa alela s ťažkým účinkom môže v populácii udržať.</p>"
}
);
