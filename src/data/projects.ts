export type RoomCategory =
  | 'Todos'
  | 'Studios & Compactos'
  | 'Dormitórios'
  | 'Cozinhas'
  | 'Salas & Painéis'
  | 'Banheiros';

export type PropertyTypeId = 'studio' | 'ap-1-2' | 'ap-3-casa';
export type RoomOptionId = 'dormitorio' | 'cozinha' | 'sala' | 'banheiro' | 'home-office';
export type StageOptionId = 'chaves' | 'tres-meses' | 'planta';

export interface TechnicalSheet {
  mdfThickness: string;
  hardware: string;
  edgeBand: string;
  finish: string;
}

export interface CatalogProject {
  id: string;
  title: string;
  category: Exclude<RoomCategory, 'Todos'>;
  neighborhood: string;
  area: string;
  image: string;
  alt: string;
  summary: string;
  specs: string[];
  technicalSheet: TechnicalSheet;
  recommendedPropertyType: PropertyTypeId;
  recommendedRooms: RoomOptionId[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TechnicalDifferential {
  title: string;
  specification: string;
  detail: string;
}

export interface FloorPlanZone {
  id: RoomOptionId;
  label: string;
  shortLabel: string;
  areaShare: string;
  scope: string;
  highlights: string[];
  svgCoords: { x: number; y: number; w: number; h: number; labelX: number; labelY: number };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '5511985473665';
export const WHATSAPP_DISPLAY = '(11) 98547-3665';
export const INSTAGRAM_HANDLE = '@for_edson';
export const INSTAGRAM_URL = 'https://instagram.com/for_edson';

// Relative paths compatible with GitHub Pages subdirectories (base: './')
export const HERO_IMAGE = './images/planta-3d-studio.jpg';

export const ROOM_CATEGORIES: RoomCategory[] = [
  'Todos',
  'Studios & Compactos',
  'Dormitórios',
  'Cozinhas',
  'Salas & Painéis',
  'Banheiros',
];

export const CATALOG_PROJECTS: CatalogProject[] = [
  {
    id: 'guarda-roupa-azul-astral',
    title: 'Guarda-Roupa 2 Portas de Correr (MDF Azul Astral + Espelho)',
    category: 'Dormitórios',
    neighborhood: 'Linha Nex One · SP',
    area: '2,20 m',
    image: './images/guarda-roupa-azul-astral.jpg',
    alt: 'Guarda-roupa planejado com 2 portas de correr em MDF Azul Astral fosco e espelho prata até o teto',
    summary:
      'Projeto sob medida do piso ao teto combinando porta em MDF Azul Astral fosco e folha inteira de espelho para ampliar a sensação de espaço em studios.',
    specs: [
      'Estrutura 100% MDF 15mm e portas estruturadas em 18mm',
      'Trilhos em alumínio com freio antidescarrilamento e amortecimento',
      'Gaveteiro interno com corrediças telescópicas extração total',
    ],
    technicalSheet: {
      mdfThickness: 'Caixaria 15mm / Portas e tamponamento 18mm',
      hardware: 'Sistema deslizante com amortecedor + corrediças telescópicas 35kg',
      edgeBand: 'Fita de borda PVC 1mm colada em coladeira industrial',
      finish: 'MDF Azul Astral Fosco + Espelho Prata 4mm com película de segurança',
    },
    recommendedPropertyType: 'studio',
    recommendedRooms: ['dormitorio'],
  },
  {
    id: 'painel-ripado-carvalho',
    title: 'Painel de TV Ripado Carvalho com Rack Suspenso e Passagem Oculta de Cabos',
    category: 'Salas & Painéis',
    neighborhood: 'Vila Mariana · SP',
    area: '2,60 m',
    image: './images/painel-ripado-carvalho.jpg',
    alt: 'Painel de TV ripado em Carvalho Natural do piso ao teto com rack suspenso areia fosco e iluminação indireta',
    summary:
      'Painel ripado contínuo de teto a piso com fita LED indireta e rack flutuante em meia-esquadria projetado para ocultar totalmente fios, roteador e tomadas.',
    specs: [
      'Ripado usinado em Carvalho Natural com espaçamento uniforme',
      'Passagem técnica oculta para cabos HDMI, força e internet',
      'Rack suspenso em MDF 18mm com dobradiças com amortecimento',
    ],
    technicalSheet: {
      mdfThickness: 'Painel base 15mm + ripas 18mm / Rack tamponado 18mm',
      hardware: 'Dobradiças caneco 35mm com pistão slow-motion + suporte reforçado',
      edgeBand: 'Fita de borda PVC 1mm no padrão exato da madeira',
      finish: 'Carvalho Natural Texturizado + Laca Areia Fosco',
    },
    recommendedPropertyType: 'ap-1-2',
    recommendedRooms: ['sala'],
  },
  {
    id: 'gabinete-cozinha-ultra',
    title: 'Gabinete de Cozinha Sob Pia (MDF Hidrófugo / Ultra)',
    category: 'Cozinhas',
    neighborhood: 'Linha My One · SP',
    area: '2,40 m',
    image: './images/gabinete-cozinha-ultra.jpg',
    alt: 'Cozinha planejada sob medida com gabinete inferior em MDF Hidrófugo Ultra, gavetões em carvalho e aéreos off-white',
    summary:
      'Cozinha compacta de alto aproveitamento com módulo sob pia fabricado integralmente em MDF Ultra resistente à umidade, gavetões ergonômicos e torre de eletros.',
    specs: [
      'Caixaria 100% MDF Hidrófugo Ultra (miolo verde) na área molhada',
      'Corrediças telescópicas reforçadas de extração total (45 kg)',
      'Puxador perfil cava 45° e fita de borda PVC de alta vedação',
    ],
    technicalSheet: {
      mdfThickness: 'Caixaria 15mm MDF Ultra / Frentes e fechamentos 18mm',
      hardware: 'Corrediças telescópicas pesadas + dobradiças aço inox com freio',
      edgeBand: 'Fita de borda PVC 1mm com selagem contra vapor e umidade',
      finish: 'Off-White Acetinado + Carvalho Natural + MDF Ultra interno',
    },
    recommendedPropertyType: 'studio',
    recommendedRooms: ['cozinha'],
  },
  {
    id: 'gabinete-banheiro-suspenso',
    title: 'Gabinete Suspenso de Banheiro com Recorte para Sifão',
    category: 'Banheiros',
    neighborhood: 'Pinheiros · SP',
    area: '1,10 m',
    image: './images/gabinete-banheiro-suspenso.jpg',
    alt: 'Gabinete suspenso de banheiro ripado em carvalho natural com recorte interno para sifão e espelheira iluminada',
    summary:
      'Gabinete aéreo sob bancada de pedra com frente ripada, gaveta superior com recorte técnico em U para o sifão e espelheira funcional com iluminação embutida.',
    specs: [
      '100% MDF Hidrófugo Ultra desenvolvido para vapor constante',
      'Gaveta superior com recorte em U sob medida para tubulação',
      'Corrediças telescópicas com amortecimento e fechamento suave',
    ],
    technicalSheet: {
      mdfThickness: 'Estrutura integral 15mm e 18mm em MDF Hidrófugo Ultra',
      hardware: 'Corrediças telescópicas com amortecedor + fixação invisível reforçada',
      edgeBand: 'Fita de borda PVC 1mm em todos os lados vedados contra umidade',
      finish: 'Ripado Carvalho Natural + Interno Branco Ultra Fosco',
    },
    recommendedPropertyType: 'studio',
    recommendedRooms: ['banheiro'],
  },
  {
    id: 'studio-integrado-nex-my-one',
    title: 'Studio Completo Integrado (Padrão Nex One & My One)',
    category: 'Studios & Compactos',
    neighborhood: 'Pinheiros & Barra Funda · SP',
    area: '32 m²',
    image: './images/planta-3d-studio.jpg',
    alt: 'Planta 3D humanizada de studio compacto integrado em São Paulo com cozinha, armário aéreo e dormitório sob medida',
    summary:
      'Solução completa para unidades recém-entregues: integração harmoniosa entre cozinha, dormitório, armários aéreos até o forro e iluminação embutida.',
    specs: [
      'Aproveitamento milimétrico do pé-direito com maleiros superiores',
      'MDF 15mm e 18mm combinado com MDF Ultra na cozinha e banho',
      'Pacote único para entrega rápida visando moradia ou locação',
    ],
    technicalSheet: {
      mdfThickness: 'Caixaria 15mm / Frentes, painéis e tamponamentos 18mm',
      hardware: 'Ferragens completas com amortecimento em todas as portas e gavetas',
      edgeBand: 'Fita de borda PVC 1mm colada em máquina automática CNC',
      finish: 'Areia Fosco + Carvalho Natural + LED 3000K embutido',
    },
    recommendedPropertyType: 'studio',
    recommendedRooms: ['dormitorio', 'cozinha', 'sala', 'banheiro'],
  },
  {
    id: 'divisoria-home-office-studio',
    title: 'Divisória Ripada & Home Office Compacto para Studio',
    category: 'Studios & Compactos',
    neighborhood: 'Brooklin · SP',
    area: '28 m²',
    image: './images/studio-compacto-brise.jpg',
    alt: 'Studio compacto com divisória ripada em carvalho separando cama da estação de home office planejada',
    summary:
      'Brise ripado sob medida que cria privacidade para a cama sem bloquear a luz natural da varanda, integrado a uma escrivaninha ergonômica com aéreos.',
    specs: [
      'Brise ripado estrutural em Carvalho Natural sob medida',
      'Bancada de trabalho em MDF 18mm com passa-fios embutido',
      'Armários aéreos sem puxadores com abertura fecho-toque',
    ],
    technicalSheet: {
      mdfThickness: 'Bancada dupla 36mm (2x18mm) / Aéreos 15mm e frentes 18mm',
      hardware: 'Fecho-toque magnético + corrediças telescópicas extração total',
      edgeBand: 'Fita de borda PVC 1mm resistente a impactos',
      finish: 'Carvalho Natural + Areia Acetinado Fosco',
    },
    recommendedPropertyType: 'studio',
    recommendedRooms: ['home-office', 'dormitorio', 'sala'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Envio da Planta',
    description:
      'Você manda a planta baixa ou medidas aproximadas pelo WhatsApp — inclusive a planta promocional de empreendimentos como Nex One e My One.',
    deliverable: 'Análise inicial rápida sem compromisso',
  },
  {
    number: '02.',
    title: 'Estudo 3D',
    description:
      'Apresentamos a visualização dos móveis planejados no seu apartamento, detalhando divisões internas, acabamentos e otimização de cada centímetro.',
    deliverable: 'Projeto 3D personalizado + proposta por ambiente',
  },
  {
    number: '03.',
    title: 'Conferência a Laser na Obra',
    description:
      'Após a entrega das chaves, nossa equipe realiza a medição milimétrica presencial a laser para conferir prumo, esquadro, pontos elétricos e hidráulicos.',
    deliverable: 'Projeto executivo técnico validado no local',
  },
  {
    number: '04.',
    title: 'Corte CNC e Montagem',
    description:
      'Produção industrial automatizada de alta precisão com fita de borda PVC e montagem limpa feita por equipe própria dentro do prazo acordado.',
    deliverable: 'Entrega limpa + garantia de 5 anos',
  },
];

export const TECHNICAL_DIFFERENTIALS: TechnicalDifferential[] = [
  {
    title: 'MDF 15mm e 18mm de Alta Densidade',
    specification: 'Zero MDP ou fundos frágeis',
    detail:
      'Caixaria estruturada em MDF 15mm com portas, prateleiras longas e tamponamentos em 18mm — garantindo rigidez e alinhamento duradouro.',
  },
  {
    title: 'MDF Hidrófugo Ultra em Áreas Úmidas',
    specification: 'Proteção contra vapor e respingos',
    detail:
      'Gabinetes sob pia de cozinha, lavanderia e banheiros recebem chapa Ultra (miolo verde) e acabamento em fita de borda PVC de alta vedação.',
  },
  {
    title: 'Ferragens com Amortecimento de Série',
    specification: 'Corrediças telescópicas e dobradiças slow-motion',
    detail:
      'Gavetas com abertura suave de extração total e portas que fecham sem bater, elevando o conforto diário e a vida útil da marcenaria.',
  },
  {
    title: 'Experiência em Condomínios de São Paulo',
    specification: 'Especialistas em studios Nex One, My One e compactos',
    detail:
      'Conhecemos as plantas mais entregues da capital e operamos com documentação, horários e proteção exigidos por administradoras e síndicos.',
  },
];

export const STUDIO_FLOOR_PLAN_ZONES: FloorPlanZone[] = [
  {
    id: 'cozinha',
    label: 'Cozinha Integrada (MDF Ultra)',
    shortLabel: 'Cozinha',
    areaShare: '5,8 m²',
    scope:
      'Gabinete sob pia em MDF Hidrófugo Ultra, aéreos até o teto, espaço exato para cooktop, micro-ondas e geladeira compacta.',
    highlights: ['MDF Hidrófugo Ultra', 'Corrediças telescópicas', 'LED sob armário'],
    svgCoords: { x: 24, y: 24, w: 158, h: 96, labelX: 103, labelY: 72 },
  },
  {
    id: 'banheiro',
    label: 'Banheiro & Espelheira',
    shortLabel: 'Banheiro',
    areaShare: '3,6 m²',
    scope:
      'Gabinete suspenso em MDF Ultra com recorte para sifão e espelheira funcional com prateleiras internas para o dia a dia.',
    highlights: ['100% MDF Ultra', 'Recorte técnico de sifão', 'Fita PVC selada'],
    svgCoords: { x: 192, y: 24, w: 104, h: 96, labelX: 244, labelY: 72 },
  },
  {
    id: 'dormitorio',
    label: 'Dormitório & Guarda-Roupa',
    shortLabel: 'Dormitório',
    areaShare: '11,4 m²',
    scope:
      'Guarda-roupa 2 portas de correr até o teto (com opção em Azul Astral + espelho), maleiro superior, cabideiros e gaveteiro com amortecimento.',
    highlights: ['Portas com amortecimento', 'Espelho amplia o studio', 'Maleiro até o forro'],
    svgCoords: { x: 24, y: 130, w: 146, h: 136, labelX: 97, labelY: 198 },
  },
  {
    id: 'sala',
    label: 'Sala & Painel Ripado',
    shortLabel: 'Sala & TV',
    areaShare: '11,2 m²',
    scope:
      'Painel de TV ripado em Carvalho com rack suspenso, passagem oculta de cabos e apoio para home office ou refeições rápidas.',
    highlights: ['Fiação 100% oculta', 'Pronto para morar ou alugar', 'Montagem rápida'],
    svgCoords: { x: 180, y: 130, w: 116, h: 136, labelX: 238, labelY: 198 },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prazo',
    question: 'Qual é o prazo de entrega e montagem dos móveis planejados?',
    answer:
      'Após a conferência fina a laser no imóvel e aprovação do projeto executivo, nosso prazo médio de fabricação CNC e montagem completa é de 25 a 35 dias úteis. Para unidades recém-entregues como Nex One e My One, antecipamos o estudo 3D antes mesmo da entrega das chaves.',
  },
  {
    id: 'garantia',
    question: 'Como funciona a garantia da marcenaria?',
    answer:
      'Todos os projetos contam com garantia contratual de 5 anos cobrindo estrutura em MDF, colagem de fitas de borda PVC, corrediças telescópicas, dobradiças e sistemas de correr, com assistência técnica própria em São Paulo.',
  },
  {
    id: 'mdf-ultra',
    question: 'Vocês utilizam MDF resistente à umidade (Ultra) em cozinhas e banheiros?',
    answer:
      'Sim. Todas as áreas úmidas — gabinetes sob pia de cozinha, lavanderia, área gourmet e banheiros — são produzidas em MDF Hidrófugo (Ultra, miolo verde) com vedação em fita de borda PVC para máxima durabilidade contra vapor e água.',
  },
  {
    id: 'pagamento',
    question: 'Quais são as formas de pagamento disponíveis?',
    answer:
      'Oferecemos condição especial à vista via PIX/transferência, pagamento parcelado vinculado às etapas (entrada + entrega/montagem) ou parcelamento em até 12x no cartão de crédito.',
  },
  {
    id: 'regioes-sp',
    question: 'Quais regiões de São Paulo vocês atendem?',
    answer:
      'Atendemos toda a cidade de São Paulo — incluindo Pinheiros, Vila Mariana, Barra Funda, Moema, Brooklin, Itaim, Perdizes, Tatuapé, Santana e Centro Expandido — além de ABC Paulista e Alphaville.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
