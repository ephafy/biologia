/* Glosár — kap. 32 Populačná genetika; fakty z pracovne/32_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "populacia", title: "Populácia", kde: "32_populacna_genetika#sec-32-1",
  match: ["populáci\\w*"],
  short: "Skupina jedincov jedného druhu, ktorí sa môžu navzájom krížiť a odovzdávať gény ďalšej generácii; vývoj prebieha len v populácii, nie v jedincovi.",
  body: "<p class=\"chain\">jedinec svoj genotyp nezmení → populácia mení podiely alel z generácie na generáciu</p><p class=\"why\"><b>Prečo to je dôležité.</b> Populačná genetika odpovedá na otázky, koľko nositeľov choroby populácia má a prečo je choroba v jednej komunite častejšia.</p>"
},
{
  id: "genofond", title: "Genofond", kde: "32_populacna_genetika#sec-32-2",
  match: ["genofond\\w*", "gene pool"],
  short: "Všetky alely všetkých jedincov populácie, ktorí sa rozmnožujú.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Z genofondu sa počítajú frekvencie alel, od ktorých závisí podiel chorých aj nositeľov.</p>"
},
{
  id: "gameticky-fond", title: "Gametický fond", kde: "32_populacna_genetika#sec-32-2",
  match: ["gametick\\w* fond\\w*"],
  short: "Všetky gaméty, ktoré generácia vytvorí; náhodným spojením z nich vzniká ďalšia generácia.",
  body: ""
},
{
  id: "frekvencia-alely", title: "Frekvencia alely", kde: "32_populacna_genetika#sec-32-2",
  match: ["frekvenci\\w* alel\\w*", "génov\\w* frekvenci\\w*"],
  short: "Podiel danej alely medzi všetkými alelami lokusu v populácii; pri dvoch alelách sa značí p a q a p + q = 1.",
  body: "<ul><li><b>Z genotypov:</b> p = (2 · AA + Aa) / 2N, lebo homozygot nesie dve kópie a heterozygot jednu.</li><li><b>Pozor:</b> nie je to to isté ako frekvencia genotypov – rovnaké p sa dá rozložiť do rôznych genotypov.</li></ul>"
},
{
  id: "frekvencia-genotypu", title: "Frekvencia genotypu", kde: "32_populacna_genetika#sec-32-2",
  match: ["frekvenci\\w* genotyp\\w*"],
  short: "Podiel jedincov populácie s daným genotypom; závisí od frekvencie alel aj od spôsobu párenia.",
  body: ""
},
{
  id: "fixovana-alela", title: "Fixovaná alela", kde: "32_populacna_genetika#sec-32-2",
  match: ["fixovan\\w* alel\\w*", "fixáci\\w* alel\\w*"],
  short: "Alela s frekvenciou 1; alela s frekvenciou 0 je stratená. Drift ich vedie k týmto koncovým stavom.",
  body: ""
},
{
  id: "hw-zakon", title: "Hardyho–Weinbergov zákon", kde: "32_populacna_genetika#sec-32-3",
  match: ["Hardy\\w*[–-]Weinberg\\w*", "HW zákon\\w*", "HW rovnováh\\w*"], csMatch: ["HW"],
  short: "Pri náhodnom párení a bez selekcie, mutácie, migrácie a driftu sú genotypy v pomere p² : 2pq : q² a frekvencie alel sa nemenia; rovnováha sa ustáli po jednej generácii.",
  body: "<p class=\"chain\">náhodné spojenie gamét → AA p², Aa 2pq, aa q² → gaméty novej generácie nesú A s frekvenciou p</p><p class=\"why\"><b>Prečo to je dôležité.</b> Z podielu chorých q² sa vypočíta q a z neho podiel nositeľov 2pq – nositeľov je pri vzácnej chorobe oveľa viac než chorých.</p>"
},
{
  id: "ideal-populacia", title: "Ideálna populácia", kde: "32_populacna_genetika#sec-32-3",
  match: ["ideáln\\w* populáci\\w*"],
  short: "Hypotetická populácia, v ktorej platí Hardyho–Weinbergov zákon: náhodné párenie, rovnaká plodnosť a prežitie genotypov, bez mutácie, migrácie a driftu.",
  body: ""
},
{
  id: "panmixia", title: "Panmixia", kde: "32_populacna_genetika#sec-32-3",
  match: ["panmixi\\w*", "panmiktick\\w*"],
  short: "Náhodné párenie: partner sa vyberá bez ohľadu na genotyp aj príbuznosť; heterozygoti sa držia na 2pq.",
  body: ""
},
{
  id: "farbocit", title: "Farbocit (X-viazaná porucha farbocitu)", kde: "32_populacna_genetika#sec-32-3",
  match: ["farbocit\\w*"],
  short: "Porucha farbocitu, ktorej gén je na X; postihnutých mužov je q, žien q².",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Dobrý príklad výpočtu pre gén na X: muž má jednu kópiu, žena potrebuje alelu na oboch X.</p>"
},
{
  id: "autogamia", title: "Autogamia", kde: "32_populacna_genetika#sec-32-4",
  match: ["autogámi\\w*", "autogamn\\w*", "samooplodneni\\w*"],
  short: "Oplodnenie gamét jedinca jeho vlastnými gamétami (rastliny, hermafroditné živočíchy); krajný prípad inbrídingu – heterozygotov ubudne každú generáciu na polovicu.",
  body: ""
},
{
  id: "inbriding", title: "Inbríding", kde: "32_populacna_genetika#sec-32-4",
  match: ["inbríding\\w*", "príbuzensk\\w* sobáš\\w*"],
  short: "Párenie príbuzných; nemení frekvencie alel, ale znižuje podiel heterozygotov podľa H = 2pq(1 − F), a tým odkrýva recesívne alely v homozygotoch.",
  body: "<p class=\"chain\">príbuzní partneri → spoločná alela od predka → viac homozygotov → viac AR chorôb</p><p class=\"why\"><b>Prečo to je dôležité.</b> Preto sa pri príbuzenskom sobáši zvyšuje riziko autozómovo recesívnej choroby dieťaťa.</p>"
},
{
  id: "outbriding", title: "Outbríding", kde: "32_populacna_genetika#sec-32-4",
  match: ["outbríding\\w*"],
  short: "Párenie s partnerom z inej populácie; podiel heterozygotov sa zvyšuje.",
  body: ""
},
{
  id: "izolat", title: "Izolát", kde: "32_populacna_genetika#sec-32-4",
  match: ["izolát\\w*"],
  short: "Populácia oddelená geografiou, náboženstvom, etnickou hranicou alebo dynastiou, v ktorej sa pária navzájom; sú v nej častejšie niektoré vzácne alely.",
  body: ""
},
{
  id: "selekcia", title: "Selekcia", kde: "32_populacna_genetika#sec-32-5",
  match: ["selekci\\w*"],
  short: "Rozdielny príspevok genotypov do genofondu ďalšej generácie; pôsobí na jedincov, ale mení frekvencie alel.",
  body: "<p class=\"why\"><b>Prečo to je dôležité.</b> Proti dominantnej alele pôsobí rýchlo, proti recesívnej pomaly, lebo sa skrýva v heterozygotoch.</p>"
},
{
  id: "fitness", title: "Fitness", kde: "32_populacna_genetika#sec-32-5",
  match: ["fitness\\w*"],
  short: "Relatívny príspevok genotypu do ďalšej generácie; udáva sa voči najlepšiemu genotypu (w).",
  body: ""
},
{
  id: "koeficient-selekcie", title: "Koeficient selekcie", kde: "32_populacna_genetika#sec-32-5",
  match: ["koeficient\\w* selekci\\w*"],
  short: "Strata fitness genotypu, s = 1 − w; pri úplnej selekcii s = 1.",
  body: ""
},
{
  id: "mutacny-tlak", title: "Mutačný tlak", kde: "32_populacna_genetika#sec-32-5",
  match: ["mutačn\\w* tlak\\w*"],
  short: "Posun frekvencie alely, ktorý spôsobuje opakovaná mutácia A → a (rýchlosť μ za generáciu).",
  body: ""
},
{
  id: "mutacna-rovnovaha", title: "Mutačná rovnováha", kde: "32_populacna_genetika#sec-32-5",
  match: ["mutačn\\w* rovnováh\\w*"],
  short: "Stav, v ktorom sa opakovaná a spätná mutácia vyrovnajú: q = μ / (μ + ν).",
  body: ""
},
{
  id: "migracia", title: "Migrácia (tok génov)", kde: "32_populacna_genetika#sec-32-5",
  match: ["migráci\\w*", "tok\\w* génov"],
  short: "Presun alel s prisťahovalcami; q₁ = (1 − m) · q₀ + m · q<sub>m</sub>. Pri stálom prílive sa rozdiel q − q<sub>m</sub> každú generáciu zmenší na (1 − m)-násobok.",
  body: ""
},
{
  id: "meioticky-tah", title: "Meiotický ťah", kde: "32_populacna_genetika#sec-32-5",
  match: ["meiotick\\w* ťah\\w*", "meiotic drive"],
  short: "Alela sa dostane do viac než polovice gamét heterozygota; porušuje tak prvé Mendelovo pravidlo a šíri sa aj vtedy, keď nositeľovi neprospieva.",
  body: ""
},
{
  id: "geneticky-drift", title: "Genetický drift", kde: "32_populacna_genetika#sec-32-6",
  match: ["genetick\\w* drift\\w*", "drift\\w*"],
  short: "Náhodné kolísanie frekvencie alely z generácie na generáciu; je silnejšie v malých populáciách a končí fixáciou alebo stratou alely.",
  body: ""
},
{
  id: "efekt-zakladatela", title: "Efekt zakladateľa", kde: "32_populacna_genetika#sec-32-6",
  match: ["efekt\\w* zakladateľ\\w*"],
  short: "Populáciu založí malá skupina, ktorej alely sú náhodnou vzorkou; vzácna alela v nej môže byť častá.",
  body: "<p class=\"chain\">malá skupina zakladateľov → izolácia → drift a rast populácie → vysoké q → choroba v skupine častá</p>"
},
{
  id: "hrdlo-flase", title: "Hrdlo fľaše", kde: "32_populacna_genetika#sec-32-6",
  match: ["hrdl\\w* fľaš\\w*", "bottleneck"],
  short: "Prudké zúženie populácie, keď prežije len málo jedincov; variabilita klesne a vzácne alely môžu zbohatnúť alebo zaniknúť.",
  body: ""
},
{
  id: "zakladatelsky-variant", title: "Zakladateľský variant", kde: "32_populacna_genetika#sec-32-6",
  match: ["zakladateľsk\\w* variant\\w*"],
  short: "Variant, ktorý sa rozmnožil spolu s potomstvom jedného alebo niekoľkých predkov skupiny, a preto je v nej častejší než v pôvodnej populácii.",
  body: ""
},
{
  id: "evc", title: "Ellisov–van Creveldov syndróm", kde: "32_populacna_genetika#sec-32-6",
  match: ["Ellis\\w*[–-]van Creveld\\w*"],
  short: "Zriedkavá recesívna choroba; u amišov v Pensylvánii je častá, lebo takmer všetky skoré prípady vedú k jednému páru prisťahovalcov z polovice 18. storočia.",
  body: ""
},
{
  id: "balansovany-polymorfizmus", title: "Balansovaný polymorfizmus", kde: "32_populacna_genetika#sec-32-7",
  match: ["balansovan\\w* polymorfizm\\w*"],
  short: "Stabilné udržiavanie dvoch alel v populácii, lebo najvyššiu fitness má heterozygot.",
  body: "<p class=\"chain\">q stúpne → viac HbSS → strata S → q klesne; q klesne → viac HbAA zasiahnutých maláriou → strata A → q stúpne</p><p class=\"why\"><b>Prečo to je dôležité.</b> Vysvetľuje, prečo škodlivá alela (HbS) v oblastiach malárie z populácie nezmizne.</p>"
},
{
  id: "vyhoda-heterozygota", title: "Výhoda heterozygota", kde: "32_populacna_genetika#sec-32-7",
  match: ["výhod\\w* heterozygot\\w*"],
  short: "Heterozygot má vyššiu fitness než obaja homozygoti; rovnovážna frekvencia q̂ = s / (s + t).",
  body: ""
},
{
  id: "hbas", title: "HbAS", kde: "32_populacna_genetika#sec-32-7",
  match: [], csMatch: ["HbAS", "HbSS", "HbAA"],
  short: "Nositeľ jednej alely HbS (znak kosáčikovitosti); chráni pred ťažkou maláriou a nemá kosáčikovú chorobu.",
  body: ""
},
{
  id: "anopheles", title: "Anopheles", kde: "32_populacna_genetika#sec-32-7",
  match: ["Anopheles"],
  short: "Rod komárov, ktoré prenášajú plazmódiá spôsobujúce maláriu; v oblastiach ich výskytu pôsobí selekcia v prospech HbAS.",
  body: ""
},
{
  id: "fenokopia", title: "Fenokópia", kde: "32_populacna_genetika#sec-32-8",
  match: ["fenokópi\\w*"],
  short: "Znak vyvolaný prostredím, ktorý napodobní dedičný; frekvenciu alel nemení.",
  body: ""
},
{
  id: "habsburgovci", title: "Habsburgovci (španielska vetva)", kde: "32_populacna_genetika#sec-32-4",
  match: ["Habsburgovc\\w*"],
  short: "Dynastia, v ktorej sa dlhé generácie uzatvárali sobáše medzi príbuznými; koeficient inbrídingu stúpol z 0,025 u Filipa I. na 0,254 u Karola II., ktorý zomrel roku 1700 bez potomkov.",
  body: ""
},
{
  id: "askenazski-zidia", title: "Aškenázski Židia", kde: "32_populacna_genetika#sec-32-6",
  match: ["aškenázsk\\w* Židov\\w*", "amerických Židov"],
  short: "Etnická skupina z Európy, ktorá bola dlho izolovaná; nosičstvo Tayovej–Sachsovej choroby je u nej asi 1 z 29 a zakladateľský efekt nastal asi pred 30 generáciami.",
  body: ""
},
{
  id: "afroamericania", title: "Afroameričania", kde: "32_populacna_genetika#sec-32-7",
  match: ["Afroameričan\\w*"],
  short: "Populácia v USA s africkým pôvodom predkov; nositeľom alely HbS je asi 1 z 12 z nich.",
  body: ""
}
);
