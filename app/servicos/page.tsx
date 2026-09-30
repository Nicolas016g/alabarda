import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { Models } from "@/components/sections/Models";
import { Marquee } from "@/components/sections/Marquee";
import { NoTwo } from "@/components/sections/NoTwo";

const description =
  "Branding, social media, tráfego pago, sites, audiovisual e estratégia sob uma direção só.";

export const metadata: Metadata = {
  title: "Serviços",
  description,
  alternates: { canonical: "/servicos" },
  openGraph: {
    type: "website",
    title: "Serviços | Alabarda",
    description,
    url: "/servicos",
  },
};

export default function ServicosPage() {
  return (
    <>
      <Services />
      <Models />
      <Marquee />
      <NoTwo spill={false} />
    </>
  );
}
