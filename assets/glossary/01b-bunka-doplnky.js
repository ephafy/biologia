/* Glosár — kap. 1, doplnky z auditu snímok (generuje pracovne/_pomocne/glosar_01b.py; neupravuj ručne).
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "etioplast", title: "Etioplast", kde: "01_bunka#sec-1-4",
  match: ["etioplast\\w*"],
  short: "Plastid rastliny, ktorá rastie v tme: nemá chlorofyl, len jeho predchodcu a mriežku membrán (prolamelárne teliesko).",
  body: "<p class=\"chain\">tma → proplastid → etioplast, bledý (etiolovaný) klíčok → svetlo → chloroplast</p>"
},
{
  id: "statolit", title: "Statolit (v rastlinnej bunke)", kde: "01_bunka#sec-1-4",
  match: ["statolit\\w*"],
  short: "Ťažký amyloplast plný škrobu, ktorý v citlivej bunke klesne na jej dno a tak ukáže smer gravitácie.",
  body: "<p>Podľa toho rastlina ohne rast – koreň nadol (gravitropizmus).</p>"
},
{
  id: "makronukleus", title: "Makronukleus", kde: "01_bunka#sec-1-4",
  match: ["makronukle\\w*"],
  short: "Veľké polyploidné jadro nálevníka (napríklad črievičky), z ktorého sa prepisujú gény na každodenný chod bunky.",
  body: "<p>Pri pohlavnom procese zanikne a vytvorí sa nanovo z kópie mikronukleu.</p>"
},
{
  id: "mikronukleus-nalevnika", title: "Mikronukleus (nálevníka)", kde: "01_bunka#sec-1-4",
  match: ["mikronukle(?:us|u|om|y|ov)\\b"],
  short: "Malé diploidné jadro nálevníka; nesie zárodočnú DNA, ktorá prechádza pohlavným procesom do ďalšej generácie.",
  body: ""
}
);
