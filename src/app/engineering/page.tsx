import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Engineering view",
  // Same content as "/", re-ordered: point search engines at the main page.
  alternates: { canonical: "/" },
};

export default function EngineeringHome() {
  return <HomePage lens="engineering" />;
}
