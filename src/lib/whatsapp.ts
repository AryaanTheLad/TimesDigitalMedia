import { SITE } from "@/data/site";
import { getArticleMeta } from "@/content/blog/meta";

/** Kept short on purpose: this ships to the browser, so it must not import the full service or case-study data. */
const PAGE_MESSAGES: Record<string, string> = {
  "/services/meta-ads": "Hi, I'm looking at your Meta Ads service.",
  "/services/google-ads": "Hi, I'm looking at your Google Ads service.",
  "/services/youtube-ads": "Hi, I'm looking at your YouTube Ads service.",
  "/services/performance-marketing-lead-generation": "Hi, I'm looking at your lead generation service.",
  "/services/content-creation": "Hi, I'm looking at your content and reels service.",
  "/services/social-media-management": "Hi, I'm looking at your social media management service.",
  "/services/web-development": "Hi, I'm looking at your web development service.",
  "/services/seo": "Hi, I'm looking at your SEO service.",
  "/industries/education": "Hi, I'd like to talk about marketing for an education business.",
  "/industries/real-estate": "Hi, I'd like to talk about marketing for a real estate business.",
  "/industries/ecommerce": "Hi, I'd like to talk about marketing for my online store.",
  "/industries/artists-entertainment": "Hi, I'd like to talk about promoting an artist or release.",
  "/services": "Hi, I'm looking at your services and I'd like some advice.",
  "/industries": "Hi, I'm looking at the industries you work with. Can you help with mine?",
  "/about": "Hi, I've been reading about your team and I'd like to talk.",
  "/faq": "Hi, I've read your FAQ and I have a question.",
  "/blog": "Hi, I've been reading your blog and I have a question.",
  "/portfolio/our-best-work": "Hi, I've been watching your reels and I'd like something similar.",
  "/pricing": "Hi, I'm looking at your packages and prices.",
  "/media-network": "Hi, I'd like to advertise on your media network.",
  "/free-growth-audit": "Hi, I'd like a free growth audit.",
};

/** Client names for the case-study pages (ids from src/data/caseStudies.ts). */
const CASE_STUDY_NAMES: Record<string, string> = {
  etihadtown: "Etihad Town",
  zameen: "Zameen.com",
  stitch: "Stitch",
  starshah: "Star Shah",
  marshall: "Marshall Ahmad",
  asmatariq: "Asma Tariq Studio",
  ibadat: "Ibadat International University",
  flight: "Flight Education Consultants",
  afsana: "Nail Art by Afsana",
  zorobroast: "Zoro Broast",
};

/** The message a visitor sends depends on the page they were reading. */
export function whatsappMessage(pathname: string | null): string {
  if (!pathname) return SITE.whatsapp.prefill;
  if (PAGE_MESSAGES[pathname]) return PAGE_MESSAGES[pathname];
  const client = pathname.startsWith("/portfolio/") ? CASE_STUDY_NAMES[pathname.slice(11)] : undefined;
  if (client) return `Hi, I've been looking at your work for ${client} and I'd like something similar.`;
  if (pathname.startsWith("/portfolio")) return "Hi, I've been looking at your case studies and I'd like something similar.";
  const article = pathname.startsWith("/blog/") ? getArticleMeta(pathname.slice(6)) : undefined;
  if (article) return `Hi, I just read "${article.title}" and I have a question.`;
  return SITE.whatsapp.prefill;
}
