import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import Problems from "@/components/Problems";
import Method from "@/components/Method";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import { cn } from "@/lib/utils";

// Home-page type. Loaded here rather than in the root layout so the legal
// pages keep Nunito and don't preload fonts they never use.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export default function Home() {
  return (
    // "Night glass" canvas — green-tinted black, glass panels, verde accents.
    // Mirrors the app's dark theme and the store screenshots.
    <div
      className={cn(
        bricolage.variable,
        instrument.variable,
        "theme-night overflow-x-clip bg-night",
      )}
    >
      <Navbar />
      <main>
        {/* 1. Hook — the one number, the real dashboard, download CTA */}
        <Hero />

        {/* 2. Reassure — objections answered at a glance */}
        <ProofStrip />

        {/* 3. Agitate → Resolve — 3 household money problems */}
        <Problems />

        {/* 4. Educate — the 50/30/20 rule with a live split calculator */}
        <Method />

        {/* 5. Demonstrate — interface scenes, then real screens */}
        <Features />

        {/* 6. Guide — 3 steps to get started */}
        <HowItWorks />

        {/* 7. Trust — households using the app */}
        <Testimonials />

        {/* 8. Convert — pricing tiers */}
        <Pricing />

        {/* 9. Unblock — FAQ */}
        <Faq />

        {/* 10. Close — final download CTA */}
        <CTA />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
