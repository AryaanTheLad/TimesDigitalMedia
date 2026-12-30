"use client";

import { ArrowRight } from "lucide-react";
import { HERO_PROOF } from "@/data/stats";
import WhatsAppLink from "@/components/WhatsAppLink";
import { trackCta } from "@/lib/analytics";

export default function Hero() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - 80;
    if (typeof window !== "undefined" && (window as any).lenis) {
      (window as any).lenis.scrollTo(targetPosition);
    } else {
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-10rem)] flex items-center justify-center pt-32 pb-24 overflow-hidden bg-transparent"
    >
      {/* Technical Background Vector Assets */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Large Concentric Circles Outline */}
        <svg className="absolute left-[-15%] top-[10%] w-[600px] h-[600px] text-zinc-900/[0.03] stroke-[1] stroke-current" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="90" />
          <circle cx="100" cy="100" r="70" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="50" />
          <circle cx="100" cy="100" r="30" strokeDasharray="2 2" />
          {/* Axis lines */}
          <line x1="100" y1="5" x2="100" y2="195" />
          <line x1="5" y1="100" x2="195" y2="100" />
        </svg>

        {/* Fine crosshair bottom-left */}
        <svg className="absolute left-[8%] bottom-[12%] w-6 h-6 text-zinc-400/30 stroke-current" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="10" y1="2" x2="10" y2="18" strokeWidth="1" strokeDasharray="1 1" />
          <line x1="2" y1="10" x2="18" y2="10" strokeWidth="1" strokeDasharray="1 1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* ─── Left Column: Headline & Action Controls ─── */}
        <div
          className="lg:col-span-7 flex flex-col items-start text-left gap-6"
        >
          {/* Tagline Indicator */}
          <div
            style={{ animationDelay: "0.05s" }}
            className="rise-in flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#E8000E]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8000E] animate-pulse" />
            <span>Digital Marketing Agency · Lahore, Pakistan</span>
          </div>

          {/* Heading */}
          <h1
            style={{ animationDelay: "0.15s" }}
            className="rise-in text-4xl sm:text-5xl lg:text-[56px] font-black font-body tracking-tight text-[#09090b] leading-[1.08]"
          >
            Marketing you can measure. <span className="block text-[#E8000E] text-balance">Results you can see in 30 days.</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{ animationDelay: "0.25s" }}
            className="rise-in text-sm sm:text-base text-[#57534E] max-w-lg leading-relaxed font-body font-medium"
          >
            We run your Meta, Google and YouTube ads and report what every lead and sale costs. You keep your ad account and see every rupee.
          </p>

          {/* CTA Buttons */}
          <div
            style={{ animationDelay: "0.35s" }}
            className="rise-in flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-2"
          >
            <div className="transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]">
              <a
                href="#audit"
                onClick={(e) => { trackCta("free_growth_audit", "hero"); handleSmoothScroll(e); }}
                className="flex items-center justify-between gap-4 px-6 py-4 rounded-xl text-sm font-bold text-white bg-[#09090b] hover:bg-[#E8000E] transition-colors shadow-sm"
              >
                <span>Get My Free Growth Audit</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
            </div>
            <WhatsAppLink
              location="hero"
              className="text-sm font-bold text-[#09090b] underline decoration-stone-300 underline-offset-4 hover:decoration-[#E8000E] transition-colors min-h-[44px] inline-flex items-center"
            >
              or message us on WhatsApp
            </WhatsAppLink>
          </div>

          {/* Micro-trust line */}
          <p
            style={{ animationDelay: "0.45s" }}
            className="rise-in text-xs text-stone-500 font-medium font-body"
          >
            Trusted by WWF Pakistan, Zameen.com, Ibadat University &amp; more.
          </p>
        </div>

        {/* ─── Right Column: one client result (figures in HERO_PROOF) ─── */}
        <div
          className="rise-in-card lg:col-span-5 w-full"
        >
          <div className="w-full max-w-lg lg:ml-auto rounded-[32px] bg-[#09090b] p-8 sm:p-10 shadow-2xl border border-zinc-800 flex flex-col gap-8">
            <span className="text-[10px] text-zinc-500 font-mono font-bold tracking-widest uppercase">
              Client result · {HERO_PROOF.roas.title}
            </span>

            <div>
              <span className="block text-6xl sm:text-7xl font-serif lining-nums font-bold tracking-tight text-white leading-none">{HERO_PROOF.roas.roas}</span>
              <span className="mt-3 block text-sm text-zinc-400 font-medium">return on ad spend</span>
            </div>

            <div className="flex flex-col gap-4">
              {[HERO_PROOF.roas.spend, HERO_PROOF.roas.revenue].map((bar, i) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-zinc-400">{bar.label}</span>
                    <span className="text-white">{bar.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      style={{ width: `${(bar.amount / HERO_PROOF.roas.revenue.amount) * 100}%`, animationDelay: `${0.6 + i * 0.2}s` }}
                      className={`bar-in h-full rounded-full ${i === 0 ? "bg-zinc-500" : "bg-[#E8000E]"}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-zinc-800 flex items-end justify-between gap-4">
              <div>
                <span className="block text-[10px] text-zinc-500 font-mono font-bold tracking-widest uppercase">{HERO_PROOF.leads.title}</span>
                <span className="mt-2 block text-sm text-zinc-400 font-medium">{HERO_PROOF.leads.label}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-4xl font-serif lining-nums font-bold text-white leading-none">{HERO_PROOF.leads.value}</span>
                <span className="mt-2 block text-xs text-zinc-400 font-bold">{HERO_PROOF.leads.note}</span>
              </div>
            </div>

            <a
              href="#proof"
              onClick={(e) => { trackCta("see_client_results", "hero"); handleSmoothScroll(e); }}
              className="pt-6 border-t border-zinc-800 flex items-center justify-between gap-4 text-xs font-bold text-zinc-400 hover:text-white transition-colors"
            >
              <span>From Meta Ads Manager. See more client results</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Scroll Cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[8px] font-mono tracking-widest uppercase text-stone-500">Scroll</span>
        <div className="w-[1px] h-12 bg-stone-300 relative overflow-hidden">
          <div
            className="scroll-cue absolute top-0 left-0 w-full h-4 bg-[#E8000E]"
          />
        </div>
      </div>
    </section>
  );
}
