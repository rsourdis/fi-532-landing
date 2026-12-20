"use client";

import AppLogo from "./AppLogo";
import { CONTAINER } from "./ui";
import { useLanguage } from "@/contexts/LanguageContext";
import { SUPPORT_EMAIL } from "@/lib/site";

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { label: t.footer.method, href: "#method" },
    { label: t.footer.features, href: "#features" },
    { label: t.footer.pricing, href: "#pricing" },
    { label: t.footer.faq, href: "#faq" },
    { label: t.footer.contact, href: `mailto:${SUPPORT_EMAIL}` },
    { label: t.footer.support, href: "/support" },
    { label: t.footer.legal, href: "/legal" },
  ];

  return (
    // Extra bottom padding on mobile leaves room for the sticky download bar
    <footer className="pb-28 pt-12 md:pb-[70px] md:pt-[54px]">
      <div className={CONTAINER}>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <AppLogo textClassName="text-base text-white" iconClassName="size-7" />

          <div className="flex flex-wrap items-center justify-center gap-x-[26px] gap-y-3 text-sm text-dim">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </div>

          <p className="text-sm text-dim">{t.footer.copyright(new Date().getFullYear())}</p>
        </div>
      </div>
    </footer>
  );
}
