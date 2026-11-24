import type { Metadata } from "next";
import { Portfolio } from "@/components/sections/Portfolio";

const description =
  "Cases da Alabarda: branding, social media, tráfego pago, sites e audiovisual para marcas de diferentes segmentos.";

export const metadata: Metadata = {
  title: "Portfólio",
  description,
  alternates: { canonical: "/portfolio" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: "Portfólio | Alabarda",
    description,
    url: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <Portfolio full />
    </>
  );
}
