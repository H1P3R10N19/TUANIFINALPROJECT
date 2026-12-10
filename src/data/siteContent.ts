export interface CondominioInfo {
  slug: string;
  nome: string;
  subtitulo: string;
  descricao: string;
  perfil: string;
  fotoSlug: string;
  destaqueHome: boolean;
}

export interface LancamentoInfo {
  id: string;
  nome: string;
  regiao: string;
  tipologia: string;
  metragem: string;
  entrega: string;
  valorInicial: string;
  descricao: string;
  fotoSlug: string;
}

export interface BrokerInfo {
  nome: string;
  cargo: string;
  creci: string;
  especialidade: string;
  fotoSlug: string;
}

export const CONDOMINIOS: CondominioInfo[] = [
  {
    slug: 'Península',
    nome: 'Península',
    subtitulo: 'Parque ecológico e balsa para a praia',
    descricao:
      'Bairro planejado cercado pela Lagoa da Tijuca, com dois parques arborizados, trilhas, quadras esportivas, galerias de conveniência e balsa exclusiva para a Praia da Barra.',
    perfil: 'Apartamentos de 3 a 4 suítes e coberturas amplas',
    fotoSlug: 'condominio-espelho-agua',
    destaqueHome: true,
  },
  {
    slug: 'Jardim Oceânico',
    nome: 'Jardim Oceânico',
    subtitulo: 'Ruas arborizadas a pé até o mar',
    descricao:
      'O charme de fazer tudo caminhando: padarias artesanais, bistrôs da Olegário Maciel, estação de metrô e acesso imediato à Praia do Pepê em edifícios baixos.',
    perfil: 'Apartamentos tipo, gardens e coberturas duplex boutique',
    fotoSlug: 'suite-varanda-brisa',
    destaqueHome: false,
  },
  {
    slug: 'Riserva Golf',
    nome: 'Riserva Golf',
    subtitulo: 'Vista panorâmica mar, lagoa e golfe',
    descricao:
      'Torres residenciais contemporâneas de altíssimo padrão de frente para o Campo de Golfe Olímpico e a Lagoa de Marapendi, com infraestrutura de clube completo.',
    perfil: 'Plantas de 260 m² a 650 m² e coberturas frontais',
    fotoSlug: 'cobertura-vista-mar',
    destaqueHome: true,
  },
  {
    slug: 'Ilha Pura',
    nome: 'Ilha Pura',
    subtitulo: 'Arquitetura contemporânea e parque central',
    descricao:
      'Empreendimentos rodeados por 72 mil m² de parque projetado por Burle Marx, lagos ornamentais, ciclovias internas e infraestrutura esportiva completa.',
    perfil: 'Apartamentos novos e lançamentos de 3 e 4 suítes',
    fotoSlug: 'condominio-jardim',
    destaqueHome: true,
  },
  {
    slug: 'Alphaville',
    nome: 'Alphaville',
    subtitulo: 'Casas autorais em lotes amplos',
    descricao:
      'Condomínio fechado de casas com ruas largas, cabeamento subterrâneo, clube privativo completo e lotes cercados pelo maciço verde da Barra.',
    perfil: 'Residências unifamiliares e terrenos de 600 m² a 1.200 m²',
    fotoSlug: '/assets/aistudio/casa1-card_2b28336d.webp',
    destaqueHome: true,
  },
  {
    slug: 'Malibu',
    nome: 'Malibu',
    subtitulo: 'Tradição, lotes generosos e reserva',
    descricao:
      'Um dos condomínios de casas mais tradicionais e disputados da Barra da Tijuca, reconhecido pela baixa densidade e alamedas silenciosas.',
    perfil: 'Casas de grande porte em terrenos a partir de 900 m²',
    fotoSlug: '/assets/aistudio/casa2-card_79f7bf0b.webp',
    destaqueHome: false,
  },
  {
    slug: 'Recreio',
    nome: 'Recreio',
    subtitulo: 'Eixo Praia da Reserva e condomínios novos',
    descricao:
      'Trecho tranquilo próximo à Praia da Reserva, com condomínios fechados recentes de casas contemporâneas e contato direto com áreas preservadas.',
    perfil: 'Casas com piscina e terrenos em condomínio fechado',
    fotoSlug: 'casa-fachada-deck',
    destaqueHome: false,
  },
];

