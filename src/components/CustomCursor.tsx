"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Minimal emerald "Green Reaper" blade pointer (desktop fine pointers only).
 * Leaves native cursor & click behavior untouched.
 */
export function CustomCursor() {
  const bladeRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let mx = -100;
    let my = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (bladeRef.current) {
        bladeRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const el = (e.target as HTMLElement | null)?.closest(
        "a, button, input, textarea, [data-cursor]"
      ) as HTMLElement | null;
      setHovering(Boolean(el));
      setLabel(el?.getAttribute("data-cursor") || "");
    };

    const onClick = () => setLabel("");
    const onLeave = () => setVisible(false);

    const tick = () => {
      tx += (mx - tx) * 0.16;
      ty += (my - ty) * 0.16;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("scroll", onClick, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onClick);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Sharp emerald-lime scythe blade tip hugging exact pointer position */}
      <div
        ref={bladeRef}
        aria-hidden="true"
        className={`custom-cursor pointer-events-none fixed left-0 top-0 z-[105] -ml-1 -mt-1 transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg
          width={hovering ? 26 : 20}
          height={hovering ? 26 : 20}
          viewBox="0 0 28 28"
          className={`transition-transform duration-200 ${
            hovering ? "-rotate-12 scale-110" : "rotate-0"
          }`}
          style={{
            filter: hovering
              ? "drop-shadow(0 0 6px rgba(98,217,131,0.55))"
              : "drop-shadow(0 1px 2px rgba(0,0,0,0.45))",
          }}
        >
          <defs>
            <linearGradient id="reaper-edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6BE097" />
              <stop offset="55%" stopColor="#1F9D76" />
              <stop offset="100%" stopColor="#0C4A36" />
            </linearGradient>
          </defs>
          {/* Minimal crescent scythe edge — sharp, sleek, non-cartoonish */}
          <path
            d="M3 3 C11 2.5 21 5 25 14 C19.5 10.5 13.5 9.5 9 11.5 L6.5 24 L4.5 23 L6.8 11 C4.8 9.2 3.4 6.2 3 3 Z"
            fill="url(#reaper-edge)"
            stroke="#D9FFE6"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Subtle trailing emerald diamond reticle / micro context tag */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className={`custom-cursor pointer-events-none fixed left-0 top-0 z-[104] flex items-center justify-center transition-[opacity,transform] duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {label ? (
          <span className="ml-10 mt-6 rounded-full border border-[#6BE097]/45 bg-[#0C211A]/85 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#A8F5C3] backdrop-blur-md">
            {label}
          </span>
        ) : (
          <span
            className={`block border border-[#1F9D76]/55 transition-all duration-200 ${
              hovering ? "h-4 w-4 rotate-45 opacity-90" : "h-2.5 w-2.5 rotate-45 opacity-40"
            }`}
          />
        )}
      </div>
    </>
  );
}
