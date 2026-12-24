import { useEffect, useRef } from "react";

// Plays a short feedback beep for link and button clicks when sound is enabled.
export default function useClickSound(enabled) {
  const contextRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return undefined;

    const play = (event) => {
      if (event && !event.target.closest("a, button")) return;
      const context = (contextRef.current ??= new AudioContextClass());
      context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = 660;
      gain.gain.setValueAtTime(0.035, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.07);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.07);
    };

    play(); // sound on karte hi feedback
    document.addEventListener("click", play);
    return () => document.removeEventListener("click", play);
  }, [enabled]);
}
