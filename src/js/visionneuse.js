// Demande de Karim Benali, ticket #3. Réalisé avec l’aide de Codex (GPT-6).
// https://cle-de-quinze-velo.netlify.app/atelier-crevaison.html
// https://cle-de-quinze-velo.netlify.app/atelier-freins.html
const visionneuse = document.querySelector(".visionneuse");
const liensPhotos = [...document.querySelectorAll(".fiche__agrandir")];

if (typeof visionneuse?.showModal === "function" && liensPhotos.length > 0) {
  const image = new Image();
  const legende = visionneuse.querySelector("figcaption");
  const position = visionneuse.querySelector(".visionneuse__position");
  visionneuse.querySelector(".visionneuse__cadre").append(image);
  let indexPhoto = 0;
  let lienOuverture;

  function afficherPhoto(index) {
    indexPhoto = (index + liensPhotos.length) % liensPhotos.length;
    const lien = liensPhotos[indexPhoto];
    image.alt = lien.querySelector("img").alt;
    image.src = lien.href;
    const texte = lien.closest("figure")?.querySelector("figcaption")?.textContent.trim();
    legende.textContent = texte || "";
    legende.hidden = !texte;
    position.textContent = `Photo ${indexPhoto + 1} sur ${liensPhotos.length}`;
  }

  liensPhotos.forEach((lien, index) => {
    lien.setAttribute("aria-haspopup", "dialog");
    lien.setAttribute("aria-controls", visionneuse.id);
    lien.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lienOuverture = lien;
      afficherPhoto(index);
      visionneuse.showModal();
    });
  });

  visionneuse.querySelector(".visionneuse__precedente").addEventListener("click", () => afficherPhoto(indexPhoto - 1));
  visionneuse.querySelector(".visionneuse__suivante").addEventListener("click", () => afficherPhoto(indexPhoto + 1));
  visionneuse.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    afficherPhoto(indexPhoto + (event.key === "ArrowLeft" ? -1 : 1));
  });
  visionneuse.addEventListener("close", () => lienOuverture.focus({ preventScroll: true }));
}
