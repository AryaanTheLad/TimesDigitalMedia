"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import WhatsAppLink from "./WhatsAppLink";

export interface PickerService { slug: string; name: string; includedIn: string[] }
export interface PickerPackage { id: string; name: string; price: string | null }

/** Turn on what you need and see which published package covers it. */
export default function PackagePicker({ services, packages }: { services: PickerService[]; packages: PickerPackage[] }) {
  const [on, setOn] = useState<string[]>([]);
  const picked = services.filter((s) => on.includes(s.slug));
  const names = picked.map((s) => s.name);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  // Packages run from smallest to largest, so the first match is the cheapest one that covers everything.
  const fit = picked.length > 0 ? packages.find((p) => p.price && picked.every((s) => s.includedIn.includes(p.id))) : undefined;

  return (
    <section aria-labelledby="package-picker" className="py-12 md:py-16 border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 id="package-picker" className="text-2xl sm:text-3xl font-black font-display tracking-tight text-[#09090b]">What do you need?</h2>
        <p className="mt-3 text-base text-[#57534E] font-medium leading-relaxed">Switch on the services you want and see which package covers them.</p>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {services.map((s) => {
              const lit = on.includes(s.slug);
              return (
                <li key={s.slug} className="border-b border-stone-200">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={lit}
                    onClick={() => setOn((v) => (lit ? v.filter((x) => x !== s.slug) : [...v, s.slug]))}
                    className="flex w-full min-h-14 items-center justify-between gap-4 py-2 text-left text-base font-bold text-[#09090b] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8000E]"
                  >
                    {s.name}
                    <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${lit ? "bg-[#E8000E]" : "bg-stone-400"}`}>
                      <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white transition-transform ${lit ? "translate-x-5" : ""}`} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-3xl bg-[#09090b] p-6 sm:p-8 text-white" aria-live="polite">
            {picked.length === 0 ? (
              <p className="text-lg font-bold leading-snug">Your package and its price will show here.</p>
            ) : (
              <>
                <div>
                  <p className="text-2xl font-black font-display tracking-tight">{fit ? fit.name : "Custom Package"}</p>
                  <p className="mt-1 text-lg font-bold">{fit ? `${fit.price} a month` : "We'll send you a quote"}</p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-300">Covers {list}.</p>
                </div>
                <WhatsAppLink
                  location="pricing_picker"
                  text={`Hi, I need ${list}. Your site suggests the ${fit ? `${fit.name} package` : "Custom Package"}. Can we talk?`}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#09090b] hover:bg-[#E8000E] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask about this on WhatsApp
                </WhatsAppLink>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
