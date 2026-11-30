export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type CaseBlock = {
  title: string;
  text: string;
};

export type Case = {
  slug: string;
  name: string;
  logo?: string;
  logoOriginal?: boolean;
  segment: string;
  city?: string;
  services?: string[];
  descriptor?: string;
  summary?: string;
  intro?: string;
  blocks?: CaseBlock[];
  cover?: CaseImage;
  gallery?: CaseImage[];
};

const img = (
  slug: string,
  file: string,
  width: number,
  height: number,
  alt: string
): CaseImage => ({
  src: `/assets/portfolio/marcas/${slug}/${file}.webp`,
  width,
  height,
  alt,
});

export const casesPage = {
  eyebrow: "Portfólio",
  titleLead: "Marcas que a gente",
  titleAccent: "empunha",
  intro:
    "Cada marca abaixo tem um dossiê por trás: posicionamento, público, sistema visual e o que a agência entrega mês a mês.",
  introCasePages: "Clique para ver o case por inteiro.",
  gridLabel: "Marcas atendidas",
  rouletteLabel: "Quem confia na gente",
  nextLabel: "Veja também",
  sheetLabel: "Ficha do projeto",
  galleryLabel: "Peças do case",
  backLabel: "Todos os cases",
  fields: {
    segment: "Segmento",
    city: "Praça",
    services: "Escopo Alabarda",
  },
  cta: {
    lead: "Sua marca pode ser a próxima.",
    label: "Vamos conversar",
    href: "/contato",
  },
};

