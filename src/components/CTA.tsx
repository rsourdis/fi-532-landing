"use client";

import Image from "next/image";
import AppStoreBadge from "./AppStoreBadge";
import AnimateInView from "./AnimateInView";
import { CONTAINER, HeadlineText } from "./ui";
import appStoreQr from "@/assets/app-store-qr.svg";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section id="download" className="scroll-mt-24 py-10">
      <div className={CONTAINER}>
        <AnimateInView type="scale">
          {/* Verde glow rising from the bottom edge of the panel */}
          <div
            className="relative overflow-hidden rounded-[28px] border border-teal-500/35 px-6 py-14 text-center sm:rounded-[36px] sm:px-12 md:px-[72px] md:py-24"
            style={{
              background:
                "radial-gradient(70% 90% at 50% 110%, rgb(18 199 122 / 0.55), transparent 70%), var(--color-raised)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-noise opacity-[0.1] mix-blend-overlay"
            />

            <div className="relative">
              <h2 className="font-display text-[clamp(3rem,8vw,7.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-balance text-white">
                <HeadlineText value={t.cta.headline} />
              </h2>
              <p className="mx-auto mt-[22px] max-w-[520px] text-lg leading-relaxed text-[#c9d6cd] sm:text-[19px]">
                {t.cta.description}
              </p>

              <div className="mt-[34px] flex items-center justify-center gap-[22px]">
                <AppStoreBadge size="lg" />
                {/* QR — for visitors on desktop */}
                <div className="hidden items-center gap-3.5 rounded-2xl bg-white p-2.5 pr-5 text-left text-ink md:flex">
                  <Image
                    src={appStoreQr}
                    alt={t.cta.qrAlt}
                    width={84}
                    height={84}
                    unoptimized
                    className="size-[84px] rounded-lg"
                  />
                  <span className="max-w-[7rem] font-display text-[17px] font-bold leading-tight">
                    {t.cta.qrLabel}
                  </span>
                </div>
              </div>

              <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[15px] text-[#c9d6cd]">
                {t.cta.trustItems.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-[7px] rounded-full bg-teal-200 shadow-[0_0_12px_var(--color-teal-200)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimateInView>
      </div>
    </section>
  );
}
