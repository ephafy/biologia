/* Glosár — kap. 35 Génové mutácie; fakty z pracovne/35_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "hgvs", title: "HGVS (zápis variantov)", kde: "35_genove_mutacie#sec-35-2",
  match: ["HGVS"], csMatch: ["HGVS"],
  short: "Medzinárodné názvoslovie zápisu variantov: c. označuje kódujúcu DNA, p. bielkovinu; napríklad c.4375C>T.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Rovnaký zápis v nálezoch umožní porovnať ten istý variant medzi laboratóriami a databázami.</p>"
},
{
  id: "substitucia", title: "Substitúcia", kde: "35_genove_mutacie#sec-35-2",
  match: ["substitúci\\w*"],
  short: "Zámena jedného nukleotidu za jeden iný; počet nukleotidov ostane rovnaký. Delí sa na tranzíciu a transverziu.",
  body: ""
},
{
  id: "bodova-mutacia", title: "Bodová mutácia", kde: "35_genove_mutacie#sec-35-2",
  match: ["bodov\\w* mutáci\\w*"],
  short: "Zmena jediného nukleotidu v DNA.",
  body: ""
},
{
  id: "inzercia", title: "Inzercia", kde: "35_genove_mutacie#sec-35-2",
  match: ["inzerci\\w*"],
  short: "Vloženie jedného alebo viacerých nukleotidov do sekvencie; počet nukleotidov stúpne.",
  body: ""
},
{
  id: "duplikacia", title: "Duplikácia (úseku DNA)", kde: "35_genove_mutacie#sec-35-2",
  match: ["duplikáci\\w*"],
  short: "Úsek DNA sa zopakuje hneď za sebou; počet nukleotidov stúpne.",
  body: ""
},
{
  id: "delins", title: "Delécia-inzercia (delins)", kde: "35_genove_mutacie#sec-35-2",
  match: ["delécia-inzercia", "delins\\w*"], csMatch: ["delins"],
  short: "Na jednom mieste sa úsek stratí a zároveň sa vloží iný; v zápise HGVS delins.",
  body: ""
},
{
  id: "inverzia-dna", title: "Inverzia (úseku DNA)", kde: "35_genove_mutacie#sec-35-2",
  match: ["inverzi\\w*(?! intrónu)"],
  short: "Úsek DNA sa vymení za svoj reverzný komplement, takže leží opačne; počet nukleotidov sa nezmení.",
  body: ""
},
{
  id: "adicia", title: "Adícia", kde: "35_genove_mutacie#sec-35-2",
  match: ["adíci\\w*"],
  short: "Spoločný názov pre inzerciu a duplikáciu: do sekvencie pribudnú nukleotidy.",
  body: ""
},
{
  id: "ti-tv", title: "Ti/Tv (pomer tranzícií a transverzií)", kde: "35_genove_mutacie#sec-35-2",
  match: [], csMatch: ["Ti/Tv"],
  short: "Pomer počtu tranzícií k transverziám v genóme; v ľudskom genóme asi 2, čo slúži aj na kontrolu kvality sekvenovania.",
  body: ""
},
{
  id: "ticha-mutacia", title: "Tichá (synonymná) mutácia", kde: "35_genove_mutacie#sub-35-3-1",
  match: ["tich\\w* mutáci\\w*", "synonymn\\w* mutáci\\w*", "Tichá(?= \\(synonymn)"],
  short: "Zámena, po ktorej nová trojica kóduje tú istú aminokyselinu; umožňuje to degenerácia genetického kódu.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nemusí byť bez účinku: môže zmeniť signál zostrihu v exóne.</p>"
},
{
  id: "missense", title: "Missense (zámenová) mutácia", kde: "35_genove_mutacie#sub-35-3-1",
  match: ["missense\\w*", "zámenov\\w* mutáci\\w*"],
  short: "Zámena, po ktorej nová trojica kóduje inú aminokyselinu; príkladom je Glu6Val v β-globíne pri kosáčikovej anémii.",
  body: ""
},
{
  id: "nonsense", title: "Nonsense (nezmyselná) mutácia", kde: "35_genove_mutacie#sub-35-3-1",
  match: ["nonsense\\w*", "nezmyseln\\w*(?= mutáci)"],
  short: "Zámena, ktorá zmení kodón aminokyseliny na stop kodón; bielkovina sa skráti alebo sa mRNA odbúra.",
  body: ""
},
{
  id: "posun-ramca", title: "Posun čítacieho rámca (frameshift)", kde: "35_genove_mutacie#sub-35-3-2",
  match: ["posun\\w* čítacieho rámca", "frameshift\\w*", "posun\\w* rámc\\w*"],
  short: "Inzercia, delécia alebo duplikácia s dĺžkou, ktorá nie je násobkom troch; všetky ďalšie kodóny sa čítajú v inom rámci.",
  body: "<p class=\"chain\">počet nukleotidov nie je násobok 3 → ribozóm číta iné trojice → iné aminokyseliny → skorý stop kodón → NMD</p>"
},
{
  id: "predcasny-stop", title: "Predčasný stop kodón", kde: "35_genove_mutacie#sub-35-3-2",
  match: ["predčasn\\w* stop kodón\\w*"],
  short: "Stop kodón vo vnútri kódujúcej sekvencie, ktorý vznikne po nonsense mutácii alebo po posune rámca; ak neleží v poslednom exóne, mRNA s ním odbúra dohľad NMD.",
  body: ""
},
{
  id: "stop-loss", title: "Strata stop kodónu (stop-loss)", kde: "35_genove_mutacie#sub-35-3-1",
  match: ["strat\\w* stop kodónu", "stop-loss"],
  short: "Zámena, ktorá zmení stop kodón na kodón aminokyseliny; bielkovina sa predĺži o úsek na C-konci.",
  body: ""
},
{
  id: "stratova-mutacia", title: "Stratová mutácia", kde: "35_genove_mutacie#sub-35-3-2",
  match: ["stratov\\w* mutáci\\w*"],
  short: "Mutácia, po ktorej funkcia génu chýba, napríklad nonsense, posun rámca alebo delécia celého génu; vznikne nulová alela.",
  body: ""
},
{
  id: "mutacie-miesta-zostrihu", title: "Mutácia miesta zostrihu", kde: "35_genove_mutacie#sub-35-3-3",
  match: ["mutáci\\w* miest\\w* zostrihu"],
  short: "Zmena báz na hranici intrónu (začiatok GU, koniec AG); exón sa vynechá, intrón sa zadrží alebo sa použije iné miesto zostrihu.",
  body: ""
},
{
  id: "dkc1", title: "DKC1", kde: "35_genove_mutacie#sub-35-3-3",
  match: [], csMatch: ["DKC1"],
  short: "Gén dyskerínu; tichá zmena v exóne vytvorila nový zosilňovač zostrihu, čo viedlo k chybnému zostrihu a nedostatku dyskerínu.",
  body: ""
},
{
  id: "amorf", title: "Amorf (nulová alela)", kde: "35_genove_mutacie#sec-35-4",
  match: ["amorf\\w*"],
  short: "Alela s úplnou stratou funkcie; heterozygot ju znáša, ak stačí polovica produktu.",
  body: ""
},
{
  id: "hypomorf", title: "Hypomorf", kde: "35_genove_mutacie#sec-35-4",
  match: ["hypomorf\\w*"],
  short: "Alela s čiastočnou stratou funkcie; zvyčajne recesívna.",
  body: ""
},
{
  id: "hypermorf", title: "Hypermorf", kde: "35_genove_mutacie#sec-35-4",
  match: ["hypermorf\\w*"],
  short: "Alela, ktorá vykonáva rovnakú činnosť vo väčšej miere; býva dominantná.",
  body: ""
},
{
  id: "neomorf", title: "Neomorf", kde: "35_genove_mutacie#sec-35-4",
  match: ["neomorf\\w*"],
  short: "Alela, ktorej bielkovina získala činnosť, akú normálna nemá; dominantná.",
  body: ""
},
{
  id: "antimorf", title: "Antimorf", kde: "35_genove_mutacie#sec-35-4",
  match: ["antimorf\\w*"],
  short: "Alela, ktorej chybná bielkovina tlmí účinok normálnej; ide o dominantne negatívny účinok.",
  body: ""
},
{
  id: "zisk-funkcie", title: "Zisk funkcie", kde: "35_genove_mutacie#sec-35-4",
  match: ["zisk\\w* funkci\\w*"],
  short: "Zmena, po ktorej bielkovina pracuje priveľa alebo inak; alela je takmer vždy dominantná, napríklad pri achondroplázii.",
  body: ""
},
{
  id: "podmienena-mutacia", title: "Podmienená mutácia", kde: "35_genove_mutacie#sub-35-5-1",
  match: ["podmienen\\w* mutáci\\w*"],
  short: "Mutácia, ktorá sa prejaví len v istých podmienkach, napríklad pri vyššej teplote alebo bez istej živiny.",
  body: ""
},
{
  id: "teplotne-citliva", title: "Teplotne citlivá mutácia", kde: "35_genove_mutacie#sub-35-5-1",
  match: ["teplotne citliv\\w*", "termosenzitívn\\w*"],
  short: "Zmena, pri ktorej bielkovina funguje pri permisívnej teplote a zlyhá pri reštrikčnej; zvyčajne ide o zámenu jednej aminokyseliny.",
  body: ""
},
{
  id: "permisivna-teplota", title: "Permisívna teplota", kde: "35_genove_mutacie#sub-35-5-1",
  match: ["permisívn\\w* teplot\\w*"],
  short: "Teplota, pri ktorej teplotne citlivý mutant funguje ako normálny a dá sa namnožiť.",
  body: ""
},
{
  id: "restrikcna-teplota", title: "Reštrikčná teplota", kde: "35_genove_mutacie#sub-35-5-1",
  match: ["reštrikčn\\w*(?! enzým| endonukleáz| miest| fragment| mapa| mapov| analýz)"],
  short: "Teplota, pri ktorej sa účinok teplotne citlivej mutácie prejaví; býva vyššia, pri mutantoch citlivých na chlad nižšia.",
  body: ""
},
{
  id: "auxotrofia", title: "Auxotrofná mutácia", kde: "35_genove_mutacie#sub-35-5-1",
  match: ["auxotrof\\w*"],
  short: "Mutácia, po ktorej organizmus nevie vyrobiť látku potrebnú na rast a rastie, len keď ju dostane z prostredia.",
  body: ""
},
{
  id: "supresia", title: "Supresia", kde: "35_genove_mutacie#sub-35-5-2",
  match: ["supresi\\w*(?! miRNA)"],
  short: "Druhá mutácia, ktorá vyrovná účinok prvej, hoci prvá ostane na mieste.",
  body: ""
},
{
  id: "intragenova-supresia", title: "Intragénová supresia", kde: "35_genove_mutacie#sub-35-5-2",
  match: ["intragénov\\w*"],
  short: "Supresia druhou mutáciou v tom istom géne, napríklad inzercia, ktorá vráti rámec posunutý deléciou.",
  body: ""
},
{
  id: "intergenova-supresia", title: "Intergénová supresia", kde: "35_genove_mutacie#sub-35-5-2",
  match: ["intergénov\\w*"],
  short: "Supresia druhou mutáciou v inom géne; klasickým príkladom je supresorová tRNA.",
  body: ""
},
{
  id: "supresorova-trna", title: "Supresorová tRNA", kde: "35_genove_mutacie#sub-35-5-2",
  match: ["supresorov\\w* tRNA"],
  short: "tRNA so zmeneným antikodónom, ktorá prečíta stop kodón ako aminokyselinu, a tak preklenie nonsense mutáciu.",
  body: ""
},
{
  id: "dynamicka-mutacia", title: "Dynamická mutácia", kde: "35_genove_mutacie#sec-35-6",
  match: ["dynamick\\w* mutáci\\w*"],
  short: "Opakovanie trojice nukleotidov, ktoré sa pri odovzdávaní potomkom predlžuje; od istej dĺžky je nestabilné.",
  body: "<p class=\"chain\">repetícia nad prahom → nezvyčajná štruktúra pri replikácii → sklz polymerázy → dlhšia repetícia u potomka</p>"
},
{
  id: "anticipacia", title: "Anticipácia", kde: "35_genove_mutacie#sec-35-6",
  match: ["anticipáci\\w*"],
  short: "Choroba začína v ďalších generáciách skôr a býva ťažšia, lebo repetícia sa z generácie na generáciu predlžuje.",
  body: ""
},
{
  id: "premutacia", title: "Premutácia", kde: "35_genove_mutacie#sub-35-6-2",
  match: ["premutáci\\w*"],
  short: "Repetícia, ktorá je dlhšia než normálna a kratšia než plná mutácia; sama syndróm fragilného X nespôsobí, má však vlastné choroby (FXPOI, FXTAS) a pri odovzdaní sa môže predĺžiť.",
  body: ""
},
{
  id: "polyq", title: "PolyQ (polyglutamínový úsek)", kde: "35_genove_mutacie#sub-35-6-1",
  match: ["polyglutamín\\w*"], csMatch: ["polyQ"],
  short: "Dlhý úsek glutamínov v bielkovine, ktorý vznikne z repetície CAG; pri Huntingtonovej chorobe sa nachádza v huntingtíne.",
  body: ""
},
{
  id: "chorea", title: "Chorea", kde: "35_genove_mutacie#sub-35-6-1",
  match: ["chore(?:a|y|i|u|ou)\\b"],
  short: "Mimovoľné trhavé pohyby; jeden z troch hlavných príznakov Huntingtonovej choroby.",
  body: ""
},
{
  id: "hd", title: "HD (Huntingtonova choroba)", kde: "35_genove_mutacie#sub-35-6-1",
  match: [], csMatch: ["HD"],
  short: "Skratka pre Huntingtonovu chorobu, autozómovo dominantnú neurodegeneratívnu chorobu z predĺženej repetície CAG v géne HTT.",
  body: ""
},
{
  id: "fragilne-x", title: "Syndróm fragilného X (FXS)", kde: "35_genove_mutacie#sub-35-6-2",
  match: ["syndróm\\w* fragilného X", "fragiln\\w* X"], csMatch: ["FXS"],
  short: "Najčastejšia známa jednogénová príčina poruchy autistického spektra (2–3 % prípadov); vzniká z plnej mutácie (nad 200 opakovaní CGG) v géne FMR1.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Plná mutácia umlčí gén, premutácia spôsobí iné choroby (FXPOI, FXTAS).</p>"
},
{
  id: "fmr1", title: "FMR1 a FMRP", kde: "35_genove_mutacie#sub-35-6-2",
  match: [], csMatch: ["FMR1", "FMRP"],
  short: "Gén na chromozóme X, v ktorého 5′ nepreloženej oblasti je repetícia CGG; jeho bielkovina FMRP v neurónoch riadi tvorbu iných bielkovín a vývin synapsií.",
  body: ""
},
{
  id: "fraxa", title: "Fragilné miesto FRAXA", kde: "35_genove_mutacie#sub-35-6-2",
  match: ["fragiln\\w* miest\\w*"], csMatch: ["FRAXA"],
  short: "Zúženie alebo medzera chromozómu X v mieste repetície CGG, ktorá sa ukáže v bunkách pestovaných s nedostatkom folátu.",
  body: ""
},
{
  id: "fxpoi", title: "FXPOI", kde: "35_genove_mutacie#sub-35-6-2",
  match: [], csMatch: ["FXPOI"],
  short: "Predčasné zlyhanie vaječníkov pri premutácii FMR1.",
  body: ""
},
{
  id: "fxtas", title: "FXTAS", kde: "35_genove_mutacie#sub-35-6-2",
  match: [], csMatch: ["FXTAS"],
  short: "Neskorý tras s ataxiou pri premutácii FMR1, častejšie u mužov.",
  body: ""
},
{
  id: "myotonicka-dystrofia", title: "Myotonická dystrofia 1 (DM1)", kde: "35_genove_mutacie#sec-35-6",
  match: ["myotonick\\w* dystrofi\\w*"], csMatch: ["DM1"],
  short: "Choroba z predĺženej repetície CTG v nekódujúcej oblasti génu DMPK; predĺžená mRNA viaže zostrihové bielkoviny a pokazí zostrih mnohých iných génov (toxická RNA).",
  body: ""
},
{
  id: "friedreichova-ataxia", title: "Friedreichova ataxia", kde: "35_genove_mutacie#sec-35-6",
  match: ["Friedreichov\\w* ataxi\\w*"],
  short: "Autozómovo recesívna choroba z predĺženej repetície GAA v intróne 1 génu FXN na oboch alelách; frataxínu je oveľa menej.",
  body: ""
},
{
  id: "osteogenesis-imperfecta", title: "Osteogenesis imperfecta (OI)", kde: "35_genove_mutacie#sub-35-7-1",
  match: ["osteogenesis imperfect\\w*", "COL1A[12]"], csMatch: ["OI"],
  short: "Skupina dedičných chorôb so zlomeninami pri malom úraze; najčastejšie ide o variant v génoch kolagénu I, <i>COL1A1</i> alebo <i>COL1A2</i>.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Nulová alela dá ľahkú formu, zámena glycínu ťažkú: typ mutácie predpovedá závažnosť.</p>"
},
{
  id: "preskocenie-exonu", title: "Preskočenie exónu", kde: "35_genove_mutacie#sub-35-7-2",
  match: ["preskočeni\\w* exónu"],
  short: "Antisense oligonukleotid zakryje exón v pre-mRNA, aby sa vystrihol a obnovil čítací rámec; sval potom vyrobí kratší, čiastočne funkčný dystrofín.",
  body: ""
},
{
  id: "pravidlo-ramca", title: "Pravidlo čítacieho rámca (dystrofinopatie)", kde: "35_genove_mutacie#sub-35-7-2",
  match: ["pravidl\\w* čítacieho rámca"],
  short: "Delécia, ktorá posunie rámec, dá Duchennovu dystrofiu; delécia celých trojíc rámec zachová a dá miernejšiu Beckerovu. Platí asi pre 85–88 % delécií.",
  body: ""
},
{
  id: "duchennova-forma", title: "Duchennova forma dystrofinopatie", kde: "35_genove_mutacie#sub-35-7-2",
  match: ["Duchennov\\w* form\\w*"],
  short: "Ťažšia forma dystrofinopatie, pri ktorej delécia posunie čítací rámec génu DMD a dystrofín nevznikne; podrobnosti sú pri Duchennovej a Beckerovej dystrofii.",
  body: ""
},
{
  id: "rizomelia", title: "Rizomélia", kde: "35_genove_mutacie#sec-35-4",
  match: ["rizomélia\\w*", "rizomélii"],
  short: "Skrátenie končatín najmä v proximálnych úsekoch (ramená, stehná); typický znak achondroplázie.",
  body: ""
},
{
  id: "rastova-platnicka", title: "Rastová platnička", kde: "35_genove_mutacie#sec-35-4",
  match: ["rastov\\w* platnič\\w*"],
  short: "Chrupavková doska na konci dlhej kosti, v ktorej sa chondrocyty delia a dozrievajú a chrupavku postupne nahradí kosť (enchondrálna osifikácia); po puberte sa uzavrie.",
  body: ""
},
{
  id: "foramen-magnum", title: "Stenóza foramen magnum", kde: "35_genove_mutacie#sec-35-4",
  match: ["foramen magnum"],
  short: "Úzky otvor v spodine lebky, ktorým prechádza miecha; pri achondroplázii môže u dojčaťa utláčať miechu a mozgový kmeň, preto sa vyšetruje MRI a polysomnografiou.",
  body: ""
},
{
  id: "vosoritid", title: "Vosoritid", kde: "35_genove_mutacie#sec-35-4",
  match: ["vosoritid\\w*"],
  short: "Analóg natriuretického peptidu typu C; tlmí signálnu dráhu za receptorom FGFR3 a pri achondroplázii zrýchli rast, kým sú rastové platničky otvorené.",
  body: ""
},
{
  id: "achondroplazia", title: "Achondroplázia", kde: "35_genove_mutacie#sec-35-4",
  match: ["achondroplázi\\w*"],
  short: "Autozómovo dominantná porucha rastu z mutácie zisku funkcie v géne <i>FGFR3</i>: končatiny skrátené najmä v proximálnych úsekoch, veľká hlava. Pri dvoch postihnutých rodičoch má dieťa 25 % šancu na priemernú výšku, 50 % na achondropláziu a 25 % na homozygotnú formu obmedzujúcu život.",
  body: ""
}
);
