import { gsap } from "gsap";

export function initTransitions(scene) {
  if (!scene) return;
  gsap.set(scene, { transformOrigin: "50% 50%" });
  gsap.fromTo(scene, { opacity: 0, scale: 1.015 }, {
    opacity: 1, scale: 1, duration: 1.4, ease: "power2.out"
  });
}