import type { ComponentType } from "react";
import { Hero } from "@/components/home/hero";
import {
  About,
  Contact,
  Credentials,
  Education,
  Experience,
  Leadership,
  Projects,
  Skills,
} from "@/components/home/sections";
import { SiteHeader } from "@/components/site-header";
import { contact, now, site } from "@/content/site";
import { SECTION_ORDER, type Lens, type SectionId } from "@/lib/lens";

const SECTIONS: Record<SectionId, ComponentType<{ lens: Lens; index: number }>> = {
  about: About,
  experience: Experience,
  projects: Projects,
  education: Education,
  skills: Skills,
  leadership: Leadership,
  certifications: Credentials,
  contact: Contact,
};

/** The home page, ordered and emphasized for one lens. Rendered at /, /finance and /engineering. */
export function HomePage({ lens }: { lens: Lens }) {
  return (
    <>
      <SiteHeader lens={lens} />
      <main id="main">
        <Hero lens={lens} />
        {SECTION_ORDER[lens].map((id, i) => {
          const Section = SECTIONS[id];
          return <Section key={id} lens={lens} index={i + 1} />;
        })}
      </main>
      <PersonJsonLd />
    </>
  );
}

/** Structured data so search engines can show a profile card. */
function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${contact.email}`,
    jobTitle: now.role,
    worksFor: { "@type": "Organization", name: now.company },
    affiliation: { "@type": "CollegeOrUniversity", name: site.school },
    sameAs: [contact.linkedin, contact.github],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
