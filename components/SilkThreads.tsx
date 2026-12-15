"use client";

import { useEffect, useRef } from "react";

type Thread = { x: number; y: number; life: number };

// A faint, slowly drifting field of silk-like lines drawn on a canvas behind the
// hero. It takes its colour from the theme accent (this element's text colour),
// so it follows light and dark. With reduced motion it draws one still frame.
export default function SilkThreads() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const cv = document.createElement("canvas");
    const g = cv.getContext("2d");
    if (!g) return;
    cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    host.appendChild(cv);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let rgb = "141,162,232";
    let raf = 0;
    let last = performance.now();
    let frame = 0;
    let T = 0;
    let ps: Thread[] = [];

    const readColour = () => {
      const m = getComputedStyle(host).color.match(/[\d.]+/g);
      if (m && m.length >= 3) rgb = m.slice(0, 3).map((n) => Math.round(+n)).join(",");
    };
    const ang = (x: number, y: number) =>
      Math.sin(x * 0.0042 + T * 0.25) * 1.7 + Math.cos(y * 0.0036 - T * 0.18) * 1.7;
    const born = (p: Thread) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.life = 260 + Math.random() * 340;
      return p;
    };
    const init = () => {
      const n = Math.min(150, Math.round((w * h) / 9000));
      ps = Array.from({ length: n }, () => born({ x: 0, y: 0, life: 0 }));
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };
    const step = (dt: number) => {
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "rgba(0,0,0,.045)";
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = "source-over";
      g.strokeStyle = `rgba(${rgb},.4)`;
      g.lineWidth = 1;
      g.beginPath();
      for (const p of ps) {
        const a = ang(p.x, p.y);
        const nx = p.x + Math.cos(a) * 1.1 * dt;
        const ny = p.y + Math.sin(a) * 1.1 * dt;
        g.moveTo(p.x, p.y);
        g.lineTo(nx, ny);
        p.x = nx;
        p.y = ny;
        p.life -= dt;
        if (p.life < 0 || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) born(p);
      }
      g.stroke();
      T += dt * 0.016;
    };
    // Reduced motion: no movement, just one settled frame.
    const still = () => {
      readColour();
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) step(1);
    };
    const tick = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.7);
      last = now;
      frame++;
      if (frame % 120 === 1) readColour();
      step(dt);
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      size();
      if (calm) still();
    };

    readColour();
    size();
    const ro = new ResizeObserver(onResize);
    let themeWatch: MutationObserver | undefined;
    if (calm) {
      still();
      // Redraw in the new colour when the theme is switched.
      themeWatch = new MutationObserver(still);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    } else {
      raf = requestAnimationFrame(tick);
    }
    ro.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeWatch?.disconnect();
      cv.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="silk-in pointer-events-none absolute inset-0 overflow-hidden text-accent"
    />
  );
}
