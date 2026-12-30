import Link from "next/link";
import { Answer, Cite, type Source } from "@/components/ArticleParts";

export const sources: Source[] = [
  { id: 1, title: "Ramadan 2027: first fast in Pakistan expected on February 8", publisher: "Daily Ausaf", url: "https://dailyausaf.com/en/pakistan/ramadan-2027-first-fast-in-pakistan-expected-on-february-8/", date: "2026-12-17", note: "Calculated dates. The Central Ruet-e-Hilal Committee makes the final announcement." },
  { id: 2, title: "Pakistan Ramadan, Eid spending jumped 80 percent on Visa premium cards", publisher: "Arab News", url: "https://www.arabnews.com/node/2641735/pakistan", date: "2026-04-29", note: "Visa Retail Spend Monitor, Ramadan and Eid 2026. Card spending only, so cash on delivery is not counted." },
  { id: 3, title: "The Ramazan shopping shift", publisher: "The Express Tribune", url: "https://tribune.com.pk/story/2534457/the-ramazan-shopping-shift", date: "2025-03-16", note: "Interview with the commercial director of Daraz Pakistan." },
  { id: 4, title: "Winning MENA's 60-day Ramadan primetime", publisher: "Think with Google", url: "https://business.google.com/en-all/think/consumer-insights/winning-mena-60-day-ramadan-primetime-new-rules/", date: "2026-12-09", note: "Search data for the UAE, Saudi Arabia and Egypt, not Pakistan." },
];

const CALENDAR = [
  { when: "10 to 31 January", phase: "Test", run: "Two or three offers and two or three opening lines on a small budget. Keep the ones that bring in cheap leads or sales." },
  { when: "1 to 7 February", phase: "Get ready", run: "Your winning ads, now with Ramadan timings and offers. Food and grocery sellers should be at full budget this week." },
  { when: "8 to 21 February", phase: "First half", run: "Iftar and sehri offers, daily-use products, new Eid designs. Move your posting and replies to the evening." },
  { when: "22 February to your delivery cut-off", phase: "Eid push", run: "Your biggest budget. Eid outfits, beauty, gifts, bookings. Put the last order date in every ad." },
  { when: "Cut-off to Eid, about 10 March", phase: "Last days", run: "Stop ads for anything that can't arrive in time. Keep pickup, food, gift cards and appointments running." },
  { when: "The week after Eid", phase: "Follow up", run: "Message everyone who asked but didn't buy. Restart normal ads and compare the results." },
];

const SPLIT = [
  { part: "Testing, 10 to 31 January", share: 15 },
  { part: "The week before Ramadan", share: 10 },
  { part: "First half of Ramadan", share: 25 },
  { part: "Second half, up to your delivery cut-off", share: 40 },
  { part: "Last days, Eid and the week after", share: 10 },
];
const EXAMPLE_BUDGET = 100_000;

