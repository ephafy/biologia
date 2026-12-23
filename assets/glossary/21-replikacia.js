/* Glosár — kap. 21 Replikácia DNA: počiatky a licencovanie, polymeráza, vidlica, teloméry, inhibítory; fakty z pracovne/21_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "semikonzervativna-replikacia", title: "Semikonzervatívna replikácia", kde: "21_replikacia#sec-21-1",
  match: ["semikonzervatívn\\w*"],
  short: "Kopírovanie DNA, po ktorom má každá nová dvojzávitnica jedno vlákno z rodičovskej molekuly a jedno nové.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Preto obe dcérske bunky dostanú tú istú informáciu a chyba, ktorá ostane v jednom vlákne, sa pri ďalšom kopírovaní prenesie.</p>"
},
{
  id: "meselson-stahl", title: "Meselsonov a Stahlov pokus", kde: "21_replikacia#sec-21-1",
  match: [], csMatch: ["Meselson\\w*", "Stahl\\w*"],
  short: "Pokus z roku 1958: baktérie v ťažkom dusíku ¹⁵N, potom v bežnom ¹⁴N, DNA rozdelená centrifugáciou podľa hustoty.",
  body: "<ul><li><b>Po 1. kole</b> — jeden pás strednej hustoty: vylúčil konzervatívny model.</li><li><b>Po 2. kole</b> — pribudol ľahký pás: vylúčil rozptýlený model.</li></ul>"
},
{
  id: "replikacna-bublina", title: "Replikačná bublina", kde: "21_replikacia#sec-21-2",
  match: ["replikačn\\w* bublin\\w*"],
  short: "Otvorený úsek DNA okolo počiatku; na oboch jeho okrajoch je vidlica.",
  body: ""
},
{
  id: "replikacna-vidlica", title: "Replikačná vidlica", kde: "21_replikacia#sec-21-4",
  match: ["replikačn\\w* vidlic\\w*"],
  short: "Miesto, kde sa rodičovské vlákna rozchádzajú a kopírujú; z počiatku vychádzajú dve opačným smerom.",
  body: "<p>Eukaryotická prejde asi 50 nukleotidov za sekundu, bakteriálna asi desaťkrát viac.</p>"
},
{
  id: "replikon", title: "Replikón", kde: "21_replikacia#sec-21-2",
  match: ["replikón\\w*"],
  short: "Úsek DNA skopírovaný z jedného počiatku; vidlice ho uzavrú, keď narazia na vidlice susedných počiatkov.",
  body: ""
},
{
  id: "orc", title: "ORC a gén ORC4", kde: "21_replikacia#sec-21-2",
  match: [], csMatch: ["ORC4?"],
  short: "Komplex bielkovín, ktorý v G1 rozpozná počiatok replikácie (<i>origin recognition complex</i>); <i>ORC4</i> je gén jednej z jeho podjednotiek.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Počiatok nerozpozná primáza, ale ORC. Recesívne varianty <i>ORC4</i> spôsobujú Meier-Gorlinov syndróm.</p>"
},
{
  id: "licencovanie", title: "Licencovanie počiatku", kde: "21_replikacia#sec-21-2",
  match: ["licencovan\\w*"],
  short: "Príprava počiatku v G1: na ORC sa s pomocou Cdc6 a Cdt1 nasadí helikáza MCM.",
  body: "<p class=\"chain\">G1: MCM na počiatku → G1/S: kináza počiatok spustí a nové MCM zakáže → mitóza: kináza sa vypne</p><p class=\"why\"><b>Prečo to je dôležité.</b> Tak sa každý počiatok spustí v jednom cykle len raz.</p>"
},
{
  id: "mcm", title: "Helikáza MCM", kde: "21_replikacia#sec-21-2",
  match: [], csMatch: ["MCM", "Mcm\\w*"],
  short: "Prstenec šiestich bielkovín Mcm2–7, ktorý sa pri licencovaní nasadí na počiatok; po spustení sa stane jadrom helikázy CMG.",
  body: ""
},
{
  id: "cdc6-cdt1", title: "Cdc6 a Cdt1", kde: "21_replikacia#sec-21-2",
  match: [], csMatch: ["Cdc6", "Cdt1"],
  short: "Bielkoviny, ktoré v G1 nasadia helikázu MCM na komplex ORC.",
  body: "<p>Cdt1 blokuje geminín; tak sa počiatok nespustí druhý raz.</p>"
},
{
  id: "cmg", title: "Helikáza CMG", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["CMG", "Cdc45", "GINS"],
  short: "Helikáza replizómu eukaryota: MCM, ku ktorej na prechode G1/S pribudnú Cdc45 a GINS; ide s vidlicou a rozpletá DNA.",
  body: ""
},
{
  id: "ddk", title: "DDK", kde: "21_replikacia#sec-21-2",
  match: [], csMatch: ["DDK"],
  short: "Kináza závislá od Dbf4; spolu s CDK spustí licencovaný počiatok na prechode G1/S.",
  body: ""
},
{
  id: "geminin", title: "Geminín", kde: "21_replikacia#sec-21-2",
  match: ["geminín\\w*"], csMatch: ["GMNN"],
  short: "Bielkovina (gén <i>GMNN</i>), ktorá vyradí Cdt1, aby sa DNA v jednom cykle neskopírovala znova.",
  body: ""
},
{
  id: "re-replikacia", title: "Re-replikácia", kde: "21_replikacia#sec-21-2",
  match: ["re-replikáci\\w*"],
  short: "Opakované kopírovanie úseku DNA v tom istom cykle; bránia mu kináza S fázy a geminín.",
  body: ""
},
{
  id: "meier-gorlin", title: "Meier-Gorlinov syndróm", kde: "21_replikacia#sec-21-2",
  match: ["Meier\\w*-Gorlin\\w*"],
  short: "Zriedkavá, najmä recesívne dedičná choroba z mutácií génov, ktoré začínajú kopírovanie DNA (napr. <i>ORC4</i>); prejaví sa primordiálnym nanizmom a vývojovými vadami.",
  body: ""
},
{
  id: "primordialny-nanizmus", title: "Primordiálny nanizmus", kde: "21_replikacia#sec-21-2",
  match: ["primordiáln\\w* nanizm\\w*"],
  short: "Typ nanizmu; pri Meier-Gorlinovom syndróme ho spôsobuje porucha génov, ktoré začínajú kopírovanie DNA.",
  body: ""
},
{
  id: "dntp", title: "dNTP – deoxyribonukleozidtrifosfát", kde: "21_replikacia#sec-21-3",
  match: ["deoxyribonukleozidtrifosfát\\w*"], csMatch: ["dNTP"],
  short: "Stavebná látka DNA: nukleotid s tromi fosfátmi; polymeráza z neho pripojí jeden a zvyšok odíde ako pyrofosfát.",
  body: ""
},
{
  id: "3-oh", title: "3′-OH koniec", kde: "21_replikacia#sec-21-3",
  match: [], csMatch: ["3′-OH"],
  short: "Skupina OH na 3′ uhlíku cukru posledného nukleotidu; len na ňu vie polymeráza pripojiť ďalší nukleotid.",
  body: ""
},
{
  id: "pyrofosfat", title: "Pyrofosfát", kde: "21_replikacia#sec-21-3",
  match: ["pyrofosfát\\w*"],
  short: "Dva spojené fosfáty, ktoré odídu z dNTP, keď ho polymeráza pripojí k reťazcu.",
  body: ""
},
{
  id: "primer", title: "Primer", kde: "21_replikacia#sec-21-3",
  match: ["primer\\w*"],
  short: "Krátky úsek so spárovaným 3′-OH, od ktorého polymeráza začne; v bunke ho robí primáza z RNA.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> DNA-polymeráza nevie spojiť dva voľné nukleotidy. Primer z bunky je nepresný, preto sa neskôr nahradí DNA.</p>"
},
{
  id: "primaza", title: "Primáza", kde: "21_replikacia#sec-21-3",
  match: ["primáz\\w*"],
  short: "Enzým, ktorý na matrici urobí krátky RNA primer; u človeka s 8–12 nukleotidmi a v komplexe s polymerázou α.",
  body: ""
},
{
  id: "polymeraza-alfa", title: "DNA-polymeráza α", kde: "21_replikacia#sec-21-3",
  match: ["polymeráz\\w* α"],
  short: "Polymeráza, ktorá s primázou predĺži RNA primer asi o 20 nukleotidov DNA; korektúru nemá.",
  body: ""
},
{
  id: "korektura", title: "Korektúra (3′→5′ exonukleáza)", kde: "21_replikacia#sec-21-3",
  match: ["korektúr\\w*", "3′→5′ exonukleáz\\w*"],
  short: "Oprava počas kopírovania: polymeráza nespárovaný koniec nepredĺži a svojou 3′→5′ exonukleázou ho vystrihne.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Zlepší presnosť o 2–3 rády; spolu s výberom nukleotidu a opravou chybného párovania zostane jedna chyba na 10⁹ až 10¹⁰ nukleotidov.</p>"
},
{
  id: "helikaza", title: "Helikáza", kde: "21_replikacia#sec-21-4",
  match: ["helikáz\\w*"],
  short: "Enzým, ktorý pred vidlicou rozpletá dvojzávitnicu; u baktérie DnaB, u eukaryota CMG.",
  body: ""
},
{
  id: "dnab", title: "DnaB", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["DnaB"],
  short: "Hlavná replikačná helikáza baktérie <i>E. coli</i>; s primázou tvorí primozóm.",
  body: ""
},
{
  id: "ssb-rpa", title: "SSB a RPA", kde: "21_replikacia#sec-21-4",
  match: ["bielkovin\\w* viažuc\\w* jednovláknov\\w* DNA"], csMatch: ["SSB", "RPA"],
  short: "Bielkoviny, ktoré obsadia odkryté jednotlivé vlákno, aby sa znova nespárovalo; RPA je ľudská obdoba bakteriálnej SSB.",
  body: ""
},
{
  id: "topoizomeraza", title: "Topoizomeráza", kde: "21_replikacia#sec-21-4",
  match: ["topoizomeráz\\w*"],
  short: "Enzým, ktorý DNA dočasne pretne, uvoľní jej pretočenie a znova ju spojí; na vidlici je otočným čapom.",
  body: "<ul><li><b>Typ I</b> — preruší jedno vlákno.</li><li><b>Typ II</b> — preruší obe a cez zlom prevlečie druhú dvojzávitnicu; u baktérie gyráza.</li><li><b>Topoizomeráza IV</b> — baktéria ňou oddelí dva prevlečené dcérske kruhy po replikácii.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Sú cieľom liekov: topotekán a irinotekán (typ I), etopozid a doxorubicín (typ II), fluorochinolóny (gyráza a topoizomeráza IV).</p>"
},
{
  id: "veduce-vlakno", title: "Vedúce vlákno", kde: "21_replikacia#sec-21-4",
  match: ["vedúc\\w* vlákn\\w*"],
  short: "Nové vlákno, ktoré rastie plynulo v smere postupu vidlice, lebo jeho matrica ide 3′→5′ v smere vidlice; u človeka ho robí polymeráza ε.",
  body: ""
},
{
  id: "oneskorene-vlakno", title: "Oneskorené vlákno", kde: "21_replikacia#sec-21-4",
  match: ["oneskoren\\w* vlákn\\w*"],
  short: "Nové vlákno, ktoré sa kopíruje po kúskoch smerom od vidlice, keď sa odkryje kus matrice.",
  body: ""
},
{
  id: "okazakiho-fragmenty", title: "Okazakiho fragmenty", kde: "21_replikacia#sec-21-4",
  match: ["Okazakiho fragment\\w*"],
  short: "Kúsky oneskoreného vlákna, každý s vlastným primerom; u eukaryota 100–200 nukleotidov, u baktérie 1000–2000.",
  body: "<p class=\"chain\">primer → PCNA → polymeráza δ → klapka → FEN1 → ligáza I</p>"
},
{
  id: "polymeraza-epsilon", title: "DNA-polymeráza ε", kde: "21_replikacia#sec-21-4",
  match: ["polymeráz\\w* ε"],
  short: "Polymeráza, ktorá spolu s helikázou CMG predlžuje vedúce vlákno.",
  body: ""
},
{
  id: "polymeraza-delta", title: "DNA-polymeráza δ", kde: "21_replikacia#sec-21-4",
  match: ["polymeráz\\w* δ"],
  short: "Polymeráza na svorke PCNA, ktorá predlžuje a dokončí Okazakiho fragmenty; primer staršieho fragmentu nadvihne do klapky.",
  body: ""
},
{
  id: "pcna-rfc", title: "PCNA a RFC", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["PCNA", "RFC"],
  short: "PCNA je svorka, ktorá drží polymerázu na DNA; RFC je zavádzač, ktorý ju nasadí na spoj primeru s matricou.",
  body: "<p>U baktérie im zodpovedá svorka β a komplex γ.</p>"
},
{
  id: "klapka", title: "Klapka (5′ flap)", kde: "21_replikacia#sec-21-4",
  match: ["klapk\\w*"],
  short: "Nadvihnutý 5′ koniec staršieho Okazakiho fragmentu aj s primerom, ktorý vznikne, keď doň narazí polymeráza δ.",
  body: ""
},
{
  id: "fen1", title: "FEN1", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["FEN1"],
  short: "Nukleáza, ktorá odstrihne klapku s primerom; odstráni aj posledný ribonukleotid, ktorý RNáza H nechá.",
  body: ""
},
{
  id: "rnaza-h", title: "RNáza H", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["RNáz\\w* H2?"],
  short: "Enzým, ktorý odbúra RNA spárovanú s DNA; u baktérie s DNA-polymerázou I odstráni primer, u človeka (RNáza H2) pomáha.",
  body: ""
},
{
  id: "dna-ligaza", title: "DNA-ligáza", kde: "21_replikacia#sec-21-4",
  match: ["DNA-ligáz\\w*", "ligáz\\w*"],
  short: "Enzým, ktorý spojí zárez medzi susednými úsekmi DNA; Okazakiho fragmenty v jadre spája ligáza I.",
  body: ""
},
{
  id: "dna-polymeraza-i-iii", title: "DNA-polymeráza I a III", kde: "21_replikacia#sec-21-4",
  match: ["DNA-polymeráz\\w* III?\\b"],
  short: "Polymerázy baktérie: III kopíruje obe vlákna, I odstráni primer a doplní medzeru.",
  body: ""
},
{
  id: "trombonovy-model", title: "Trombónový model", kde: "21_replikacia#sec-21-4",
  match: ["trombónov\\w* model\\w*"],
  short: "Predstava, že oneskorené vlákno sa ohne do slučky, takže jeho polymeráza ide s vidlicou spolu s polymerázou vedúceho vlákna.",
  body: "<p>Slučka rastie, kým sa fragment predlžuje, a uvoľní sa, keď je hotový.</p>"
},
{
  id: "caf1", title: "CAF-1", kde: "21_replikacia#sec-21-4",
  match: [], csMatch: ["CAF-1"],
  short: "Histónový chaperón, ktorý hneď za vidlicou ukladá nové históny na novú DNA.",
  body: ""
},
{
  id: "telomeraza", title: "Telomeráza", kde: "21_replikacia#sec-21-5",
  match: ["telomeráz\\w*"],
  short: "Bielkovina s vlastnou RNA, ktorá predlžuje 3′ koniec teloméry o opakovania TTAGGG.",
  body: "<ul><li><b>Zapnutá</b> — zárodočné a kmeňové bunky, aktivované lymfocyty, 85–90 % nádorov.</li><li><b>Vypnutá</b> — väčšina telových buniek, napríklad v koži.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Bez nej sa teloméry delením skracujú až po replikačnú senescenciu; nádor ju zapne, aby sa delil ďalej.</p><p>Názov teloméry je z gréčtiny: <i>telos</i> = koniec, <i>meros</i> = časť.</p>"
},
{
  id: "nobelova-cena", title: "Nobelova cena", kde: "21_replikacia#sec-21-5",
  match: ["Nobelov\\w* cen\\w*"],
  short: "Medzinárodné ocenenie za vedecký objav; za fyziológiu alebo medicínu ho v roku 2009 dostali Blackburnová, Greiderová a Szostak za objav telomér a telomerázy.",
  body: ""
},
{
  id: "tert-terc", title: "TERT a TERC", kde: "21_replikacia#sec-21-5",
  match: [], csMatch: ["TERT", "TERC"],
  short: "Dve časti telomerázy: <i>TERT</i> je bielkovina s aktivitou reverznej transkriptázy, TERC je RNA, ktorá nesie matricu opakovania.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Mutácie promótora <i>TERT</i> patria medzi najčastejšie hnacie mutácie nádorov.</p>"
},
{
  id: "replikacna-senescencia", title: "Replikačná senescencia", kde: "21_replikacia#sec-21-5",
  match: ["replikačn\\w* senescenci\\w*"],
  short: "Trvalé zastavenie delenia, keď sú teloméry pridlho skrátené; u ľudských fibroblastov v kultúre asi po 60 deleniach.",
  body: ""
},
{
  id: "hayflickov-limit", title: "Hayflickov limit", kde: "21_replikacia#sec-21-5",
  match: ["Hayflick\\w*"],
  short: "Najväčší počet delení bežnej telovej bunky v kultúre, kým sa zastaví replikačnou senescenciou; podieľa sa na ňom p53.",
  body: ""
},
{
  id: "alt", title: "ALT – alternatívne predlžovanie telomér", kde: "21_replikacia#sec-21-5",
  match: [], csMatch: ["ALT"],
  short: "Predlžovanie telomér rekombináciou bez telomerázy; používa ho 10–15 % nádorov, najmä sarkómy.",
  body: ""
},
{
  id: "hydroxymocovina", title: "Hydroxymočovina", kde: "21_replikacia#sec-21-6",
  match: ["hydroxymočovin\\w*"],
  short: "Liek, ktorý zablokuje ribonukleotidreduktázu, a bunke tak chýbajú deoxyribonukleotidy.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Pri kosáčikovej anémii zvýši fetálny hemoglobín a uberie krízy; brzdí syntézu DNA, nie RNA, preto sú erytrocyty veľké (makrocytóza).</p>"
},
{
  id: "ribonukleotidreduktaza", title: "Ribonukleotidreduktáza", kde: "21_replikacia#sec-21-6",
  match: ["ribonukleotidreduktáz\\w*"],
  short: "Enzým, ktorý mení ribonukleotidy na deoxyribonukleotidy; brzdí ho hydroxymočovina a gemcitabín.",
  body: ""
},
{
  id: "metotrexat", title: "Metotrexát", kde: "21_replikacia#sec-21-6",
  match: ["metotrexát\\w*"], csMatch: ["DHFR"],
  short: "Liek, ktorý zablokuje dihydrofolátreduktázu (DHFR); bunke chýba tetrahydrofolát, a tak aj puríny a tymidylát.",
  body: ""
},
{
  id: "tymidylatsyntaza", title: "Tymidylátsyntáza", kde: "21_replikacia#sec-21-6",
  match: ["tymidylátsyntáz\\w*"],
  short: "Enzým, ktorý vyrába tymidylát (dTMP) pre DNA; zablokuje ho 5-fluóruracil.",
  body: ""
},
{
  id: "cytarabin-gemcitabin", title: "Cytarabín a gemcitabín", kde: "21_replikacia#sec-21-6",
  match: ["cytarabín\\w*", "gemcitabín\\w*"],
  short: "Analógy cytidínu: ich trifosfát sa zabuduje do DNA a reťazec ďalej nerastie; gemcitabín navyše brzdí ribonukleotidreduktázu.",
  body: ""
},
{
  id: "aciklovir", title: "Aciklovir", kde: "21_replikacia#sec-21-6",
  match: ["aciklovir\\w*"],
  short: "Liek proti herpesvírusom: aktivuje ho vírusová tymidínkináza, vírusová polymeráza ho zabuduje a reťazec sa skončí.",
  body: ""
},
{
  id: "zidovudin", title: "Zidovudín", kde: "21_replikacia#sec-21-6",
  match: ["zidovudín\\w*"],
  short: "Analóg tymidínu bez 3′-OH; zastaví reťazec, ktorý robí reverzná transkriptáza HIV.",
  body: ""
},
{
  id: "cisplatina", title: "Cisplatina", kde: "21_replikacia#sec-21-6",
  match: ["cisplatin\\w*"],
  short: "Cytostatikum, ktoré priečne spojí vlákna DNA; tie sa nerozídu a kopírovanie stojí.",
  body: ""
},
{
  id: "doxorubicin", title: "Doxorubicín", kde: "21_replikacia#sec-21-6",
  match: ["doxorubicín\\w*"],
  short: "Cytostatikum, ktoré sa vsunie medzi bázy DNA a udrží topoizomerázu II na zlomenej DNA.",
  body: ""
},
{
  id: "topotekan-irinotekan", title: "Topotekán a irinotekán", kde: "21_replikacia#sec-21-6",
  match: ["topotekán\\w*", "irinotekán\\w*"],
  short: "Cytostatiká, ktoré zablokujú topoizomerázu I na DNA; vzniknú zlomy.",
  body: ""
},
{
  id: "megaloblast", title: "Megaloblastová krvotvorba", kde: "21_replikacia#sec-21-6",
  match: ["megaloblast\\w*"],
  short: "Krvotvorba, pri ktorej sa DNA kopíruje pomaly, kým syntéza RNA beží; prekurzory erytrocytov sú zväčšené a v krvi sú veľké erytrocyty (makrocytóza).",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Vzniká pri nedostatku vitamínu B12 alebo folátu a po liekoch, ktoré brzdia syntézu DNA.</p>"
},
{
  id: "sekundarna-leukemia", title: "Sekundárna leukémia", kde: "21_replikacia#sec-21-6",
  match: ["sekundárn\\w* leukémi\\w*"], csMatch: ["KMT2A"],
  short: "Leukémia, ktorá vznikne po liečbe iného nádoru; po inhibítoroch topoizomerázy II často s prestavbou <i>KMT2A</i> na 11q23.",
  body: ""
}
);
