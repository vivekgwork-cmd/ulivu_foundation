import partners from "../content/partners.json";
import { Eyebrow, MaskedWords, Reveal } from "./ui/Reveal.jsx";

function Row({ items, reverse }) {
  const loop = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex w-max gap-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {loop.map((name, i) => (
          <span
            key={i}
            className="font-display whitespace-nowrap rounded-full border border-forest-900/10 bg-white px-7 py-4 text-lg font-light text-forest-900 shadow-[0_10px_30px_-18px_rgba(20,43,20,0.4)] sm:text-xl"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  const list = partners.partners;
  const half = Math.ceil(list.length / 2);
  return (
    <section id="partners" className="relative overflow-hidden bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Eyebrow tone="dark">{partners.eyebrow}</Eyebrow>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="font-display text-balance text-4xl font-light leading-[1.08] text-forest-950 sm:text-6xl">
            <MaskedWords text={partners.title} />
          </h2>
          <Reveal as="p" className="max-w-md text-base leading-relaxed text-forest-800/70 lg:justify-self-end">
            {partners.intro}
          </Reveal>
        </div>
      </div>
      <div className="mt-16 space-y-4">
        <Row items={list.slice(0, half)} />
        <Row items={list.slice(half)} reverse />
      </div>
    </section>
  );
}
