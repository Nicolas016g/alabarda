export type TeamMember = {
  name: string;
  role: string;
  slug: string;
  since?: number;
  bio?: string[];
  skills?: string[];
};

export const teamImage = (slug: string) => `/assets/equipe/${slug}.webp`;

export const team: TeamMember[] = [
  { name: "Heitor Muniz", role: "Fundador e Direção de Arte", slug: "heitor" },
  { name: "Leonardo Lopes", role: "Representante Comercial", slug: "lopes" },
  { name: "Victor Denois", role: "Analista de Marketing", slug: "victor" },
  { name: "Pâmela Lopes", role: "Tráfego Pago", slug: "pamela" },
  { name: "Luiza Haddad", role: "Redes Sociais", slug: "luiza" },
  { name: "Cinthia Vieira", role: "Redação", slug: "cinthia" },
  { name: "Ágatha Paiva", role: "Redação", slug: "agatha" },
  { name: "Paolla Antunes", role: "Atendimento e Eventos", slug: "paolla" },
  { name: "Isis Donegá", role: "Design", slug: "isis" },
  { name: "Letícia Murillo", role: "Design e Motion Design", slug: "leticia" },
  { name: "Nicolas Garcia", role: "Estagiário de Web", slug: "nicolas" },
];
