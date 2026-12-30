"use client";

import { motion } from "framer-motion";

import Image from "next/image";
import Link from "next/link";
import { BEST_WORK_PATH, bestWork, caseStudiesByEvidence, cardCreatives } from "@/data/caseStudies";

export default function Portfolio() {
  const best = bestWork();
  const reelCount = best.reduce((n, g) => n + g.reels.length, 0);
  // Alternate clients so the preview shows the range of the work.
  const preview = [0, 1].flatMap((i) => best.map((g) => g.reels[i])).filter(Boolean);

  return (
    <section className="relative min-h-[70vh] py-16 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-dot-pattern opacity-50 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="flex flex-col items-center text-center gap-4 mb-16">
            <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-red-650">
              <span>Case Studies</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 leading-tight tracking-tight">
              Client results &amp; case studies
            </h1>
            <p className="text-sm sm:text-base text-zinc-700 max-w-xl leading-relaxed font-bold mt-1">
              Real campaigns for beauty, education, e-commerce, real estate, music and food brands in Pakistan: what each client needed, what we did, and the results where the client has cleared them for publishing.
            </p>
          </div>

          {/* Our Best Work folder */}
          <Link
            href={BEST_WORK_PATH}
            className="group mb-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-end overflow-hidden rounded-3xl bg-[#09090b] text-white px-8 pt-8 md:px-12 md:pt-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8000E] focus-visible:ring-offset-4"
          >
            <div className="md:pb-12">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none">Our best work</h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 font-medium leading-relaxed max-w-sm">
                {reelCount} hand-picked reels for {best.map((g) => g.clientName).join(" and ")}.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold underline decoration-[#E8000E] decoration-2 underline-offset-8">
                Watch the videos
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3 h-36 sm:h-52 md:h-60">
              {preview.map((reel, i) => (
                <div
                  key={reel.id}
                  className={`relative overflow-hidden rounded-t-xl transition-transform duration-500 motion-reduce:transition-none ${i % 2 ? "translate-y-6 group-hover:translate-y-2" : "group-hover:translate-y-3"}`}
                >
                  <Image src={reel.thumbnail} alt="" fill sizes="(max-width: 768px) 22vw, 130px" quality={80} className="object-cover" />
                </div>
              ))}
            </div>
          </Link>

          {/* Client Selection Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {caseStudiesByEvidence().map((client) => (
              <Link
                key={client.id}
                href={`/portfolio/${client.id}`}
                className={`group relative rounded-3xl border border-zinc-300 p-8 flex flex-col justify-between overflow-hidden bg-white cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_rgba(232,0,14,0.06)] ${client.borderTheme}`}
              >
                {/* Hover Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{
                    background: client.hoverGlow,
                  }}
                />

                {/* Logo & Category */}
                <div className="relative z-10 flex items-center justify-between gap-4 mb-8">
                  <div className={`w-16 h-16 ${client.logoPadding || 'p-1.5'} ${client.logoBg || 'bg-white border-zinc-200'} border rounded-2xl flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-sm`}>
                    <Image
                      src={client.logoPath}
                      alt={`${client.name} Logo`}
                      width={64}
                      height={64}
                      className={`w-full h-full ${client.logoObject || 'object-contain'}`}
                      quality={80}
                      decoding="sync"
                    />
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg border ${client.badgeClass}`}>
                    {client.category}
                  </span>
                </div>

                {/* Client Content */}
                <div className="relative z-10 mt-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight leading-snug mb-2 group-hover:text-red-650 transition-colors duration-300">
                    {client.name}
                  </h2>
                  <p className="text-zinc-500 font-bold text-xs uppercase tracking-wider mb-4">
                    {client.subtitle}
                  </p>
                  {client.results.length > 0 && /\d/.test(client.results[0]) ? (
                    <p className="mb-3 text-sm font-black text-zinc-950 leading-snug border-l-2 border-[#E8000E] pl-3">
                      {client.results[0]}
                    </p>
                  ) : null}
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-medium line-clamp-3">
                    {client.description}
                  </p>
                </div>

                {/* Thumbnail Stack Preview */}
                <div className="relative z-10 flex gap-2 mt-8 overflow-hidden rounded-xl border border-zinc-200 p-2 bg-zinc-50/50">
                  {cardCreatives(client).map((creative, index) => (
                    <div key={index} className="relative w-1/3 aspect-[16/10] rounded-lg overflow-hidden border border-zinc-200 bg-zinc-200 animate-reveal-items">
                      <Image
                        src={creative.src}
                        alt={creative.alt}
                        fill
                        sizes="(max-width: 768px) 30vw, 20vw"
                        className={`object-cover group-hover:scale-105 transition-transform duration-500`}
                        quality={80}
                        decoding="sync"
                      />
                    </div>
                  ))}
                </div>

                {/* Link Trigger Indicator */}
                <div className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-zinc-500 group-hover:text-red-600 transition-colors mt-6 pt-4 border-t border-zinc-150">
                  <span>Read the case study</span>
                  <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
