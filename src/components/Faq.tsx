"use client";

import { Plus, ArrowRight } from "lucide-react";
import AnimateInView from "./AnimateInView";
import { CONTAINER, H2, HeadlineText, SectionLabel } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="scroll-mt-24 pb-20 pt-4 md:pb-[130px] md:pt-10">
      <div className={cn(CONTAINER, "grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[70px]")}>
        {/* Heading stays in view while the answers scroll */}
        <AnimateInView className="lg:sticky lg:top-[110px]">
          <SectionLabel>{t.faq.sectionLabel}</SectionLabel>
          <h2 className={cn(H2, "mt-4")}>
            <HeadlineText value={t.faq.headline} />
          </h2>
          <a
            href="/support"
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-teal-400 transition-colors hover:text-teal-200"
          >
            {t.faq.moreHelp}
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </AnimateInView>

        <div className="border-t border-line">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-white transition-colors hover:text-teal-200 sm:text-[22px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  size={22}
                  className="shrink-0 text-teal-500 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-[26px] pr-10 text-[17px] leading-relaxed text-dim">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
