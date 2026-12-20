"use client";

import { useState } from "react";
import AnimateInView from "./AnimateInView";
import { CONTAINER, SectionLabel } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

// Needs / wants / savings — same order and colors as the ring (.split-ring)
const BUCKETS = [
  { pct: 50, dot: "bg-teal-500" },
  { pct: 30, dot: "bg-frost" },
  { pct: 20, dot: "bg-teal-200" },
] as const;

export default function Method() {
  const { t } = useLanguage();
  const m = t.method;

  // Income is stored per currency so switching language shows that locale's default
  const [incomes, setIncomes] = useState<Record<string, number>>({});
  const income = incomes[m.currency] ?? m.defaultIncome;

  const money = new Intl.NumberFormat(m.numberLocale, {
    style: "currency",
    currency: m.currency,
    maximumFractionDigits: 0,
  });

  return (
    <section id="method" className="scroll-mt-24 pb-20 pt-4 md:pb-[130px] md:pt-10">
      <div className={cn(CONTAINER, "grid items-center gap-12 lg:grid-cols-2 lg:gap-20")}>
        {/* Left — the split as a ring around the household income */}
        <AnimateInView type="left" className="min-w-0">
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[460px]">
            <div style={{ filter: "drop-shadow(0 0 40px rgb(18 199 122 / 0.35))" }}>
              <div className="split-ring aspect-square w-full rounded-full" />
            </div>
            <div className="absolute inset-0 grid place-content-center px-[22%] text-center">
              <label
                htmlFor="method-income"
                className="text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-dim sm:text-xs"
              >
                {m.incomeLabel}
              </label>
              <output
                htmlFor="method-income"
                className="mt-1 font-display text-[clamp(2.5rem,11vw,4.75rem)] font-bold leading-none tracking-[-0.05em] tabular-nums text-white lg:text-[clamp(3rem,5.4vw,4.75rem)]"
              >
                {money.format(income)}
              </output>
              <span className="mt-1 text-sm text-dim">{m.perMonth}</span>
            </div>
          </div>
        </AnimateInView>

        {/* Right — the name is the rule, with the live calculator */}
        <AnimateInView type="right" delay={100} className="min-w-0">
          <SectionLabel>{m.sectionLabel}</SectionLabel>
          <h2 className="mt-3 w-fit font-display text-[clamp(4.25rem,9vw,8.25rem)] font-extrabold leading-[0.98] tracking-[-0.06em] text-verde">
            {m.equation}
          </h2>
          <p className="mt-2.5 font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[30px]">
            {m.tagline}
          </p>
          <p className="mt-3.5 max-w-[470px] text-[17px] leading-relaxed text-dim">
            {m.description}
          </p>

          <input
            id="method-income"
            type="range"
            min={500}
            max={m.maxIncome}
            step={100}
            value={income}
            onChange={(e) =>
              setIncomes((prev) => ({ ...prev, [m.currency]: Number(e.target.value) }))
            }
            className="mt-7 w-full cursor-pointer accent-teal-500"
          />

          <div className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-dim">
            {m.cardLabel}
          </div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {BUCKETS.map((b, i) => {
              const pillar = m.pillars[i];
              return (
                <li
                  key={pillar.label}
                  className="rounded-[18px] border border-line bg-raised p-[18px]"
                >
                  <div className="flex items-center gap-2 text-sm text-dim">
                    <span className={cn("size-[9px] shrink-0 rounded-full", b.dot)} />
                    {pillar.label} · {b.pct}%
                  </div>
                  <div className="mt-1.5 font-display text-[30px] font-bold leading-tight tracking-[-0.03em] tabular-nums text-white">
                    {money.format(Math.round((income * b.pct) / 100))}
                  </div>
                  <div className="mt-1 text-[13px] leading-snug text-dim">{pillar.examples}</div>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 text-sm text-dim">{m.customNote}</p>
        </AnimateInView>
      </div>
    </section>
  );
}
