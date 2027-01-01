import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/schema";
import { site } from "@/lib/site";

const url = `${site.url}/blog/roof-cleaning-cost`;
const title = "Roof Cleaning Cost 2026: Prices by House Size | Washzilla";
const description = "Roof cleaning cost in 2026: a typical house is £700 to £900 with us. See prices by size, national guide figures, and what a quote should include.";
const hero = "/media/washzilla-clean-roof-with-guttering-along-the-eaves.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { type: "article", title, description, url, images: [hero] },
  twitter: { card: "summary_large_image", title, description, images: [hero] },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Roof cleaning cost: what should you expect to pay?",
  description,
  image: `${site.url}${hero}`,
  datePublished: "2026-12-17",
  author: { "@type": "Person", name: "Josh", jobTitle: "Owner, Washzilla", url: "https://washzilla.co.uk/about" },
  publisher: business,
  mainEntityOfPage: url,
};

const less = "https://less.co.uk/home-improvements/roofing/roof-cleaning-cost";
const mjq = "https://www.myjobquote.co.uk/costs/pressure-washing-your-roof";
const marley = "https://cm.marley.co.uk/blog/how-do-i-remove-moss-or-lichen-from-my-roof";
const nfrc = "https://www.nfrc.co.uk/asset/573FB9FB%2DCF9D%2D4C29%2DAEB33A069570EEE5";
const hse = "https://www.hse.gov.uk/work-at-height/introduction.htm";

const th = "border-b-2 border-primary p-3 text-left font-display uppercase";
const td = "border-b border-border p-3 align-top";

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="underline" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm sm:text-base">
        <thead>
          <tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th className={`${td} text-left`}>{first}</th>
              {rest.map((c, i) => <td key={i} className={td}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      <h2 className="pt-10 text-3xl md:text-5xl">{heading}</h2>
      {children}
    </section>
  );
}