export default function Article() {
  return (
    <>
      <Answer>
        Start testing ads in the second week of January, sell from the first week of Ramadan, and spend the most in the last 15 days
        before Eid. Ramadan 2027 is expected to begin in Pakistan on 8 or 9 February, with Eid ul Fitr around 10 March. Move your ads,
        posts and WhatsApp replies to the hours after iftar.
      </Answer>

      <h2 id="dates">When are Ramadan and Eid in 2027?</h2>
      <p>
        The first fast is expected on Monday 8 February if the moon is seen on the evening of 7 February, and on Tuesday 9 February if
        it isn&apos;t. Eid ul Fitr is expected on 9 or 10 March.<Cite n={1} />{" "}The Central Ruet-e-Hilal Committee makes the final
        announcement, so plan for a day either way and don&apos;t print a fixed Eid date on anything you can&apos;t change.
      </p>

      <h2 id="calendar">The calendar: what to run and when</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Dates</th><th>Phase</th><th>What to run</th></tr>
          </thead>
          <tbody>
            {CALENDAR.map((c) => (
              <tr key={c.when}>
                <td>{c.when}</td>
                <td><strong>{c.phase}</strong></td>
                <td>{c.run}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Why start in January? On the accounts we manage, setup takes two to three days, then it takes one to two weeks to see which
        audience and which ad work. If you launch on the first of Ramadan, you&apos;re still learning when everyone else is selling.
      </p>

      <h2 id="what-changes">What changes during Ramadan</h2>
      <h3>People buy at night</h3>
      <p>
        In Ramadan 2026, Visa card spending in Pakistan between 9pm and 11pm was 30% higher than in normal weeks. Between midnight and
        4am it was 85% higher.<Cite n={2} />{" "}Daraz Pakistan says the same about online orders: the hours after iftar and after Taraweeh
        are its busiest, and daytime is slower.<Cite n={3} />
      </p>
      <p>
        So the person answering your WhatsApp should be working in the evening. If nobody can reply after 11pm, set up an automatic
        message that says when you will.
      </p>
      <h3>What sells changes from week to week</h3>
      <ul>
        <li><strong>The week before:</strong>{" "}groceries. Visa saw grocery spending rise 25% over the week before it.<Cite n={2} /></li>
        <li><strong>The last 15 days:</strong>{" "}fashion, beauty and home décor. Daraz says clothing is in the highest demand, and that footwear, jewellery and beauty products grow too.<Cite n={3} /></li>
        <li><strong>Eid holidays:</strong>{" "}retail card spending in 2026 was 40% higher than in the days just before, and restaurants and fast food were 15% higher.<Cite n={2} /></li>
      </ul>
      <h3>The season is longer than the month</h3>
      <p>
        Google looked at searches in the Gulf and Egypt and found Ramadan interest runs from four weeks before the month to two weeks
        after Eid. It warns against spending the whole budget in the first week.<Cite n={4} />{" "}That isn&apos;t Pakistani data, but the
        advice fits what Visa and Daraz report here.
      </p>

      <h2 id="what-to-post">What to post, by type of business</h2>
      <h3>Restaurants and food</h3>
      <ul>
        <li><strong>Before Ramadan:</strong>{" "}your iftar deal, its price, and how to book or pre-order.</li>
        <li><strong>During:</strong>{" "}post the deal in the afternoon, when people decide what to eat. Post the sehri menu after Taraweeh.</li>
        <li><strong>Last week:</strong>{" "}Eid platters, family deals and your Eid opening hours.</li>
      </ul>
      <p>
        One clear deal and one price per post is enough. The <Link href="/portfolio/zorobroast">menu and deal posts we designed for Zoro Broast</Link>{" "}
        show that layout.
      </p>
      <h3>Clothing</h3>
      <ul>
        <li><strong>January:</strong>{" "}test which designs get the most messages, before you order more stock.</li>
        <li><strong>First half:</strong>{" "}show the Eid collection being worn, with sizes and prices in the caption.</li>
        <li><strong>Second half:</strong>{" "}the last date for stitching, then the last date for delivery to each city.</li>
      </ul>
      <h3>Salons and beauty</h3>
      <ul>
        <li><strong>First half:</strong>{" "}show finished work with the price, and open Eid bookings early.</li>
        <li><strong>Second half:</strong>{" "}post the slots that are left each evening. Only say &quot;last few slots&quot; when it&apos;s true.</li>
        <li><strong>Chand raat:</strong>{" "}confirm timings and walk-in rules the day before.</li>
      </ul>
      <p>
        Real work with a real price can do well. For <Link href="/portfolio/afsana">Nail Art by Afsana</Link>, a nail studio in Lahore,
        that approach brought 44 WhatsApp leads from Rs 9,399.76 of ad spend in one month. That wasn&apos;t during Ramadan, so take it as
        an example of the format, not a forecast.
      </p>
      <h3>Schools, academies and universities</h3>
      <ul>
        <li><strong>January:</strong>{" "}run admission ads now, before attention moves to Ramadan.</li>
        <li><strong>During:</strong>{" "}keep a small budget on, and offer calls and online sessions after iftar.</li>
        <li><strong>After Eid:</strong>{" "}go back to full budget and follow up every open inquiry in the first week.</li>
      </ul>

      <h2 id="budget">How to split the budget</h2>
      <p>
        This is an example, using Rs {EXAMPLE_BUDGET.toLocaleString("en-US")} of ad spend from 10 January to the week after Eid. Change the shares to fit
        what you sell. A grocery seller would move money to the week before Ramadan.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Period</th><th>Share</th><th>Example spend</th></tr>
          </thead>
          <tbody>
            {SPLIT.map((s) => (
              <tr key={s.part}>
                <td>{s.part}</td>
                <td>{s.share}%</td>
                <td>Rs {((EXAMPLE_BUDGET * s.share) / 100).toLocaleString("en-US")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Raise budgets in steps, not all at once, and check your numbers every two or three days. If you don&apos;t know what a sale is worth
        to you yet, work out your <Link href="/blog/what-is-a-good-roas">break-even ROAS</Link> first. For current costs, see{" "}
        <Link href="/blog/facebook-ads-cost-pakistan">what Facebook ads cost in Pakistan</Link>.
      </p>

      <h2 id="whatsapp">WhatsApp messages you can copy</h2>
      <p>Send these to people who have already messaged you or bought from you. Fill in the brackets.</p>
      <p><strong>Before Ramadan</strong></p>
      <blockquote>
        Assalam o Alaikum [name], Ramadan Mubarak in advance. Our Ramadan timings are [time] to [time]. This year&apos;s [offer] is Rs [price].
        Reply YES and I&apos;ll send you the details.
      </blockquote>
      <p><strong>Last orders for Eid</strong></p>
      <blockquote>
        Assalam o Alaikum [name], for delivery before Eid please order by [date]. [Product] is available in [sizes or colours] for
        Rs [price]. Shall I reserve one for you?
      </blockquote>
      <p><strong>After Eid</strong></p>
      <blockquote>
        Eid Mubarak [name]. You asked us about [product] before Eid. It&apos;s available again for Rs [price]. Would you still like it?
      </blockquote>

      <h2 id="mistakes">Mistakes to avoid</h2>
      <ul>
        <li><strong>Starting on the first of Ramadan.</strong>{" "}You pay to learn in the busiest weeks.</li>
        <li><strong>Spending it all in the first week.</strong>{" "}Most Eid shopping comes later.</li>
        <li><strong>No cut-off date.</strong>{" "}Ask your courier for its last pickup before Eid, take off a day or two, and put that date in your ads.</li>
        <li><strong>Replying the next morning.</strong>{" "}Someone who messages at 1am may have bought elsewhere by then.</li>
        <li><strong>Only posting greetings.</strong>{" "}A Ramadan Mubarak post is polite, but it doesn&apos;t tell anyone what you sell.</li>
        <li><strong>Changing ads every day.</strong>{" "}Give each one a few days of spend before you judge it.</li>
      </ul>

      <p>
        Want a second pair of eyes on your Ramadan plan? Ask for a <Link href="/free-growth-audit">free growth audit</Link>, or read about
        our <Link href="/services/meta-ads">Meta Ads</Link> and <Link href="/services/content-creation">content and reels</Link> services.
      </p>
    </>
  );
}
