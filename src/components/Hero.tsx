"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import AppStoreBadge from "./AppStoreBadge";
import { CONTAINER, HeadlineText, Phone, StatCard } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAsset } from "@/lib/i18n/assets";
import { cn } from "@/lib/utils";

export default function Hero() {
  const { t, locale } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-[150px]">
      {/* ── Atmosphere: verde glow and rings behind the phone, plus grain ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[40%] -top-[4%] size-[900px] rounded-full lg:-right-[12%] lg:-top-[10%] lg:size-[1100px]"
        style={{
          background:
            "radial-gradient(closest-side, rgb(18 199 122 / 0.42), rgb(18 199 122 / 0.12) 55%, transparent 72%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        fill="none"
        stroke="#8fe3c2"
        className="pointer-events-none absolute top-10 hidden size-[900px] opacity-50 lg:block"
        style={{ right: "calc(50% - 760px)" }}
      >
        <circle cx="450" cy="450" r="170" />
        <circle cx="450" cy="450" r="260" opacity=".7" />
        <circle cx="450" cy="450" r="350" opacity=".45" />
        <circle cx="450" cy="450" r="440" opacity=".25" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-noise opacity-[0.1] mix-blend-overlay"
      />

      <div className={cn(CONTAINER, "relative")}>
        <div className="grid items-center gap-6 lg:min-h-[660px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          {/* ── Copy ── */}
          <div>
            <a
              href="#method"
              className="glass inline-flex max-w-full items-center gap-2.5 rounded-full py-[7px] pl-2 pr-3.5 text-sm text-teal-200 transition-colors hover:text-white animate-fade-in-up"
            >
              <span className="shrink-0 rounded-full bg-teal-500 px-2.5 py-0.5 text-xs font-semibold text-ink">
                {t.method.equation}
              </span>
              <span className="truncate">{t.method.tagline}</span>
              <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
            </a>

            <h1
              className="mt-6 font-display text-[clamp(3.25rem,7.4vw,7.125rem)] font-bold leading-[0.98] tracking-[-0.022em] text-balance text-white animate-fade-in-up"
              style={{ animationDelay: "60ms" }}
            >
              <HeadlineText value={t.hero.headline} />
            </h1>

            <p
              className="mt-6 max-w-[520px] text-lg leading-relaxed text-dim sm:text-xl animate-fade-in-up"
              style={{ animationDelay: "140ms" }}
            >
              {t.hero.subCopy}
            </p>

            <div
              className="mt-9 flex flex-wrap items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "220ms" }}
            >
              <AppStoreBadge size="lg" />
              <a
                href="#features"
                className="inline-flex h-14 items-center gap-2 rounded-full border border-white/20 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {t.hero.secondaryCta}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>

            <ul
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-dim animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              {t.hero.trust.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-[7px] rounded-full bg-teal-500 shadow-[0_0_12px_var(--color-teal-500)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Phone with glass callouts — cropped by the section edge ── */}
          <div
            className="relative mx-auto h-[560px] w-full max-w-[400px] sm:h-[640px] sm:max-w-[460px] lg:h-[700px] lg:max-w-none animate-fade-in-up"
            style={{ animationDelay: "380ms" }}
          >
            <Phone
              src={getAsset("home", locale)}
              alt={t.hero.phoneAlt}
              sizes="(min-width: 640px) 330px, 260px"
              priority
              className="absolute left-1/2 top-[30px] w-[260px] -translate-x-[45%] rotate-[5deg] sm:w-[330px]"
            />

            <StatCard
              value={t.hero.cardLeft}
              // Desktop only, and anchored to the phone's left edge whatever its width —
              // otherwise it would sit on top of the same number inside the phone
              className="absolute right-[calc(50%+128px)] top-[170px] hidden animate-float lg:block"
            />
            <StatCard
              value={t.hero.cardOwes}
              className="absolute right-0 top-[330px] animate-float-b sm:top-[392px] lg:-right-[18px]"
            />
            <StatCard
              value={t.features.callouts.bills}
              className="absolute left-0 top-[450px] animate-float-c sm:top-[520px] lg:-left-[10px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
