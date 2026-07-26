"use client";

import { motion, useReducedMotion } from "framer-motion";
import { IconCheck } from "./icons";

type Entry = {
  date: string;
  account: string;
  debit: string;
  credit: string;
};

const entries: Entry[] = [
  { date: "Jun 03", account: "Client Revenue — Acme Co.", debit: "", credit: "$18,400.00" },
  { date: "Jun 05", account: "Payroll Expense", debit: "$9,120.00", credit: "" },
  { date: "Jun 11", account: "Software Subscriptions", debit: "$642.00", credit: "" },
  { date: "Jun 18", account: "Owner Draw", debit: "$2,500.00", credit: "" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function LedgerCard() {
  const shouldReduceMotion = useReducedMotion();

  const rowDelay = shouldReduceMotion ? 0 : 0.5;
  const rowStagger = shouldReduceMotion ? 0 : 0.18;
  const balanceDelay = shouldReduceMotion ? 0 : rowDelay + entries.length * rowStagger + 0.2;
  const badgeDelay = shouldReduceMotion ? 0 : balanceDelay + 0.55;

  return (
    <div className="relative mx-auto w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-card-hover sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink/40">General Ledger</p>
          <p className="text-sm font-bold text-ink">Acme Co. &middot; June</p>
        </div>
        <span className="rounded-full bg-gray px-3 py-1 text-xs font-bold text-ink/50">Live view</span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-[auto_1fr_auto] gap-3 text-[11px] font-bold uppercase tracking-wide text-ink/35">
          <span>Date</span>
          <span>Account</span>
          <span className="text-right">Amount</span>
        </div>

        {entries.map((entry, index) => (
          <motion.div
            key={entry.account}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.5,
              ease: EASE,
              delay: rowDelay + index * rowStagger,
            }}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-line/70 pb-3 text-sm last:border-b-0"
          >
            <span className="text-ink/50 tabular-nums">{entry.date}</span>
            <span className="truncate font-medium text-ink">{entry.account}</span>
            <span
              className={`tabular-nums text-right font-bold ${
                entry.credit ? "text-green-dark" : "text-ink/80"
              }`}
            >
              {entry.credit || `−${entry.debit}`}
            </span>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, ease: EASE, delay: balanceDelay }}
          className="mt-1 flex items-center justify-between rounded-xl bg-gray px-4 py-3"
        >
          <span className="text-sm font-bold text-ink">Ending balance</span>
          <span className="tabular-nums text-sm font-bold text-ink">$6,138.00</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.01, delay: badgeDelay }
            : { type: "spring", stiffness: 340, damping: 18, delay: badgeDelay }
        }
        className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full bg-green px-3.5 py-2 text-xs font-bold text-ink shadow-card-hover sm:-right-5 sm:-top-4"
      >
        <IconCheck className="h-3.5 w-3.5" />
        Reconciled &mdash; filed on time
      </motion.div>
    </div>
  );
}
