"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared SVG optical displacement filter defs for desktop Liquid Glass refraction.
 * `feDisplacementMap` scale stays near-zero at rest and swells smoothly during scroll.
 */
export function LiquidGlassFilterDefs() {
  return (
    <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
      <defs>
        <filter
          id="liquid-refract"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            id="lg-turbulence"
            type="fractalNoise"
            baseFrequency="0.008 0.018"
            numOctaves="2"
            seed="11"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="1.6" result="softNoise" />
          <feDisplacementMap
            id="lg-displace"
            in="SourceGraphic"
            in2="softNoise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

interface LiquidGlassWaveProps {
  /** Tint entering/exiting environment */
  fromTint?: string;
  toTint?: string;
  /** Subtle prismatic rim highlight color */
  accent?: string;
  /** Secondary dispersion edge color */
  dispersion?: string;
  /** Light surface top vs dark surface top */
  lightTop?: boolean;
}

/**
 * Smooth cubic-Bézier wave builder mapping normalized progress p in [0..1]
 * into an organically expanding & contracting double-curved liquid glass ribbon.
 */
function buildLiquidPaths(p: number): { ribbon: string; topRim: string; bottomRim: string } {
  // Smooth bell curve intensity: 0 at edges, peaks mid-scroll as glass passes through
  const wave = Math.sin(p * Math.PI);
  const drift = Math.sin(p * Math.PI * 2) * 18;
  const amp = 14 + wave * 34;

  // Top meniscus curve
  const tY0 = 58 - wave * 12;
  const tC1x = 260 + drift;
  const tC1y = tY0 - amp * 0.95;
  const tC2x = 580 - drift * 0.6;
  const tC2y = tY0 + amp * 0.72;
  const tMidX = 760 + drift * 0.4;
  const tMidY = tY0 - amp * 0.18;
  const tC3x = 1040 + drift * 0.5;
  const tC3y = tY0 - amp * 0.85;
  const tC4x = 1260 - drift * 0.4;
  const tC4y = tY0 + amp * 0.45;
  const tY1 = 56 - wave * 10;

  // Bottom meniscus curve (counter-phase for organic thickness swell)
  const thickness = 44 + wave * 74;
  const bY0 = tY0 + thickness * 0.78;
  const bC1x = 300 - drift * 0.8;
  const bC1y = tY0 + thickness + amp * 0.58;
  const bC2x = 640 + drift * 0.7;
  const bC2y = tY0 + thickness - amp * 0.55;
  const bMidX = 820 - drift * 0.5;
  const bMidY = tY0 + thickness * 0.92;
  const bC3x = 1100 - drift * 0.4;
  const bC3y = tY0 + thickness + amp * 0.62;
  const bC4x = 1310 + drift * 0.4;
  const bC4y = tY0 + thickness - amp * 0.25;
  const bY1 = tY1 + thickness * 0.74;

  const topRim = `M -20 ${tY0.toFixed(1)} C ${tC1x.toFixed(1)} ${tC1y.toFixed(1)}, ${tC2x.toFixed(1)} ${tC2y.toFixed(1)}, ${tMidX.toFixed(1)} ${tMidY.toFixed(1)} C ${tC3x.toFixed(1)} ${tC3y.toFixed(1)}, ${tC4x.toFixed(1)} ${tC4y.toFixed(1)}, 1460 ${tY1.toFixed(1)}`;
  const bottomRim = `M 1460 ${bY1.toFixed(1)} C ${bC4x.toFixed(1)} ${bC4y.toFixed(1)}, ${bC3x.toFixed(1)} ${bC3y.toFixed(1)}, ${bMidX.toFixed(1)} ${bMidY.toFixed(1)} C ${bC2x.toFixed(1)} ${bC2y.toFixed(1)}, ${bC1x.toFixed(1)} ${bC1y.toFixed(1)}, -20 ${bY0.toFixed(1)}`;
  const ribbon = `${topRim} L 1460 ${bY1.toFixed(1)} ${bottomRim.replace(/^M\s+[\d.-]+\s+[\d.-]+\s+/, "")} Z`;

  return { ribbon, topRim, bottomRim };
}

/**
 * Shared cinematic Apple-inspired Liquid Glass morphing transition between sections.
 * Zero text labels, GPU-composited motion, dynamic desktop refraction, lighter mobile blur.
 */
export function LiquidGlassWave({
  fromTint = "rgba(255,255,255,0.06)",
  toTint = "rgba(255,255,255,0.04)",
  accent = "rgba(107, 224, 151, 0.36)",
  dispersion = "rgba(107, 147, 255, 0.28)",
  lightTop = false,
}: LiquidGlassWaveProps) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const bodyPathRef = useRef<SVGPathElement>(null);
  const topRimRef = useRef<SVGPathElement>(null);
  const bottomRimRef = useRef<SVGPathElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  const clipId = `lg-clip-${uid}`;
  const fillGradId = `lg-fill-${uid}`;
  const rimGradId = `lg-rim-${uid}`;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const applyProgress = (p: number) => {
      const { ribbon, topRim, bottomRim } = buildLiquidPaths(p);
      clipPathRef.current?.setAttribute("d", ribbon);
      bodyPathRef.current?.setAttribute("d", ribbon);
      topRimRef.current?.setAttribute("d", topRim);
      bottomRimRef.current?.setAttribute("d", bottomRim.replace(/^M\s+1460/, "M 1460"));
    };

    // Always initialize resting shape
    applyProgress(0.18);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const displaceEl = document.getElementById("lg-displace");
    let lastP = -1;
    let lastScale = -1;
    let idleTimer: number | null = null;

    const resetDisplace = () => {
      if (isDesktop && displaceEl && lastScale !== 0) {
        lastScale = 0;
        displaceEl.setAttribute("scale", "0");
      }
    };

    const proxy = { p: 0 };
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 98%",
          end: "bottom 2%",
          scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            // Skip redundant DOM path rewrites on sub-pixel ticks
            if (Math.abs(p - lastP) < 0.005) return;
            lastP = p;
            applyProgress(p);

            const bell = Math.sin(p * Math.PI);
            if (lensRef.current) {
              lensRef.current.style.opacity = `${(0.28 + bell * 0.68).toFixed(2)}`;
              lensRef.current.style.transform = `translate3d(0, ${((0.5 - p) * 22).toFixed(1)}px, 0) scaleY(${(0.94 + bell * 0.12).toFixed(3)})`;
            }
            if (sheenRef.current) {
              sheenRef.current.style.transform = `translate3d(${((p - 0.5) * 140).toFixed(1)}%, 0, 0) skewX(-24deg)`;
              sheenRef.current.style.opacity = `${(0.18 + bell * 0.72).toFixed(2)}`;
            }

            // Desktop-only cached turbulence map; quantize scale and zero out on idle
            if (isDesktop && displaceEl) {
              const velBoost = Math.min(1, Math.abs(self.getVelocity()) / 2400);
              const nextScale = Math.round((bell * 11 + velBoost * 5) * 2) / 2;
              if (nextScale !== lastScale) {
                lastScale = nextScale;
                displaceEl.setAttribute("scale", `${nextScale}`);
              }
              if (idleTimer) window.clearTimeout(idleTimer);
              idleTimer = window.setTimeout(resetDisplace, 160);
            }
          },
          onLeave: resetDisplace,
          onLeaveBack: resetDisplace,
        },
      });
    }, el);

    return () => {
      if (idleTimer) window.clearTimeout(idleTimer);
      resetDisplace();
      ctx.revert();
    };
  }, []);

  const initial = buildLiquidPaths(0.18);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none relative z-30 -my-16 h-32 w-full overflow-x-clip md:-my-24 md:h-48"
    >
      {/* Hidden SVG clipPath synced to the morphing fluid meniscus */}
      <svg className="absolute h-0 w-0" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              ref={clipPathRef}
              d={initial.ribbon}
              transform="scale(0.0006944, 0.005)"
            />
          </clipPath>
        </defs>
      </svg>

      {/* Refracted translucent backdrop lens */}
      <div
        ref={lensRef}
        className={`liquid-glass-fluid absolute inset-0 overflow-hidden will-change-transform ${
          lightTop ? "liquid-glass-fluid-light" : "liquid-glass-fluid-dark"
        }`}
        style={{
          clipPath: `url(#${clipId})`,
          WebkitClipPath: `url(#${clipId})`,
          opacity: 0.45,
        }}
      >
        {/* Sweeping caustic reflection across the glass sheet */}
        <div
          ref={sheenRef}
          className="absolute inset-y-[-20%] left-1/4 w-[48%] will-change-transform"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${dispersion} 28%, rgba(255,255,255,0.34) 50%, ${accent} 72%, transparent 100%)`,
          }}
        />
      </div>

      {/* Curved organic SVG tint body + dual specular meniscus rim highlights */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient id={fillGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={fromTint} />
            <stop offset="50%" stopColor={accent} stopOpacity="0.16" />
            <stop offset="100%" stopColor={toTint} />
          </linearGradient>
          <linearGradient id={rimGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
            <stop offset="26%" stopColor={dispersion} />
            <stop offset="50%" stopColor="rgba(255,255,255,0.72)" />
            <stop offset="76%" stopColor={accent} />
            <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
          </linearGradient>
        </defs>

        <path ref={bodyPathRef} d={initial.ribbon} fill={`url(#${fillGradId})`} />
        <path
          ref={topRimRef}
          d={initial.topRim}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.6"
        />
        <path
          ref={bottomRimRef}
          d={initial.bottomRim}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.1"
          opacity="0.72"
        />
      </svg>
    </div>
  );
}
