"use client";

import AnimateInView from "./AnimateInView";
import { CONTAINER, HeadlineText, SectionHead } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";

// Name config only — role and quote text come from translations
const AUTHORS = [
  { name: "Sarah M.", initial: "S" },
  { name: "James K.", initial: "J" },
  { name: "Maria L.", initial: "M" },
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="pb-20 pt-4 md:pb-[130px] md:pt-10">
      <div className={CONTAINER}>
        <SectionHead label={t.testimonials.sectionLabel}>
          <HeadlineText value={t.testimonials.headline} />
        </SectionHead>

        <div className="grid gap-[18px] md:grid-cols-3">
          {AUTHORS.map((author, i) => {
            const item = t.testimonials.items[i];
            return (
              <AnimateInView key={author.name} delay={i * 90} className="h-full">
                <figure className="glass flex h-full flex-col rounded-[20px] p-7">
                  <div aria-hidden="true" className="mb-3.5 tracking-[3px] text-teal-500">
                    ★★★★★
                  </div>
                  <blockquote className="flex-1 text-lg leading-relaxed text-[#dbe6de]">
                    &ldquo;{item.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-teal-500/15 font-display text-sm font-bold text-teal-400">
                      {author.initial}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{author.name}</span>
                      <span className="block text-sm text-teal-200">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </AnimateInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
