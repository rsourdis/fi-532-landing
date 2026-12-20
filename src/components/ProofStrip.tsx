"use client";

import { CONTAINER } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ProofStrip() {
  const { t } = useLanguage();

  return (
    <section className="relative">
      <div className={CONTAINER}>
        <ul className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {t.proof.items.map((item) => (
            <li
              key={item.title}
              className="py-6 pr-5 odd:border-r odd:border-line even:pl-5 lg:border-r lg:border-line lg:py-[26px] lg:pl-7 lg:pr-7 lg:first:pl-0 lg:last:border-r-0"
            >
              <div className="font-display text-[17px] font-bold leading-tight text-white sm:text-[19px]">
                {item.title}
              </div>
              <div className="mt-1 text-[15px] leading-snug text-dim">{item.description}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
