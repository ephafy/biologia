/* Glosár — kap. 2, doplnky z auditu snímok (generuje pracovne/_pomocne/glosar_02b.py; neupravuj ručne).
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "opticka-dlzka-tubusu", title: "Optická dĺžka tubusu", kde: "02_mikroskopia_preparaty#sub-2-2-1",
  match: ["optick\\w* dĺžk\\w* tubusu"],
  short: "Vzdialenosť od zadnej ohniskovej roviny objektívu po medziobraz v okulári; nezamieňať s mechanickou dĺžkou od objímky objektívu po okulár.",
  body: "<ul><li><b>Konečná dĺžka</b> — staršie objektívy, na plášti napríklad 160 (mm).</li><li><b>Nekonečno (∞)</b> — dnešné objektívy, medziobraz tvorí až tubusová šošovka.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Objektív dá ostrý obraz len v tubuse, na ktorý ho výrobca navrhol.</p>"
},
{
  id: "parfokalne-objektivy", title: "Parfokálne objektívy", kde: "02_mikroskopia_preparaty#sub-2-2-3",
  match: ["parfokáln\\w*"],
  short: "Objektívy jednej sady zaostrené do tej istej roviny: po otočení revolvera ostáva obraz takmer ostrý.",
  body: "<p>Preto sa po výmene za silnejší objektív doostruje len mikroskrutkou; makroskrutka by pri malom odstupe objektív vrazila do sklíčka.</p>"
},
{
  id: "fitc", title: "FITC (fluoresceín-izotiokyanát)", kde: "02_mikroskopia_preparaty#sec-2-4",
  match: ["FITC", "fluoresceín-izotiokyanát\\w*"], csMatch: ["FITC"],
  short: "Fluoresceín s reaktívnou izotiokyanátovou skupinou, ktorou sa naviaže na protilátku; budí ho modré svetlo, svieti zeleno.",
  body: "<p class=\"chain\">modré svetlo 450–490 nm → fluoresceín → zelené svetlo ≈ 520 nm → bariérový filter ho prepustí</p>"
},
{
  id: "tritc", title: "TRITC (tetrametylrodamín-izotiokyanát)", kde: "02_mikroskopia_preparaty#sec-2-4",
  match: ["TRITC", "tetrametylrodamín\\w*"], csMatch: ["TRITC"],
  short: "Rodamínové farbivo na značenie protilátok a falloidínu; svieti oranžovočerveno, takže sa dá kombinovať so zeleným FITC.",
  body: ""
}
);
