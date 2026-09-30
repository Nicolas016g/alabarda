import type { Metadata } from "next";
import { TeamGrid } from "@/components/sections/TeamGrid";

const description =
  "Conheça o time da Alabarda: estratégia, criação, mídia e audiovisual trabalhando juntos pela sua marca.";

export const metadata: Metadata = {
  title: "Equipe",
  description,
  alternates: { canonical: "/equipe" },
  openGraph: {
    type: "website",
    title: "Equipe | Alabarda",
    description,
    url: "/equipe",
  },
};

export default function EquipePage() {
  return (
    <>
      <TeamGrid />
    </>
  );
}
