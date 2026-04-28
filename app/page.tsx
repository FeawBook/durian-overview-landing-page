const TIMELINE: { era: string; text: string }[] = [
  {
    era: "~4000 BC",
    text: "Charred durian seeds discovered in Perak, Malaysia — among humanity's oldest cultivated fruits.",
  },
  {
    era: "9th century",
    text: "Bas-relief panels at Borobudur temple in central Java depict durian, hinting at deep cultural roots.",
  },
  {
    era: "15th century",
    text: "Venetian trader Niccolò de' Conti documents the fruit during his Indian Ocean travels.",
  },
  {
    era: "16th century",
    text: "Portuguese colonizers introduce durian to Ceylon (Sri Lanka); physician Garcia de Orta describes it in 1563.",
  },
  {
    era: "1741",
    text: "Rumphius's Herbarium Amboinense becomes the authoritative reference for the next century.",
  },
  {
    era: "Mid-1900s",
    text: "Durian transitions from village farming to commercial cultivation across Thailand, Malaysia, and Vietnam.",
  },
  {
    era: "Today",
    text: "A multibillion-dollar global commodity — China alone imports more than 1.5M metric tons each year.",
  },
];

const VARIETIES: { name: string; origin: string; note: string }[] = [
  {
    name: "Musang King",
    origin: "Malaysia",
    note: "Buttery, deep golden-yellow flesh with a hint of bitterness. Globally prized and commands premium prices.",
  },
  {
    name: "D24 (Sultan)",
    origin: "Malaysia",
    note: "Pale golden interior with an intense aroma and a distinctive crown-like spike formation.",
  },
  {
    name: "Monthong",
    origin: "Thailand",
    note: "Triangular spikes and mild, approachable flavors — an ideal introduction for newcomers.",
  },
  {
    name: "Black Thorn",
    origin: "Malaysia",
    note: "Creamy, slightly bitter flesh with a signature black tip on the husk and a loyal following.",
  },
  {
    name: "XO",
    origin: "Malaysia",
    note: "Wine-like, fermented sweetness from longer ripening on the tree before falling.",
  },
];

const STATS: { value: string; label: string }[] = [
  { value: "~6,000", label: "years of cultivation" },
  { value: "300+", label: "named varieties" },
  { value: "91%", label: "of global demand from China" },
  { value: "$6.99B", label: "imported by China in 2024" },
  { value: "8×", label: "Vietnam export growth, 2022–24" },
];

