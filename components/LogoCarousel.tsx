"use client";

import { useRef, useEffect, useState } from "react";

const tools = [
  { name: "KSeF", emoji: "🧾" },
  { name: "Saldeo Smart", emoji: "📊" },
  { name: "JPK_V7", emoji: "📋" },
  { name: "e-KRS", emoji: "🏛️" },
  { name: "ZUS PUE", emoji: "🛡️" },
  { name: "e-Urząd Skarbowy", emoji: "🏢" },
  { name: "CEIDG", emoji: "📝" },
  { name: "iFirma", emoji: "💼" },
];

export default function LogoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");

      if (!trackRef.current) return;

      ctx = gsap.context(() => {
        gsap.to(trackRef.current!, {
          x: "-50%",
          duration: 18,
          ease: "none",
          repeat: -1,
          paused: false,
        });
      });
    })();

    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const el = trackRef.current as any;
    if (paused) {
      el._gsap?.pause?.();
    } else {
      el._gsap?.resume?.();
    }
  }, [paused]);

  const items = [...tools, ...tools];

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Narzędzia, z których korzystamy"
    >
      <div ref={trackRef} className="flex gap-4 w-max">
        {items.map((tool, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-border rounded-full shadow-sm whitespace-nowrap select-none"
          >
            <span className="text-xl" aria-hidden="true">
              {tool.emoji}
            </span>
            <span className="text-sm font-medium text-dark">{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
