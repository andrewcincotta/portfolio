import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 py-28 text-center md:py-36">
        <p className="eyebrow">
          <span className="text-down">▼</span> 404
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-ink md:text-6xl">Off the chart.</h1>
        <p className="mt-4 text-lg text-ink-2">There&rsquo;s no page at this address.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
        >
          <ArrowLeftIcon className="size-4" />
          Back to the home page
        </Link>
      </main>
    </>
  );
}
