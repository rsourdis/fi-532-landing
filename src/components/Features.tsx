"use client";

import type { ReactNode } from "react";
import AnimateInView from "./AnimateInView";
import { CONTAINER, HeadlineText, Phone, SectionHead } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAsset, type AssetKey } from "@/lib/i18n/assets";
import type { FeatureCardTranslation } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";

// Bar colors for needs / wants / savings — same as the split ring
const ROW_COLORS = ["bg-teal-500", "bg-frost", "bg-teal-200"] as const;

// Real screens, shown in the capture panel under the scenes
const CAPTURES = ["applepay", "voice", "assistant", "insights"] as const;

export default function Features() {
  const { t } = useLanguage();
  const { cards, callouts, scenes } = t.features;

  return (
    <section id="features" className="scroll-mt-24 py-20 md:py-[130px]">
      <div className={CONTAINER}>
        <SectionHead label={t.features.sectionLabel} description={t.features.description}>
          <HeadlineText value={t.features.headline} />
        </SectionHead>

        {/* ── Scenes: the three core jobs, drawn as live interface pieces ── */}
        <div className="grid gap-[18px] lg:grid-cols-3">
          <Scene copy={cards.buckets} backdrop="scene-forest">
            <SceneLabel left={scenes.buckets.label} right={scenes.buckets.meta} />
            {scenes.buckets.rows.map((row, i) => (
              <div key={row.name} className="mt-4">
                <div className="mb-[7px] flex items-baseline justify-between gap-3 text-[15px]">
                  <span className="font-semibold text-white">{row.name}</span>
                  <span className="text-right text-white/65">{row.detail}</span>
                </div>
                <div className="h-[7px] overflow-hidden rounded-full bg-white/15">
                  <span
                    className={cn("block h-full rounded-full", ROW_COLORS[i])}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </Scene>

          <Scene copy={cards.together} backdrop="scene-lagoon" delay={90}>
            <SceneLabel left={scenes.together.label} right={scenes.together.meta} />
            <ul className="mt-2">
              {scenes.together.members.map((member, i) => (
                <li
                  key={member.name}
                  className="flex items-center gap-3 border-b border-white/12 py-3 text-[15px]"
                >
                  <span
                    className={cn(
                      "grid size-[34px] shrink-0 place-items-center rounded-full text-sm font-semibold text-ink",
                      i === 0 ? "bg-frost" : "bg-sun",
                    )}
                  >
                    {member.initial}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-white">{member.name}</span>
                    <span className="block text-[13px] text-white/60">{member.share}</span>
                  </span>
                  <span className="ml-auto text-right">
                    <span className="block text-[13px] text-white/60">{scenes.together.paid}</span>
                    <span className="block tabular-nums text-white">{member.paid}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs text-white/65">{callouts.together.k}</div>
                <div className="font-display text-[26px] font-bold leading-tight tracking-[-0.03em] text-white">
                  {callouts.together.v}
                </div>
              </div>
              <span className="rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-ink">
                {scenes.together.settle}
              </span>
            </div>
          </Scene>

          <Scene copy={cards.bills} backdrop="scene-dusk" delay={180}>
            <SceneLabel left={scenes.bills.label} right={scenes.bills.meta} />
            <ul className="mt-2">
              {scenes.bills.items.map((bill, i) => (
                <li
                  key={bill.name}
                  className="grid grid-cols-[38px_1fr_auto] items-center gap-3 border-b border-white/12 py-[11px] text-[15px] last:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-[38px] place-items-center rounded-[11px] bg-white/12"
                  >
                    {bill.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-white">{bill.name}</span>
                    <span className={cn("block text-[13px]", i === 0 ? "text-sun" : "text-white/60")}>
                      {bill.due}
                    </span>
                  </span>
                  <span className="tabular-nums text-white">{bill.amount}</span>
                </li>
              ))}
            </ul>
          </Scene>
        </div>

        {/* ── Captures: the real screens behind the ways to log and review ── */}
        <div className="mt-[18px] grid grid-cols-2 gap-x-5 gap-y-10 overflow-hidden rounded-[28px] border border-line bg-gradient-to-b from-raised to-[#080c0a] px-5 pt-9 sm:rounded-[34px] lg:grid-cols-4 lg:gap-x-[30px] lg:px-10 lg:pt-14">
          {CAPTURES.map((shot, i) => (
            <Capture key={shot} shot={shot} copy={cards[shot]} lowered={i % 2 === 1} delay={i * 70} />
          ))}
        </div>

        {/* ── Everything else ── */}
        <AnimateInView>
          <h3 className="mb-6 mt-16 font-display text-2xl font-bold tracking-[-0.02em] text-white md:mt-20">
            {t.features.moreLabel}
          </h3>
        </AnimateInView>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.more.map((item, i) => (
            <AnimateInView
              as="li"
              key={item.title}
              delay={(i % 3) * 70}
              className="border-t border-line py-5"
            >
              <div className="font-semibold text-white">{item.title}</div>
              <p className="mt-0.5 text-[15px] leading-relaxed text-dim">{item.description}</p>
            </AnimateInView>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SceneLabel({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

/** Tall scenic card: a glass interface piece on top, the feature copy at the bottom. */
function Scene({
  copy,
  backdrop,
  delay = 0,
  children,
}: {
  copy: FeatureCardTranslation;
  backdrop: "scene-forest" | "scene-lagoon" | "scene-dusk";
  delay?: number;
  /** The interface piece shown in the glass panel */
  children: ReactNode;
}) {
  return (
    <AnimateInView delay={delay} className="h-full">
      <article
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-[26px] border border-line p-6 sm:p-[30px] lg:min-h-[600px]",
          backdrop,
        )}
      >
        <div className="glass mt-0 rounded-[20px] p-5 lg:mt-[26px]">{children}</div>
        <div className="mt-auto pt-10">
          <h3 className="font-display text-[30px] font-bold leading-none tracking-[-0.035em] text-white sm:text-[34px]">
            <HeadlineText value={copy.headline} emClassName="" />
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-white/70">{copy.desc}</p>
        </div>
      </article>
    </AnimateInView>
  );
}

/** One real screen in the capture panel — the phone is cropped by its own frame. */
function Capture({
  shot,
  copy,
  lowered,
  delay,
}: {
  shot: AssetKey;
  copy: FeatureCardTranslation;
  /** Sits lower than its neighbours on desktop, for a staggered row */
  lowered: boolean;
  delay: number;
}) {
  const { locale } = useLanguage();

  return (
    <AnimateInView delay={delay}>
      <article className="flex h-full flex-col text-center">
        <h3 className="grid min-h-[2em] content-end font-display text-[21px] font-bold leading-none tracking-[-0.03em] text-white lg:text-[26px]">
          <span>
            <HeadlineText value={copy.headline} />
          </span>
        </h3>
        <p className="mt-2.5 text-[15px] leading-snug text-dim lg:min-h-[3.9em]">{copy.desc}</p>
        <div className="mt-auto h-[250px] overflow-hidden pt-5 sm:h-[320px] lg:h-[350px]">
          <Phone
            src={getAsset(shot, locale)}
            alt={copy.alt}
            sizes="230px"
            className={cn("mx-auto w-full max-w-[230px]", lowered && "lg:mt-[44px]")}
          />
        </div>
      </article>
    </AnimateInView>
  );
}
