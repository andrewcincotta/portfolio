import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { RichText } from "@/components/rich-text";
import { Section } from "@/components/section";
import { activities, credentials } from "@/content/activities";
import { courseGroups, education } from "@/content/education";
import { experience, type Bullet } from "@/content/experience";
import { projectsFor } from "@/content/projects";
import { about, contact, lookingFor } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { relevance, sortForLens, type Lens, type Relevance, type Track } from "@/lib/lens";
import { RESUME_HREF, hasResume } from "@/lib/resume";

type SectionProps = { lens: Lens; index: number };

const TRACK_LABEL: Record<Track, string> = { finance: "Finance", engineering: "Engineering" };

/* ------------------------------------------------------------------ About */

export function About({ index }: SectionProps) {
  const [lede, ...paragraphs] = about;
  return (
    <Section id="about" index={index}>
      <p className="max-w-3xl font-serif text-2xl leading-snug text-ink md:text-[1.75rem]">
        <RichText text={lede} />
      </p>
      <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-ink-2">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      <div className="mt-10 max-w-3xl rounded-2xl border border-rule bg-card p-6">
        <p className="eyebrow">Looking for</p>
        <p className="mt-2 leading-relaxed text-ink">{lookingFor}</p>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- Experience */

const bulletTone: Record<Relevance, { marker: string; text: string }> = {
  neutral: { marker: "bg-rule-strong", text: "text-ink-2" },
  match: { marker: "bg-accent", text: "text-ink" },
  other: { marker: "border border-rule-strong bg-transparent", text: "text-muted" },
};

function BulletItem({ bullet, lens }: { bullet: Bullet; lens: Lens }) {
  const tone = bulletTone[relevance(bullet.tracks, lens)];
  return (
    <li className={`flex gap-3 leading-relaxed ${tone.text}`}>
      <span aria-hidden="true" className={`mt-[0.6rem] size-1.5 shrink-0 rounded-[2px] ${tone.marker}`} />
      <span>
        <RichText text={bullet.text} />
      </span>
    </li>
  );
}

export function Experience({ lens, index }: SectionProps) {
  return (
    <Section
      id="experience"
      index={index}
      intro={lens === "all" ? undefined : `Points most relevant to ${lens} roles are highlighted.`}
    >
      <ol className="space-y-14">
        {experience.map((employer) => (
          <li key={employer.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-serif text-2xl text-ink md:text-[1.7rem]">{employer.company}</h3>
              <p className="font-mono text-sm tabular-nums text-muted">{employer.period}</p>
            </div>
            <ol className="mt-6 space-y-9 border-l border-rule pl-6">
              {employer.roles.map((role) => (
                <li key={role.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[28.5px] top-[0.45rem] size-2 rounded-full bg-accent ring-4 ring-paper"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="font-medium text-ink">{role.title}</h4>
                    <p className="font-mono text-xs tabular-nums text-muted">
                      {role.period} · {role.location}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {role.bullets.map((bullet) => (
                      <BulletItem key={bullet.text.slice(0, 32)} bullet={bullet} lens={lens} />
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            {employer.tools && (
              <ul className="mt-6 flex flex-wrap gap-2 pl-6" aria-label={`Tools used at ${employer.company}`}>
                {employer.tools.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* --------------------------------------------------------------- Projects */

export function Projects({ lens, index }: SectionProps) {
  const items = projectsFor(lens);
  return (
    <Section
      id="projects"
      index={index}
      intro="Software I build and maintain on my own time. Each has a write-up."
    >
      <ol className="space-y-5">
        {items.map((project, i) => (
          <li
            key={project.slug}
            className="group relative rounded-2xl border border-rule bg-card p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-rule-strong md:p-7"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {project.period}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ink md:text-[1.7rem]">
                  <Link href={`/projects/${project.slug}`} prefetch={true} className="after:absolute after:inset-0 after:rounded-2xl">
                    {project.title}
                  </Link>
                </h3>
              </div>
              <ArrowUpRightIcon className="mt-1 size-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">{project.summary}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2" aria-label="Stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-xs tabular-nums text-muted">
                {project.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}
              </p>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
              Read the write-up <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* -------------------------------------------------------------- Education */

const groupTone: Record<Relevance, { title: string; text: string }> = {
  neutral: { title: "text-muted", text: "text-ink-2" },
  match: { title: "text-accent", text: "text-ink" },
  other: { title: "text-muted", text: "text-muted" },
};

export function Education({ lens, index }: SectionProps) {
  const groups = sortForLens(courseGroups, lens);
  return (
    <Section id="education" index={index}>
      <div className="rounded-2xl border border-rule bg-card p-6 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl text-ink md:text-[1.7rem]">{education.school}</h3>
            <p className="mt-1 text-ink-2">{education.degree}</p>
            <p className="text-sm text-muted">{education.college}</p>
          </div>
          <div className="text-left font-mono text-sm tabular-nums text-muted sm:text-right">
            <p>{education.graduation}</p>
            <p>{education.location}</p>
          </div>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {education.honors.map((honor) => (
            <li key={honor} className="chip">
              <span className="text-accent" aria-hidden="true">
                ★
              </span>
              {honor}
            </li>
          ))}
          {education.gpa && <li className="chip">GPA {education.gpa}</li>}
        </ul>
      </div>

      <h3 className="eyebrow mt-12">Relevant coursework</h3>
      <div className="mt-5 grid gap-8 md:grid-cols-3">
        {groups.map((group) => {
          const tone = groupTone[relevance(group.tracks, lens)];
          return (
            <div key={group.title}>
              <h4 className={`font-mono text-xs uppercase tracking-[0.14em] ${tone.title}`}>{group.title}</h4>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {group.courses.map((course) => (
                  <li key={course.name} className={`flex items-baseline justify-between gap-3 py-2.5 text-sm ${tone.text}`}>
                    <span>{course.name}</span>
                    {course.code && (
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">{course.code}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------- Skills */

const chipTone: Record<Relevance, string> = {
  neutral: "",
  match: "border-accent/50 text-ink",
  other: "text-muted",
};

export function Skills({ lens, index }: SectionProps) {
  const groups = sortForLens(skillGroups, lens);
  return (
    <Section id="skills" index={index}>
      <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
        {groups.map((group) => {
          const rel = relevance(group.tracks, lens);
          return (
            <div key={group.title}>
              <h3 className={`font-mono text-xs uppercase tracking-[0.14em] ${groupTone[rel].title}`}>{group.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className={`chip ${chipTone[rel]}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- Leadership */

export function Leadership({ lens, index }: SectionProps) {
  const items = sortForLens(activities, lens);
  return (
    <Section id="leadership" index={index}>
      <ul className="divide-y divide-rule border-y border-rule">
        {items.map((activity) => {
          const rel = relevance(activity.tracks, lens);
          return (
            <li key={activity.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-4">
              <div>
                <p className={`font-medium ${rel === "other" ? "text-muted" : "text-ink"}`}>{activity.name}</p>
                {(activity.role || activity.period) && (
                  <p className="text-sm text-ink-2">{[activity.role, activity.period].filter(Boolean).join(" · ")}</p>
                )}
                {activity.description && <p className="text-sm text-muted">{activity.description}</p>}
              </div>
              <ul className="flex gap-1.5" aria-label="Relevant to">
                {activity.tracks.map((track) => (
                  <li key={track} className={`chip text-[11px] ${track === lens ? "border-accent/50 text-accent" : ""}`}>
                    {TRACK_LABEL[track]}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/* --------------------------------------------------- Certifications & honors */

export function Credentials({ lens, index }: SectionProps) {
  const items = sortForLens(credentials, lens);
  return (
    <Section id="certifications" index={index}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.name} className="rounded-2xl border border-rule bg-card p-6">
            <p className="eyebrow">{item.kind}</p>
            <p className="mt-2 font-serif text-xl text-ink">{item.name}</p>
            <p className="mt-1 text-sm text-muted">{[item.issuer, item.date].filter(Boolean).join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- Contact */

export function Contact({ index }: SectionProps) {
  const cards = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: MailIcon, external: false },
    { label: "LinkedIn", value: "in/andrewcincotta", href: contact.linkedin, icon: LinkedInIcon, external: true },
    { label: "GitHub", value: "andrewcincotta", href: contact.github, icon: GitHubIcon, external: true },
    ...(hasResume()
      ? [{ label: "Resume", value: "Download PDF", href: RESUME_HREF, icon: DownloadIcon, external: false }]
      : []),
  ];
  return (
    <Section id="contact" index={index}>
      <p className="font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">Let&rsquo;s talk.</p>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">
        Email is the fastest way to reach me. I&rsquo;m recruiting for full-time roles starting summer 2027.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {cards.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "me noopener" } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-rule bg-card p-5 transition-colors hover:border-rule-strong"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="eyebrow block">{label}</span>
                <span className="block truncate text-ink">{value}</span>
              </span>
              <ArrowUpRightIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
