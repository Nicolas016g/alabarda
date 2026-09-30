import { site } from "@/data/site";

const entity = {
  name: "Alabarda Marketing Criativo",
  cnpj: "", // TODO: preencher com o CNPJ da empresa
};

const addressLine = `${site.address.street}, ${site.address.area}, ${site.jurisdiction.city}/${site.jurisdiction.state}`;

export type LegalSection = {
  heading: string;
  body?: string[];
  list?: string[];
  after?: string[];
};

export type LegalDoc = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
  related: { label: string; href: string };
};

export const legalEntity = { ...entity, addressLine };

export const privacy: LegalDoc = {
  eyebrow: "Privacidade",
  titleLead: "Política de",
  titleAccent: "privacidade",
  updatedAt: "24 de julho de 2026",
  intro:
    "Esta política explica quais dados pessoais a Alabarda coleta neste site, por que coleta, com quem compartilha e o que você pode exigir da gente. Escrevemos em português claro, seguindo a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  sections: [
    {
      heading: "Quem é responsável pelos seus dados",
      body: [
        `O controlador dos dados tratados neste site é a ${entity.name}${
          entity.cnpj ? `, CNPJ ${entity.cnpj}` : ""
        }, com endereço em ${addressLine}.`,
        `Para qualquer assunto de privacidade (inclusive para exercer seus direitos), fale com nosso encarregado pelo e-mail ${site.email} ou pelo WhatsApp ${site.whatsapp.display}.`,
      ],
    },
    {
      heading: "Quais dados a gente coleta",
      body: [
        "Só coletamos o que você nos entrega e o mínimo que a operação técnica do site gera:",
      ],
      list: [
        "Dados que você digita no formulário de contato: nome, empresa, site atual, e-mail, telefone/WhatsApp, faixa de investimento pretendida e a descrição do seu projeto.",
        "Dados que você envia por conta própria em outros canais: mensagens de WhatsApp, e-mails, contatos por redes sociais.",
        "Registros técnicos gerados pelo servidor que hospeda o site: endereço IP, data e hora do acesso, páginas visitadas, tipo de navegador e dispositivo. Esses registros existem por exigência do Marco Civil da Internet (Lei 12.965/2014) e para segurança.",
      ],
      after: [
        "Não pedimos e não queremos dados sensíveis (origem racial, convicção religiosa, opinião política, saúde, vida sexual, dado genético ou biométrico). Não envie esse tipo de informação pelo formulário.",
      ],
    },
    {
      heading: "Como o formulário de contato funciona de verdade",
      body: [
        "Este é o ponto que mais gente ignora nas políticas por aí, então vamos ser específicos: o formulário desta página não grava nada em banco de dados nosso e não passa por servidor intermediário.",
        "Quando você clica em enviar, o próprio navegador monta uma mensagem com o que você digitou e abre o WhatsApp (no aplicativo ou no WhatsApp Web) ou, se você escolher a alternativa, o seu programa de e-mail, já com o texto pronto. A conversa só existe depois que você mesmo aprecia o conteúdo e aperta enviar no aplicativo.",
        "Consequência prática: até esse momento, os dados ficam apenas no seu dispositivo. Depois do envio, eles passam a existir no canal que você escolheu (WhatsApp ou e-mail) e na nossa caixa de mensagens.",
      ],
    },
    {
      heading: "Para que usamos e com que base legal",
      body: ["Cada uso tem uma finalidade e uma base legal da LGPD:"],
      list: [
        "Responder seu contato, entender a demanda e preparar proposta. Base legal: procedimentos preliminares de contrato a seu pedido (art. 7º, V).",
        "Executar e administrar contratos de clientes, inclusive faturamento. Base legal: execução de contrato (art. 7º, V).",
        "Manter a segurança e os registros técnicos do site. Base legal: cumprimento de obrigação legal (art. 7º, II) e legítimo interesse (art. 7º, IX).",
        "Falar com você sobre novidades, conteúdos ou serviços fora de uma negociação em curso. Base legal: seu consentimento (art. 7º, I), que você pode retirar quando quiser.",
      ],
      after: [
        "Não vendemos seus dados. Não usamos suas informações para criar perfis de publicidade nem alimentamos plataformas de anúncio com dados de quem preenche o formulário.",
      ],
    },
    {
      heading: "Cookies, medição e fontes",
      body: [
        "Hoje este site não instala cookies de publicidade, não usa pixel de rastreamento e não roda ferramenta de analytics. As fontes tipográficas são servidas pelo nosso próprio domínio, então nem a carga de fonte gera requisição para terceiros.",
        "Se algum dia passarmos a usar medição de audiência ou cookies não essenciais, esta política será atualizada e o pedido de consentimento aparecerá antes de qualquer coleta.",
      ],
    },
    {
      heading: "Com quem compartilhamos",
      body: [
        "Compartilhamos dados só quando a operação exige, e sempre no mínimo necessário:",
      ],
      list: [
        "WhatsApp (Meta Platforms): quando você escolhe falar com a gente por lá, a mensagem trafega e fica armazenada na infraestrutura da Meta, sob a política de privacidade dela.",
        "Provedores de hospedagem do site e de e-mail: guardam os registros técnicos e as mensagens recebidas.",
        "Autoridades públicas: apenas mediante ordem legal, judicial ou requisição legítima.",
        "Parceiros e prestadores contratados para executar um projeto seu, quando isso for necessário para entregar o combinado, sempre com obrigação de confidencialidade.",
      ],
    },
    {
      heading: "Transferência internacional",
      body: [
        "Alguns dos serviços acima (WhatsApp/Meta, hospedagem e e-mail) processam dados em servidores fora do Brasil, principalmente nos Estados Unidos. Quando isso acontece, a transferência se apoia nas hipóteses do art. 33 da LGPD: execução de contrato e cláusulas contratuais dos próprios fornecedores.",
      ],
    },
    {
      heading: "Por quanto tempo guardamos",
      body: [
        "Mensagens de contato que não viram projeto: até 12 meses, para retomar a conversa se você voltar.",
        "Dados de clientes e documentos fiscais: pelo prazo exigido pela legislação civil, tributária e trabalhista, que pode chegar a 5 anos após o fim do contrato, em alguns casos mais.",
        "Registros de acesso do servidor: pelo prazo mínimo de 6 meses previsto no Marco Civil da Internet.",
        "Passados esses prazos, apagamos ou anonimizamos os dados, salvo se ainda houver obrigação legal ou processo em curso que exija a guarda.",
      ],
    },
    {
      heading: "Seus direitos",
      body: [
        "A LGPD (art. 18) garante que você pode, a qualquer momento, pedir:",
      ],
      list: [
        "confirmação de que tratamos dados seus e acesso a esses dados;",
        "correção de dados incompletos, inexatos ou desatualizados;",
        "anonimização, bloqueio ou eliminação de dados desnecessários ou tratados fora da lei;",
        "portabilidade dos dados para outro fornecedor;",
        "eliminação dos dados tratados com base no seu consentimento;",
        "informação sobre com quem compartilhamos seus dados;",
        "revogação do consentimento, quando foi ele que autorizou o tratamento.",
      ],
      after: [
        `Para exercer qualquer um desses direitos, escreva para ${site.email}. Respondemos em até 15 dias. Podemos pedir uma confirmação de identidade antes. É uma proteção sua, não burocracia nossa.`,
      ],
    },
    {
      heading: "Segurança",
      body: [
        "Adotamos medidas técnicas e administrativas razoáveis para proteger os dados: acesso restrito a quem precisa, conexão criptografada (HTTPS) em todo o site e contas com autenticação em dois fatores nas ferramentas que usamos.",
        "Nenhum sistema é infalível. Se acontecer um incidente de segurança com risco relevante para você, comunicaremos você e a Autoridade Nacional de Proteção de Dados, como manda o art. 48 da LGPD.",
      ],
    },
    {
      heading: "Crianças e adolescentes",
      body: [
        "Este site é dirigido a empresas e profissionais. Não coletamos intencionalmente dados de menores de 18 anos. Se identificarmos esse tipo de dado sem o devido consentimento dos responsáveis, apagaremos.",
      ],
    },
    {
      heading: "Mudanças nesta política",
      body: [
        "Podemos atualizar este texto para refletir mudanças no site, nas ferramentas que usamos ou na legislação. A data de atualização no topo sempre indica a versão vigente. Mudanças relevantes serão avisadas de forma destacada.",
      ],
    },
    {
      heading: "Fale com a gente",
      body: [
        `Dúvida, pedido ou reclamação sobre privacidade: ${site.email} ou WhatsApp ${site.whatsapp.display}. Endereço para correspondência: ${addressLine}.`,
        "Você também pode registrar reclamação diretamente na Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
  ],
  related: { label: "Ler os Termos de Uso", href: "/termos" },
};

export const terms: LegalDoc = {
  eyebrow: "Termos",
  titleLead: "Termos e",
  titleAccent: "condições",
  updatedAt: "24 de julho de 2026",
  intro:
    "Estas são as regras de uso do site da Alabarda: o que você pode fazer aqui, o que é nosso, o que é seu e até onde vai a nossa responsabilidade. Ao navegar, você concorda com o que está escrito abaixo.",
  sections: [
    {
      heading: "Aceite destes termos",
      body: [
        "Ao acessar ou usar este site, você concorda com estes Termos e Condições e com a nossa Política de Privacidade. Se não concordar com algum ponto, basta não utilizar o site.",
      ],
    },
    {
      heading: "Quem opera este site",
      body: [
        `Este site é operado pela ${entity.name}${
          entity.cnpj ? `, CNPJ ${entity.cnpj}` : ""
        }, com endereço em ${addressLine}. Contato: ${site.email} · WhatsApp ${
          site.whatsapp.display
        }.`,
      ],
    },
    {
      heading: "O que este site é e o que não é",
      body: [
        "Este site é uma apresentação institucional: mostra quem somos, o que fazemos, casos de clientes e formas de falar com a gente.",
        "Ele não é loja virtual, não processa pagamento e não fecha contrato. Nada aqui constitui oferta vinculante, proposta comercial fechada ou garantia de resultado.",
      ],
    },
    {
      heading: "Como você pode usar o site",
      body: [
        "Você pode navegar livremente, ler e compartilhar os conteúdos publicados, citando a fonte, e usar os canais de contato para falar com a gente sobre um projeto.",
      ],
    },
    {
      heading: "O que não é permitido",
      list: [
        "usar o site para qualquer finalidade ilícita ou que viole direitos de terceiros;",
        "copiar, reproduzir ou republicar textos, imagens, ilustrações, vídeos ou o código do site como se fossem seus, ou para fins comerciais, sem autorização escrita;",
        "raspar dados em massa (scraping), minerar conteúdo para treinar sistemas ou usar robôs que sobrecarreguem a infraestrutura;",
        "tentar burlar mecanismos de segurança, obter acesso não autorizado ou introduzir código malicioso;",
        "se passar pela Alabarda, por membro da equipe ou por cliente nosso.",
      ],
    },
    {
      heading: "Propriedade intelectual",
      body: [
        "A marca Alabarda, o símbolo, a identidade visual, as ilustrações da equipe, os textos, o layout e o código deste site são de titularidade da Alabarda ou licenciados a ela, protegidos pela Lei de Direitos Autorais (Lei 9.610/1998) e pela Lei da Propriedade Industrial (Lei 9.279/1996).",
        "Acessar o site não transfere nenhum desses direitos para você. Qualquer uso além da leitura e do compartilhamento com crédito depende de autorização prévia por escrito.",
      ],
    },
    {
      heading: "Cases e marcas de clientes",
      body: [
        "Os casos apresentados no portfólio descrevem trabalhos reais e são publicados com autorização dos clientes envolvidos. As marcas, logotipos e materiais desses clientes pertencem a eles e aparecem aqui apenas para identificar o trabalho realizado.",
        "Números, prints e depoimentos referem-se ao contexto específico de cada projeto e não representam promessa de resultado equivalente para outros clientes.",
      ],
    },
    {
      heading: "O que você nos envia",
      body: [
        "Ao enviar informações pelo formulário, pelo WhatsApp ou por e-mail (briefing, dados da empresa, arquivos, links), você declara que pode compartilhar esse material e nos autoriza a usá-lo internamente para avaliar a demanda e preparar proposta.",
        "Não envie informação confidencial de terceiros, dado pessoal de outras pessoas sem autorização, nem material sob sigilo contratual. Se o projeto exigir confidencialidade formal, é só pedir: assinamos o acordo antes de você detalhar qualquer coisa.",
      ],
    },
    {
      heading: "Orçamentos, propostas e contratos",
      body: [
        "Preços, prazos, escopo e condições de pagamento existem apenas em proposta assinada ou contrato específico. Informações trocadas por WhatsApp, e-mail ou este site têm caráter preliminar e não obrigam nenhuma das partes.",
        "Cada projeto é regido pelo contrato próprio, que prevalece sobre estes termos no que disser respeito à prestação de serviço.",
      ],
    },
    {
      heading: "Links e serviços de terceiros",
      body: [
        "O site tem links para serviços que não controlamos: WhatsApp, redes sociais, sites de clientes e arquivos para download. Ao seguir esses links, você passa a se relacionar com os termos e a privacidade de cada um deles. Não respondemos pelo conteúdo, pela disponibilidade nem pelas práticas desses terceiros.",
      ],
    },
    {
      heading: "Disponibilidade e alterações do site",
      body: [
        "Trabalhamos para manter o site no ar e correto, mas ele é oferecido no estado em que se encontra. Podemos alterar, suspender ou descontinuar páginas, conteúdos e funcionalidades a qualquer momento, sem aviso prévio, inclusive por manutenção ou motivo técnico.",
      ],
    },
    {
      heading: "Limitação de responsabilidade",
      body: [
        "Na medida permitida pela lei, a Alabarda não responde por danos decorrentes de indisponibilidade do site, de erro em conteúdo informativo, de decisão tomada com base nesse conteúdo, ou de falha em serviços de terceiros e na conexão do usuário.",
        "Nada nesta cláusula afasta direitos garantidos ao consumidor pelo Código de Defesa do Consumidor nem a responsabilidade por dolo.",
      ],
    },
    {
      heading: "Privacidade e proteção de dados",
      body: [
        "O tratamento de dados pessoais está descrito na nossa Política de Privacidade, que integra estes termos. Vale a pena ler: ela explica, entre outras coisas, que o formulário deste site não armazena nada em servidor nosso.",
      ],
    },
    {
      heading: "Mudanças nestes termos",
      body: [
        "Podemos atualizar estes termos a qualquer momento. A versão vigente é sempre a publicada nesta página, com a data de atualização indicada no topo. Continuar usando o site depois de uma mudança significa concordar com a nova versão.",
      ],
    },
    {
      heading: "Lei aplicável e foro",
      body: [
        `Estes termos são regidos pela legislação brasileira. Eventuais controvérsias serão resolvidas no foro da comarca de ${site.jurisdiction.city}/${site.jurisdiction.state}, ressalvado o direito do consumidor de escolher o foro do seu domicílio.`,
      ],
    },
    {
      heading: "Fale com a gente",
      body: [
        `Dúvida sobre estes termos: ${site.email} ou WhatsApp ${site.whatsapp.display}.`,
      ],
    },
  ],
  related: { label: "Ler a Política de Privacidade", href: "/privacidade" },
};
