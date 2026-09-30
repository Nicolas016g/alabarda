import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";
import { terms } from "@/data/legal";

export const metadata: Metadata = {
  title: "Termos e Condições",
  description: terms.intro,
  alternates: { canonical: "/termos" },
  openGraph: {
    type: "website",
    title: "Termos e Condições | Alabarda",
    description: terms.intro,
    url: "/termos",
  },
};

export default function TermosPage() {
  return <LegalDoc doc={terms} />;
}
