import fichierMusique from "./assets/gd_menu_theme.mp3";

const musique = new Audio(fichierMusique);
musique.loop = true;
musique.volume = 0.3;

const boutonMusique = document.querySelector("#bouton-musique");

if (boutonMusique) {
  boutonMusique.addEventListener("click", () => {
    if (musique.paused) {
      musique.play();
      boutonMusique.innerHTML = 'Musique <i class="icon icon-pause"></i>';
    } else {
      musique.pause();
      boutonMusique.innerHTML = 'Musique <i class="icon icon-play"></i>';
    }
  });
}