export const cases: Case[] = [
  {
    slug: "adn-construtora",
    name: "ADN Construtora",
    logo: "/assets/portfolio/logos/adn-construtora.webp",
    logoOriginal: true,
    segment: "Construção civil",
  },
  {
    slug: "envitta",
    name: "Envitta",
    logo: "/assets/portfolio/logos/vitta.png",
    logoOriginal: true,
    descriptor: "Espaço de Negócios Vitta",
    segment: "Imobiliário",
    city: "São Carlos/SP",
    services: ["Tráfego pago", "Produção de conteúdo", "Captação", "Social media"],
    summary: "O braço comercial regional que fala com o comprador final.",
    intro:
      "A Envitta intermedeia a venda dos empreendimentos da Vitta na praça de São Carlos, com simulação, condições e suporte em subsídio e financiamento. O modelo é de matriz: o que se cria para São Carlos vira template para Sertãozinho, Leme e as próximas cidades.",
    blocks: [
      {
        title: "Três marcas que não podem se confundir",
        text: "A Vitta é a incorporadora e assina o produto e a obra. A Envitta é o espaço de negócios e é quem fala com o comprador no digital. A House é o time de vendas, com página própria a criar. Confundir as três é o erro mais caro que se pode cometer nesta conta.",
      },
      {
        title: "Sua conexão direta com as melhores condições",
        text: "A promessa central é tirar o comprador do labirinto burocrático e entregar simulação clara, com suporte especializado em subsídio e financiamento. Todo o discurso editorial gira em torno de desburocratizar o acesso à casa própria, e o lead cai direto na mão do gestor de vendas da unidade.",
      },
      {
        title: "Azul carrega, laranja acentua",
        text: "O wordmark é sempre em caixa baixa e itálico, e a roseta de pétalas concêntricas vem da flor da Vitta, reinterpretada em degradê azul. O laranja é acento e só isso: título, caixa de destaque, botão de CTA e assinatura. Nunca fundo dominante em peça institucional.",
      },
    ],
    cover: img("envitta", "capa", 2432, 3040, "Peça institucional da Envitta com a chamada sobre conexão direta com as condições Vitta"),
    gallery: [
      img("envitta", "01", 2432, 3040, "Slide sobre burocracia na compra do primeiro imóvel, com caixa laranja"),
      img("envitta", "02", 2432, 3040, "Slide sobre atendimento facilitado e direto, com caixa azul"),
      img("envitta", "03", 2432, 3040, "Slide sobre suporte especializado em subsídio e financiamento"),
      img("envitta", "04", 2432, 3040, "Slide de fechamento com convite ao contato"),
      img("envitta", "05", 1680, 2988, "Render da torre do empreendimento Altanere"),
      img("envitta", "06", 1680, 2988, "Vista aérea com marcação da área e da localização do empreendimento"),
    ],
  },
  {
    slug: "renault-diniz",
    name: "Renault Diniz",
    logo: "/assets/portfolio/logos/renault-diniz.webp",
    logoOriginal: true,
    descriptor: "Construtora e incorporadora",
    segment: "Construção e incorporação",
    city: "Araraquara/SP",
    services: ["Social media", "Copy", "Criativos", "Motion", "Captação", "Impressos"],
    summary: "Vinte anos de mercado chegando a uma cidade nova.",
    intro:
      "Mais de duas décadas de trajetória e mais de mil unidades entregues, com presença consolidada em Minas Gerais. O Renault Marseille é o primeiro empreendimento da construtora em Araraquara, e a comunicação existe para resolver uma frase: a marca é nova na cidade, não no mercado.",
    blocks: [
      {
        title: "Duas identidades, dois papéis",
        text: "A construtora é corporativa e sólida, com chevrons verdes formando seta ascendente. O Marseille é sofisticado e residencial, com rosa dos ventos e serifada em caixa alta. Peça de produto leva a marca do empreendimento no topo, peça institucional ou de obra leva a da construtora.",
      },
      {
        title: "A varanda integrada é o argumento",
        text: "Plantas de 46 a 76 metros quadrados, dois dormitórios, apartamento tipo e opção com garden. O diferencial que organiza toda a copy é a varanda que vira sala ampliada ou área gourmet. Em volta dele, brinquedoteca, coworking, academia e pergolado sustentam o calendário de produto.",
      },
      {
        title: "Motion é o formato dominante",
        text: "A conta produz muito vídeo institucional: a relação de 24 anos com a Caixa, a trajetória da construtora, por que Araraquara, a diferença entre construtora e imobiliária, áreas comuns e decorado. Fora do digital, há flyer, folder, outdoor, wind banner, placa, book de corretores e presença em eventos.",
      },
    ],
    cover: img("renault-diniz", "capa", 960, 1200, "Peça de lançamento do Renault Marseille com render da fachada e selos de diferencial"),
    gallery: [
      img("renault-diniz", "01", 960, 1200, "Render da brinquedoteca do empreendimento"),
      img("renault-diniz", "02", 960, 1200, "Render de interior com ambientes integrados"),
      img("renault-diniz", "03", 960, 1200, "Campanha segmentada para motoristas de aplicativo, com faixa verde na base"),
      img("renault-diniz", "04", 2480, 1860, "Grade de lockups da marca Renault Marseille em fundos claros e escuros"),
    ],
  },
  {
    slug: "rr-packaging-parts",
    name: "RR Packaging Parts",
    logo: "/assets/portfolio/logos/rr-packaging.png",
    descriptor: "Especialistas em peças para máquinas envasadoras",
    segment: "Peças e serviços industriais",
    services: ["Social media", "Criativos", "Material institucional"],
    summary: "Uma marca conservadora por escolha, que vende conhecimento junto com a peça.",
    intro:
      "Peças, engenharia reversa, consultoria técnica e serviços para máquinas de envase flexível. É um cliente B2B industrial puro: vende para quem mantém máquina rodando, não para consumidor final. O argumento real por trás de tudo é que máquina parada custa caro.",
    blocks: [
      {
        title: "Seis palavras decidem cada peça",
        text: "Peças, indústria, tecnologia, seriedade, conservadora e força. As seis foram definidas no briefing original da marca e continuam guiando toda decisão de tom, imagem e linguagem. Conservadora é a mais relevante para social media: ousadia estética e humor não cabem nesta conta.",
      },
      {
        title: "Um público que decide por confiabilidade",
        text: "Manutenção, engenharia, compras e produção. É quem opera a máquina e quem aprova a compra da peça. Perfil técnico, avesso a linguagem publicitária, que escolhe por disponibilidade e confiança, não por preço isolado. O conteúdo fala a língua desse leitor e evita jargão desnecessário.",
      },
      {
        title: "Foto industrial em duotone, texto no terço inferior",
        text: "O carrossel sobre os cinco erros que encurtam a vida útil da máquina definiu o modelo: pauta de dor real do setor, número grande na capa, foto de ambiente industrial tratada em duotone azul e conclusão que conecta ao serviço sem virar anúncio. O manual da marca tem 23 páginas e nada aqui precisa ser deduzido.",
      },
    ],
    cover: img("rr-packaging-parts", "capa", 1344, 1680, "Capa de carrossel sobre os cinco erros que encurtam a vida útil da máquina"),
    gallery: [
      img("rr-packaging-parts", "01", 1344, 1680, "Slide sobre falta de manutenção preventiva, com foto industrial em duotone"),
      img("rr-packaging-parts", "02", 1344, 1680, "Slide sobre uso de componentes desgastados"),
      img("rr-packaging-parts", "03", 1344, 1680, "Slide de fechamento em azul chapado com a síntese do argumento"),
      img("rr-packaging-parts", "04", 1920, 1280, "Peça sobre especialização em peças para Doypack Machine"),
      img("rr-packaging-parts", "05", 1680, 1120, "Embalagem da marca aplicada em caixa de despacho de peças"),
    ],
  },
  {
    slug: "bem-vista",
    name: "Bem Vista",
    logo: "/assets/portfolio/logos/bem-vista.png",
    descriptor: "Sua casa bem vestida",
    segment: "Persianas e cortinas",
    city: "São Carlos/SP",
    services: ["Social media", "Copy", "Criativos", "Panfleto", "Tráfego pago"],
    summary: "Sem loja física, o social media é o canal de aquisição inteiro.",
    intro:
      "Persianas, cortinas, telas de proteção e redes de segurança com instalação inclusa. A operação é 100% digital, sem loja física, o que muda tudo: aqui o social media não é apoio de vitrine, é o canal principal de aquisição.",
    blocks: [
      {
        title: "O modelo certo depende do ambiente",
        text: "A marca não defende que blackout é sempre melhor. A tese repetida em várias peças é que cada ambiente pede um modelo, e é isso que a diferencia do concorrente que empurra sempre o mesmo item. O argumento consultivo virou a régua editorial da conta.",
      },
      {
        title: "A dor é a instalação, não o produto",
        text: "Medo de instalação mal feita, receio de gastar e o resultado não valorizar o ambiente, fornecedor que some depois da venda. O conteúdo responde a cada uma dessas objeções e transforma o diferencial declarado, produto com medição e instalação num só fornecedor, em prova visível.",
      },
      {
        title: "Mais de 300 fotos de instalação real",
        text: "O acervo fotográfico é o maior ativo da conta. Praticamente nenhum render: são instalações executadas, organizadas por produto, com a janela e a luz natural como assunto. Isso permite prova social contínua, algo que a maioria dos concorrentes simplesmente não tem.",
      },
    ],
    cover: img("bem-vista", "capa", 960, 1200, "Foto de instalação com persiana em varanda e tarja amarela com a headline"),
    gallery: [
      img("bem-vista", "01", 960, 1200, "Peça sobre persiana blackout com tarja azul e ambiente instalado"),
      img("bem-vista", "02", 960, 1200, "Arte da persiana Double Vision com dois efeitos numa única peça"),
      img("bem-vista", "03", 960, 1200, "Foto de gato deitado junto à janela com rede de proteção instalada"),
      img("bem-vista", "04", 960, 1200, "Capa de carrossel de instalação concluída em residencial"),
      img("bem-vista", "05", 960, 1200, "Peça de Dia dos Pais com ambiente de sala e persiana instalada"),
    ],
  },
  {
    slug: "roceiros-burguer",
    name: "Roceiro's Burger & Smoke",
    logo: "/assets/portfolio/logos/roceiros.png",
    logoOriginal: true,
    descriptor: "Roça brasileira encontra churrasco americano",
    segment: "Hamburgueria artesanal",
    city: "Bady Bassitt/SP",
    services: ["Identidade visual", "Aplicações", "Cardápio", "Social media", "Criativos"],
    summary: "Marca inteira construída antes de a casa abrir a porteira.",
    intro:
      "O único cliente da carteira em pré-lançamento. A casa ainda não inaugurou e já tem identidade, elenco ilustrado, cardápio fechado, embalagem, uniforme e fachada. Todo o conteúdo é de expectativa, e cada revelação vira um evento.",
    blocks: [
      {
        title: "O nome já é o conceito",
        text: "Roceiro é caipira brasileiro, Burger & Smoke é churrasco americano. A marca vive nessa fusão, e ela aparece em tudo: na paleta de terra, brasa e couro, nos oito burgers com nomes do imaginário country e no sotaque assumido da copy. O jeito de falar é a marca.",
      },
      {
        title: "Um elenco, não um logotipo",
        text: "O sistema tem mascote caipira, porco churrasqueiro, boi puxando carroça de burgers, galinha, ovelha e espantalho. Treze ilustrações em traço vetorial de contorno grosso, no estilo cartum de diner americano. É esse elenco que transforma a fachada em mural e o mural em atração fotografável.",
      },
      {
        title: "A marca aplicada antes da primeira venda",
        text: "Fachada, cardápio, caixa de burger, copo, camiseta e jogo americano. O jogo americano é a peça mais inteligente do conjunto: traz checklist com os oito nomes e as opções de ponto da carne, então vira conteúdo gerado pelo cliente naturalmente, desde o dia da inauguração.",
      },
    ],
    cover: img("roceiros-burguer", "capa", 900, 1120, "Teaser noturno da fachada fechada com headline anunciando a abertura"),
    gallery: [
      img("roceiros-burguer", "01", 2560, 876, "Elenco de personagens ilustrados da marca em várias poses"),
      img("roceiros-burguer", "02", 2560, 804, "Faixa do mural da fachada com porco churrasqueiro e boi puxando carroça de burgers"),
      img("roceiros-burguer", "03", 2560, 1020, "Variações do logotipo com e sem mascote, em fundos claros e escuros"),
    ],
  },
  {
    slug: "kaapora",
    name: "Kaapora",
    logo: "/assets/portfolio/logos/kaapora.png",
    logoOriginal: true,
    descriptor: "Incorporadora de moradias inteligentes",
    segment: "Incorporação imobiliária",
    city: "Fernandópolis/SP",
    services: ["Identidade visual", "Social media", "Copy", "Criativos", "Outdoor"],
    summary: "Um novo padrão de moradia para Fernandópolis, em duas marcas.",
    intro:
      "A única incorporadora da carteira: constrói o próprio produto, diferente das imobiliárias que revendem. O nome vem da figura tupi-guarani associada à proteção da mata, e a marca inteira responde a esse nome, do verde da paleta à citação sobre harmonia entre homem e natureza registrada no manual.",
    blocks: [
      {
        title: "Duas marcas convivendo",
        text: "Kaapora é a incorporadora, em verdes. Okaras Vivendas é o empreendimento, em tons âmbar, com logo e paleta próprios. Cada peça precisa saber se está falando pela incorporadora ou pelo produto, e as duas assinaturas convivem no feed sem se confundir.",
      },
      {
        title: "Um item de estrutura por post",
        text: "O método é reprodutível e sustenta o calendário inteiro. Beach tennis, piscina, mercadinho 24h, portaria, sauna, pé-direito duplo, duas suítes: cada item da estrutura vira pauta e é traduzido em cena do dia a dia. O argumento nunca é metragem, é a sensação diária.",
      },
      {
        title: "Um manual de 45 pranchas",
        text: "Paleta completa em Hex, RGB, CMYK e Pantone, tipografia definida e amplo estudo de aplicação. O símbolo sugere folhagem estilizada em corte angular, e a padronagem derivada dele aparece em fundos, uniforme, capacete de obra, cartão, sinalização e frota. É um dos acervos mais completos da carteira.",
      },
    ],
    cover: img("kaapora", "capa", 960, 1200, "Render de interior com pé-direito duplo e headline sobre a experiência de morar"),
    gallery: [
      img("kaapora", "01", 960, 1200, "Peça sobre portaria 24h com o símbolo verde ampliado sobre a foto"),
      img("kaapora", "02", 960, 1200, "Render de suíte com headline sobre conforto"),
      img("kaapora", "03", 960, 1200, "Render da área de piscina ao entardecer"),
      img("kaapora", "04", 960, 1200, "Peça sobre o mercadinho 24h do condomínio"),
      img("kaapora", "05", 960, 1200, "Arte assinada pelo empreendimento Okaras, com a fachada e o logo âmbar"),
    ],
  },
  {
    slug: "monte-urbano",
    name: "Monte Urbano",
    logo: "/assets/portfolio/logos/monte-urbano.png",
    logoOriginal: true,
    descriptor: "Engenharia ambiental",
    segment: "Consultoria técnica B2B",
    city: "São Carlos/SP",
    services: ["Branding", "Identidade visual", "Social media", "Copy", "Criativos"],
    summary: "Rebranding e a primeira estrutura de aquisição de uma consultoria técnica.",
    intro:
      "Licenciamento, estudos e regularização ambiental para construtoras, incorporadoras e produtores rurais. A empresa chegou como FH Engenharia Ambiental e saiu do processo como Monte Urbano, com marca nova e o primeiro canal de aquisição da sua história.",
    blocks: [
      {
        title: "O problema declarado no kickoff",
        text: "Cliente novo só chegava por indicação. Não havia profissional de marketing dedicado, verba de mídia ou ferramenta de análise configurada. Social media aqui não é vitrine: é a primeira estrutura de aquisição que a empresa está montando, num cenário de investimento retraído.",
      },
      {
        title: "Um monograma que diz o nome sem texto",
        text: "O símbolo funde montanha, edificação e folha numa só construção geométrica. Monte é natureza e relevo, Urbano é cidade e construção, e a engenharia ambiental é exatamente a mediação entre os dois. A paleta tem nome próprio para cada cor, de Menta-Água a Roxo-Noturno, e o sistema tem 46 aplicações documentadas.",
      },
      {
        title: "Credibilidade técnica é parte do produto",
        text: "O conteúdo alterna fauna, bioma e canteiro de obra real, com o monograma discreto no topo e blocos arredondados em verde-oceano para o texto técnico. Toda peça com dado encerra citando a fonte, do ICMBio ao Instituto Arara Azul. Numa consultoria que vende rigor, isso não é detalhe de rodapé.",
      },
    ],
    cover: img("monte-urbano", "capa", 960, 1200, "Capa de carrossel sobre a arara-azul-grande, com nome comum e científico"),
    gallery: [
      img("monte-urbano", "01", 960, 1200, "Peça sobre processo ambiental na prefeitura, com foto de canteiro de obra"),
      img("monte-urbano", "02", 960, 1200, "Arte sobre impactos urbanos mal avaliados, com vista aérea da cidade"),
      img("monte-urbano", "03", 960, 1200, "Peça do Dia Mundial de Proteção aos Manguezais"),
      img("monte-urbano", "04", 960, 1200, "Peça do Dia da Proteção às Florestas, com foto de mata fechada"),
      img("monte-urbano", "05", 960, 1200, "Slide interno da série de fauna, com habitat e distribuição da espécie"),
    ],
  },
  {
    slug: "maquiflex",
    name: "Maquiflex",
    logo: "/assets/portfolio/logos/maquiflex.png",
    logoOriginal: true,
    descriptor: "Envases flexíveis",
    segment: "Bens de capital",
    city: "Monte Alto/SP",
    services: ["Marketing institucional", "Apresentações comerciais", "Vídeo", "Conteúdo digital"],
    summary: "Qualidade europeia com estrutura, suporte e preço nacionais.",
    intro:
      "Indústria brasileira de máquinas envasadoras horizontais para embalagens flexíveis. Ticket alto, comitê de compra e ciclo longo: um perfil completamente distinto do varejo e do serviço local. Aqui o conteúdo não vende, qualifica e sustenta a reputação durante o processo.",
    blocks: [
      {
        title: "A credibilidade precede a empresa",
        text: "Os fundadores vêm de Mespack, SIG/GD do Brasil, Fast Track e RR Packaging Parts, somando mais de 46 anos de experiência acumulada. Projeto mecânico, automação e documentação são feitos internamente. Não é montadora de kit importado, e a comunicação existe para deixar isso evidente.",
      },
      {
        title: "Precisão é inegociável",
        text: "É o único cliente da carteira em que um número errado compromete a venda. Velocidade, precisão de dosagem e volume mudam por aplicação e sempre trazem a ressalva de confirmação após testes com produto e material do cliente. Nenhuma especificação vai ao ar sem validação técnica.",
      },
      {
        title: "O processo é o calendário editorial",
        text: "Cliente, projeto, modelagem 3D, fabricação, montagem, FAT, instalação e pós-venda. Oito etapas e sete serviços de pós-venda que, sozinhos, dão conteúdo para o ano inteiro. O acervo é industrial e real: engenharia projetando em CAD, foto aérea da estrutura e desenho técnico da linha completa.",
      },
    ],
    cover: img("maquiflex", "capa", 1472, 2080, "Linha de envase da Maquiflex em ambiente industrial, com a marca aplicada no topo"),
    gallery: [
      img("maquiflex", "01", 2080, 1172, "Módulo desbobinador automático da máquina envasadora"),
      img("maquiflex", "02", 2080, 1172, "Módulo perfurador da linha de envase"),
      img("maquiflex", "03", 2080, 1172, "Vista lateral da máquina envasadora horizontal completa"),
      img("maquiflex", "04", 2080, 1560, "Peça institucional com foto aérea da estrutura e área de expansão planejada"),
      img("maquiflex", "05", 2080, 936, "Registro do time de engenharia projetando em software CAD"),
    ],
  },
  {
    slug: "grande-lar",
    name: "Grande Lar",
    logo: "/assets/portfolio/logos/grande-lar.png",
    logoOriginal: true,
    descriptor: "Imóveis na planta e lançamentos",
    segment: "Imobiliária",
    city: "São Carlos/SP",
    services: ["Identidade visual", "Social media", "Tráfego pago", "Captação de foto e vídeo"],
    summary: "Marca criada do zero, sem site, com todo o funil no digital.",
    intro:
      "A Grande Lar não tinha identidade anterior. A marca nasceu na Alabarda e a agência acompanha a conta desde o início. A empresa não tem site: todo o funil acontece em social e tráfego pago, e o CTA sempre leva a um corretor de verdade.",
    blocks: [
      {
        title: "Vende possibilidade, não luxo",
        text: "O produto central é viabilizar a compra: subsídio, FGTS, entrada parcelada. O posicionamento é de consultoria, não de venda dura, e a marca se coloca como quem analisa o perfil antes de indicar. Entender o que faz sentido para você vem antes de comprar.",
      },
      {
        title: "Um sistema de marca por empreendimento",
        text: "Canonge em vermelho, Reserva Jacarandá em verde, cada produto com logo e cor próprios, mas todos na mesma gramática de layout. É isso que dá unidade à conta mesmo com paletas diferentes convivendo no feed. Nunca se mistura paleta de produtos diferentes na mesma arte.",
      },
      {
        title: "Nenhuma peça sai sem número",
        text: "Parcela, renda mínima, subsídio ou desconto: a régua visual é dado sempre visível. O criativo qualifica o lead antes do clique, com selos de Minha Casa Minha Vida, FGTS e Caixa alinhados no topo e a faixa inferior na cor do empreendimento trazendo a condição em caixas brancas.",
      },
    ],
    cover: img("grande-lar", "capa", 2000, 2000, "Campanha com render do empreendimento e a chamada sobre a oportunidade certa"),
    gallery: [
      img("grande-lar", "01", 2000, 2000, "Peça do Reserva Jacarandá com casas prontas e selos circulares de condição"),
      img("grande-lar", "02", 1124, 2000, "Story do Canonge com render da fachada e entrada parcelada"),
      img("grande-lar", "03", 1124, 2000, "Peça de remarketing do Canonge com renda familiar em destaque"),
      img("grande-lar", "04", 1124, 2000, "Variação de headline do Canonge para teste A/B"),
      img("grande-lar", "05", 1124, 2000, "Story de lançamento com render noturno da torre"),
    ],
  },
  {
    slug: "ouro-branco",
    name: "Ouro Branco",
    logo: "/assets/portfolio/logos/ouro-branco.png",
    descriptor: "Material filtrante",
    segment: "Mineração e beneficiamento",
    city: "Rincão/SP",
    services: ["Branding", "Social media", "Copy", "Criativos", "Site"],
    summary: "Trinta anos de mineração ganhando marca e presença digital.",
    intro:
      "Areias especiais, pedregulhos e materiais filtrantes com entrega para todo o Brasil. Quase trinta anos de mercado, segundo lugar no Prêmio Excelência LD Celulose 2026 e um ciclo de venda que pode chegar a um ano. O Instagram aqui é preparação de terreno para o comercial, não canal de venda imediata.",
    blocks: [
      {
        title: "Mineradora, não revendedora",
        text: "Qualidade desde a origem é a frase que organiza o posicionamento, e ela é literal: a empresa extrai e beneficia o próprio material. A isso se soma a orientação técnica, já que a venda envolve granulometria, volume e aplicação. Prazo entra como parte da qualidade, porque atraso para linha de produção.",
      },
      {
        title: "O símbolo é o produto em corte",
        text: "Um círculo em degradê azul com ondas na base traduz a filtração: água atravessando camadas, com um detalhe laranja marcando a camada de areia. A paleta se organiza em três escalas, azuis de água, neutros quentes de areia e escuros de carvão antracito, em 37 pranchas de aplicação.",
      },
      {
        title: "O copo de água limpa sobre a areia",
        text: "É a metáfora visual mais forte da conta e resume o negócio numa imagem só: matéria-prima que resulta em água limpa. Nos criativos, o produto aparece sempre em uso, nunca isolado. Parque aquático, pátio com pedrisco, área externa. Bloco azul arredondado com a headline, símbolo em branco e nada além disso.",
      },
    ],
    cover: img("ouro-branco", "capa", 960, 1200, "Foto aérea de parque aquático com faixa azul e a headline sobre filtragem"),
    gallery: [
      img("ouro-branco", "01", 960, 1200, "Peça com copo de água limpa apoiado sobre a areia filtrante"),
      img("ouro-branco", "02", 960, 1200, "Arte sobre pedrisco aplicado em área externa"),
      img("ouro-branco", "03", 960, 1200, "Slide de abertura sobre estruturas aquáticas de grande porte"),
      img("ouro-branco", "04", 960, 1200, "Slide de conclusão sobre água limpa e filtragem correta"),
    ],
  },
  {
    slug: "casa-de-carnes-sivaldo",
    name: "Casa de Carnes Sivaldo",
    logo: "/assets/portfolio/logos/sivaldo.png",
    logoOriginal: true,
    descriptor: "Açougue artesanal com fabricação própria",
    segment: "Varejo alimentar",
    city: "Araraquara/SP",
    services: ["Social media", "Criativos", "Material de balcão"],
    summary: "Um açougue de bairro que vende preparo, não proteína.",
    intro:
      "A Casa de Carnes Sivaldo não disputa preço com supermercado. Disputa tempero, corte preparado na casa e produto elaborado que o concorrente não tem. O trabalho foi transformar esse diferencial numa gramática visual que o cliente reconhece antes mesmo de ler o preço.",
    blocks: [
      {
        title: "O argumento: artesanal, não industrial",
        text: "Recheados, injetados, empanados e kits fechados sustentam a conta. Carne crua comum aparece quase só em oferta de preço. O conteúdo passou a rodar em duas engrenagens claras: oferta, que converte rápido, e novidade de bastidor, que prova o artesanal e justifica o valor.",
      },
      {
        title: "Vermelho, preto e o corte diagonal",
        text: "O sistema é reconhecível a três metros de distância: bloco vermelho e bloco preto separados por diagonal, tipografia condensada em caixa alta, preço em amarelo-ouro e o selo circular sempre presente. Três âncoras aparecem em toda peça de oferta: o selo, o ícone de delivery e a faixa amarela inferior.",
      },
      {
        title: "A foto vem da bancada, não do banco de imagens",
        text: "O cliente envia registro real do produto direto da loja, com recheio à mostra e tempero visível. Na arte final, a foto é recomposta sobre tábua de madeira com ervas e pimenta, e o fundo de brasa entra no tratamento. É matéria-prima verdadeira, e é isso que sustenta o argumento da casa.",
      },
    ],
    cover: img(
      "casa-de-carnes-sivaldo",
      "capa",
      2240,
      2240,
      "Arte de oferta da Kafta Artesanal, com o espeto atravessando a peça sobre fundo diagonal vermelho e preto"
    ),
    gallery: [
      img("casa-de-carnes-sivaldo", "01", 2240, 2240, "Arte do Cupim Injetado com o produto embalado e o selo Maravilhas da Casa"),
      img("casa-de-carnes-sivaldo", "02", 2240, 2240, "Promoção de Natal com maminha sobre tábua e preço em ouro"),
      img("casa-de-carnes-sivaldo", "03", 2240, 2240, "Arte do Kit Churrasco com preço fechado e faixa de validade"),
      img("casa-de-carnes-sivaldo", "04", 1792, 2240, "Peça vertical de Dia dos Pais com copa lombo e preço por quilo"),
      img("casa-de-carnes-sivaldo", "05", 1260, 2240, "Story de Dia do Açougueiro com foto de pessoa e corte diagonal vermelho"),
    ],
  },
  {
    slug: "tratto-sottile",
    name: "Tratto Sottile",
    logo: "/assets/portfolio/logos/tratto-sottile.svg",
    logoOriginal: true,
    descriptor: "Trajes masculinos sob medida",
    segment: "Moda masculina",
    city: "Ribeirão Preto/SP",
    services: ["Planejamento estratégico", "Social media", "Criativos", "Vídeo", "Mídia"],
    summary: "A marca que veste o homem presença nas ocasiões mais importantes da vida.",
    intro:
      "Aluguel e venda de costumes com mais de dez anos de mercado. É o cliente com o planejamento mais completo da carteira: brandworksheet, SWOT, Canvas, matriz BCG e linha editorial documentada por formato. Tudo isso existe para sustentar uma tese só.",
    blocks: [
      {
        title: "O produto é premissa, o arquétipo é o argumento",
        text: "O brandworksheet é explícito: a qualidade do costume é ponto de partida, não discurso de venda. O que se comunica é o homem, o momento e a sensação. Marcar presença, transparecer confiança, sentir-se notado. A ficha técnica do tecido fica fora da peça.",
      },
      {
        title: "Segmentação por ocasião, não por idade",
        text: "Casamento, formatura, evento profissional, casual e evento social. Cada ocasião pede um traje e uma pauta própria. A matriz BCG orientou a prioridade: o aluguel completo sustenta o negócio e os acessórios são a aposta de crescimento, então o conteúdo sustenta um e puxa o outro.",
      },
      {
        title: "Editorial de moda, com a marca em voz baixa",
        text: "A fotografia ocupa a peça inteira, o texto quase não existe e a ligadura do monograma assina no canto em corpo pequeno. A paleta é uma escala monocromática de azul, do carvão ao gelo. A elegância vem da contenção, e é isso que separa a conta do concorrente que enche a arte de selo.",
      },
    ],
    cover: img("tratto-sottile", "capa", 960, 1200, "Modelo de smoking em contexto de loja, com o monograma da marca no canto"),
    gallery: [
      img("tratto-sottile", "01", 960, 1200, "Look all black com gola alta, em pose de atitude"),
      img("tratto-sottile", "02", 960, 1200, "Detalhe de cabide com paletós de tecidos diferentes"),
      img("tratto-sottile", "03", 960, 1200, "Traje casual em tom claro combinado com tênis, na rua"),
      img("tratto-sottile", "04", 960, 1200, "Peça da série Manual do Estilo sobre lenço e gravata"),
    ],
  },
  {
    slug: "pontres",
    name: "Pontres",
    logo: "/assets/portfolio/logos/pontres.png",
    logoOriginal: true,
    descriptor: "App de serviços sob demanda",
    segment: "Produto digital",
    city: "Araraquara/SP",
    services: ["Social media", "Copy", "Criativos", "Vídeo", "Suporte ao usuário"],
    summary: "Um marketplace que precisa fazer oferta e demanda crescerem juntas.",
    intro:
      "A Pontres conecta quem precisa de ajuda em casa a prestadores avaliados, com dois aplicativos separados: o Go, do cliente, e o Pro, do prestador. É o único produto digital da carteira, e o único cliente com dois públicos simultâneos e opostos.",
    blocks: [
      {
        title: "Dois lados, nunca na mesma peça",
        text: "Um marketplace sem prestador não entrega, e sem cliente não retém prestador. O calendário alterna os dois lados de forma equilibrada e cada peça deixa claro para quem está falando. Falar com os dois ao mesmo tempo dilui a mensagem, e essa foi a primeira regra fechada da conta.",
      },
      {
        title: "Do teaser à operação",
        text: "O conteúdo acompanhou três fases. Primeiro o teaser, com o app ainda fora do ar e foco total em captar prestador. Depois o pré-lançamento, com FAQ e tutoriais construindo base. E então a operação, com a chegada do app, as categorias de serviço e a conversão.",
      },
      {
        title: "Verde neon sobre foto real",
        text: "A identidade rompe com o visual tradicional do setor: roxo elétrico, verde neon e tipografia em caixa baixa. Nos criativos, o símbolo verde aparece ampliado e integrado à cena, atrás ou sobre o objeto. O fundo é sempre foto de situação real, o problema em casa ou o profissional trabalhando. Nunca ilustração.",
      },
    ],
    cover: img("pontres", "capa", 960, 1200, "Peça de lançamento com o símbolo verde ampliado e a headline de chegada do aplicativo"),
    gallery: [
      img("pontres", "01", 960, 1200, "Arte sobre tomada com defeito e a chamada sua casa está avisando"),
      img("pontres", "02", 960, 1200, "Peça de captação de prestador com eletricista usando o aplicativo"),
      img("pontres", "03", 960, 1200, "Arte de categoria hidráulica com o símbolo integrado ao encanamento"),
      img("pontres", "04", 960, 1200, "Peça de uso do app com a tela do Pontres Go em destaque no celular"),
      img("pontres", "05", 960, 1200, "Arte da categoria de montagem de móveis com furadeira e o símbolo verde"),
    ],
  },
  {
    slug: "golden-city",
    name: "Golden City",
    logo: "/assets/portfolio/logos/golden-city.png",
    descriptor: "Incorporação e construção",
    segment: "Incorporadora",
    city: "Sorocaba/SP",
    services: ["Social media", "Copy", "Criativos", "Landing pages", "Mídia impressa", "SEO"],
    summary: "Casa individual em condomínio fechado, dentro do Minha Casa Minha Vida.",
    intro:
      "Incorporadora e construtora de Sorocaba com dois formatos de produto: casas individuais em condomínio e apartamentos. O diferencial mais forte é literal e cabe numa frase: casa própria sem parede compartilhada.",
    blocks: [
      {
        title: "Uma arquitetura de marcas em dois níveis",
        text: "A marca-mãe assina embaixo e cada empreendimento tem identidade própria. Vila Europa é o bairro planejado, com França pronto para morar e Portugal em construção. Varandas, Residencial São Paulo e Parque Vista Bárbara têm marca autônoma. Peça de produto leva o empreendimento no topo, peça institucional leva só a Golden City.",
      },
      {
        title: "Escolha o momento que combina com você",
        text: "França e Portugal compartilham o mesmo conceito e se diferenciam apenas pelo momento de compra. O copy explora isso diretamente e virou formato reutilizável. Em volta dele, o conteúdo responde às objeções reais: não tenho entrada, sou autônomo, não sei usar meu FGTS, casa de rua é melhor que condomínio?",
      },
      {
        title: "Feed e Stories produzidos em par",
        text: "Cada campanha sai com versão de feed e de Stories, e algumas com variação A/B de arte. O criativo já qualifica o lead antes do clique: nenhuma peça de campanha sai sem parcela, renda mínima ou condição em destaque, com os selos do Minha Casa Minha Vida e do FGTS.",
      },
    ],
    cover: img("golden-city", "capa", 1040, 1040, "Campanha do Residencial França com casas prontas e selo de unidades prontas"),
    gallery: [
      img("golden-city", "01", 1040, 1040, "Campanha do Residencial Portugal com a chamada de mudança em 2026"),
      img("golden-city", "02", 1040, 1040, "Peça do Residencial Varandas em construção, com condição de entrada parcelada"),
      img("golden-city", "03", 1040, 1040, "Arte do Varandas Jardim Califórnia com lista de diferenciais da planta"),
      img("golden-city", "04", 832, 1040, "Peça sobre o espaço kids do empreendimento"),
      img("golden-city", "05", 832, 1040, "Render da área de convivência do Residencial Varandas"),
    ],
  },
  {
    slug: "persianas-lellis",
    name: "Léllis",
    logo: "/assets/portfolio/logos/lellis.svg",
    logoOriginal: true,
    descriptor: "Cortinas, sofisticação e bem-estar",
    segment: "Cortinas e persianas sob medida",
    city: "Ribeirão Preto/SP",
    services: ["Rebranding", "Identidade visual", "Social media", "Copy", "Criativos"],
    summary: "De Persianas Léllis a Léllis: rebranding completo e portfólio nominal.",
    intro:
      "Cortinas, persianas e papel de parede sob medida para imóveis de médio e alto padrão. A empresa passou por rebranding, saiu de Persianas Léllis e adotou o nome Léllis, com um descritivo que define o território inteiro: cortinas, sofisticação e bem-estar.",
    blocks: [
      {
        title: "O símbolo é sol e lua ao mesmo tempo",
        text: "O círculo com recorte crescente e raios irregulares combina dia e noite num só elemento. É uma tradução direta do produto, já que a cortina é justamente o que media a luz entre um e outro. O wordmark usa uma condensada vazada que remete às lâminas verticais de uma persiana.",
      },
      {
        title: "Cada instalação vira um case com nome",
        text: "O conteúdo nomeia o edifício ou condomínio de cada projeto executado. Isso constrói portfólio público, gera reconhecimento entre moradores dos mesmos empreendimentos e fala diretamente com os arquitetos que atuam na região, no vocabulário deles: trilho suíço, forro translúcido, prega macho, wave.",
      },
      {
        title: "Discrição como regra de arte",
        text: "A foto real da instalação ocupa a peça inteira, o texto é sempre menor que o padrão de mercado e nunca cobre o produto. Nada de render, nada de banco de imagem. Em decoração de alto padrão, esse silêncio é sinal de confiança no que está sendo mostrado.",
      },
    ],
    cover: img("persianas-lellis", "capa", 832, 1040, "Ambiente com cortina translúcida e a chamada sobre elegância ao ambiente"),
    gallery: [
      img("persianas-lellis", "01", 832, 1040, "Cortina Wave em linho com forro duplo, em sala de pé-direito alto"),
      img("persianas-lellis", "02", 832, 1040, "Cortina Wave instalada em quarto, com trilho embutido"),
      img("persianas-lellis", "03", 832, 1040, "Aplicação de papel de parede com identificação do edifício"),
      img("persianas-lellis", "04", 832, 1040, "Persiana horizontal em alumínio, com detalhe das lâminas"),
      img("persianas-lellis", "05", 832, 1040, "Detalhe de iluminação embutida combinada ao caimento da cortina"),
      img("persianas-lellis", "06", 832, 1040, "Acabamento em prega macho, em close"),
    ],
  },
  {
    slug: "ohel",
    name: "Ohel",
    descriptor: "Juntos na melhor escolha",
    segment: "Assessoria imobiliária",
    city: "São Carlos/SP",
    services: ["Rebranding", "Identidade visual", "Social media", "Copy", "Captação"],
    summary: "Rebranding completo de Jeferson Leandro Imóveis para Ohel.",
    intro:
      "A empresa era Jeferson Leandro Imóveis e virou Ohel em janeiro de 2026. A transição foi limpa: todo o conteúdo de 2025 assina com o nome antigo, todo o conteúdo de 2026 assina com o novo, sem sobreposição. E o nome novo carrega um conceito inteiro.",
    blocks: [
      {
        title: "Muito além de vender imóveis",
        text: "A tese central da marca é que o produto é projeto de vida, não metro quadrado. O conteúdo ensina a comparar, questionar e planejar, e vende critério em vez de urgência. Acompanhamos cada etapa da jornada é promessa de assessoria, não de corretagem.",
      },
      {
        title: "Quatro leituras dentro de um símbolo",
        text: "Ohel é tenda de oração, abrigo e morada, e o monograma reúne tudo isso: a tenda, o O com uma estrela de luz no centro, a fechadura que abre a casa e o trevo de quatro tendas em rotação. A paleta tem nome próprio em vocabulário de deserto e travessia, de Coral Aliança a Branco Duna.",
      },
      {
        title: "A padronagem dá unidade ao feed",
        text: "O símbolo repetido gera duas texturas usadas como fundo na série Dica do dia, em que cada peça alterna coral, branco duna e azul horizonte com a caixa de texto na cor complementar. Não é ornamento: é o que faz 70 pranchas de sistema virarem uma conta visualmente coesa.",
      },
    ],
    cover: img("ohel", "capa", 832, 1040, "Peça institucional com foto de atendimento real e a chamada sobre projetos de vida"),
    gallery: [
      img("ohel", "01", 832, 1040, "Peça sobre entrada parcelada com foto de casal em casa"),
      img("ohel", "02", 832, 1040, "Dica do dia em fundo coral com padronagem de tendas"),
      img("ohel", "03", 832, 1040, "Dica do dia em fundo branco duna com caixa de texto azul"),
      img("ohel", "04", 832, 1040, "Dica do dia em fundo azul horizonte com caixa coral"),
      img("ohel", "05", 832, 1040, "Peça do Residencial Grand Ville com render e tarja de benefício"),
      img("ohel", "06", 832, 1040, "Peça do Monte dos Cedros com render e headline em azul"),
    ],
  },
  {
    slug: "predial-novo-mundo",
    name: "Predial Novo Mundo",
    descriptor: "Incorporação e construção",
    segment: "Incorporadora e loteadora",
    city: "Sorocaba/SP",
    services: ["Social media", "Copy", "Criativos", "Landing pages", "SEO"],
    summary: "Apartamento pronto para morar ou lote para construir no seu tempo.",
    intro:
      "Incorporadora e loteadora de Sorocaba com dois produtos distintos e dois públicos diferentes. Vende direto, sem banco intermediário, e é esse o argumento que mais se repete: parcelamento em até 120 vezes e financiamento com a própria incorporadora.",
    blocks: [
      {
        title: "Dois caminhos para o mesmo sonho",
        text: "O Residencial Caribe atende quem quer apartamento pronto, com lazer completo e entrada parcelada. O Loteamento Parque Vista Bárbara atende quem prefere construir no próprio tempo, com lotes urbanizados e infraestrutura pronta. Perfis e ciclos de decisão diferentes, organizados na mesma conta.",
      },
      {
        title: "O criativo responde à objeção",
        text: "Não tenho entrada, não sei se me enquadro no Minha Casa Minha Vida, minha renda sozinha não dá, não entendo amortização nem FGTS. Cada uma dessas frases virou série de conteúdo, e a landing page segmenta o formulário exatamente pela faixa de renda que o criativo já qualificou.",
      },
      {
        title: "Navy institucional, laranja de conversão",
        text: "O navy assina a marca-mãe e o laranja carrega o bloco de condição, com ícones e dados de dormitório, parcela e metragem. Cada empreendimento tem marca própria, e o elemento de unidade entre eles é a moldura circular navy da incorporadora. Feed e Stories saem sempre em par.",
      },
    ],
    cover: img("predial-novo-mundo", "capa", 960, 1200, "Peça educativa sobre enquadramento no Minha Casa Minha Vida, com foto de casal na varanda"),
    gallery: [
      img("predial-novo-mundo", "01", 960, 1200, "Peça sobre portaria 24h com render do condomínio"),
      img("predial-novo-mundo", "02", 900, 1200, "Foto do apartamento decorado do Residencial Caribe"),
      img("predial-novo-mundo", "03", 960, 1200, "Peça sobre financiamento sem entrada, com contexto de simulação"),
      img("predial-novo-mundo", "04", 1200, 1200, "Campanha do loteamento com foto aérea e parcelamento em destaque"),
    ],
  },
  {
    slug: "oliveira-imoveis",
    name: "Oliveiras Imóveis",
    descriptor: "Compra, venda e locação",
    segment: "Imobiliária",
    city: "Araraquara/SP",
    services: ["Social media", "Copy", "Criativos", "Identidade", "Papelaria"],
    summary: "Vende processo correto, não sonho.",
    intro:
      "Imobiliária de imóveis prontos em Araraquara, do apartamento de entrada ao alto padrão. O posicionamento é de segurança técnica na negociação, e o conteúdo educativo é o maior ativo da conta: mais de sessenta temas produzidos, cada um com headline e legenda prontas.",
    blocks: [
      {
        title: "Preço baixo nem sempre é melhor compra",
        text: "A marca combate a lógica de barganha e vende a proteção que o corretor oferece. Negociar sem intermediação pode custar caro é a tese, e ela se sustenta em conteúdo: escritura, ITBI, habite-se, inventário, posse. Explica o que o comprador não sabe que precisa saber.",
      },
      {
        title: "Bairro por bairro",
        text: "A praça é o diferencial competitivo, e o conteúdo trata Araraquara com nome e sobrenome: Vila Xavier, Fonte Luminosa, Village Damha, Jardim Esmeralda, Selmi Dei. Dezessete bairros aparecem nomeados nas peças, e é isso que separa a conta de uma imobiliária genérica.",
      },
      {
        title: "A oliveira e a chave",
        text: "O símbolo principal é uma oliveira com copa detalhada e raízes visíveis, metáfora de solidez e permanência. O ícone reduzido é uma chave em verde escuro, usada como marca d'água no canto dos criativos. Anúncio de imóvel leva card verde arredondado com valor e contato; peça educativa dispensa o card.",
      },
    ],
    cover: img("oliveira-imoveis", "capa", 960, 1200, "Peça educativa com foto aérea da cidade e headline sobre escolher o bairro certo"),
    gallery: [
      img("oliveira-imoveis", "01", 960, 1200, "Peça educativa sobre preço baixo e melhor compra, com fachada de sobrado"),
      img("oliveira-imoveis", "02", 960, 1200, "Anúncio de casa com card verde, valor e itens do imóvel"),
      img("oliveira-imoveis", "03", 960, 1200, "Anúncio de apartamento com foto do interior real"),
      img("oliveira-imoveis", "04", 960, 1200, "Anúncio de casa de alto padrão com a mesma estrutura de card"),
    ],
  },
  {
    slug: "escritorio-palombo",
    name: "Escritório Palombo",
    descriptor: "Assessoria contábil e empresarial",
    segment: "Contabilidade B2B",
    city: "Araraquara/SP",
    services: ["Social media", "Copy", "Criativos", "Motion"],
    summary: "Contabilidade como parceria estratégica, não como obrigação.",
    intro:
      "Assessoria contábil com mais de dez anos atendendo empresas da região. O posicionamento se repete em praticamente toda peça e é a tese central da conta: o contador faz muito mais do que calcular impostos.",
    blocks: [
      {
        title: "Vende segurança, ensina o vocabulário",
        text: "Boa parte do conteúdo alerta sobre multa, autuação, malha fina e prazo. A outra parte explica DRE, CNAE, DECORE e provisão contábil, construindo autoridade com didatismo. O público toma decisão financeira mas não domina o vocabulário contábil, e o conteúdo existe para fechar essa distância.",
      },
      {
        title: "Um calendário fiscal, não comercial",
        text: "As pautas nascem de prazo de obrigação, mudança de legislação e virada de exercício. Isso torna o planejamento parcialmente previsível, mas exige atualização e não reciclagem: uma peça de 2024 sobre salário mínimo já nasce errada em 2026. O acervo arquivado evita repetição entre exercícios.",
      },
      {
        title: "Três famílias visuais",
        text: "Foto com tarja, azul chapado e carrossel educativo. O sistema é sóbrio e corporativo: azul-petróleo dominante, vermelho-carmim como único acento e o monograma EP em traço fino, nunca preenchido. Um filete vermelho curto junto ao título é a assinatura gráfica que amarra tudo.",
      },
    ],
    cover: img("escritorio-palombo", "capa", 1664, 2080, "Capa de carrossel sobre hábitos de empresas organizadas, com foto de escritório"),
    gallery: [
      img("escritorio-palombo", "01", 1664, 2080, "Peça de alerta sobre regime tributário errado, com foto de contexto de trabalho"),
      img("escritorio-palombo", "02", 1664, 2080, "Peça-frase sobre controle financeiro, com metáfora de papel"),
      img("escritorio-palombo", "03", 1664, 2080, "Slide azul com filete vermelho sobre acúmulo de tarefas"),
      img("escritorio-palombo", "04", 1664, 2080, "Slide de fechamento com padronagem do monograma e chamada final"),
      img("escritorio-palombo", "05", 1664, 2080, "Slide de alerta sobre misturar contas pessoais e empresariais"),
    ],
  },
  {
    slug: "izabela-crema",
    name: "Izabela Crema",
    descriptor: "Biomédica esteta",
    segment: "Saúde estética",
    city: "Araraquara/SP",
    services: ["Social media", "Roteiros", "Criativos", "Captação de vídeo"],
    summary: "Naturalidade acima de tudo, num setor com regras próprias de publicidade.",
    intro:
      "Consultório de harmonização facial e procedimentos injetáveis. É uma marca pessoal de profissional de saúde, e todo o posicionamento responde a uma objeção específica: o medo de ficar com o rosto artificial.",
    blocks: [
      {
        title: "Realçar sem mudar quem você é",
        text: "Um resultado bonito é aquele que respeita a expressão natural. A frase é a tese central e se repete em toda peça. A promessa é sutileza, não transformação, e o gancho é autoestima, não vaidade. O segredo está na indicação correta e na análise individual, nunca em protocolo genérico.",
      },
      {
        title: "Cada procedimento com prazo e manutenção",
        text: "Botox, preenchimento, bioestimulador de colágeno e peeling retinoico. Todos com indicação, prazo de resultado e intervalo de manutenção definidos nos roteiros da própria profissional. Os roteiros seguem uma estrutura de seis falas que funciona como molde para qualquer procedimento novo.",
      },
      {
        title: "O cenário é a paleta da marca",
        text: "Parede de mármore branco, letreiro dourado da marca ao fundo, mesa branca, jaleco. Não é coincidência: o consultório foi captado como extensão do sistema visual, em dourado sobre neutro. O CRBM aparece em toda arte que menciona procedimento, como exige a identificação profissional.",
      },
    ],
    cover: img("izabela-crema", "capa", 812, 1440, "Frame de captação com a profissional no consultório, com o letreiro da marca ao fundo"),
    gallery: [
      img("izabela-crema", "01", 812, 1440, "Frame de vídeo em plano médio, durante a fala sobre procedimento"),
      img("izabela-crema", "02", 812, 1440, "Frame de captação em plano fechado, olhando para a câmera"),
      img("izabela-crema", "03", 1720, 1720, "Marca aplicada em dourado sobre fundo neutro"),
    ],
  },
  {
    slug: "ana-carolina-crema",
    name: "Ana Carolina Crema",
    descriptor: "Psicóloga clínica",
    segment: "Saúde mental",
    city: "Araraquara e Monte Alto/SP",
    services: ["Branding", "Social media", "Copy", "Roteiros", "Captação de vídeo"],
    summary: "Dez linhas editoriais e um filtro que elimina frase genérica.",
    intro:
      "Psicóloga clínica com especialização no tratamento da ansiedade, atendendo adultos e adolescentes de forma presencial e online. A identidade ainda está em construção, mas os criativos já operam num sistema próprio e consistente.",
    blocks: [
      {
        title: "O teste de qualidade veio da cliente",
        text: "Esse post poderia estar em qualquer perfil de psicologia? Se sim, não criar. É a trava mais importante da conta e elimina de saída qualquer frase de autoajuda. A régua de tom também é dela: existe uma diferença enorme entre sentir falta e querer de volta.",
      },
      {
        title: "Dez linhas, dois públicos",
        text: "Cinco linhas para o público adulto, de educação sobre ansiedade a conexão e humanização. Cinco para o adolescente vestibulando, de gerenciamento de estresse a apoio aos pais. É a estrutura editorial mais completa que a agência tem para um cliente de saúde, e a frente adolescente é a maior oportunidade aberta.",
      },
      {
        title: "Fundo creme, borboleta azul, muito respiro",
        text: "O sistema em produção é minimalista: tipografia azul sobre fundo creme, nenhuma moldura, nenhum ornamento e a borboleta como assinatura discreta em quase toda peça. Quando há foto, a frase precisa conversar com a imagem como metáfora, nunca ser frase bonita jogada sobre foto qualquer.",
      },
    ],
    cover: img("ana-carolina-crema", "capa", 896, 1120, "Peça com metáfora de quebra-cabeça e frase sobre não precisar estar completo"),
    gallery: [
      img("ana-carolina-crema", "01", 896, 1120, "Registro natural da profissional, em contexto cotidiano"),
      img("ana-carolina-crema", "02", 896, 1120, "Detalhe sensorial de mão e xícara, em cor quente"),
      img("ana-carolina-crema", "03", 896, 1120, "Capa de carrossel com manuscrito sobre paisagem de estrada"),
      img("ana-carolina-crema", "04", 896, 1120, "Cena de rotina com livro aberto sobre a cama e texto curto"),
      img("ana-carolina-crema", "05", 896, 1120, "Peça de fundo creme com frase centralizada e borboleta abaixo"),
      img("ana-carolina-crema", "06", 896, 1120, "Peça de fundo creme sobre comparação e mudança"),
    ],
  },
  {
    slug: "estilo-arte-design",
    name: "Estilo Arte Design",
    descriptor: "Quadros e arte para parede",
    segment: "Varejo de decoração",
    services: ["Identidade visual", "Social media", "Criativos", "Banners de site"],
    summary: "Qualidade acima de preço, com o quadro sempre na parede de verdade.",
    intro:
      "Loja de quadros decorativos com e-commerce e presença física. É varejo visual puro: o produto é o próprio conteúdo e a decisão de compra é por desejo estético. O diferencial declarado é acabamento, impressão Fine Art e relevo, e não desconto.",
    blocks: [
      {
        title: "Ambientação real, nunca produto recortado",
        text: "O quadro aparece na parede de uma sala mobiliada ou nas mãos de alguém. Vende o resultado no ambiente, não o item isolado. Os donos aparecem segurando o produto, o que dá rosto à loja e a separa do catálogo anônimo com que o setor costuma se comunicar.",
      },
      {
        title: "Arte com significado",
        text: "Quadros de fé com pico no calendário católico, peças afetivas, datas comemorativas, trios e composições, linha personalizada. O produto carrega emoção e não é só objeto de parede, e o calendário de conteúdo acompanha essa sazonalidade de perto.",
      },
      {
        title: "Dois registros que não se misturam",
        text: "O feed ambienta e desperta desejo: foto real, faixa de título na base, pílula rosa de apoio e o símbolo floral como marca d'água discreta. O banner do site converte: cupom, desconto e chamada direta. São registros distintos de propósito, e mantê-los separados é parte do trabalho.",
      },
    ],
    cover: img("estilo-arte-design", "capa", 988, 1320, "Quadro emoldurado na parede de uma sala mobiliada"),
    gallery: [
      img("estilo-arte-design", "01", 988, 1320, "Peça de data comemorativa com quadro religioso apresentado na loja"),
      img("estilo-arte-design", "02", 988, 1320, "Peça afetiva de Dia das Crianças com foto de família"),
      img("estilo-arte-design", "03", 1200, 1200, "Avatar da marca em navy com padronagem de letras"),
      img("estilo-arte-design", "04", 1200, 1200, "Avatar da marca em rosa com o símbolo floral"),
    ],
  },
  {
    slug: "thiago-hipnoterapia",
    name: "Thiago Assis",
    descriptor: "Hipnoterapeuta",
    segment: "Hipnose clínica",
    services: ["Identidade visual", "Direção de arte", "Social media", "Copy", "Audiovisual"],
    summary: "Um símbolo bem resolvido que estava parado, e um sistema a construir.",
    intro:
      "Hipnose clínica com foco em tratamentos breves. A conta chegou com um logotipo bem resolvido, um ensaio fotográfico e nada mais: existe marca, mas não existe sistema visual. A primeira entrega, então, não é conteúdo. É repertório.",
    blocks: [
      {
        title: "O desenho já autorizava um território inteiro",
        text: "Um cérebro em corte cujo hemisfério direito vira árvore, com raízes na base, copa florescendo no alto e uma semente suspensa no centro, tudo contido num círculo fechado. Processo, ciclo, começo e fim definidos: é a promessa de terapia breve traduzida em forma, e estava lá desde sempre.",
      },
      {
        title: "Cada elemento vira uma regra",
        text: "A raiz sustenta trabalhar a origem e não o sintoma. A semente é a primeira sessão e a decisão de começar. A copa é resultado visível e vira textura e marcador. O círculo vira moldura de retrato e selo de assinatura. O traço único de espessura constante define o estilo de todo ícone da conta.",
      },
      {
        title: "O que fica de fora",
        text: "Pêndulo, espiral hipnótica, olho, relógio, fumaça, cérebro com circuitos e sofá de divã. São os clichês do setor e contradizem o desenho que ele já tem. O campo autorizado é outro: raiz, semente, broto, folha, luz atravessando folhagem, terra, respiração, silêncio, amanhecer.",
      },
    ],
    cover: img("thiago-hipnoterapia", "capa", 3456, 3396, "Símbolo da marca: cérebro em corte cujo hemisfério direito vira árvore, dentro de um círculo"),
    gallery: [
      img("thiago-hipnoterapia", "01", 3600, 2376, "Assinatura da marca em branco sobre fundo azul em degradê"),
      img("thiago-hipnoterapia", "02", 3456, 3396, "Versão negativa do símbolo, para aplicação sobre fundo escuro"),
    ],
  },
];

export const casesBySlug = new Map(cases.map((c) => [c.slug, c]));