function Photo({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="border-2 border-border bg-card">
      <Image sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={`/media/${src}`} alt={alt} width="1200" height="1600" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <figcaption className="p-4 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

const contents = [
  ["prices", "Prices by house size"],
  ["factors", "What moves the price"],
  ["included", "What the money buys"],
  ["national", "What UK price guides say"],
  ["cheap", "Why some quotes are cheaper"],
  ["need", "Do you need a clean at all?"],
  ["diy", "Doing it yourself"],
  ["quote", "Getting a fixed price"],
  ["faq", "FAQ"],
];

const faqs = [
  ["How much does roof cleaning cost?", "With Washzilla, a small or typical house is £700 to £900, a medium house £900 to £1,200 and a large house £1,200 to £1,800. A porch, bay or garage roof starts from £150."],
  ["How much does roof moss removal cost on its own?", "We price the moss removal, soft wash and biocide as one job, because scraping alone leaves spores behind. Send photos and we will quote your roof."],
  ["Do I pay a deposit?", "No. You pay after the work is complete, by bank transfer or card."],
  ["Is scaffolding included?", "Scaffolding is rarely needed. Most roofs can be accessed with roof ladders and our equipment. Your fixed quote is agreed before we start."],
  ["How long does the clean last?", "We give a 3-year written guarantee against moss coming back. If it does, we return and put it right at no charge."],
  ["Can I have a top-up treatment later?", "Yes. A repeat biocide treatment on a roof that has already been cleaned costs from £99 to £299."],
];

export default function RoofCleaningCostPost() {
  return (
    <>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-3xl px-4 py-16 text-lg">
        <header className="space-y-5">
          <p className="inline-block bg-accent px-3 py-1 font-display text-lg uppercase text-accent-foreground">Roof cleaning</p>
          <h1 className="text-5xl md:text-7xl">Roof cleaning cost: what should you expect to pay?</h1>
          <p className="border-l-8 border-accent bg-card p-6">
            <strong>Quick answer:</strong> with Washzilla, a small or typical house roof clean costs £700 to £900, a medium house £900 to £1,200 and a large house £1,200 to £1,800. There is no deposit, and you pay when the job is done.
          </p>
          <p className="text-base text-muted-foreground">By Josh, owner of Washzilla, Rubery · 17 December 2026 · Our prices, plus published UK guide figures linked below.</p>
          <Image sizes="(min-width: 896px) 896px, 100vw" src={hero} alt="Cleaned tiled roof with guttering along the eaves" width="1200" height="1600" fetchPriority="high" loading="eager" className="aspect-[16/9] w-full border-2 border-border object-cover" />
          <nav aria-label="Contents" className="border-2 border-border p-6">
            <p className="font-display text-xl uppercase">In this post</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {contents.map(([id, label]) => <li key={id}><a className="underline" href={`#${id}`}>{label}</a></li>)}
            </ul>
          </nav>
        </header>

        <Section id="prices" heading="Roof cleaning prices by house size">
          <Table
            head={["Roof", "Washzilla price"]}
            rows={[
              ["Porch, bay or garage", "From £150"],
              ["Small or typical house", "£700 to £900"],
              ["Medium house", "£900 to £1,200"],
              ["Large house", "£1,200 to £1,800"],
              ["Top-up treatment (already cleaned roof)", "£99 to £299"],
            ]}
          />
          <p>That is the bit you scrolled here for, so it goes first. No “call us to discover the magic number”, no quiz, no email wall guarded by a small troll.</p>
          <p>Every price is fixed before we start. The figure on the quote is the figure on the invoice, which is a surprisingly thrilling sentence to anyone who has ever had building work done.</p>
          <p>Not sure which size band your roof falls into? <Link className="underline" href="/contact">Send us a few photos for a fixed price</Link> and we will tell you, usually without anyone climbing anything.</p>
        </Section>

        <Section id="factors" heading="What moves the price up or down?">
          <Table
            head={["Factor", "Why it matters"]}
            rows={[
              ["Roof size", "More tiles to scrape, wash and treat"],
              ["How much moss", "Thick growth takes far longer to lift by hand"],
              ["Access", "Extensions, conservatories and tight side paths slow the set-up"],
              ["Condition", "Loose or damaged tiles need more care, and may need a roofer first"],
            ]}
          />
          <p>Size does the heavy lifting here. A bigger roof is simply more roof, a discovery we are not expecting any prizes for.</p>
          <p>Moss is the wildcard. A light green freckle comes off politely. A thick carpet that has been settling in for years has furniture, opinions and no plans to leave.</p>
          <p>Access is the sneaky one. A conservatory parked directly under the slope turns a simple ladder job into a game of extremely expensive Twister.</p>
          <p>Condition gets checked before we begin. If a tile is broken, we photograph it and tell you, because scrubbing round it and whistling is not a roofing method.</p>
          <Photo src="washzilla-roof-tiles-with-moss-growth.webp" alt="Thick moss growing along the courses of a tiled roof" caption="Before: this is the “thick moss” end of the scale." />
        </Section>

        <Section id="included" heading="What should a roof clean price include?">
          <ul className="list-disc space-y-2 pl-6">
            <li>Roof condition check before work starts</li>
            <li>Moss and lichen removed by hand</li>
            <li>Soft wash at low pressure, then biocide treatment</li>
            <li>Gutters and downpipes cleared out</li>
            <li>Ground-level tidy up</li>
            <li>Before and after photos</li>
            <li>3-year written moss guarantee</li>
          </ul>
          <p>That is what ours includes. The gutter clear-out matters, because moss scraped off a roof has to land somewhere, and it has a real talent for choosing your downpipe.</p>
          <p>The photos matter too. You cannot see the back slope from the garden, unless your garden is unusually tall, so we show you.</p>
          <p>We also do not walk on your tiles. They are there to keep the rain out, not to be a dance floor. You can read the full 7-step method on our <Link className="underline" href="/services/roof-cleaning">roof cleaning page</Link>.</p>
          <p>If you would rather see that list applied to your own roof, <Link className="underline" href="/contact">get your free roof cleaning quote</Link> and we will price every line of it before we start.</p>
          <Photo src="washzilla-clean-tiled-roof-at-sunset.webp" alt="Clean tiled roof photographed at sunset" caption="After: same job title, very different roof." />
        </Section>

        <Section id="national" heading="How does that compare with UK price guides?">
          <Table
            head={["House type", "Less.co.uk typical range", "MyJobQuote (pressure washing)"]}
            rows={[
              ["Mid-terrace or terraced", "£400 to £600", "£400 to £550"],
              ["Semi-detached", "£550 to £800", "£400 to £550"],
              ["Detached", "£800 to £1,100", "£550 to £900"],
              ["Bungalow", "£400 to £750", "£350 to £500"],
            ]}
          />
          <p className="text-base text-muted-foreground">Sources: <Out href={less}>Less.co.uk roof cleaning cost guide</Out> (updated 9 December 2026) and <Out href={mjq}>MyJobQuote roof pressure washing costs</Out> (updated September 2026).</p>
          <p>Some of those numbers are lower than ours. We could have left this table out and hoped you never met a search engine, but you clearly have.</p>
          <p>Check what each figure describes before comparing. MyJobQuote’s column is for pressure washing, and ours is hand scraping, soft washing and biocide. That is a bit like comparing a car wash with a detail: both involve water, only one gets emotionally involved.</p>
          <p>Guide prices are also national averages, not a look at your roof. Your roof has never once been average. It told us.</p>
          <p>Scaffolding is the extra to watch. Less puts it at <Out href={less}>£700 to £1,200 for a two-storey house</Out>, and says it is rarely needed for a clean. MyJobQuote says <Out href={mjq}>£650 to £950</Out>. We rarely need it, but ask anyone quoting you whether it is in the price, before it arrives on a lorry like a surprise relative.</p>
        </Section>

        <Section id="cheap" heading="Why are some roof cleaning quotes much cheaper?">
          <p>Sometimes a firm is simply cheaper. Sometimes the quote has been on a diet and lost something important. Ask these five:</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Is the moss scraped by hand, or blasted off with pressure?</li>
            <li>Is a biocide treatment included?</li>
            <li>Who clears the gutters afterwards?</li>
            <li>Is there a written guarantee?</li>
            <li>Do I pay anything up front?</li>
          </ol>
          <p>The first question is the big one. The <Out href={nfrc}>National Federation of Roofing Contractors</Out> advises against removing moss by pressure washing, because it can force water into the roof space.</p>
          <p>Your loft has one job, which is to be dry and full of things you will never use again. Let it.</p>
          <p>Marley, who make roof tiles and therefore take this personally, say high-pressure washing <Out href={marley}>can damage tiles, particularly older or delicate ones</Out>.</p>
          <p>The same NFRC note warns that painting or other surface treatments after cleaning may invalidate the tile maker’s guarantee. So if a quote includes a glossy new roof coating, ask about that first, while the tin is still shut.</p>
        </Section>

        <Section id="need" heading="Do you need your roof cleaned at all?">
          <p>Not always. <Out href={marley}>Marley’s advice</Out> is that moss is not normally harmful, and unless the roof is leaking or gutters are blocked, it is best left where it is. They add that heavy build-up can spoil the look and may cause damage over time.</p>
          <p>Yes, a roof cleaner just told you that you might not need a roof cleaner. Our marketing department, who is also Josh, is having a word.</p>
          <p>The NFRC points out that <Out href={nfrc}>moss holds water on the roof</Out>, and says severe growth that affects drainage should be carefully removed.</p>
          <p>So a few small tufts can usually wait. A roof wearing a thick green jumper, or posting clumps into your gutters and onto the drive, is worth a proper look.</p>
          <p>There is also the honest third reason: you are fed up of looking at it. Perfectly valid. Kerb appeal counts, and next door has definitely noticed.</p>
          <Photo src="washzilla-porch-roof-with-moss-growth.webp" alt="Porch roof with heavy moss growth" caption="A porch roof that has stopped dropping hints." />
        </Section>

        <Section id="diy" heading="Can you clean your roof yourself and save the money?">
          <p>You can save the fee. The risk is the part that does not come with a discount.</p>
          <p>The Health and Safety Executive says working at height <Out href={hse}>remains one of the biggest causes of deaths and major injuries</Out>, with falls from ladders among the common cases. That guidance is written for work, but gravity does not check whether you are on the clock.</p>
          <p>The roofing federation says <Out href={nfrc}>only people with the right training, experience and equipment</Out> should work at height. A confident uncle is not on the list.</p>
          <p>It also warns never to scrape or brush anything that looks like <Out href={nfrc}>asbestos cement</Out>. If you have an old garage roof and a wire brush, put the brush down and step away like it has started talking.</p>
          <p>If you want to help, clear fallen moss from the paths and keep an eye on the gutters, from the ground. It is glamorous work and somebody must do it.</p>
        </Section>

        <Section id="quote" heading="How do you get a fixed price?">
          <ol className="list-decimal space-y-2 pl-6">
            <li>Send photos of the front, back and any extensions, taken from the ground.</li>
            <li>Get a fixed quote, usually within 24 hours. Bigger jobs may need a site visit.</li>
            <li>Agree the job, and we check the roof condition before starting.</li>
            <li>Pay after the work is finished, by bank transfer or card.</li>
          </ol>
          <p>Blurry photos are welcome. Photos that are mostly thumb are also welcome, though the thumb will not be quoted for.</p>
          <p>We are based in Rubery and clean roofs across <Link className="underline" href="/services/roof-cleaning">Birmingham</Link>, <Link className="underline" href="/services/roof-cleaning/solihull">Solihull</Link>, <Link className="underline" href="/services/roof-cleaning/coventry">Coventry</Link>, <Link className="underline" href="/services/roof-cleaning/wolverhampton">Wolverhampton</Link>, <Link className="underline" href="/services/roof-cleaning/dudley">Dudley</Link> and <Link className="underline" href="/services/roof-cleaning/walsall">Walsall</Link>. Running a business? See <Link className="underline" href="/services/commercial-roof-cleaning">commercial roof cleaning</Link>.</p>
          <figure className="border-t-8 border-accent bg-card p-6">
            <blockquote>“Our roof was looking tired and old had moss falling onto our drive it was that bad! Josh managed to get it looking brand new was very surprised at how good it looked too service from a top company.”</blockquote>
            <figcaption className="mt-3 font-display uppercase">Chad · Google review</figcaption>
          </figure>
        </Section>

        <Section id="faq" heading="Roof cleaning cost FAQ">
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-2xl">{q}</h3>
              <p className="mt-2 text-muted-foreground">{a}</p>
            </div>
          ))}
        </Section>

        <aside className="mt-16 border-4 border-primary bg-card p-8">
          <h2 className="text-3xl md:text-4xl">Want the number for your roof?</h2>
          <p className="mt-3">Send us a few photos and we will give you a fixed price. No deposit, no obligation.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link className="bg-accent px-6 py-3 font-display text-xl uppercase text-accent-foreground shadow-block-blue" href="/contact">Get a free quote</Link>
            <a className="border-2 border-foreground px-6 py-3 font-display text-xl uppercase" href={site.phoneHref}>{site.phone}</a>
          </div>
        </aside>

        <aside className="mt-8 border-t-2 border-border pt-6 text-base text-muted-foreground">
          <p><strong className="text-foreground">About the author:</strong> Josh owns Washzilla, an exterior cleaning business in Rubery, Birmingham. <Link className="underline" href="/about">More about Washzilla</Link>.</p>
        </aside>
      </article>
    </>
  );
}
