export interface Testimonial {
  id: string;
  nome: string;
  perfil: string;
  condominio: string;
  texto: string;
  fotoSlug: string;
}

export const SITE_CONFIG = {
  nomeMarca: 'Alto Rio Imóveis',
  instagram: '@altorioimoveis',
  instagramUrl: 'https://instagram.com/altorioimoveis',
  numeroWhatsapp: '5521999990000', // {{NUMERO_WHATSAPP}}
  telefoneExibicao: '(21) 3555-0190', // {{TELEFONE}}
  whatsappExibicao: '(21) 99999-0000', // {{NUMERO_WHATSAPP}}
  email: 'contato@altorioimoveis.com.br', // {{EMAIL}}
  creci: 'CRECI-RJ 00000-J', // {{CRECI}}
  endereco: 'Av. das Américas, 3500 — Barra da Tijuca, Rio de Janeiro, RJ', // {{ENDERECO}}
  horarioAtendimento: 'Segunda a sexta, 9h às 19h · Sábados sob agendamento',
  imoveisNegociados: '140', // {{X}}
  anosMercado: '12',
  vgvNegociado: 'R$ 680M+',
  avaliacaoMedia: '4,9 / 5,0',
  mesAtual: 'Dezembro', // {{MES_ATUAL}}
  vagasRestantes: '4', // {{VAGAS_RESTANTES}}
  textoGarantia:
    'Se nenhum imóvel da curadoria fizer sentido para você, você não assume nenhum compromisso conosco.', // {{TEXTO_GARANTIA}}
  mensagensWhatsapp: {
    header: 'Olá! Gostaria de falar com um especialista da Alto Rio Imóveis.',
    hero: 'Olá! Vim pelo site da Alto Rio e quero conhecer os imóveis disponíveis na Barra.',
    solucao: 'Olá! Vim pelo site e quero uma curadoria personalizada de imóveis na Barra.',
    portfolio: 'Olá! Vi o portfólio da Alto Rio no site e quero ver imóveis nesse perfil.',
    oferta: 'Olá! Quero agendar minha reunião de diagnóstico da Consultoria de Curadoria Imobiliária.',
    escassez: 'Olá! Quero garantir um dos horários disponíveis para atendimento este mês.',
    flutuante: 'Olá! Gostaria de atendimento direto com a equipe Alto Rio Imóveis.',
  },
  // SUBSTITUIR POR DEPOIMENTOS REAIS ANTES DE PUBLICAR ({{DEPOIMENTO_1..4}})
  depoimentos: [
    {
      id: 'dep-1',
      nome: 'Eduardo & Beatriz Camargo',
      perfil: 'Compradores de residência familiar',
      condominio: 'Península, Barra da Tijuca',
      texto:
        'Visitamos apenas três imóveis escolhidos pela Alto Rio após dois meses frustrantes em portais. Na segunda visita, encontramos a planta exata para nossa família e fechamos a escritura com tranquilidade.',
      fotoSlug: 'corretor-senior',
    },
    {
      id: 'dep-2',
      nome: 'Marcelo Queiroz',
      perfil: 'Investidor patrimonial',
      condominio: 'Riserva Golf, Barra da Tijuca',
      texto:
        'A leitura de valor por metro quadrado e liquidez por prumada nos deu segurança para alocar capital em uma unidade off-market antes mesmo de chegar ao mercado aberto.',
      fotoSlug: 'corretor-investimentos',
    },
    {
      id: 'dep-3',
      nome: 'Helena Duarte',
      perfil: 'Compra à distância (São Paulo → Rio)',
      condominio: 'Jardim Oceânico, Barra da Tijuca',
      texto:
        'Morando fora do Rio, eu precisava de um filtro técnico e honesto. Recebi vídeos de insolação, análise documental antecipada e resolvi tudo em uma única vinda à Barra.',
      fotoSlug: 'corretora-curadoria',
    },
    {
      id: 'dep-4',
      nome: 'Rodrigo & Patrícia Almeida',
      perfil: 'Proprietários vendedores',
      condominio: 'Alphaville, Barra da Tijuca',
      texto:
        'Não queríamos nossa casa exposta em dezenas de anúncios duplicados. A Alto Rio trouxe apenas compradores já qualificados e conduziu a negociação com total discrição.',
      fotoSlug: 'equipe-reuniao',
    },
  ] as Testimonial[],
};

export function buildWhatsappUrl(message: string): string {
  const num = SITE_CONFIG.numeroWhatsapp.replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
