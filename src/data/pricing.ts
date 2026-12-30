/**
 * Package pricing and contents — the ONLY place prices live.
 * Edit a price or inclusion here and it updates the homepage, /pricing,
 * FAQ answers, schema Offers and llms.txt together.
 *
 * Owner decisions (Oct 2026, ranges Dec 2026): PKR only, tax-inclusive, ad spend always
 * excluded, add-ons and network advertising priced on request, no minimum
 * term or setup fee stated, international pricing on request.
 */

import { NETWORK_STATS } from "./stats";

export const CURRENCY = "PKR";

export const formatPKR = (amount: number) => `Rs ${amount.toLocaleString("en-PK")}`;
export const formatRange = ({ min, max }: { min: number; max: number }) => `${formatPKR(min)} to ${max.toLocaleString("en-PK")}`;

/** The two published ranges (owner decision, Dec 2026). Change them here only. */
const STARTER_PRICE = { min: 30000, max: 50000 };
const GROWTH_PRICE = { min: 70000, max: 100000 };

export interface PricingPackage {
  id: "starter" | "growth" | "custom";
  name: string;
  eyebrow: string;
  /** Monthly management fee range in PKR; null = custom terms. */
  price: { min: number; max: number } | null;
  /** "Rs 30,000 to 50,000", or "Custom terms". */
  priceLabel: string;
  /** One short line on what moves the price up. */
  priceDriver?: string;
  period: string;
  summary: string;
  /** One line for the package card. */
  cardLine: string;
  includesLabel: string;
  includes: string[];
  /** Short note on what the client provides / what's excluded. */
  note?: string;
  cta: { label: string; href: string };
  highlighted?: boolean;
}

export const AD_SPEND_NOTE =
  "Ad spend is separate: it is billed to your own Meta or Google account, so you own the account and see every rupee.";

export const FLEXIBLE_PRICING_NOTE =
  "Where you land in the range depends on what you need. You get an exact quote before you start.";

export const PRICING_NOTES = {
  flexible: FLEXIBLE_PRICING_NOTE,
  taxInclusive: "All prices are in Pakistani rupees and include taxes.",
  adSpend: AD_SPEND_NOTE,
  addOns: "Add-ons such as promoted posts and extra content are priced on request.",
  payment: "We accept all common payment methods.",
  international: "Outside Pakistan? International pricing is available on request.",
  network:
    "Sponsored posts and placements on the TDM media network are available on inquiry. There is no public rate card.",
} as const;

export const PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter & Maintenance",
    eyebrow: "Foundation",
    price: STARTER_PRICE,
    priceLabel: formatRange(STARTER_PRICE),
    priceDriver: "Costs more when you run ads on several platforms or have more accounts to manage.",
    period: "per month",
    summary:
      "Onboarding, brand setup and ongoing management. We run your Meta, Google and YouTube Ads and lead generation, and manage your social accounts; you provide the creatives and posts.",
    cardLine: "We run your ads and social accounts. You send the creatives and posts.",
    includesLabel: "What's included",
    includes: [
      "Onboarding and brand setup",
      "Meta Ads, Google Ads and YouTube Ads management",
      "Lead generation campaigns",
      "Social media account management (Facebook, Instagram, X)",
      "Profile and branding optimisation (bio, covers, highlights)",
      "Monthly performance report",
    ],
    note: "You supply creatives and posts. Add-ons priced on request.",
    cta: { label: "Choose Starter", href: "/contact?package=starter" },
  },
  {
    id: "growth",
    name: "Growth Campaign",
    eyebrow: "Most popular",
    price: GROWTH_PRICE,
    priceLabel: formatRange(GROWTH_PRICE),
    priceDriver: "Costs more when you need a bigger website, more reels and posts, or more campaigns at once.",
    period: "per month · management fee",
    summary:
      "Every service under one roof: website development, SEO, content, social media, Meta, Google and YouTube Ads, and lead generation, plus distribution on our media network.",
    cardLine: "Every service under one roof, plus posts on our media network.",
    includesLabel: "What's included",
    includes: [
      "Website development and on-page SEO",
      "Designed social posts (Facebook, Instagram, X)",
      "Content creation",
      `Cross-posted on your handles and our ${NETWORK_STATS.followers.display}-follower network`,
      "Full Meta, Google and YouTube Ads management",
      "Geographic and demographic targeting, with full lead generation setup",
    ],
    cta: { label: "Get Growth Campaign", href: "/contact?package=growth" },
    highlighted: true,
  },
  {
    id: "custom",
    name: "Custom Package",
    eyebrow: "Tailor made",
    price: null,
    priceLabel: "Custom terms",
    period: "Scoped after a discovery consultation",
    summary:
      "You choose the services and we quote for exactly that.",
    cardLine: "You choose the services and we quote for exactly that.",
    includesLabel: "Choose from",
    includes: [
      "Web development and design",
      "Paid advertising on Meta, Google and YouTube",
      "Content production and reels",
      "SEO",
      "Full multi-channel campaign management",
      "Bespoke coverage on the TDM media network",
    ],
    cta: { label: "Inquire about Custom", href: "/contact?package=custom" },
  },
];

/** Growth package's network-leverage callout. */
export const GROWTH_NETWORK_NOTE = `Weekly posts published across our ${NETWORK_STATS.followers.display}-follower media network for extra organic visibility.`;

export const ADD_ONS = [
  { title: "Promoted post", desc: "A single sponsored post" },
  { title: "Extra content", desc: "Additional posts or reels" },
];

/** Plain-language answer reused by FAQ, /pricing and llms.txt (AEO). */
export const PRICING_ANSWER = `Times Digital Media's packages cost ${formatRange(STARTER_PRICE)} per month (Starter & Maintenance) or ${formatRange(GROWTH_PRICE)} per month (Growth Campaign). Larger needs are quoted as a custom package. Prices are in PKR and include tax. Ad spend is separate and billed to your own Meta or Google account.`;

/** "Rs 30,000 to 100,000": lowest to highest published monthly fee. */
export const PRICE_SPAN = formatRange({ min: STARTER_PRICE.min, max: GROWTH_PRICE.max });
