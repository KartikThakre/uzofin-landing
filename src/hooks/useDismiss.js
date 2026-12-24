import { useEffect } from "react";

// Closes an open popup when the user clicks outside it or presses Escape.
export default function useDismiss(ref, onDismiss) {
  useEffect(() => {
    const handle = (event) => {
      const outside = event.type === "pointerdown" && !ref.current?.contains(event.target);
      if (outside || event.key === "Escape") onDismiss();
    };
    document.addEventListener("pointerdown", handle);
    document.addEventListener("keydown", handle);
    return () => {
      document.removeEventListener("pointerdown", handle);
      document.removeEventListener("keydown", handle);
    };
  }, [ref, onDismiss]);
}
