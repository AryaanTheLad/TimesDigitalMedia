import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BestWork from "@/components/BestWork";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { BEST_WORK_PATH, bestWork } from "@/data/caseStudies";

const TITLE = "Our Best Work: Video & Reels";
const DESCRIPTION =
  "Our favourite Instagram Reels, produced for Flight Education Consultants and Asma Tariq Studio in Lahore. Watch them all in one place.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: BEST_WORK_PATH });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Case Studies", path: "/portfolio" },
  { name: "Our Best Work", path: BEST_WORK_PATH },
];

export default function BestWorkPage() {
  return (
    <>
      <JsonLd data={graph(webPageNode(BEST_WORK_PATH, TITLE, DESCRIPTION, "CollectionPage"), breadcrumbNode(crumbs))} />
      <Navbar />
      <main className="flex-1 w-full bg-white pt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6 pb-8">
          <Breadcrumbs crumbs={crumbs} />
          <header className="py-12 md:py-16 max-w-3xl">
            <h1 className="font-black text-zinc-950 tracking-tight leading-none text-[clamp(2.75rem,7vw,5.5rem)]">Our best work</h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-700 font-medium leading-relaxed">
              The reels we would show you first. Tap any video to watch it here.
            </p>
          </header>
          <BestWork groups={bestWork()} />
        </div>
      </main>
      <Footer />
    </>
  );
}
