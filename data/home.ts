import { site } from "@/data/site";

export const nav = {
  left: [
    { label: "Portfólio", href: "/portfolio" },
    { label: "Serviços", href: "/servicos" },
  ],
  right: [
    { label: "Equipe", href: "/equipe" },
    { label: "Contato", href: "/contato" },
  ],
  menuLabel: "Menu",
  closeLabel: "Fechar",
};

export const hero = {
  title: "Alabarda",
  lead: "Inovação e estratégia para marcas extraordinárias.",
  text: "Branding, social media, audiovisual, tráfego pago e sites sob uma estratégia só.",
  cta: { label: "Vamos conversar", href: site.whatsapp.href },
  scrollHint: "Role",
};

export const manifesto = {
  paragraphs: [
    "Marca genérica não se defende. Toda marca que chega aqui passa pela lâmina: o que é ruído cai, o que é essência fica e ganha fio.",
    "Da estratégia à execução, construímos marcas que dominam o mercado. Um ecossistema de criatividade e performance, a extensão da sua capacidade de influenciar e conquistar.",
  ],
};

export const teamSection = {
  eyebrow: "Quem compõe",
  title: "A equipe",
  profile: {
    cursor: "Ver",
    close: "Fechar",
    since: "Na Alabarda desde",
    bio: "Trajetória",
    skills: "Ferramentas e especialidades",
    previous: "Anterior",
    next: "Próximo",
  },
};

export type TileLogo = { src?: string; keepColors?: boolean };

export const portfolioSection = {
  titleInitial: "P",
  titleRest: "ortfólio",
  featured: [
    "roceiros-burguer",
    "envitta",
    "renault-diniz",
    "tratto-sottile",
    "golden-city",
    "persianas-lellis",
    "grande-lar",
    "kaapora",
    "maquiflex",
    "monte-urbano",
    "casa-de-carnes-sivaldo",
    "bem-vista",
  ],
  tileLogos: {
    "renault-diniz": {
      src: "/assets/portfolio/logos/renault-diniz-branco.png",
    },
    "roceiros-burguer": { keepColors: true },
    "casa-de-carnes-sivaldo": { keepColors: true },
  } as Record<string, TileLogo>,
  open: "Ver case",
  more: "Ver todos os cases",
  modal: {
    close: "Fechar",
    segment: "Segmento",
    city: "Praça",
    services: "Escopo Alabarda",
    gallery: "Peças do case",
  },
};

export const unique = {
  lead: "Sua marca é",
  tail: "única?",
  caption: "Então ela merece ser tratada assim.",
};

export type ServiceCard = {
  numeral: string;
  kicker: string;
  title: string;
  icon: "crown" | "heart" | "target" | "window" | "eye" | "compass";
  text: string;
  items: string[];
};

export const servicesSection = {
  title: "Serviços",
  hint: "Passe o mouse para ver o brilho. Clique para virar a carta.",
  hintTouch: "Toque para virar a carta.",
  flipLabel: "Saiba +",
  backLabel: "Voltar",
  cards: [
    {
      numeral: "I",
      kicker: "a marca",
      title: "Branding",
      icon: "crown",
      text: "Posicionamento, símbolo e regra de uso. A marca antes da campanha.",
      items: [
        "Diagnóstico e território de marca",
        "Naming, tagline e tom de voz",
        "Símbolo, tipografia e paleta",
        "Manual de marca",
      ],
    },
    {
      numeral: "II",
      kicker: "a voz",
      title: "Social Media",
      icon: "heart",
      text: "Calendário, roteiro e produção rodando juntos, todo mês.",
      items: [
        "Social media 360",
        "Calendário editorial",
        "Copy e roteiros",
        "Gestão de comunidade",
      ],
    },
    {
      numeral: "III",
      kicker: "o alcance",
      title: "Tráfego Pago",
      icon: "target",
      text: "Verba no lugar certo, com relatório que explica o porquê.",
      items: [
        "Campanhas Meta Ads",
        "Campanhas Google Ads",
        "Funil e remarketing",
        "Relatório mensal",
      ],
    },
    {
      numeral: "IV",
      kicker: "o território",
      title: "Sites",
      icon: "window",
      text: "O ativo digital que é seu: rápido, encontrável e feito para vender.",
      items: [
        "Sites institucionais",
        "Landing pages",
        "E-commerce",
        "Automações e CRM",
      ],
    },
    {
      numeral: "V",
      kicker: "o olhar",
      title: "Audiovisual",
      icon: "eye",
      text: "Captação, direção e edição em casa. Material autoral da sua marca.",
      items: [
        "Fotografia de produto e equipe",
        "Vídeo e filmmaker",
        "Edição e motion",
        "Design gráfico e impressos",
      ],
    },
    {
      numeral: "VI",
      kicker: "o mapa",
      title: "Estratégia",
      icon: "compass",
      text: "Diagnóstico, metas e leitura de dados. Cada ciclo alimenta o próximo.",
      items: [
        "Planejamento de marketing",
        "SEO e analytics",
        "Assessoria de imprensa",
        "Consultoria recorrente",
      ],
    },
  ] satisfies ServiceCard[],
};

