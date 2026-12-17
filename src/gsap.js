import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrambleTextPlugin);

export function gsapAnimations() {
  // Animation des cartes
  if (document.querySelector(".card-animation")) {
    gsap.from(".card-animation", {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.5,
      ease: "power2.out",

      scrollTrigger: {
        trigger: ".card-animation",
        start: "top 100%",
        toggleActions: "play none none none",
      },
    });
  }

  // Animation du hero
  if (document.querySelector(".hero-animation")) {
    gsap.from(".hero-animation", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power2.out",
    });
  }

  // Animation ScrambleText du titre
  if (document.querySelector("#titre-niveaux")) {
    gsap.to("#titre-niveaux", {
      duration: 2,
      scrambleText: {
        text: "Niveaux officiels",
        chars: "upperAndLowerCase",
      },
      scrollTrigger: {
        trigger: "#titre-niveaux",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }
}
