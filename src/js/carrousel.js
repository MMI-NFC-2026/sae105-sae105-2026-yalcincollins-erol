// Carrousel des prochains ateliers : les trois cartes restent visibles sans JavaScript.
// https://cle-de-quinze-velo.netlify.app/
const pisteAteliers = document.querySelector(".carrousel__cartes");
const cartesAccueil = [...pisteAteliers.querySelectorAll(".carte-atelier")];
const commandesAteliers = document.querySelector(".carrousel__commandes");
const precedentAtelier = commandesAteliers.querySelector(".carrousel__precedent");
const suivantAtelier = commandesAteliers.querySelector(".carrousel__suivant");
const annonceAtelier = document.querySelector(".carrousel__annonce");

if (cartesAccueil.length > 1) {
  let position = 0;

  function deplacerCarrousel(direction) {
    cartesAccueil[position].classList.remove("carrousel__carte--visible");
    position = (position + direction + cartesAccueil.length) % cartesAccueil.length;
    const carte = cartesAccueil[position];
    carte.classList.add("carrousel__carte--visible");
    const titre = carte.querySelector(".carte-atelier__titre").textContent.trim();
    annonceAtelier.textContent = `Atelier ${position + 1} sur ${cartesAccueil.length} : ${titre}`;
  }

  cartesAccueil[position].classList.add("carrousel__carte--visible");
  pisteAteliers.classList.add("carrousel__cartes--actif");
  commandesAteliers.hidden = false;

  precedentAtelier.addEventListener("click", () => deplacerCarrousel(-1));
  suivantAtelier.addEventListener("click", () => deplacerCarrousel(1));
  commandesAteliers.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    deplacerCarrousel(event.key === "ArrowLeft" ? -1 : 1);
  });
}
