"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import {
  PACKAGES,
  PRICING_NOTES,
  ADD_ONS,
  GROWTH_NETWORK_NOTE,
  formatPKR,
  type PricingPackage,
} from "@/data/pricing";
import { trackPackageCta } from "@/lib/analytics";

/** The box at the foot of each card: what sits outside the list above it. */
const EXTRAS: Record<string, { title: string; text: string }> = {
  starter: { title: "Add-ons, priced on request", text: `${ADD_ONS.map((a) => `${a.title}: ${a.desc.toLowerCase()}`).join(". ")}.` },
  growth: { title: "Media network included", text: GROWTH_NETWORK_NOTE },
  custom: { title: "Who it suits", text: "Larger organisations, several brands, or work the other two packages don't cover." },
};

/**
 * One package. All three cards share the same rows (subgrid), so the prices,
 * buttons, every list line and the foot box sit level whatever the text size.
 */
function Card({ pkg }: { pkg: PricingPackage }) {
  const red = pkg.highlighted;
  return (
    <div
      id={pkg.id}
      className={`row-[span_11] grid grid-rows-subgrid rounded-[32px] bg-white px-7 sm:px-8 pt-8 pb-7 mb-8 last:mb-0 lg:mb-0 scroll-mt-28 ring-inset ${red ? "ring-2 ring-[#E8000E] shadow-md" : "ring-1 ring-stone-200 shadow-sm"}`}
    >
      <div>
        <p className={`text-xs font-mono font-bold uppercase tracking-wider ${red ? "text-[#E8000E]" : "text-stone-500"}`}>{pkg.eyebrow}</p>
        <h3 className="mt-3 text-2xl font-black font-display tracking-tight text-[#09090b]">{pkg.name}</h3>
        <p className="mt-2 text-sm text-[#57534E] leading-relaxed font-medium">{pkg.cardLine}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-bold text-stone-500">{pkg.price ? "Starting at" : "Your own mix"}</p>
        <p className="mt-1 text-4xl lg:text-3xl xl:text-4xl font-black text-[#E8000E] leading-tight whitespace-nowrap">{pkg.price ? formatPKR(pkg.price.min) : pkg.priceLabel}</p>
        <p className="mt-1 text-sm font-bold text-[#57534E]">{pkg.price ? `to ${formatPKR(pkg.price.max)} a month` : "quoted after a consultation"}</p>
      </div>

      <Link
        href={pkg.cta.href}
        onClick={() => trackPackageCta(pkg.id, "packages")}
        className={`mt-6 block rounded-xl px-4 py-4 text-center text-sm font-bold text-white transition-colors ${red ? "bg-[#E8000E] hover:bg-[#09090b]" : "bg-[#09090b] hover:bg-[#E8000E]"}`}
      >
        {pkg.cta.label}
      </Link>

      <p className="mt-8 pb-3 text-sm font-black text-[#09090b]">{pkg.includesLabel}</p>
      <ul className="row-[span_6] grid grid-rows-subgrid">
        {pkg.includes.map((item) => (
          <li key={item} className="flex items-center gap-3 border-t border-stone-200 py-3 text-sm font-medium leading-snug text-[#09090b]">
            <Check className="h-4 w-4 shrink-0 text-[#E8000E]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-2xl bg-[#09090b] p-5 text-white">
        <p className="text-sm font-bold">{EXTRAS[pkg.id].title}</p>
        <p className="mt-1 text-sm font-medium leading-relaxed text-zinc-300">{EXTRAS[pkg.id].text}</p>
      </div>
    </div>
  );
}

interface PackagesProps {
  /** On /pricing the page owns the H1, so the section heading drops to H2 (default) and the eyebrow changes. */
  eyebrow?: string;
  intro?: string;
  /** Hide the "compare packages" link when already on /pricing. */
  showCompareLink?: boolean;
}

export default function Packages({
  eyebrow = "08 / Pricing & Retainers",
  intro = "Transparent monthly packages in PKR. You see the price before you talk to us.",
  showCompareLink = true,
}: PackagesProps) {
  return (
    <section id="packages" className="relative py-12 md:py-16 bg-transparent border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-12 flex flex-col items-center text-center gap-4">
          <span className="text-[9px] font-mono tracking-widest uppercase text-stone-500">
            {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-[#09090b] leading-[1.05] mt-2">
            Growth Packages
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed font-body font-medium max-w-xl mt-2">
            {intro}
          </p>
          <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-500">
            {PRICING_NOTES.taxInclusive}
          </p>
          <p className="text-sm font-bold text-[#09090b] max-w-xl">
            {PRICING_NOTES.flexible}
          </p>
        </div>

        {/* Packages */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-x-6 xl:gap-x-8 lg:max-w-none lg:grid-cols-3">
          {PACKAGES.map((pkg) => <Card key={pkg.id} pkg={pkg} />)}
        </div>

        <p className="mt-8 text-center text-sm font-medium text-[#57534E]">
          <span className="font-bold text-[#09090b]">Ad spend is not included in any package.</span> It is billed directly to your own Meta or Google account, so you always own and see your data.
        </p>

        {/* Pricing notes */}
        <div className="mt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center text-xs text-[#57534E] font-medium">
          <span>{PRICING_NOTES.payment}</span>
          <span>
            {PRICING_NOTES.international}{" "}
            <Link href="/contact?package=international" className="font-bold text-[#09090b] underline decoration-[#E8000E] underline-offset-4 hover:text-[#E8000E]">
              Ask for international pricing
            </Link>
          </span>
          {showCompareLink && (
            <Link href="/pricing" className="font-bold text-[#09090b] underline decoration-stone-300 underline-offset-4 hover:text-[#E8000E]">
              Compare packages in detail
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
