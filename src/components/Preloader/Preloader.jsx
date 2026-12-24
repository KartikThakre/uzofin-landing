// Short branded loading screen shown until the initial content fade completes.
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="preloader" role="status" aria-label="Loading UzOFin"><span className="preloader-mark">Uz<span>O</span>Fin</span><span className="preloader-line"/></div>;
}
