import { useLayoutEffect, useRef } from "react";
import { gsap } from "../animations/gsap";

// Creates alternating, viewport-aware infinite marquee tracks for the feature cards.
export default function useMarquee() {
  const sectionRef = useRef(null);
  const trackRefs = useRef([]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    const directions = ["left", "right", "left"];
    const durations = [12, 15, 13];
    const context = gsap.context(() => {
      trackRefs.current.forEach((track, index) => {
        if (!track) return;

        const movesRight = directions[index] === "right";
        gsap.fromTo(
          track,
          { xPercent: movesRight ? -50 : 0 },
          {
            xPercent: movesRight ? 0 : -50,
            duration: durations[index],
            ease: "none",
            repeat: -1,
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          },
        );
      });
    }, section);

    return () => context.revert();
  }, []);

  return { sectionRef, trackRefs };
}
