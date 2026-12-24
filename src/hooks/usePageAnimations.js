// Applies page-wide entrance, scroll reveal, footer, and floating ribbon animations.
import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../animations/gsap";

export default function usePageAnimations() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const context = gsap.context(() => {
      gsap.from(".navbar", {
        y: -16,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
      });
      gsap.from(".hero-content > *", {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.from(".hero-partners > *", {
        y: 18,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.6,
      });

      gsap.utils
        .toArray(
          ".suite-intro, .suite-item, .stat, .api-content, .why-section .section-heading, .standard-heading, .final-cta h2, .final-cta .hero-actions",
        )
        .forEach((element) => {
          gsap.from(element, {
            y: 30,
            autoAlpha: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

      gsap.from(".footer-main > *", {
        y: 18,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".footer", start: "top 92%", once: true },
      });

      gsap.to(".ribbon-art", {
        rotate: 14,
        y: -16,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    const refreshTriggers = () => ScrollTrigger.refresh();
    window.addEventListener("load", refreshTriggers, { once: true });
    document.fonts?.ready.then(refreshTriggers);

    return () => {
      window.removeEventListener("load", refreshTriggers);
      context.revert();
    };
  }, []);
}