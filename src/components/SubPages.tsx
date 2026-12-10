import React, { useState } from 'react';
import { ArrowRight, Check, Clock, Mail, MapPin, Phone, ShieldCheck, TrendingUp, X } from 'lucide-react';
import { BrandSymbol, ResponsivePhoto, WhatsappIcon } from './BrandMark';
import { CONDOMINIOS, EQUIPE_CORRETORES, LANCAMENTOS } from '../data/siteContent';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/config';
import type { NavParams, PageRoute } from './Header';

export function LancamentosPage() {
  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
            Empreendimentos na planta e em construção
          </p>
          <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
            Lançamentos selecionados na Barra
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {LANCAMENTOS.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E4D6C6]">
                <ResponsivePhoto
                  slug={item.fotoSlug}
                  alt={item.nome}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-[#7A3447]">
                    <span>{item.regiao}</span>
                    <span>{item.entrega}</span>
                  </div>
                  <h2 className="text-2xl font-light text-[#521A2B]">{item.nome}</h2>
                  <p className="text-sm text-[#6B5E61] leading-relaxed">{item.descricao}</p>
                  <div className="pt-2 text-xs text-[#2A1F22] space-y-1">
                    <p>
                      <strong className="font-medium text-[#521A2B]">Tipologia:</strong> {item.tipologia}
                    </p>
                    <p>
                      <strong className="font-medium text-[#521A2B]">Metragens:</strong> {item.metragem}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#521A2B]/12 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-[#521A2B] tabular-nums">
                    {item.valorInicial}
                  </span>
                  <a
                    href={buildWhatsappUrl(
                      `Olá! Gostaria de receber a tabela de preços e plantas do lançamento ${item.nome}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 bg-[#521A2B] text-[#F0EDE4] text-sm font-medium rounded-[4px] hover:bg-[#3A111E] inline-flex items-center gap-2"
                  >
                    <WhatsappIcon className="w-4 h-4" />
                    <span>Receber tabela</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function CondominiosPage({
  onNavigate,
}: {
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}) {
  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
            Guia de endereços
          </p>
          <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
            Condomínios da Barra da Tijuca e Recreio
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CONDOMINIOS.map((c) => (
            <article
              key={c.slug}
              className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E4D6C6]">
                <ResponsivePhoto
                  slug={c.fotoSlug}
                  alt={c.nome}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A3447]">
                    {c.subtitulo}
                  </p>
                  <h2 className="text-2xl font-light text-[#521A2B]">{c.nome}</h2>
                  <p className="text-sm text-[#6B5E61] leading-relaxed">{c.descricao}</p>
                  <p className="text-xs text-[#2A1F22] pt-1">
                    <strong className="text-[#521A2B] font-medium">Perfil:</strong> {c.perfil}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('imoveis', { condominio: c.slug })}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#521A2B] text-[#F0EDE4] text-sm font-medium rounded-[4px] hover:bg-[#3A111E] inline-flex items-center justify-center gap-2"
                >
                  <span>Ver imóveis neste condomínio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function InvestirPage() {
  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">
              Inteligência patrimonial
            </p>
            <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B] text-balance">
              Por que investir em imóveis na Barra da Tijuca
            </h1>
            <p className="text-base text-[#2A1F22] leading-relaxed">
              A Barra reúne terrenos escassos frente mar e lagoa, condomínios planejados com infraestrutura completa e demanda constante de famílias e executivos. Quando a compra parte do preço real de fechamento e da planta certa, o imóvel entrega liquidez e proteção patrimonial.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-[4px] overflow-hidden border border-[#ECB57D]/60">
            <ResponsivePhoto
              slug="equipe-reuniao"
              alt="Consultores analisando relatórios de valorização por condomínio"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: TrendingUp,
              title: 'Renda com locação residencial',
              desc: 'Apartamentos de 3 e 4 suítes em condomínios como Península e Jardim Oceânico mantêm baixa vacância anual e contratos indexados.',
            },
            {
              icon: ShieldCheck,
              title: 'Valorização por escassez de solo',
              desc: 'Lotes amplos em condomínios horizontais e unidades frontais na orla possuem reposição limitada e preservação de valor no longo prazo.',
            },
            {
              icon: Clock,
              title: 'Imóvel de temporada e uso misto',
              desc: 'Unidades compactas e coberturas próximas ao metrô e à praia combinam uso familiar com rentabilidade em estadias selecionadas.',
            },
          ].map((perfil) => {
            const Icon = perfil.icon;
            return (
              <div
                key={perfil.title}
                className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] p-7 space-y-3"
              >
                <Icon className="w-5 h-5 text-[#521A2B]" strokeWidth={1.5} />
                <h2 className="text-xl font-semibold text-[#521A2B]">{perfil.title}</h2>
                <p className="text-sm text-[#6B5E61] leading-relaxed">{perfil.desc}</p>
              </div>
            );
          })}
        </section>

        <section className="bg-[#3A111E] text-[#F0EDE4] rounded-[4px] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#ECB57D]">
              Diagnóstico de alocação
            </p>
            <h2 className="text-2xl sm:text-3xl font-light">
              Receba um comparativo de liquidez e valor por m² na Barra
            </h2>
          </div>
          <a
            href={buildWhatsappUrl(
              'Olá! Gostaria de conversar sobre oportunidades de investimento imobiliário na Barra da Tijuca.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-7 py-3.5 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] inline-flex items-center gap-2 whitespace-nowrap"
          >
            <WhatsappIcon className="w-4 h-4" />
            <span>Falar com consultor</span>
          </a>
        </section>
      </div>
    </main>
  );
}

export function SobrePage() {
  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
        {/* História */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 aspect-square bg-[#521A2B] rounded-[4px] border border-[#ECB57D]/45 flex flex-col items-center justify-center p-12">
            <BrandSymbol variant="marfim" className="w-36 h-36" />
            <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-[#ECB57D]">
              ALTO RIO IMÓVEIS
            </p>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">Quem somos</p>
            <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
              Uma imobiliária boutique desenhada para decisões criteriosas.
            </h1>
            <p className="text-base text-[#2A1F22] leading-relaxed">
              A Alto Rio nasceu na Barra da Tijuca para atender compradores, investidores e proprietários que valorizam tempo, discrição e análise técnica. Em vez de um catálogo infinito, trabalhamos com uma carteira enxuta, visitas previamente filtradas e acesso direto a imóveis que não estão expostos em portais.
            </p>
            <p className="text-base text-[#2A1F22] leading-relaxed">
              Atuamos lado a lado com cada cliente — da definição de tese de compra ou venda à conferência documental e assinatura em cartório.
            </p>
          </div>
        </section>

        {/* Equipe fictícia */}
        <section className="space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-2">
              Nossa equipe
            </p>
            <h2 className="text-3xl font-light text-[#521A2B]">Especialistas dedicados</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {EQUIPE_CORRETORES.map((m) => (
              <article
                key={m.nome}
                className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] overflow-hidden"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-[#E4D6C6]">
                  <ResponsivePhoto
                    slug={m.fotoSlug}
                    alt={`${m.nome} — ${m.cargo}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-1.5">
                  <h3 className="text-xl font-semibold text-[#521A2B]">{m.nome}</h3>
                  <p className="text-sm text-[#7A3447]">{m.cargo}</p>
                  <p className="text-xs text-[#6B5E61] pt-1">{m.especialidade}</p>
                  <p className="text-[11px] text-[#6B5E61] tracking-wide pt-2">{m.creci}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Escritório e Marca */}
        <section className="space-y-6">
          <h2 className="text-3xl font-light text-[#521A2B]">Nosso escritório na Barra</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#521A2B]/15">
              <ResponsivePhoto
                slug="/assets/aistudio/hero-casa_6d5da22f.webp"
                alt="Identidade Alto Rio Imóveis — Barra da Tijuca"
                width={848}
                height={445}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#521A2B]/15">
              <ResponsivePhoto
                slug="equipe-reuniao"
                alt="Sala de reunião da Alto Rio Imóveis"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#521A2B]/15">
              <ResponsivePhoto
                slug="escritorio-detalhe"
                alt="Detalhe do atendimento e entrega de chaves na Alto Rio"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export function AnunciePage() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [condominio, setCondominio] = useState('');
  const [tipo, setTipo] = useState('Apartamento');
  const [valorEstimado, setValorEstimado] = useState('');
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || whatsapp.replace(/\D/g, '').length < 10 || !condominio.trim()) {
      setErro('Preencha nome, WhatsApp válido e condomínio/endereço.');
      return;
    }
    setErro('');
    setEnviado(true);
    const msg = `Olá! Sou ${nome.trim()} e quero anunciar um imóvel (${tipo}) em ${condominio.trim()}${
      valorEstimado ? `, valor estimado ${valorEstimado}` : ''
    }. Meu WhatsApp: ${whatsapp.trim()}.`;
    window.open(buildWhatsappUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">
            Para proprietários
          </p>
          <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
            Venda com discrição e comprador qualificado.
          </h1>
          <p className="text-base text-[#2A1F22] leading-relaxed">
            Seu imóvel não precisa estar pulverizado com preços divergentes em dezenas de portais. Na Alto Rio, conduzimos a produção fotográfica editorial, a precificação por histórico real de venda e a apresentação direta para clientes pré-avaliados.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-[#2A1F22]">
            {[
              'Avaliação baseada em transações reais do condomínio',
              'Opção de venda reservada (off-market), sem exposição pública',
              'Visitas acompanhadas exclusivamente por consultor sênior',
              'Suporte jurídico completo até a assinatura da escritura',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#7A3447] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-6 bg-[#FFFFFF] border border-[#521A2B]/15 rounded-[4px] p-7 sm:p-9 space-y-4 self-start"
        >
          <h2 className="text-2xl font-light text-[#521A2B]">Avaliar meu imóvel</h2>

          <div>
            <label htmlFor="an-nome" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
              Nome completo
            </label>
            <input
              id="an-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
            />
          </div>

          <div>
            <label htmlFor="an-whats" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
              WhatsApp com DDD
            </label>
            <input
              id="an-whats"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="(21) 99999-0000"
              className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="an-tipo" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
                Tipo
              </label>
              <select
                id="an-tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
              >
                <option value="Apartamento">Apartamento</option>
                <option value="Casa">Casa</option>
                <option value="Cobertura">Cobertura</option>
                <option value="Terreno">Terreno</option>
              </select>
            </div>
            <div>
              <label htmlFor="an-valor" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
                Valor estimado (opcional)
              </label>
              <input
                id="an-valor"
                type="text"
                value={valorEstimado}
                onChange={(e) => setValorEstimado(e.target.value)}
                placeholder="Ex.: R$ 5.500.000"
                className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="an-condo" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
              Condomínio / Endereço
            </label>
            <input
              id="an-condo"
              type="text"
              value={condominio}
              onChange={(e) => setCondominio(e.target.value)}
              placeholder="Ex.: Península, Alphaville, Riserva Golf"
              className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
            />
          </div>

          {erro && <p className="text-xs text-[#7A3447] font-medium">{erro}</p>}
          {enviado && !erro && (
            <p className="text-xs text-[#521A2B] font-medium">
              Solicitação encaminhada ao WhatsApp da curadoria.
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 bg-[#521A2B] text-[#F0EDE4] font-medium text-sm rounded-[4px] hover:bg-[#3A111E] inline-flex items-center justify-center gap-2"
          >
            <WhatsappIcon className="w-4 h-4" />
            <span>Enviar para avaliação via WhatsApp</span>
          </button>
        </form>
      </div>
    </main>
  );
}

export function ContatoPage() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [mapaCarregado, setMapaCarregado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || telefone.replace(/\D/g, '').length < 10) {
      setErro('Informe seu nome e WhatsApp ou telefone com DDD.');
      return;
    }
    setErro('');
    const txt = `Olá! Sou ${nome.trim()} (${telefone.trim()}). ${
      mensagem.trim() || 'Gostaria de falar com a equipe Alto Rio Imóveis.'
    }`;
    window.open(buildWhatsappUrl(txt), '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
            Atendimento direto
          </p>
          <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
            Fale com a Alto Rio
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] p-7 space-y-5">
              <div className="flex items-start gap-3">
                <WhatsappIcon className="w-5 h-5 text-[#521A2B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">WhatsApp</p>
                  <a
                    href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.header)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-[#521A2B] hover:underline"
                  >
                    {SITE_CONFIG.whatsappExibicao}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#521A2B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">Telefone</p>
                  <p className="text-base text-[#2A1F22]">{SITE_CONFIG.telefoneExibicao}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#521A2B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">E-mail</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-base text-[#2A1F22] hover:text-[#521A2B]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#521A2B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">Endereço</p>
                  <p className="text-sm text-[#2A1F22]">{SITE_CONFIG.endereco}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#521A2B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">Horário</p>
                  <p className="text-sm text-[#2A1F22]">{SITE_CONFIG.horarioAtendimento}</p>
                </div>
              </div>
            </div>

            {/* Click-to-load lightweight map */}
            <div className="bg-[#E4D6C6]/70 border border-[#521A2B]/15 rounded-[4px] overflow-hidden">
              {!mapaCarregado ? (
                <div className="p-8 text-center space-y-3">
                  <MapPin className="w-6 h-6 text-[#521A2B] mx-auto" />
                  <p className="text-sm text-[#2A1F22]">
                    Barra da Tijuca — Rio de Janeiro, RJ
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapaCarregado(true)}
                    className="min-h-[44px] px-5 py-2 bg-[#521A2B] text-[#F0EDE4] text-xs uppercase tracking-[0.18em] rounded-[4px] hover:bg-[#3A111E]"
                  >
                    Carregar mapa interativo
                  </button>
                </div>
              ) : (
                <iframe
                  title="Mapa Alto Rio Imóveis — Barra da Tijuca"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-43.38,-23.02,-43.31,-22.98&layer=mapnik"
                  className="w-full h-60 border-0"
                  loading="lazy"
                />
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#521A2B]/15 rounded-[4px] p-7 sm:p-10 space-y-5 self-start"
          >
            <h2 className="text-2xl font-light text-[#521A2B]">Enviar mensagem direta</h2>

            <div>
              <label htmlFor="ct-nome" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
                Nome
              </label>
              <input
                id="ct-nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
              />
            </div>

            <div>
              <label htmlFor="ct-tel" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
                WhatsApp com DDD
              </label>
              <input
                id="ct-tel"
                type="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                placeholder="(21) 99999-0000"
                className="w-full min-h-[44px] px-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
              />
            </div>

            <div>
              <label htmlFor="ct-msg" className="block text-xs uppercase tracking-[0.18em] text-[#6B5E61] mb-1">
                O que você procura?
              </label>
              <textarea
                id="ct-msg"
                rows={4}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Ex.: Cobertura ou apartamento de 4 suítes na Península ou Riserva Golf."
                className="w-full p-3.5 border border-[#521A2B]/20 rounded-[4px] text-sm"
              />
            </div>

            {erro && <p className="text-xs text-[#7A3447] font-medium">{erro}</p>}

            <button
              type="submit"
              className="w-full min-h-[48px] px-6 py-3.5 bg-[#521A2B] text-[#F0EDE4] font-medium text-sm rounded-[4px] hover:bg-[#3A111E] inline-flex items-center justify-center gap-2"
            >
              <WhatsappIcon className="w-4 h-4" />
              <span>Iniciar conversa no WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export function PrivacidadeModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#3A111E]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        className="bg-[#F0EDE4] text-[#2A1F22] border border-[#ECB57D] rounded-[4px] max-w-xl w-full p-7 sm:p-9 space-y-4 max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-[#521A2B]/15 pb-3">
          <h2 id="privacy-title" className="text-2xl font-light text-[#521A2B]">
            Política de Privacidade
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#521A2B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-[#2A1F22]">
          <p>
            A <strong>Alto Rio Imóveis</strong> trata os dados fornecidos em formulários e contatos diretos com finalidade exclusivamente imobiliária, para retorno de atendimento, envio de opções compatíveis ao seu perfil e condução de negociações.
          </p>
          <p>
            Não comercializamos nem compartilhamos listas de contatos com terceiros. Seus favoritos salvos no site permanecem armazenados apenas localmente no seu próprio navegador.
          </p>
          <p>
            Para solicitar atualização ou exclusão de qualquer contato, escreva para{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#521A2B] underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
