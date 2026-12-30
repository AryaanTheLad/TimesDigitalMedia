import Link from "next/link";
import { Answer, Cite, Review, type Source } from "@/components/ArticleParts";

export const sources: Source[] = [
  { id: 1, title: "Accepted payment options for Meta ads", publisher: "Meta Business Help Center", url: "https://www.facebook.com/business/help/212763688755026", date: "2026-12-30" },
  { id: 2, title: "About payment methods for Google Ads", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/2375433", date: "2026-12-30" },
  { id: 3, title: "Withholding Tax Rate Card, Tax Year 2027 (section 236Y)", publisher: "Federal Board of Revenue", url: "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf", date: "2026-12-30" },
  { id: 4, title: "Pakistan: tax and customs measures in Finance Act 2026", publisher: "KPMG", url: "https://kpmg.com/us/en/taxnewsflash/news/2026/07/pakistan-tax-customs-measures-finance-act-2026.html", date: "2026-07-01" },
  { id: 5, title: "Income Tax Ordinance 2001, as amended to July 2026 (sections 2, 6, 152 and 236Y)", publisher: "Federal Board of Revenue", url: "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf", date: "2026-12-30" },
  { id: 6, title: "Taxes in your country: Pakistan", publisher: "Google Ads Help", url: "https://support.google.com/google-ads/answer/2375370", date: "2026-12-30" },
];

export default function Article() {
  return (
    <>
      <Answer>
        For Pakistan, Meta accepts credit cards and co-branded debit cards (Visa, Mastercard, American Express), plus PayPal in
        supported currencies. Google Ads shows the options available for your billing country inside your account. Most failed
        payments happen because the card isn&apos;t enabled for international online transactions, so call your bank first.
      </Answer>

      <p>
        Payment problems stop more Pakistani ad campaigns than bad creative does. A declined card pauses your ads, and repeated
        failures can lead to spending limits on the account. Here&apos;s how to set billing up properly the first time.
      </p>

      <h2 id="meta">Paying for Meta (Facebook and Instagram) ads</h2>
      <p>
        Meta&apos;s help centre lists, for Pakistan, credit cards or co-branded debit cards from American Express, Mastercard and Visa,
        and PayPal in one of Meta&apos;s accepted currencies.<Cite n={1} /> There is no local bank-transfer option listed for Pakistan.
      </p>
      <h3>Set-up checklist</h3>
      <ol>
        <li>Ask your bank to enable <strong>international e-commerce transactions</strong> on the card, and check the monthly limit.</li>
        <li>Create the ad account with the right <strong>currency and time zone</strong>. These are chosen when the account is created, so get them right before spending.</li>
        <li>In Meta Business Suite, open <strong>Billing and payments</strong> and add the card as the payment method.</li>
        <li>Keep the card&apos;s available balance above your expected billing amount. Meta charges when you reach your billing threshold or on your billing date.</li>
        <li>Add a <strong>backup payment method</strong> so a single decline doesn&apos;t stop delivery.</li>
      </ol>

      <h2 id="google">Paying for Google and YouTube ads</h2>
      <p>
        Google Ads payment options depend on your billing country and currency, and sometimes on whether you use automatic, manual or
        monthly invoicing. Google points advertisers to the payment options listed in their own account for the exact choices
        available. Prepaying isn&apos;t offered in Pakistan, so expect to be billed after the ads run.<Cite n={2} /> YouTube ads are paid through the same Google Ads account.
      </p>

      <h2 id="declined">Why Pakistani cards get declined (and what to do)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Cause</th><th>Fix</th></tr>
          </thead>
          <tbody>
            <tr><td>International online payments disabled</td><td>Enable them in your banking app or by calling the bank.</td></tr>
            <tr><td>Card limit too low</td><td>Raise the limit, or lower the billing threshold and daily budgets.</td></tr>
            <tr><td>Not enough balance on a debit card</td><td>Keep a buffer above your expected weekly spend.</td></tr>
            <tr><td>Bank fraud checks on a new merchant</td><td>Approve the first charge with your bank, then retry the payment.</td></tr>
          </tbody>
        </table>
      </div>
      <Review note="Confirm TDM's guidance on virtual cards">
        <p>
          Some advertisers use virtual USD cards from fintech providers. If you do, read the provider&apos;s fees and terms, keep the
          card in your own or your company&apos;s name, and avoid switching payment methods frequently on a new ad account.
        </p>
      </Review>

      <h2 id="taxes">Taxes that may appear on your statement</h2>
      <h3>Advance income tax on card payments</h3>
      <p>
        When you pay a company abroad with a Pakistani credit, debit or prepaid card, your bank collects advance income tax under
        section 236Y. For tax year 2027 the rate is <strong>0.5%</strong> if you are on the Active Taxpayers List and{" "}
        <strong>1%</strong> if you are not.<Cite n={3} /> It is adjustable, which means you can count it against your yearly tax
        when you file.<Cite n={5} /> On Rs 50,000 of ads, that is Rs 250 or Rs 500.
      </p>
      <h3>Tax on foreign digital services</h3>
      <p>
        The law also sets a 15% tax on fees paid to foreign companies for online advertising, which banks are meant to deduct from
        some payments sent abroad.<Cite n={5} /> Google&apos;s help page still mentions an older 5% rate and says Pakistani customers
        may be responsible for it.<Cite n={6} /> Whether it applies to you depends on how you pay and who you pay, so ask your bank
        or accountant before you plan a large budget.
      </p>
      <h3>Provincial sales tax</h3>
      <p>Provinces charge their own sales tax on advertising services. Your accountant can tell you if you need to report it.</p>
      <p>
        None of this is the 5% tax on money that creators earn from YouTube and Facebook. That one is for creators, not for
        businesses buying ads.<Cite n={4} />
      </p>
      <p>
        <strong>This isn&apos;t tax advice.</strong> Rates change with each budget, so check yours before you rely on them.
      </p>

      <h2 id="ownership">Who should pay: you or your agency?</h2>
      <p>
        We recommend that the ad account and payment method are yours. You keep control, the spend history stays with your business,
        and you can see every rupee. That&apos;s how Times Digital Media works: our management fee is separate, and ad spend is billed
        directly to your own Meta or Google account (see <Link href="/pricing">pricing</Link>).
      </p>
      <p>
        Next: <Link href="/blog/facebook-ads-cost-pakistan">how much Facebook ads cost in Pakistan</Link>, or what to do if your{" "}
        <Link href="/blog/meta-ad-account-restricted">Meta ad account gets restricted</Link>.
      </p>
    </>
  );
}