export default function Home() {
  return (
    <div className="flex min-h-full w-full flex-col bg-amber-50 text-stone-900">
      {/* HERO */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-amber-700 text-amber-50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_20%_20%,rgba(251,191,36,0.35),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.35),transparent_50%),radial-gradient(circle_at_50%_90%,rgba(217,119,6,0.4),transparent_55%)]"
        />
        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32 md:py-40">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-amber-200">
            A short history of durian
          </span>
          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            The <span className="text-amber-300">King of Fruits</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-amber-100/90 sm:text-xl">
            From rainforest treasure to global icon — the legendary history of
            durian, from Borneo&apos;s wild groves to dining tables worldwide.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
            <a
              href="#origin"
              className="rounded-full bg-amber-300 px-6 py-3 font-medium text-emerald-950 transition-colors hover:bg-amber-200"
            >
              Explore the story
            </a>
            <a
              href="#facts"
              className="rounded-full border border-amber-200/40 px-6 py-3 font-medium text-amber-100 transition-colors hover:bg-white/5"
            >
              Quick facts
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ORIGIN */}
        <section
          id="origin"
          aria-labelledby="origin-heading"
          className="border-b border-amber-100 bg-amber-50"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                01 · Origin
              </p>
              <h2
                id="origin-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
              >
                A rainforest treasure
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                The durian is native to the lush rainforests of Southeast Asia,
                with botanical evidence pointing to Borneo as its birthplace —
                more <em>Durio</em> species exist there than anywhere else on
                Earth. From Borneo it spread to Sumatra and the Malay Peninsula,
                where the Dayak and Orang Asli peoples first cultivated it from
                the wild forest.
              </p>
              <p>
                Archaeological findings push that history further back than most
                imagine: charred durian seeds discovered in Perak, Malaysia,
                have been carbon-dated to around 4000 BC, making the fruit one
                of humanity&apos;s oldest cultivated foods.
              </p>
            </div>
          </div>
        </section>

        {/* ETYMOLOGY */}
        <section
          id="etymology"
          aria-labelledby="etymology-heading"
          className="border-b border-emerald-100 bg-white"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                02 · Etymology
              </p>
              <h2
                id="etymology-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
              >
                The name behind the thorn
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                &ldquo;Durian&rdquo; is rooted in the Malay word{" "}
                <em>duri</em>, meaning &ldquo;thorn&rdquo;, joined with the
                suffix <em>-an</em>. The name captures the fruit&apos;s most
                striking feature — its formidable, spike-covered rind.
              </p>
              <p>
                The term traces all the way back to Proto-Austronesian{" "}
                <em>duʀi</em>, an ancient lineage that mirrors how central this
                fruit has been to Southeast Asian life. By the 16th century the
                word had crossed into Portuguese and English, carried home by
                merchants who could not quite believe what they had tasted.
              </p>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section
          id="timeline"
          aria-labelledby="timeline-heading"
          className="border-b border-emerald-100 bg-emerald-950 text-amber-50"
        >
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                03 · Timeline
              </p>
              <h2
                id="timeline-heading"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Encounters across centuries
              </h2>
              <p className="mt-4 text-lg text-amber-100/80">
                Six millennia of cultivation, exploration, and reinvention —
                condensed into seven moments.
              </p>
            </div>

            <ol className="mt-12 space-y-6 sm:space-y-0">
              {TIMELINE.map((item, i) => (
                <li
                  key={item.era}
                  className="relative grid gap-4 sm:grid-cols-[180px_1fr] sm:gap-8 sm:border-l sm:border-amber-300/30 sm:py-6 sm:pl-8"
                >
                  {i < TIMELINE.length && (
                    <span
                      aria-hidden
                      className="absolute -left-[7px] top-7 hidden h-3 w-3 rounded-full bg-amber-300 ring-4 ring-emerald-950 sm:block"
                    />
                  )}
                  <div className="font-mono text-sm font-medium tracking-wider text-amber-300 sm:pt-1 sm:text-base">
                    {item.era}
                  </div>
                  <p className="text-base leading-relaxed text-amber-50/90 sm:text-lg">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CULTURAL SIGNIFICANCE */}
        <section
          id="culture"
          aria-labelledby="culture-heading"
          className="border-b border-amber-100 bg-amber-50"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                04 · Culture
              </p>
              <h2
                id="culture-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
              >
                The king&apos;s throne
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                The durian earned its regal title — the &ldquo;King of
                Fruits&rdquo; — not by accident, but through centuries of
                reverence. It appears in 9th-century bas-relief panels at the
                Borobudur temple complex in central Java, testifying to its
                spiritual and social weight.
              </p>
              <p>
                In Malay and Indonesian folklore the saying{" "}
                <em>mendapat durian runtuh</em> — &ldquo;getting a fallen
                durian&rdquo; — is the local equivalent of an English windfall.
                Traditional medicine called on its flesh to cool fevers and
                soothe skin; ceremonies called on it as a token of prosperity,
                respect, and good fortune.
              </p>
            </div>
          </div>
        </section>

        {/* VARIETIES */}
        <section
          id="varieties"
          aria-labelledby="varieties-heading"
          className="border-b border-emerald-100 bg-white"
        >
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                05 · Varieties
              </p>
              <h2
                id="varieties-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
              >
                Notable cultivars
              </h2>
              <p className="mt-4 text-lg text-stone-600">
                Over 300 named varieties have been documented across Southeast
                Asia. A handful have become household names.
              </p>
            </div>

            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {VARIETIES.map((v) => (
                <li
                  key={v.name}
                  className="group flex flex-col rounded-2xl border border-emerald-100 bg-amber-50/60 p-6 transition-colors hover:border-amber-300 hover:bg-amber-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold text-emerald-950">
                      {v.name}
                    </h3>
                    <span className="rounded-full bg-emerald-900/5 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-emerald-800">
                      {v.origin}
                    </span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-stone-700">
                    {v.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* MODERN ERA */}
        <section
          aria-labelledby="modern-heading"
          className="border-b border-amber-100 bg-amber-50"
        >
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                06 · Modern era
              </p>
              <h2
                id="modern-heading"
                className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
              >
                From luxury to commodity
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-stone-700">
              <p>
                The durian has transformed from a regional treasure into a
                global economic phenomenon. Thailand cultivates more than
                186,000 hectares and ships over $4 billion worth of fruit each
                year; Vietnam&apos;s exports leapt nearly eightfold between 2022
                and 2024 to reach $3.3 billion.
              </p>
              <p>
                China is now the dominant importer — taking on roughly 91% of
                global demand and importing more than 1.5 million metric tons
                in 2024 alone. Modern groves combine automated irrigation,
                precision fertilization, and grafting to keep up with a level
                of demand the fruit&apos;s ancestors could not have imagined.
              </p>
            </div>
          </div>
        </section>

        {/* QUICK FACTS */}
        <section
          id="facts"
          aria-labelledby="facts-heading"
          className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-amber-50"
        >
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                Quick facts
              </p>
              <h2
                id="facts-heading"
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Durian by the numbers
              </h2>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-amber-300/20 bg-white/[0.04] p-5 backdrop-blur-sm"
                >
                  <dt className="text-xs font-medium uppercase tracking-wider text-amber-200/80">
                    {s.label}
                  </dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight text-amber-100 sm:text-4xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-14 max-w-3xl text-balance text-lg leading-relaxed text-amber-100/80 sm:text-xl">
              From ancient rainforests to modern dining tables, the durian&apos;s
              journey is a testament to how a single fruit can transcend
              geography, time, and culture — remaining true to its essence while
              quietly conquering the world.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-950 py-10 text-amber-100/70">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 text-sm sm:flex-row sm:items-center">
          <p>
            <span className="font-medium text-amber-100">Durian Overview</span>{" "}
            · A short history of the King of Fruits.
          </p>
          <p className="text-amber-100/50">
            Sources: Wikipedia, FAO, regional agriculture reports.
          </p>
        </div>
      </footer>
    </div>
  );
}
