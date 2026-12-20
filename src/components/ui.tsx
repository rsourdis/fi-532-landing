import Image, { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import AnimateInView from "./AnimateInView";
import type { Headline, StatCallout } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";

/** Shared page gutter — every section lines up on this container. */
export const CONTAINER = "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10";

/** Headline with one verde-accented fragment (same pattern as the App Store screenshots). */
export function HeadlineText({
  value,
  emClassName = "text-verde",
}: {
  value: Headline;
  emClassName?: string;
}) {
  return (
    <>
      {value.pre}
      <span className={emClassName}>{value.em}</span>
      {value.post}
    </>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[13px] font-semibold uppercase tracking-[0.16em] text-teal-500",
        className,
      )}
    >
      {children}
    </p>
  );
}

/**
 * Section heading styles, shared by the centered and the left-aligned headers.
 * The line-height comes after the font size on purpose: tailwind-merge drops a
 * `leading-*` that precedes a font-size class.
 */
export const H2 =
  "font-display font-bold tracking-[-0.035em] text-white text-balance text-[length:clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98]";

/** Centered section header: eyebrow, headline and an optional lead paragraph. */
export function SectionHead({
  label,
  children,
  description,
  className,
}: {
  label: string;
  /** Headline content */
  children: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <AnimateInView>
      <div className={cn("mx-auto mb-12 max-w-[760px] text-center md:mb-16", className)}>
        <SectionLabel>{label}</SectionLabel>
        <h2 className={cn(H2, "mt-4")}>{children}</h2>
        {description && (
          <p className="mx-auto mt-[18px] max-w-xl text-lg leading-relaxed text-dim sm:text-[19px]">
            {description}
          </p>
        )}
      </div>
    </AnimateInView>
  );
}

/**
 * iPhone chassis around a raw app capture. Radii and bezel scale with the
 * phone's width (cqw), so set the width on this component via className.
 */
export function Phone({
  src,
  alt,
  className,
  sizes = "320px",
  priority = false,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("@container", className)}>
      <div
        className="rounded-[15.3cqw] bg-[#0d0d0d] p-[2.45cqw] ring-1 ring-white/15"
        style={{ boxShadow: "0 50px 110px -20px #000" }}
      >
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full rounded-[13cqw]"
        />
      </div>
    </div>
  );
}

/** Glass label / value / sub-line card floating over a phone. */
export function StatCard({
  value,
  className,
}: {
  value: StatCallout;
  className?: string;
}) {
  return (
    <div className={cn("glass rounded-[20px] px-3.5 py-3 text-left sm:px-[18px] sm:py-4", className)}>
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200">
        {value.k}
      </div>
      <div className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.03em] whitespace-nowrap text-white sm:text-[34px]">
        {value.v}
      </div>
      {value.s && (
        <div className="text-[13px] whitespace-nowrap text-[#c9d6cd]">{value.s}</div>
      )}
    </div>
  );
}
