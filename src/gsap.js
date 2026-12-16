
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  // Animation des cartes du parcours
  if (document.querySelector(".card-parcours")) {
  gsap.from(".card-parcours", {
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.4,
    ease: "power2.out",

    scrollTrigger: {
      trigger: ".card-parcours",
      start: "top 80%",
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
}
