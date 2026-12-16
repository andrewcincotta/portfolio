import Link from "next/link";
import { LENSES, LENS_LABEL, lensHref, type Lens } from "@/lib/lens";

/** Segmented control linking to /, /finance and /engineering. */
export function LensSwitch({
  lens,
  size = "md",
  className = "",
}: {
  lens: Lens;
  size?: "sm" | "md";
  className?: string;
}) {
  const pad = size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm";
  return (
    <nav aria-label="View this site as" className={className}>
      <ul className="inline-flex items-center gap-0.5 rounded-full border border-rule bg-card p-0.5">
        {LENSES.map((l) => {
          const active = l === lens;
          return (
            <li key={l}>
              <Link
                href={lensHref(l)}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full font-medium transition-colors ${pad} ${
                  active ? "bg-ink text-paper" : "text-muted hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {LENS_LABEL[l]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
