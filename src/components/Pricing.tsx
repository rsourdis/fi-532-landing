"use client";

import { useState } from "react";
import { Check, Zap } from "lucide-react";
import AnimateInView from "./AnimateInView";
import { CONTAINER, SectionHead } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { PRICE_MONTHLY, PRICE_YEARLY } from "@/lib/site";
import { cn } from "@/lib/utils";

const ANNUAL_MONTHLY_EQUIV = (PRICE_YEARLY / 12).toFixed(2); // 3.33
const DISCOUNT_PCT = Math.round((1 - PRICE_YEARLY / (PRICE_MONTHLY * 12)) * 100); // 33

const PRICE =
  "font-display text-[64px] font-bold leading-none tracking-[-0.05em] text-white sm:text-[80px]";

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const isAnnual = billing === "annual";
  const { t } = useLanguage();
  const pro = t.pricing.proPlan;

  return (
    <section id="pricing" className="scroll-mt-24 pb-20 pt-4 md:pb-[130px] md:pt-10">
      <div className={CONTAINER}>
        <SectionHead
          label={t.pricing.sectionLabel}
          description={t.pricing.description}
          className="mb-9 md:mb-10"
        >
          {t.pricing.headingNormal} <span className="text-verde">{t.pricing.headingColored}</span>
        </SectionHead>

        {/* Billing toggle */}
        <AnimateInView delay={80}>
          <div className="mb-10 flex justify-center md:mb-12">
            <div className="glass inline-flex items-center gap-1 rounded-full p-1">
              <button
                onClick={() => setBilling("monthly")}
                aria-pressed={!isAnnual}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200",
                  !isAnnual ? "bg-white text-ink" : "text-dim hover:text-white",
                )}
              >
                {t.pricing.monthly}
              </button>
              <button
                onClick={() => setBilling("annual")}
                aria-pressed={isAnnual}
                className={cn(
                  "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200",
                  isAnnual ? "bg-white text-ink" : "text-dim hover:text-white",
                )}
              >
                {t.pricing.annual}
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                    isAnnual ? "bg-teal-500 text-ink" : "bg-teal-500/15 text-teal-400",
                  )}
                >
                  {t.pricing.saveDiscountBadge(DISCOUNT_PCT)}
                </span>
              </button>
            </div>
          </div>
        </AnimateInView>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-[1040px] gap-[18px] lg:grid-cols-[1fr_1.2fr]">
          {/* Free Plan */}
          <AnimateInView type="left" delay={100}>
            <div className="flex h-full flex-col rounded-[28px] border border-line bg-raised p-7 sm:p-[38px]">
              <h3 className="font-display text-[22px] font-bold tracking-[-0.01em] text-white">
                {t.pricing.freePlan.name}
              </h3>
              <div className="mb-1.5 mt-[18px] flex items-baseline gap-2.5">
                <span className={PRICE}>$0</span>
                <span className="text-[17px] text-dim">{t.pricing.freePlan.period}</span>
              </div>
              <p className="text-[15px] text-dim">{t.pricing.freePlan.description}</p>

              <FeatureList items={t.pricing.freePlan.features} />

              <a
                href="#download"
                className="mt-auto inline-flex w-fit items-center rounded-full border border-white/20 px-5 py-[11px] text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                {t.pricing.freePlan.cta}
              </a>
            </div>
          </AnimateInView>

          {/* Premium Plan */}
          <AnimateInView type="right" delay={100}>
            <div
              className="flex h-full flex-col rounded-[28px] border border-teal-500/55 p-7 sm:p-[38px]"
              style={{
                background:
                  "radial-gradient(90% 60% at 100% 0%, rgb(18 199 122 / 0.28), transparent 70%), var(--color-raised)",
                boxShadow: "0 0 80px -30px rgb(18 199 122 / 0.6)",
              }}
            >
              <h3 className="flex flex-wrap items-center gap-3 font-display text-[22px] font-bold tracking-[-0.01em] text-white">
                {pro.name}
                <span className="rounded-full bg-teal-500 px-2.5 py-1 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  {t.pricing.mostPopular}
                </span>
              </h3>

              {isAnnual ? (
                <>
                  <div className="mb-1.5 mt-[18px] flex items-baseline gap-2.5">
                    <span className={PRICE}>${PRICE_YEARLY}</span>
                    <span className="text-[17px] text-dim">{pro.perYear}</span>
                  </div>
                  <p className="text-[15px] text-dim">
                    {pro.billedAnnually(ANNUAL_MONTHLY_EQUIV)} · {pro.crossedOutPrefix}{" "}
                    <span className="line-through">${(PRICE_MONTHLY * 12).toFixed(2)}</span>{" "}
                    {pro.crossedOutSuffix}
                  </p>
                  <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg border border-teal-500/25 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-200">
                    {pro.saveVsMonthly((PRICE_MONTHLY * 12 - PRICE_YEARLY).toFixed(2))}
                    <span className="rounded bg-teal-500 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-ink">
                      {DISCOUNT_PCT}% OFF
                    </span>
                  </p>
                </>
              ) : (
                <>
                  <div className="mb-1.5 mt-[18px] flex items-baseline gap-2.5">
                    <span className={PRICE}>${PRICE_MONTHLY}</span>
                    <span className="text-[17px] text-dim">{pro.perMonth}</span>
                  </div>
                  {/* Nudge toward annual */}
                  <button
                    onClick={() => setBilling("annual")}
                    className="w-fit text-left text-[15px] font-semibold text-teal-400 underline decoration-dotted underline-offset-4 transition-colors hover:text-teal-200"
                  >
                    {pro.switchToAnnual(DISCOUNT_PCT)}
                  </button>
                </>
              )}

              <p className="mt-3 text-[15px] text-dim">{pro.description}</p>

              <FeatureList items={pro.features} columns />

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-4">
                <a
                  href="#download"
                  className="inline-flex items-center rounded-full bg-teal-500 px-5 py-[11px] text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-teal-400"
                >
                  {isAnnual ? pro.ctaAnnual : pro.ctaMonthly}
                </a>
                <span className="flex items-center gap-2 text-sm text-teal-200">
                  <Zap size={14} className="shrink-0 text-teal-500" aria-hidden="true" />
                  {isAnnual ? pro.valueAnnual(ANNUAL_MONTHLY_EQUIV) : pro.valueMonthly}
                </span>
              </div>
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  );
}

function FeatureList({ items, columns = false }: { items: readonly string[]; columns?: boolean }) {
  return (
    <ul className={cn("mb-[30px] mt-[26px]", columns && "sm:columns-2 sm:gap-x-[26px]")}>
      {items.map((f) => (
        <li key={f} className="flex break-inside-avoid items-start gap-2.5 py-2 text-base text-[#d5e0d8]">
          <Check size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-teal-500" aria-hidden="true" />
          {f}
        </li>
      ))}
    </ul>
  );
}
