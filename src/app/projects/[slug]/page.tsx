import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { getProject, projects } from "@/content/projects";

// Every project page must be fully static; the build fails if one isn't.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

/**
 * The header and back link are shared by every project (the App Shell); the
 * project itself reads the URL param inside Suspense, as Partial Prefetching expects.
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-4xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
        <Link href="/#projects" className="eyebrow inline-flex items-center gap-2 hover:text-ink">
          <ArrowLeftIcon className="size-3.5" />
          All projects
        </Link>
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectBody params={params} />
        </Suspense>
      </main>
    </>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden="true" className="mt-10 animate-pulse space-y-5">
      <div className="h-3 w-28 rounded bg-paper-2" />
      <div className="h-14 w-3/4 rounded bg-paper-2" />
      <div className="h-5 w-full rounded bg-paper-2" />
      <div className="h-5 w-2/3 rounded bg-paper-2" />
    </div>
  );
}

async function ProjectBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];

  return (
    <>
      <header className="mt-10">
        <p className="eyebrow">Project · {project.period}</p>
        <h1 className="mt-3 font-serif text-[clamp(2.5rem,7vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.02em] text-ink">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-ink-2">{project.summary}</p>
      </header>

      <dl className="mt-10 grid gap-6 border-y border-rule py-6 sm:grid-cols-3">
        <div>
          <dt className="eyebrow">Role</dt>
          <dd className="mt-1.5 text-ink">{project.role}</dd>
        </div>
        <div>
          <dt className="eyebrow">Stack</dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{project.stack.join(" · ")}</dd>
        </div>
        <div>
          <dt className="eyebrow">By the numbers</dt>
          <dd className="mt-1.5 flex gap-6">
            {project.stats.map((stat) => (
              <span key={stat.label}>
                <span className="block font-mono text-2xl tabular-nums text-accent">{stat.value}</span>
                <span className="text-xs text-muted">{stat.label}</span>
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <section aria-labelledby="overview" className="mt-14">
        <h2 id="overview" className="font-serif text-3xl tracking-tight text-ink">
          Overview
        </h2>
        <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-2">
          {project.overview.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="built" className="mt-14">
        <h2 id="built" className="font-serif text-3xl tracking-tight text-ink">
          What I built
        </h2>
        <ol className="mt-6 space-y-4">
          {project.parts.map((part, i) => (
            <li key={part.title} className="rounded-2xl border border-rule bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-xl text-ink">
                  <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {part.title}
                </h3>
                <p className="font-mono text-xs text-muted">{part.stack}</p>
              </div>
              <p className="mt-3 leading-relaxed text-ink-2">{part.body}</p>
              {part.href && (
                <a
                  href={part.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                >
                  <GitHubIcon className="size-3.5" />
                  View on GitHub
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="shows" className="mt-14">
        <h2 id="shows" className="font-serif text-3xl tracking-tight text-ink">
          What it shows
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 leading-relaxed text-ink-2">
              <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-[2px] bg-accent" />
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      {project.related && (
        <aside className="mt-14 rounded-2xl border border-dashed border-rule-strong p-6">
          <p className="eyebrow">Related</p>
          <p className="mt-2 font-serif text-xl text-ink">{project.related.title}</p>
          <p className="mt-1 leading-relaxed text-ink-2">{project.related.body}</p>
          {project.related.href && (
            <a
              href={project.related.href}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              View on GitHub <ArrowUpRightIcon className="size-3.5" />
            </a>
          )}
        </aside>
      )}

      <section aria-labelledby="links" className="mt-14">
        <h2 id="links" className="font-serif text-3xl tracking-tight text-ink">
          Code
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-4 py-2 text-sm text-ink transition-colors hover:bg-paper-2"
              >
                <GitHubIcon className="size-4" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="mt-20 border-t border-rule pt-8">
          <p className="eyebrow">Next project</p>
          <Link
            href={`/projects/${next.slug}`}
            prefetch={true}
            className="group mt-2 inline-flex items-center gap-3 font-serif text-3xl tracking-tight text-ink"
          >
            {next.title}
            <ArrowRightIcon className="size-6 text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      )}
    </>
  );
}
