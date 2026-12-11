// Recherche sur la page 404. Réalisé avec l’aide de Codex (GPT-6).
// https://cle-de-quinze-velo.netlify.app/404.html
const formulaireRecherche = document.querySelector(".recherche");
const champRecherche = formulaireRecherche.elements.q;
const messageRecherche = formulaireRecherche.querySelector("[role='status']");
const listeResultats = formulaireRecherche.querySelector(".recherche__resultats");

function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

const pagesRecherche = Array.from(listeResultats.children, (element) => {
  const lien = element.querySelector("a");
  return { element, texte: normaliser(`${lien.textContent} ${lien.dataset.mots}`) };
});

formulaireRecherche.addEventListener("submit", (event) => {
  event.preventDefault();
  const termes = normaliser(champRecherche.value).match(/[\p{L}\p{N}]+/gu) || [];
  let nombre = 0;

  for (const { element, texte } of pagesRecherche) {
    const correspond = termes.length > 0 && termes.every((terme) => texte.includes(terme));
    element.hidden = !correspond;
    if (correspond) nombre++;
  }

  listeResultats.hidden = nombre === 0;
  if (!termes.length) {
    messageRecherche.textContent = "Saisissez un mot à rechercher.";
  } else if (nombre === 0) {
    messageRecherche.textContent = "Aucun résultat. Essayez un autre mot.";
  } else {
    messageRecherche.textContent = nombre === 1 ? "1 résultat" : `${nombre} résultats`;
  }
});

formulaireRecherche.hidden = false;
