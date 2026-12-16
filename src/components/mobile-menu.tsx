"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";

type Item = { href: string; label: string };
type LensItem = Item & { active: boolean };

/** Section menu for screens narrower than the full nav bar. */
export function MobileMenu({ items, lenses }: { items: Item[]; lenses?: LensItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={ref} className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-9 items-center justify-center rounded-full border border-rule text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
      >
        {open ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <div
          id="mobile-menu"
          className="absolute right-0 top-12 w-64 rounded-2xl border border-rule bg-card p-2 shadow-xl shadow-black/5"
        >
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2 text-sm text-ink-2 hover:bg-paper-2 hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {lenses && (
            <div className="mt-2 border-t border-rule px-3 pb-1 pt-3">
              <p className="eyebrow">View as</p>
              <ul className="mt-2 flex gap-1.5">
                {lenses.map((lens) => (
                  <li key={lens.href}>
                    <Link
                      href={lens.href}
                      onClick={close}
                      aria-current={lens.active ? "page" : undefined}
                      className={`block rounded-full px-3 py-1 text-xs font-medium ${
                        lens.active ? "bg-ink text-paper" : "border border-rule text-muted hover:text-ink"
                      }`}
                    >
                      {lens.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
