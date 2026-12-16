import type { ReactNode } from "react";
import { SECTION_TITLE, type SectionId } from "@/lib/lens";

/** Editorial two-column section: numbered label and title on the left, content on the right. */
export function Section({
  id,
  index,
  intro,
  children,
}: {
  id: SectionId;
  index: number;
  intro?: ReactNode;
  children: ReactNode;
}) {
  const title = SECTION_TITLE[id];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <header className="md:col-span-4 md:self-start lg:col-span-3 md:sticky md:top-28">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">{String(index).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-rule-strong" />
          </p>
          <h2 id={`${id}-title`} className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink md:text-4xl">
            {title}
          </h2>
          {intro && <div className="mt-4 text-sm leading-relaxed text-muted">{intro}</div>}
        </header>
        <div className="reveal md:col-span-8 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}
