"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import AppLogo from "./AppLogo";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.method, href: "#method" },
    { label: t.nav.features, href: "#features" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.faq, href: "#faq" },
  ];

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-[18px]">
      {/* Floating glass pill — hugs its content on desktop */}
      <div className="glass mx-auto w-full rounded-[28px] md:w-fit md:rounded-full">
        <nav className="flex h-14 items-center justify-between gap-6 pl-4 pr-2 md:h-[58px] md:gap-8 md:pl-[18px] md:pr-[9px]">
          <AppLogo
            href="#"
            textClassName="text-base text-white"
            iconClassName="size-7"
          />

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] text-dim transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSelector />
            <a
              href="#download"
              className="inline-flex items-center rounded-full bg-teal-500 px-5 py-[11px] text-[15px] font-semibold text-ink transition-colors hover:bg-teal-400"
            >
              {t.nav.downloadApp}
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 text-frost md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-white/10 px-5 pb-5 pt-3 md:hidden">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-base font-medium text-frost"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="py-2">
                <LanguageSelector />
              </li>
              <li>
                <a
                  href="#download"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-teal-500 px-5 py-3 text-[15px] font-semibold text-ink"
                >
                  {t.nav.downloadApp}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
