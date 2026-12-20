"use client";

import AnimateInView from "./AnimateInView";
import { CONTAINER, HeadlineText, SectionHead } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section className="pb-20 pt-4 md:pb-[130px] md:pt-10">
      <div className={CONTAINER}>
        <SectionHead label={t.howItWorks.sectionLabel}>
          <HeadlineText value={t.howItWorks.headline} />
        </SectionHead>

        <div className="relative">
          {/* Line the three steps sit on */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[21px] hidden h-px md:block"
            style={{
              background: "linear-gradient(90deg, var(--color-teal-500), rgb(18 199 122 / 0.1))",
            }}
          />
          <ol className="grid gap-9 md:grid-cols-3 md:gap-0">
            {t.howItWorks.steps.map((step, i) => (
              <AnimateInView as="li" key={step.title} delay={i * 100} className="md:pr-11">
                <span className="relative grid size-[43px] place-items-center rounded-full border border-teal-500 bg-night font-display font-bold text-teal-500 shadow-[0_0_24px_rgb(18_199_122/0.4)]">
                  {i + 1}
                </span>
                <h3 className="mt-[26px] font-display text-[26px] font-bold leading-none tracking-[-0.03em] text-white lg:text-[28px]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[17px] leading-relaxed text-dim">{step.description}</p>
              </AnimateInView>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
