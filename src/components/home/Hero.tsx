"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "../Button";
import LedgerCard from "../LedgerCard";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 py-20 sm:py-24 lg:grid-cols-2 lg:py-28">
        <div className="flex flex-col gap-6">
          <motion.span
            {...fadeUp(0)}
            className="w-fit rounded-full border border-line bg-gray px-4 py-1.5 text-sm font-bold text-green-dark"
          >
            Bookkeeping &middot; Accounting &middot; Payroll &middot; Tax &middot; Financial Management
          </motion.span>

          <motion.h1 {...fadeUp(0.08)} className="text-h1 font-bold text-ink">
            Your numbers, <span className="text-green-dark">handled.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="max-w-xl text-[17px] leading-relaxed text-ink/65">
            PKAccountax runs bookkeeping, accounting, payroll, tax preparation &amp; planning, and
            financial management for startups, SMEs, and corporations across the U.S. &mdash; one team,
            fixed monthly pricing, books closed on time.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="primary">
              Book a free consultation
            </Button>
            <Button href="/services" variant="outline">
              Explore services
            </Button>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.2)} className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #22C55E 0%, transparent 70%)" }}
          />
          <LedgerCard />
        </motion.div>
      </div>
    </section>
  );
}
