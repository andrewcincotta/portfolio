import Link from "next/link";
import { LensSwitch } from "@/components/lens-switch";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";
import {
  LENSES,
  LENS_LABEL,
  SECTION_NAV_LABEL,
  SECTION_ORDER,
  lensHref,
  type Lens,
} from "@/lib/lens";

/**
 * On a home page pass the active lens: nav links follow that lens's section order
 * and point at sections on the same page. Without a lens (project pages, 404),
 * links go back to the home page.
 */
export function SiteHeader({ lens }: { lens?: Lens }) {
  const base = lens ? lensHref(lens) : "/";
  const anchor = (id: string) => (lens ? `#${id}` : `/#${id}`);
  const items = SECTION_ORDER[lens ?? "all"].flatMap((id) => {
    const label = SECTION_NAV_LABEL[id];
    return label ? [{ href: anchor(id), label }] : [];
  });
  const lensItems = lens
    ? LENSES.map((l) => ({ href: lensHref(l), label: LENS_LABEL[l], active: l === lens }))
    : undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 md:px-8">
        <Link
          href={base}
          className="font-serif text-2xl font-semibold tracking-tight text-ink"
          aria-label={`${site.name}, home`}
        >
          {site.initials}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-sm">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-ink-2 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {lens && <LensSwitch lens={lens} size="sm" className="hidden md:block" />}
          <ThemeToggle />
          <MobileMenu items={items} lenses={lensItems} />
        </div>
      </div>
    </header>
  );
}
