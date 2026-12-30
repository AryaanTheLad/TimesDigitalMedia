import Link from "next/link";
import AudienceTest from "./AudienceTest";
import EditTimeline from "./EditTimeline";
import { BEST_WORK_PATH, getCaseStudy } from "@/data/caseStudies";

/** Real work shown right under the claim, on the services that have some. */
export default function ServiceProof({ slug }: { slug: string }) {
  if (slug === "content-creation") return <EditTimeline reelsHref={BEST_WORK_PATH} />;
  if (slug === "meta-ads") return <AdsResult />;
  return null;
}

function AdsResult() {
  const study = getCaseStudy("afsana");
  if (!study) return null;
  return (
    <section aria-labelledby="ads-result" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <h2 id="ads-result" className="text-balance text-2xl sm:text-3xl font-black font-display tracking-tight text-[#09090b]">
            44 WhatsApp leads at Rs 213.63 each
          </h2>
          <p className="mt-4 text-base text-[#57534E] font-medium leading-relaxed">
            That is what {study.name}, a nail studio in Lahore, got from one month of Meta ads and Rs 9,399.76 of ad
            spend. A lead here is a WhatsApp chat started from the ad.
          </p>
          <Link
            href={`/portfolio/${study.id}`}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-[#09090b] underline decoration-[#E8000E] decoration-2 underline-offset-4 hover:text-[#E8000E] transition-colors"
          >
            Read the full case study
          </Link>
        </div>
        <div className="lg:col-span-7 min-w-0">
          <AudienceTest />
        </div>
      </div>
    </section>
  );
}
