import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { Faq } from "@/components/sections/Faq";

const description =
  "Fale com a Alabarda pelo WhatsApp, e-mail ou Instagram. Respondemos em até um dia útil.";

export const metadata: Metadata = {
  title: "Contato",
  description,
  alternates: { canonical: "/contato" },
  openGraph: {
    type: "website",
    title: "Contato | Alabarda",
    description,
    url: "/contato",
  },
};

export default function ContatoPage() {
  return (
    <>
      <ContactHero />
      <ContactStrip />
      <Faq />
    </>
  );
}
