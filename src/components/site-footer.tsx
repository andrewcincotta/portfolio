import { cacheLife } from "next/cache";
import { contact, site } from "@/content/site";

/** The current year, cached so the page stays prerendered (Cache Components). */
async function currentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {year} {site.name}
        </p>
        <ul className="flex gap-5">
          <li>
            <a className="link-underline hover:text-ink" href={`mailto:${contact.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link-underline hover:text-ink" href={contact.linkedin} rel="me noopener" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link-underline hover:text-ink" href={contact.github} rel="me noopener" target="_blank">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
