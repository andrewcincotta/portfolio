import Image from "next/image";
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { LensSwitch } from "@/components/lens-switch";
import { contact, hero, now, portrait, site, ticker } from "@/content/site";
import { sortForLens, type Lens } from "@/lib/lens";
import { RESUME_HREF, hasResume } from "@/lib/resume";

export function Hero({ lens }: { lens: Lens }) {
  const copy = hero[lens];
  const [first, ...rest] = site.name.split(" ");

  return (
    <section aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow">
            {site.school} · Class of {site.classOf}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-5 sm:gap-x-10">
            <h1
              id="hero-title"
              className="font-serif text-[clamp(3.25rem,10vw,6.75rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink"
            >
              {first}
              <br />
              {rest.join(" ")}
            </h1>
            <Image
              src={portrait.src}
              alt={portrait.alt}
              placeholder="blur"
              loading="eager"
              sizes="(min-width: 1024px) 176px, (min-width: 640px) 144px, 88px"
              className="size-22 shrink-0 rounded-2xl border border-rule bg-paper-2 object-cover sm:size-36 lg:size-44"
            />
          </div>
          <p className="mt-6 font-serif text-2xl italic text-ink-2 md:text-3xl">{copy.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{copy.intro}</p>

          <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-rule bg-card px-3.5 py-1.5 text-sm text-ink-2">
            <span className="pulse-dot relative inline-block size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {site.availability}
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
              >
                <MailIcon className="size-4" />
                Email me
              </a>
            </li>
            {hasResume() && (
              <li>
                <a
                  href={RESUME_HREF}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
                >
                  <DownloadIcon className="size-4" />
                  Resume (PDF)
                </a>
              </li>
            )}
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="me noopener"
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="me noopener"
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper-2"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="eyebrow">View as</span>
            <LensSwitch lens={lens} />
            <span className="text-sm text-muted">Re-orders this page for finance or engineering roles.</span>
          </div>
        </div>

        <aside className="lg:col-span-4 lg:pt-10" aria-label="What I'm doing now">
          <NowPanel openTo={copy.openTo} />
        </aside>
      </div>
      <Ticker lens={lens} />
    </section>
  );
}

function NowPanel({ openTo }: { openTo: string }) {
  const rows: [string, string][] = [
    ["Building", now.building],
    ["Studying", now.studying],
    ["Seeking", now.seeking],
    ["Open to", openTo],
  ];
  return (
    <div className="rounded-2xl border border-rule bg-card p-6">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Now</p>
        <ArrowUpRightIcon className="size-4 text-accent" />
      </div>
      <p className="mt-4 font-serif text-2xl leading-snug text-ink">{now.company}</p>
      <p className="mt-1 text-sm text-ink-2">{now.role}</p>
      <p className="text-sm text-muted">{now.detail}</p>
      <dl className="mt-6 divide-y divide-rule border-t border-rule text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="eyebrow shrink-0">{label}</dt>
            <dd className="text-right text-ink-2">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Ticker({ lens }: { lens: Lens }) {
  const items = sortForLens(ticker, lens);
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-ink-2"
        >
          <span className="text-accent">▲</span>
          {item.label}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker overflow-hidden border-y border-rule bg-paper-2/60 py-3" aria-hidden="true">
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  );
}
