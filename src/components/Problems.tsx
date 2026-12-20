"use client";

import AnimateInView from "./AnimateInView";
import { CONTAINER, HeadlineText, SectionHead } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Problems() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-[130px]">
      <div className={CONTAINER}>
        <SectionHead label={t.problems.sectionLabel}>
          <HeadlineText value={t.problems.headline} />
        </SectionHead>

        <div className="grid gap-[18px] md:grid-cols-3">
          {t.problems.items.map((item, i) => (
            <AnimateInView key={item.problem} delay={i * 90} className="h-full">
              <article className="flex h-full flex-col gap-[22px] rounded-3xl border border-line bg-raised p-7 sm:p-[30px] md:min-h-[300px]">
                {/* The problem, as the thing people actually say */}
                <p className="font-display text-[26px] font-semibold leading-[1.08] tracking-[-0.03em] text-white lg:text-[30px]">
                  {item.problem}
                </p>

                <div className="mt-auto border-t border-line pt-[18px]">
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-500">
                    {t.problems.solutionTag}
                  </div>
                  <p className="text-base leading-relaxed text-dim">{item.solution}</p>
                </div>
              </article>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  );
}
