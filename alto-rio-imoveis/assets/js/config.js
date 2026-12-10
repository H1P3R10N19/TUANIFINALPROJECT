/* ==========================================================================
   ALTO RIO IMÓVEIS — CONFIGURAÇÃO CENTRAL
   Edite os valores abaixo antes de publicar o site.
   ========================================================================== */
window.ALTO_RIO_CONFIG = {
  nomeMarca: "Alto Rio Imóveis",
  instagram: "@altorioimoveis",
  instagramUrl: "https://instagram.com/altorioimoveis",

  /* {{NUMERO_WHATSAPP}} — somente DDI + DDD + números */
  numeroWhatsapp: "5521999990000",
  whatsappExibicao: "(21) 99999-0000",

  /* {{TELEFONE}} */
  telefoneExibicao: "(21) 3555-0190",

  /* {{EMAIL}} */
  email: "contato@altorioimoveis.com.br",

  /* {{CRECI}} */
  creci: "CRECI-RJ 00000-J",

  /* {{ENDERECO}} */
  endereco: "Av. das Américas, 3500 — Barra da Tijuca, Rio de Janeiro, RJ",
  horarioAtendimento: "Segunda a sexta, 9h às 19h · Sábados sob agendamento",

  /* {{X}} — Números de credibilidade e prova social */
  imoveisNegociados: "140",
  anosMercado: "12",
  vgvNegociado: "R$ 680M+",
  avaliacaoMedia: "4,9 / 5,0",

  /* {{MES_ATUAL}} e {{VAGAS_RESTANTES}} — Escassez editável manualmente */
  mesAtual: "Dezembro",
  vagasRestantes: "4",

  /* {{TEXTO_GARANTIA}} */
  textoGarantia:
    "Se nenhum imóvel da curadoria fizer sentido para você, você não assume nenhum compromisso conosco.",

  mensagensWhatsapp: {
    header: "Olá! Gostaria de falar com um especialista da Alto Rio Imóveis.",
    hero: "Olá! Vim pelo site da Alto Rio e quero conhecer os imóveis disponíveis na Barra.",
    solucao: "Olá! Vim pelo site e quero uma curadoria personalizada de imóveis na Barra.",
    portfolio: "Olá! Vi o portfólio da Alto Rio no site e quero ver imóveis nesse perfil.",
    oferta: "Olá! Quero agendar minha reunião de diagnóstico da Consultoria de Curadoria Imobiliária.",
    escassez: "Olá! Quero garantir um dos horários disponíveis para atendimento este mês.",
    flutuante: "Olá! Gostaria de atendimento direto com a equipe Alto Rio Imóveis."
  },

  /* {{DEPOIMENTO_1..4}} — SUBSTITUIR POR DEPOIMENTO REAL ANTES DE PUBLICAR */
  depoimentos: [
    {
      nome: "Eduardo & Beatriz Camargo",
      perfil: "Compradores de residência familiar",
      condominio: "Península, Barra da Tijuca",
      texto:
        "Visitamos apenas três imóveis escolhidos pela Alto Rio após dois meses frustrantes em portais. Na segunda visita, encontramos a planta exata para nossa família e fechamos a escritura com tranquilidade.",
      foto: "corretor-senior"
    },
    {
      nome: "Marcelo Queiroz",
      perfil: "Investidor patrimonial",
      condominio: "Riserva Golf, Barra da Tijuca",
      texto:
        "A leitura de valor por metro quadrado e liquidez por prumada nos deu segurança para alocar capital em uma unidade off-market antes mesmo de chegar ao mercado aberto.",
      foto: "corretor-investimentos"
    },
    {
      nome: "Helena Duarte",
      perfil: "Compra à distância (São Paulo → Rio)",
      condominio: "Jardim Oceânico, Barra da Tijuca",
      texto:
        "Morando fora do Rio, eu precisava de um filtro técnico e honesto. Recebi vídeos de insolação, análise documental antecipada e resolvi tudo em uma única vinda à Barra.",
      foto: "corretora-curadoria"
    },
    {
      nome: "Rodrigo & Patrícia Almeida",
      perfil: "Proprietários vendedores",
      condominio: "Alphaville, Barra da Tijuca",
      texto:
        "Não queríamos nossa casa exposta em dezenas de anúncios duplicados. A Alto Rio trouxe apenas compradores já qualificados e conduziu a negociação com total discrição.",
      foto: "equipe-reuniao"
    }
  ]
};

window.altoRioWhatsappUrl = function (mensagem) {
  var num = String(window.ALTO_RIO_CONFIG.numeroWhatsapp || "").replace(/\D/g, "");
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(mensagem);
};