export const LANCAMENTOS: LancamentoInfo[] = [
  {
    id: 'lanc-1',
    nome: 'Casa Atlântica Reserva',
    regiao: 'Av. Lúcio Costa · Posto 6',
    tipologia: 'Apartamentos de 4 suítes e coberturas lineares',
    metragem: '240 m² a 520 m²',
    entrega: 'Entrega prevista: Outubro de 2028',
    valorInicial: 'A partir de R$ 5.800.000',
    descricao:
      'Fachada em pedra calcária e brises de alumínio amadeirado de frente para o mar da Barra. Apenas duas unidades por andar com vista frontal permanente.',
    fotoSlug: 'cobertura-vista-mar',
  },
  {
    id: 'lanc-2',
    nome: 'Botânico Península Atelier',
    regiao: 'Península · Barra da Tijuca',
    tipologia: 'Apartamentos de 3 e 4 suítes com terraço gourmet',
    metragem: '185 m² a 360 m²',
    entrega: 'Entrega prevista: Março de 2028',
    valorInicial: 'A partir de R$ 3.450.000',
    descricao:
      'Implantado junto ao parque ecológico da Península, combina plantas flexíveis, pé-direito de 3 metros e lazer boutique reservado aos moradores.',
    fotoSlug: 'condominio-espelho-agua',
  },
  {
    id: 'lanc-3',
    nome: 'Villas do Golfe Residences',
    regiao: 'Riserva Golf · Barra da Tijuca',
    tipologia: 'Sky villas e coberturas duplex',
    metragem: '320 m² a 640 m²',
    entrega: 'Entrega prevista: Dezembro de 2027',
    valorInicial: 'A partir de R$ 7.200.000',
    descricao:
      'Arquitetura contemporânea voltada para o campo de golfe e a lagoa, com piscina privativa nas unidades garden e coberturas.',
    fotoSlug: 'condominio-entardecer',
  },
  {
    id: 'lanc-4',
    nome: 'Soleil Jardim Oceânico',
    regiao: 'Jardim Oceânico · Barra da Tijuca',
    tipologia: 'Edifício boutique · 8 unidades exclusivas',
    metragem: '165 m² a 310 m²',
    entrega: 'Entrega prevista: Julho de 2027',
    valorInicial: 'A partir de R$ 3.190.000',
    descricao:
      'A três minutos a pé da praia do Pepê. Acabamento em travertino, esquadrias acústicas e vagas com infraestrutura de carregamento elétrico.',
    fotoSlug: 'suite-varanda-brisa',
  },
];

// EQUIPE FICTÍCIA — SUBSTITUIR POR PROFISSIONAIS REAIS ANTES DE PUBLICAR
export const EQUIPE_CORRETORES: BrokerInfo[] = [
  {
    nome: 'Henrique Vasconcelos',
    cargo: 'Especialista em Casas e Condomínios Fechados',
    creci: 'CRECI-RJ 074.812-F (fictício)',
    especialidade: 'Alphaville, Malibu e eixo Reserva–Recreio',
    fotoSlug: 'corretor-senior',
  },
  {
    nome: 'Camila Lacerda',
    cargo: 'Curadoria Residencial e Atendimento Privado',
    creci: 'CRECI-RJ 081.345-F (fictício)',
    especialidade: 'Península, Jardim Oceânico e compradores de fora do Rio',
    fotoSlug: 'corretora-curadoria',
  },
  {
    nome: 'Rafael Mendonça',
    cargo: 'Consultor de Investimentos e Off-Market',
    creci: 'CRECI-RJ 086.904-F (fictício)',
    especialidade: 'Riserva Golf, Ilha Pura e análise de liquidez patrimonial',
    fotoSlug: 'corretor-investimentos',
  },
];
