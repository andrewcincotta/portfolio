"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Flips data-theme on <html> and remembers the choice. The inline script in
 * layout.tsx applies the saved (or system) theme before first paint; CSS picks
 * which icon to show, so server and client markup always match.
 */
export function ThemeToggle() {
  // Follow OS changes until the visitor picks a theme themselves.
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // Storage unavailable: keep following the OS.
      }
      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable: the choice lasts for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="inline-flex size-9 items-center justify-center rounded-full border border-rule text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
    >
      <MoonIcon className="theme-icon-moon size-4" />
      <SunIcon className="theme-icon-sun size-4" />
    </button>
  );
}
