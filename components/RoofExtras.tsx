import Image from "next/image";
import BeforeAfter from "@/components/BeforeAfter";

// Shared sections for every domestic roof cleaning page: proof, process, price, guarantee and top-up.

export function SevenSteps() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="text-4xl md:text-5xl">Our 7-step roof clean</h2>
      <a href="/media/washzilla-roof-seven-steps.webp" target="_blank" rel="noreferrer" className="mt-8 block border-4 border-primary shadow-block">
        <Image sizes="(min-width: 1152px) 1152px, 100vw" src="/media/washzilla-roof-seven-steps.webp" width="1536" height="1024" loading="lazy" className="h-auto w-full" alt="The 7-step Washzilla roof system: analysis, manual moss scrape, pre-treatment, low-pressure clean, neutralising rinse, biocide treatment and final inspection" />
      </a>
      <p className="mt-4 text-muted-foreground">Tap the picture to see it full size.</p>
    </section>
  );
}

const pairs = [
  {
    title: "Extension roof",
    story: "The tiles were covered in moss and growth. Slide across to see the same roof after cleaning.",
    before: "washzilla-porch-roof-with-moss-growth.webp",
    after: "washzilla-clean-porch-roof-and-gutter-line.webp",
    labels: ["Before", "After"] as [string, string],
    afterFit: "translate(-4.4%, -19.6%) scale(1.41)",
  },
  {
    title: "Mossy pitch",
    story: "Moss along every course of tiles, then the cleaned roof with the same vent near the ridge.",
    before: "washzilla-roof-tiles-with-moss-growth.webp",
    after: "washzilla-clean-tiled-roof-at-sunset.webp",
    labels: ["Before", "After"] as [string, string],
    beforeFit: "translate(-22.8%, -10.4%) scale(1.23)",
  },
  {
    title: "Tiled pitch",
    story: "Part way through, the line between cleaned tiles and dark growth is easy to see. Slide to the finished roof.",
    before: "washzilla-clean-tiled-roof-from-the-eaves.webp",
    after: "washzilla-clean-roof-with-guttering-along-the-eaves.webp",
    labels: ["Part way", "Finished"] as [string, string],
    afterFit: "translate(0%, -5.4%) scale(1.15)",
  },
];

const cell = "border-b border-border p-3 align-top";

export default function RoofExtras() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-4xl md:text-5xl">Before and after</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pairs.map(({ story, ...pair }) => (
            <div key={pair.title}>
              <BeforeAfter {...pair} />
              <h3 className="mt-4 text-2xl">{pair.title}</h3>
              <p className="mt-2 text-muted-foreground">{story}</p>
            </div>
          ))}
        </div>
      </section>

      <SevenSteps />

      <section className="bg-card">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-4xl md:text-5xl">Roof cleaning prices by house size</h2>
          <table className="mt-8 w-full border-collapse text-left">
            <tbody>
              {[
                ["Porch, bay or garage roof", "From £150"],
                ["Small or typical house", "£700 to £900"],
                ["Medium house", "£900 to £1,200"],
                ["Large house", "£1,200 to £1,800"],
              ].map(([size, price]) => (
                <tr key={size}>
                  <th className={cell}>{size}</th>
                  <td className={`${cell} text-muted-foreground`}>{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-muted-foreground">Your price is fixed before we start. No deposit; you pay when the work is done.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="border-4 border-accent p-8">
          <h2 className="text-3xl md:text-4xl">3-year written moss guarantee</h2>
          <p className="mt-4 text-muted-foreground">We guarantee in writing that moss will not come back for 3 years on a roof we have cleaned and treated. If it does, tell us and we will return and put it right at no charge.</p>
        </div>
        <div className="border-4 border-primary p-8">
          <h2 className="text-3xl md:text-4xl">Top-up treatment plan</h2>
          <p className="mt-4 text-muted-foreground">A top-up is a repeat biocide treatment on a roof that has already been cleaned, to hold regrowth back for longer. Ask about it when you book or at any time afterwards, and it costs from £99 to £299.</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <h2 className="text-4xl md:text-5xl">Before you book</h2>
        <div className="mt-8 space-y-4">
          {[
            ["Is moss on my roof bad, or can I leave it?", "A few small patches can often wait. Thick moss is worth dealing with: it holds water against the tiles, can freeze in winter, and drops into your gutters and blocks them. Send photos and we will tell you which yours is."],
            ["Can I remove the moss myself?", "We would not advise it. Working at height is dangerous, and hard brushing or a household pressure washer can damage tiles. Scraping alone also leaves spores behind, which is why we treat the roof with biocide afterwards."],
            ["Why are some roof cleaning quotes much cheaper?", "Check what is left out. Ask whether the moss is scraped by hand or blasted off, whether a biocide is included, who clears the gutters, whether there is a written guarantee and whether you pay up front. Ours is hand scraping, biocide, gutters cleared, a 3-year moss guarantee and no deposit."],
            ["What if I am not happy with the finished roof?", "Tell us and we will come back. You also get before and after photos, so you can see the slopes you cannot check from the ground."],
            ["Do you walk on the tiles?", "No. We do not walk on your tiles."],
            ["Will scraping damage my tiles?", "No. Our hand scraping does not damage the tiles."],
          ].map(([q, a]) => (
            <details key={q} className="border-2 border-border bg-card p-6 open:border-primary">
              <summary className="cursor-pointer font-display text-2xl uppercase">{q}</summary>
              <p className="mt-4 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
