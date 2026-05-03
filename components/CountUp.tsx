"use client";

import { useRef, useEffect, useState } from "react";

interface CountUpProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function formatNumber(n: number): string {
  return Math.floor(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export default function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 2,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayed(formatNumber(end));
      return;
    }

    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!ref.current) return;

      const obj = { value: 0 };

      ctx = gsap.context(() => {
        gsap.to(obj, {
          value: end,
          duration,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current!,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => setDisplayed(formatNumber(obj.value)),
          onComplete: () => setDisplayed(formatNumber(end)),
        });
      });
    })();

    return () => ctx?.revert();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {displayed}
      {suffix}
    </span>
  );
}
