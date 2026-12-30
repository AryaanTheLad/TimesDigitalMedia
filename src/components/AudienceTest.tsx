/**
 * The Afsana audience test, drawn to scale. Figures come from the Ads
 * Manager ad set table (/proof_afsana_adsets.jpg), 6 Sep to 5 Oct 2026.
 */
const AUDIENCE_TEST = [
  { label: "Advantage+", cost: 177.99, leads: 23, note: "Winner" },
  { label: "Detailed targeting", cost: 232.82, leads: 18, note: "Kept" },
  { label: "Broad", cost: 371.8, leads: 3, note: "Switched off" },
];
const MAX_COST = Math.max(...AUDIENCE_TEST.map((a) => a.cost));

export default function AudienceTest() {
  return (
    <figure className="rounded-[32px] border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
        <span className="text-base font-black tracking-tight text-[#09090b]">Same ads, three audiences</span>
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500">Cost per WhatsApp lead</span>
      </figcaption>
      <ul className="flex flex-col gap-4">
        {AUDIENCE_TEST.map((a, i) => (
          <li key={a.label}>
            <div className="flex justify-between gap-3 text-sm font-bold mb-1.5">
              <span className="text-[#09090b]">
                {a.label} <span className="text-stone-500 font-medium">· {a.leads} leads · {a.note}</span>
              </span>
              <span className="text-[#09090b] whitespace-nowrap">Rs {a.cost.toFixed(2)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-stone-100 overflow-hidden">
              <div className={`h-full rounded-full ${i === 0 ? "bg-[#E8000E]" : "bg-stone-400"}`} style={{ width: `${(a.cost / MAX_COST) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-[#57534E] font-medium leading-relaxed">
        We moved the budget to the cheapest audience and switched the broad one off.
      </p>
    </figure>
  );
}
