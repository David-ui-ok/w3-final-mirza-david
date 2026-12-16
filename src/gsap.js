import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function gsapAnimations() {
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

  gsap.from(".hero-animation", {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power2.out",
});
}