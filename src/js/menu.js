// Code généré avec Codex (GPT-6). Demande : « Il faudra faire que la partie pour aujourdjui. »
// Démonstration locale : http://localhost:8000/index.html (menu partagé par les sept pages).
// Le dialogue natif gère Échap et le focus dans le menu.
// Source : https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/dialog

const boutonMenu = document.querySelector(".en-tete__commande");
const dialogueMenu = document.querySelector("#menu-site");
const navigation = document.querySelector(".en-tete__navigation");

if (boutonMenu && typeof dialogueMenu?.showModal === "function" && navigation) {
  dialogueMenu.querySelector(".menu__panneau").append(navigation);
  boutonMenu.hidden = false;

  boutonMenu.addEventListener("click", () => {
    dialogueMenu.showModal();
    boutonMenu.setAttribute("aria-expanded", "true");
  });

  dialogueMenu.addEventListener("close", () => {
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.focus({ preventScroll: true });
  });
}
