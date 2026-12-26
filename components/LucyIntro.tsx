
"use client";

import { useEffect, useState } from "react";

export default function LucyIntro() {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (window.location.pathname !== "/") return;

    try {
      if (sessionStorage.getItem("lucy-intro-seen")) return;
    } catch {
      // Continue if session storage is unavailable.
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setReducedMotion(prefersReducedMotion);
    setVisible(true);

    const timer = window.setTimeout(() => {
      setVisible(false);

      try {
        sessionStorage.setItem("lucy-intro-seen", "true");
      } catch {
        // Continue if session storage is unavailable.
      }
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`lucy-intro${reducedMotion ? " lucy-intro--calm" : ""}`}
      role="status"
      aria-label="Lucy Discovery"
    >
      <div className="lucy-intro__light" />

      <div className="lucy-intro__content">
        <img
          className="lucy-intro__logo"
          src="/logo.png.png"
          alt="Lucy Discovery"
          width="100"
          height="100"
        />

        <h1 className="lucy-intro__name">LUCY DISCOVERY</h1>

        <p className="lucy-intro__tagline">
          STAY. TRAVEL. EXPERIENCE.
        </p>
      </div>

      <button
        className="lucy-intro__skip"
        onClick={() => {
          try {
            sessionStorage.setItem("lucy-intro-seen", "true");
          } catch {
            // Continue if session storage is unavailable.
          }
          setVisible(false);
        }}
        type="button"
      >
        Skip intro
      </button>
    </div>
  );
}
