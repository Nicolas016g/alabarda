import type { SocialLink } from "@/types";

const whatsappNumber = "5516997082808"; // (16) 99708-2808 em formato internacional
const whatsappMessage = encodeURIComponent(
  "Olá! Vim pelo site e gostaria de um orçamento."
);

export const site = {
  name: "Alabarda",
  url: "https://alabarda.com.br",
  tagline: "Inovação e Estratégia para Marcas Extraordinárias",
  description:
    "Agência estratégica que transforma inovação e criatividade em soluções práticas: a extensão da sua capacidade de influenciar e conquistar o mercado.",
  whatsapp: {
    display: "(16) 99708-2808",
    number: whatsappNumber, // usado pelo formulário de /contato pra montar a mensagem
    href: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
  },
  email: "contato@alabarda.com.br",
  address: {
    street: "Rua Voluntários da Pátria, 1718B",
    area: "Centro",
  },
  // Cidade e estado só aparecem na política de privacidade e nos termos, onde a
  // comarca do foro é exigida. As páginas institucionais não citam a cidade.
  jurisdiction: {
    city: "Araraquara",
    state: "SP",
  },
  instagram: {
    handle: "@alabardamkt",
    href: "https://www.instagram.com/alabardamkt/",
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/alabardamkt/",
      icon: "instagram",
    },
    { label: "Facebook", href: "", icon: "facebook" },
    { label: "LinkedIn", href: "", icon: "linkedin" },
    { label: "Behance", href: "", icon: "behance" },
  ] satisfies SocialLink[],
} as const;

export const activeSocials = site.socials.filter((s) => s.href !== "");
