import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";
import { privacy } from "@/data/legal";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: privacy.intro,
  alternates: { canonical: "/privacidade" },
  openGraph: {
    type: "website",
    title: "Política de Privacidade | Alabarda",
    description: privacy.intro,
    url: "/privacidade",
  },
};

export default function PrivacidadePage() {
  return <LegalDoc doc={privacy} />;
}
