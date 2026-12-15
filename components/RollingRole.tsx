"use client";

import { useEffect, useState } from "react";
import { roles, site } from "@/lib/data";

// The hero role line. Before the page loads (and without JavaScript) it shows the
// plain role text. Once loaded it rolls through the phrases in lib/data.ts: each
// slides in as the previous slides out. Hover or focus pauses it, a click or tap
// moves to the next phrase. With reduced motion it shows the first phrase only.
const LEAD = "A Full-Stack Developer who builds ";

export default function RollingRole() {
  const [ready, setReady] = useState(false);
  const [calm, setCalm] = useState(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [go, setGo] = useState(false);

  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
    // Wait for the hero entrance to finish before the first roll.
    const t = window.setTimeout(() => setGo(true), 1000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready || !go || calm || paused) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible")
        setI((n) => (n + 1) % roles.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, [ready, go, calm, paused, i]);

  if (!ready) return <>A {site.role}.</>;
  if (calm)
    return (
      <>
        {LEAD}
        {roles[0]}.
      </>
    );

  return (
    <>
      {LEAD}
      <button
        type="button"
        onClick={() => setI((n) => (n + 1) % roles.length)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-live="off"
        aria-label={roles[i]}
        title="Click for the next one"
        className="inline-grid cursor-pointer overflow-hidden rounded-sm text-left align-bottom font-[inherit] text-[inherit] leading-[1.25] text-accent transition-colors hover:text-fg"
      >
        {roles.map((phrase, k) => {
          const offset = (i - k + roles.length) % roles.length; // 0 = showing, 1 = just left
          const state =
            offset === 0
              ? "translate-y-0 opacity-100 duration-500"
              : offset === 1
                ? "-translate-y-full opacity-0 duration-500"
                : "translate-y-full opacity-0 duration-0";
          return (
            <span
              key={phrase}
              aria-hidden="true"
              className={`col-start-1 row-start-1 whitespace-nowrap transition-[transform,opacity] ease-out ${state}`}
            >
              {phrase}.
            </span>
          );
        })}
      </button>
    </>
  );
}