export const marquee = {
  primary: [
    "Branding",
    "Social Media",
    "Tráfego Pago",
    "Sites",
    "Audiovisual",
    "Estratégia",
  ],
  secondary: [
    "Marketing criativo",
    "Seja única",
    "Da estratégia à execução",
    "Empunhe sua marca",
  ],
};

export const noTwo = {
  lines: ["Nenhuma carta é igual.", "Nenhuma marca também."],
  cta: { label: "Quero um orçamento", href: site.whatsapp.href },
};

export const instagram = {
  titleInitial: "I",
  titleRest: "nstagram",
  handle: site.instagram.handle,
  href: site.instagram.href,
  bio: "Marketing criativo. Branding, social media, tráfego e audiovisual para marcas que não aceitam ser genéricas.",
  stats: [
    { value: "+50", label: "cases" },
    { value: "11", label: "no time" },
    { value: "360º", label: "marketing" },
  ],
  liveStats: { followers: "seguidores", posts: "publicações" },
  follow: "Seguir",
  ring: "Agência Alabarda · Marketing criativo · ",
};

export const contactPage = {
  eyebrow: "Contato",
  lead: "Vamos",
  accent: "conversar?",
  text: "Conte o que sua marca precisa. Respondemos em até um dia útil, de segunda a sexta, das 9h às 18h.",
  cta: { label: "Chamar no WhatsApp", href: site.whatsapp.href },
  address: `${site.address.street}, ${site.address.area}`,
};

export const contactStrip = [
  { label: "WhatsApp", value: site.whatsapp.display, href: site.whatsapp.href },
  { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  {
    label: "Instagram",
    value: site.instagram.handle,
    href: site.instagram.href,
  },
];

export const faq = {
  titleInitial: "P",
  titleRest: "erguntas",
  asideLead: "Ainda com",
  asideAccent: "dúvida?",
  asideText: "Chama no WhatsApp. Respondemos em até um dia útil.",
  asideCta: { label: "Falar com a gente", href: site.whatsapp.href },
  items: [
    {
      q: "Como funciona o orçamento?",
      a: "Você conta o que a marca precisa, a gente lê o cenário e volta com uma proposta de escopo, prazo e investimento. A primeira conversa não tem custo.",
    },
    {
      q: "Vocês trabalham por projeto ou por mês?",
      a: "Pelos dois. Projetos de escopo fechado resolvem marcos decisivos, como uma identidade nova ou um site. O marketing recorrente sustenta a marca com todas as frentes integradas, mês a mês.",
    },
    {
      q: "Quanto tempo leva um projeto?",
      a: "Depende do escopo. Uma landing page anda em semanas, uma identidade completa leva mais. O prazo sai fechado na proposta, antes de começar.",
    },
    {
      q: "Preciso contratar todos os serviços?",
      a: "Não. Dá para contratar uma frente só. Mas é quando branding, conteúdo, mídia e site conversam que a marca anda de verdade.",
    },
    {
      q: "Como acompanho os resultados?",
      a: "Com relatório mensal que explica o porquê, não só o quanto, e com um atendimento próximo que você consegue chamar pelo nome.",
    },
    {
      q: "Qual é o horário de atendimento?",
      a: "Segunda a sexta, das 9h às 18h. Mensagens fora desse horário são respondidas no dia útil seguinte.",
    },
  ],
};

export const finalCta = {
  top: "Seja nossa",
  script: "próxima",
  bottom: "marca.",
  text: "Conte o que sua marca precisa. A gente volta com uma primeira leitura do seu cenário.",
  cta: { label: "Vamos conversar", href: site.whatsapp.href },
};

export const footer = {
  columns: [
    {
      title: "Navegação",
      links: [
        { label: "Início", href: "/" },
        { label: "Portfólio", href: "/portfolio" },
        { label: "Serviços", href: "/servicos" },
        { label: "Equipe", href: "/equipe" },
        { label: "Contato", href: "/contato" },
      ],
    },
    {
      title: "Contato",
      links: [
        { label: site.whatsapp.display, href: site.whatsapp.href },
        { label: site.email, href: `mailto:${site.email}` },
        { label: `${site.address.street}, ${site.address.area}`, href: "" },
      ],
    },
    {
      title: "Redes",
      links: [{ label: "Instagram", href: site.instagram.href }],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacidade", href: "/privacidade" },
        { label: "Termos de uso", href: "/termos" },
        {
          label: "Portfólio em PDF",
          href: "/assets/portfolio/deck/portfolio-alabarda.pdf",
        },
      ],
    },
  ],
  rights: "Alabarda Marketing Criativo. Todos os direitos reservados.",
};

export const floating = {
  whatsapp: { label: "Falar no WhatsApp", href: site.whatsapp.href },
  top: "Voltar ao topo",
};
