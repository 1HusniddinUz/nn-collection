import { useEffect } from "react";
import "../../assets/styles/Loader.css";

export default function Loader({ onDone, minDuration = 1100 }) {
  useEffect(() => {
    const start = performance.now();

    const finish = () => {
      const elapsed = performance.now() - start;
      const left = Math.max(0, minDuration - elapsed);

      const t = setTimeout(() => {
        onDone?.();
      }, left);

      return () => clearTimeout(t);
    };

    // Agar page allaqachon yuklangan bo‘lsa — darhol finish schedule
    if (document.readyState === "complete") {
      const cleanup = finish();
      return cleanup;
    }

    // Aks holda load event kutamiz
    const onLoad = () => finish();
    window.addEventListener("load", onLoad, { once: true });

    return () => window.removeEventListener("load", onLoad);
  }, [onDone, minDuration]);

  return (
    <div className="sofLoader" role="status" aria-live="polite" aria-label="Loading">
      <div className="sofLoader__card">
        <div className="sofLoader__monogram" aria-hidden="true">
          <span>S</span>
          <span>K</span>
        </div>

        <div className="sofLoader__brand" aria-hidden="true">
          <span className="sofLoader__brandTop">SOF</span>
          <span className="sofLoader__brandBottom">KARAKUL</span>
        </div>

        <div className="sofLoader__thread" aria-hidden="true" />

        <div className="sofLoader__hint">Premium tikuvchilik • Buxoro</div>
      </div>
    </div>
  );
}
