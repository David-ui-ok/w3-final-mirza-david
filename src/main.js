import './style.css'
import '@fontsource/geist-sans';
import '@fontsource/audiowide/400.css';
import "./contact.js";
import "./musique.js";
import "./photoswipe.js";
import { gsapAnimations } from "./gsap.js"

gsapAnimations()

const themeAppareil = window.matchMedia("(prefers-color-scheme: dark)");
const themeController = document.querySelector(".theme-controller");

// Récupérer le thème sauvegardé
const themeSauvegarde = localStorage.getItem("theme");

// Choisir le thème sauvegardé ou celui de l'appareil
let themeActuel = themeSauvegarde || (themeAppareil.matches ? "retro" : "aqua");

// Appliquer le thème
document.documentElement.setAttribute("data-theme", themeActuel);

// Ajuster le bouton
if (themeController) {
  themeController.checked = themeActuel === "aqua";

  themeController.addEventListener("change", () => {
    themeActuel = themeController.checked ? "aqua" : "retro";

    document.documentElement.setAttribute("data-theme", themeActuel);

    // Sauvegarder le choix
    localStorage.setItem("theme", themeActuel);
  });
}