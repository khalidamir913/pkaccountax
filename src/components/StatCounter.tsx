"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

type StatCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  delay?: number;
};

export default function StatCounter({ value, suffix = "", prefix = "", label, delay = 0 }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();

    let frame: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, shouldReduceMotion]);

  return (
    <Reveal delay={delay} className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
      <span ref={ref} className="tabular-nums text-h2 font-bold text-white">
        {prefix}
        {display.toLocaleString("en-US")}
        {suffix}
      </span>
      <span className="text-sm font-medium text-white/60">{label}</span>
    </Reveal>
  );
}
