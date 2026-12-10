import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Filter,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { Hero3D } from './Hero3D';
import { BrandSymbol, CurvedDivider, ResponsivePhoto, WhatsappIcon } from './BrandMark';
import { PropertyCard } from './PropertyCard';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/config';
import { IMOVEIS } from '../data/imoveis';
import { CONDOMINIOS } from '../data/siteContent';
import type { NavParams, PageRoute } from './Header';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (codigo: string) => void;
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}

export function HomePage({ favorites, onToggleFavorite, onNavigate }: HomePageProps) {
  const [portfolioTab, setPortfolioTab] = useState<'Todos' | 'Casa' | 'Apartamento' | 'Cobertura'>('Todos');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const featuredProperties = IMOVEIS.filter((imovel) => {
    if (portfolioTab === 'Todos') return imovel.destaque;
    return imovel.tipo === portfolioTab;
  }).slice(0, 6);

  const featuredCondos = CONDOMINIOS.filter((c) => c.destaqueHome);

  const currentTestimonial = SITE_CONFIG.depoimentos[testimonialIdx];

  return (
    <main>
      {/* 6.1 Hero de impacto (com efeito 3D) + barra de busca rápida */}
      <Hero3D onNavigate={onNavigate} />

      {/* 6.2 A Dor */}
      <section className="py-20 sm:py-24 bg-[#F0EDE4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
              O cenário atual
            </p>
            <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B] leading-tight text-balance">
              Comprar bem na Barra exige mais do que bons anúncios.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Filter,
                text: 'Dezenas de imóveis enviados que não têm nada a ver com o que você pediu.',
              },
              {
                icon: CalendarClock,
                text: 'Fins de semana perdidos em visitas que uma boa triagem teria evitado.',
              },
              {
                icon: TrendingUp,
                text: 'A dúvida se o valor pedido reflete o mercado real daquele condomínio.',
              },
              {
                icon: Scale,
                text: 'Documentação e negociação conduzidas sem a atenção que um investimento desse porte merece.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] p-6 flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-[4px] border border-[#ECB57D]/70 flex items-center justify-center text-[#521A2B]">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <p className="text-[15px] text-[#2A1F22] leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CurvedDivider />

      {/* 6.3 A Solução */}
      <section className="py-20 sm:py-24 bg-[#F0EDE4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
                Método Alto Rio
              </p>
              <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B] leading-tight text-balance">
                Na Alto Rio, você só visita o que já faz sentido.
              </h2>
            </div>
          </div>

          {/* 4-step timeline: horizontal desktop, vertical mobile */}
          <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            <div
              className="hidden lg:block absolute top-7 left-6 right-6 h-px bg-[#ECB57D]/60"
              aria-hidden="true"
            />
            {[
              {
                num: '01',
                title: 'Escuta',
                desc: 'Entendemos objetivo, perfil e prazo antes de selecionar qualquer opção.',
              },
              {
                num: '02',
                title: 'Curadoria',
                desc: 'Selecionamos imóveis aderentes ao seu critério, inclusive fora dos portais (off-market).',
              },
              {
                num: '03',
                title: 'Visita guiada',
                desc: 'Você conhece apenas os imóveis que passaram pelo nosso filtro técnico e de planta.',
              },
              {
                num: '04',
                title: 'Negociação e fechamento',
                desc: 'Acompanhamos análise documental, proposta e escritura até a entrega das chaves.',
              },
            ].map((step) => (
              <div key={step.num} className="relative flex lg:flex-col gap-5 lg:gap-4">
                <div className="relative z-10 w-14 h-14 shrink-0 rounded-[4px] bg-[#F0EDE4] border border-[#ECB57D] flex items-center justify-center">
                  <span className="text-2xl font-light text-[#521A2B] tabular-nums">
                    {step.num}
                  </span>
                </div>
                <div className="space-y-2 pt-1 lg:pt-2">
                  <h3 className="text-xl font-semibold text-[#521A2B]">{step.title}</h3>
                  <p className="text-[15px] text-[#6B5E61] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <a
              href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.solucao)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-7 py-3.5 bg-[#521A2B] text-[#F0EDE4] font-medium text-sm rounded-[4px] hover:bg-[#3A111E] transition-colors inline-flex items-center gap-2.5"
            >
              <WhatsappIcon className="w-4 h-4" />
              <span>Quero uma curadoria personalizada</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6.4 Benefícios (6 cards em fundo areia/nude) */}
      <section className="py-20 sm:py-24 bg-[#E4D6C6]/65 border-y border-[#521A2B]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
              Diferenciais da assessoria
            </p>
            <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B] text-balance">
              Critério técnico em cada etapa da compra ou venda
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Acesso a imóveis off-market',
                desc: 'Unidades reservadas que não circulam em portais abertos, apresentadas diretamente aos clientes em carteira.',
              },
              {
                title: 'Análise de valor por condomínio',
                desc: 'Leitura objetiva de metro quadrado realizado, liquidez da planta e histórico de valorização do endereço.',
              },
              {
                title: 'Atendimento individual com especialista',
                desc: 'Você trata com um único consultor que conhece o estoque real e o perfil do seu patrimônio.',
              },
              {
                title: 'Agenda otimizada: menos visitas, mais acerto',
                desc: 'Pré-seleção rigorosa com vídeo de insolação, vista real e estudo de planta antes do deslocamento.',
              },
              {
                title: 'Apoio jurídico e documental completo',
                desc: 'Conferência antecipada de certidões, matrículas e termos para uma negociação sem sobressaltos.',
              },
              {
                title: 'Discrição total na negociação',
                desc: 'Confidencialidade preservada para compradores, investidores e proprietários vendedores.',
              },
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="bg-[#F0EDE4] border border-[#521A2B]/12 rounded-[4px] p-7 space-y-2.5"
              >
                <span className="block text-[11px] uppercase tracking-[0.26em] text-[#7A3447] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-[#521A2B]">{benefit.title}</h3>
                <p className="text-sm text-[#6B5E61] leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 Para quem é indicado */}
      <section className="py-20 sm:py-24 bg-[#F0EDE4]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
              Perfis atendidos
            </p>
            <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B] text-balance">
              Para quem a Alto Rio foi pensada
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Investidores',
                desc: 'Que buscam patrimônio sólido e liquidez em endereços consolidados da Barra.',
                foto: 'equipe-reuniao',
              },
              {
                title: 'Famílias',
                desc: 'Em busca do endereço definitivo na Barra, com plantas amplas e lazer completo.',
                foto: 'cobertura-living',
              },
              {
                title: 'De fora do Rio ou exterior',
                desc: 'Que chegam de outra cidade ou país e precisam de alguém de confiança no Rio.',
                foto: 'suite-varanda-brisa',
              },
              {
                title: 'Proprietários',
                desc: 'Que querem vender para o comprador certo, com discrição e avaliação realista.',
                foto: 'entrega-chaves',
              },
            ].map((card, idx) => (
              <article
                key={idx}
                className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E4D6C6]">
                  <ResponsivePhoto
                    slug={card.foto}
                    alt={`${card.title} — Alto Rio Imóveis`}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-xl font-semibold text-[#521A2B]">{card.title}</h3>
                  <p className="text-sm text-[#6B5E61] leading-relaxed">{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6.6 Provas sociais (carrossel 4 depoimentos + números em destaque) */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-y border-[#521A2B]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
          {/* Números em destaque */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-[#521A2B]/12">
            {[
              { valor: `+${SITE_CONFIG.imoveisNegociados}`, label: 'Imóveis negociados' },
              { valor: `${SITE_CONFIG.anosMercado} anos`, label: 'De atuação na Barra' },
              { valor: SITE_CONFIG.vgvNegociado, label: 'Em patrimônio assessorado' },
              { valor: SITE_CONFIG.avaliacaoMedia, label: 'Avaliação média dos clientes' },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-3xl sm:text-5xl font-light text-[#521A2B] tabular-nums">
                  {stat.valor}
                </p>
                <div className="w-8 h-px bg-[#ECB57D] my-2" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-[#6B5E61]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Carrossel de depoimentos (exemplos marcados para substituição) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">
                Relatos de clientes
              </p>
              <h2 className="text-3xl font-light text-[#521A2B] text-balance">
                Decisões conduzidas com serenidade
              </h2>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? SITE_CONFIG.depoimentos.length - 1 : prev - 1
                    )
                  }
                  aria-label="Depoimento anterior"
                  className="min-w-[44px] min-h-[44px] rounded-[4px] border border-[#521A2B]/25 text-[#521A2B] hover:border-[#521A2B] inline-flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === SITE_CONFIG.depoimentos.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Próximo depoimento"
                  className="min-w-[44px] min-h-[44px] rounded-[4px] border border-[#521A2B]/25 text-[#521A2B] hover:border-[#521A2B] inline-flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="text-xs text-[#6B5E61] ml-2 tabular-nums">
                  0{testimonialIdx + 1} / 0{SITE_CONFIG.depoimentos.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#F0EDE4] border border-[#521A2B]/12 rounded-[4px] p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#ECB57D] shrink-0">
                  <ResponsivePhoto
                    slug={currentTestimonial.fotoSlug}
                    alt={currentTestimonial.nome}
                    sizes="64px"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold text-[#521A2B]">{currentTestimonial.nome}</p>
                  <p className="text-xs text-[#6B5E61]">
                    {currentTestimonial.perfil} · {currentTestimonial.condominio}
                  </p>
                </div>
              </div>
              <blockquote className="text-base sm:text-lg text-[#2A1F22] font-light leading-relaxed">
                “{currentTestimonial.texto}”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 6.7 Imóveis em destaque (Portfólio) */}
      <section className="py-20 sm:py-24 bg-[#F0EDE4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-3">
                Portfólio selecionado
              </p>
              <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B]">
                Exclusividades Alto Rio
              </h2>
            </div>

            {/* Category filter tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {(['Todos', 'Casa', 'Apartamento', 'Cobertura'] as const).map((tab) => {
                const label =
                  tab === 'Todos'
                    ? 'Destaques'
                    : tab === 'Casa'
                    ? 'Casas'
                    : tab === 'Apartamento'
                    ? 'Apartamentos'
                    : 'Coberturas';
                const active = portfolioTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPortfolioTab(tab)}
                    className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.18em] rounded-[4px] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#521A2B] text-[#F0EDE4]'
                        : 'bg-[#FFFFFF] text-[#521A2B] border border-[#521A2B]/20 hover:border-[#521A2B]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProperties.map((imovel) => (
              <PropertyCard
                key={imovel.codigo}
                property={imovel}
                isFavorite={favorites.includes(imovel.codigo)}
                onToggleFavorite={onToggleFavorite}
                onViewDetails={(codigo) => onNavigate('imovel', { codigo })}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('imoveis')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#521A2B] hover:text-[#7A3447] underline underline-offset-8 decoration-[#ECB57D]"
            >
              <span>Ver todos os imóveis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.portfolio)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-7 py-3.5 bg-[#521A2B] text-[#F0EDE4] font-medium text-sm rounded-[4px] hover:bg-[#3A111E] transition-colors inline-flex items-center gap-2.5"
            >
              <WhatsappIcon className="w-4 h-4" />
              <span>Quero ver imóveis como esses</span>
            </a>
          </div>

          {/* Faixa de condomínios em destaque */}
          <div className="mt-16 pt-14 border-t border-[#521A2B]/12">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-2">
                  Endereços de referência
                </p>
                <h3 className="text-2xl font-light text-[#521A2B]">
                  Condomínios em destaque na Barra
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('condominios')}
                className="text-xs uppercase tracking-[0.2em] text-[#521A2B] hover:underline"
              >
                Explorar todos
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredCondos.map((condo) => (
                <button
                  key={condo.slug}
                  type="button"
                  onClick={() => onNavigate('imoveis', { condominio: condo.slug })}
                  className="group relative aspect-[4/3] rounded-[4px] overflow-hidden text-left border border-[#521A2B]/15"
                >
                  <ResponsivePhoto
                    slug={condo.fotoSlug}
                    alt={`${condo.nome} — Barra da Tijuca`}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A111E]/90 via-[#3A111E]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xl font-light text-[#F0EDE4]">{condo.nome}</p>
                    <p className="text-xs text-[#ECB57D] mt-0.5">{condo.subtitulo}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6.8 Oferta (fundo vinho-escuro + símbolo "A" em tom sobre tom) */}
      <section className="relative py-24 bg-[#3A111E] text-[#F0EDE4] overflow-hidden">
        {/* Tone-on-tone calligraphic A watermark motif */}
        <div
          className="pointer-events-none absolute -right-16 -bottom-16 w-[380px] h-[380px] opacity-25"
          aria-hidden="true"
        >
          <BrandSymbol variant="watermark" className="w-full h-full" />
        </div>

        <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#ECB57D] mb-3">
            Consultoria sob medida
          </p>
          <h2 className="text-3xl sm:text-4xl font-light text-[#F0EDE4] text-balance mb-10">
            Consultoria de Curadoria Imobiliária
          </h2>

          <div className="bg-[#521A2B]/80 border border-[#ECB57D]/35 rounded-[4px] p-8 sm:p-10 text-left space-y-6">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[15px] text-[#F0EDE4]/95">
              {[
                'Reunião individual de diagnóstico patrimonial',
                'Seleção personalizada em estoque aberto e off-market',
                'Relatório comparativo de valor por condomínio',
                'Visitas guiadas apenas aos imóveis pré-aprovados',
                'Acompanhamento jurídico e documental até a escritura',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#ECB57D] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#F0EDE4]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="inline-block bg-[#ECB57D] text-[#521A2B] px-4 py-2 rounded-[4px] text-sm font-semibold">
                A primeira reunião de diagnóstico é sem custo.
              </div>

              <a
                href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.oferta)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3.5 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Agendar minha consultoria</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6.9 Quem somos (sem foto nem nome da fundadora — painel vinho com símbolo "A") */}
      <section className="py-20 sm:py-24 bg-[#F0EDE4]">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/4.2] bg-[#521A2B] rounded-[4px] border border-[#ECB57D]/45 flex flex-col items-center justify-center p-12 relative overflow-hidden">
              <div className="absolute inset-4 border border-[#ECB57D]/25 rounded-[2px] pointer-events-none" />
              <BrandSymbol variant="marfim" className="w-36 h-36 sm:w-44 sm:h-44" />
              <p className="mt-6 text-[11px] uppercase tracking-[0.35em] text-[#ECB57D]">
                ALTO RIO · BARRA DA TIJUCA
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">
              Sobre a imobiliária
            </p>
            <h2 className="text-3xl sm:text-4xl font-light text-[#521A2B]">
              Prazer, somos a Alto Rio.
            </h2>
            <div className="space-y-4 text-base text-[#2A1F22] leading-relaxed">
              <p>
                Nascemos na Barra da Tijuca com a convicção de que adquirir ou vender um imóvel de alto padrão exige escuta atenta, leitura precisa de mercado e discrição absoluta. Conhecemos cada condomínio, cada orientação solar e o valor real por trás de cada endereço.
              </p>
              <p>
                A Alto Rio surgiu para romper com o modelo de volume dos grandes portais. Em vez de multiplicar visitas sem critério, estruturamos uma curadoria independente que filtra tecnicamente o mercado aberto e mantém relacionamento direto com proprietários de imóveis off-market.
              </p>
              <p>
                Atendemos poucos clientes por vez, de forma deliberada. Assim, conseguimos dedicar tempo integral ao diagnóstico do seu momento, à pesquisa minuciosa e à condução segura até a assinatura da escritura.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#521A2B] underline underline-offset-8 decoration-[#ECB57D] hover:text-[#7A3447]"
              >
                <span>Conhecer nossa história e equipe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6.10 Garantia */}
      <section className="py-16 sm:py-20 bg-[#E4D6C6]/55 border-y border-[#521A2B]/10">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
          <div className="w-28 h-28 shrink-0 rounded-full bg-[#521A2B] border-2 border-[#ECB57D] flex items-center justify-center shadow-[0_10px_28px_rgba(82,26,43,0.18)]">
            <BrandSymbol variant="marfim" className="w-14 h-14" />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447]">
              Transparência desde o início
            </p>
            <h2 className="text-2xl sm:text-3xl font-light text-[#521A2B]">
              Nosso compromisso com você
            </h2>
            <p className="text-base text-[#2A1F22] leading-relaxed">
              {SITE_CONFIG.textoGarantia}
            </p>
          </div>
        </div>
      </section>

      {/* 6.11 Escassez */}
      <section className="relative py-24 sm:py-28 bg-[#3A111E] text-[#F0EDE4] overflow-hidden">
        <div className="absolute inset-0">
          <ResponsivePhoto
            slug="condominio-entardecer"
            alt="Condomínio residencial de alto padrão na Barra da Tijuca ao entardecer"
            sizes="100vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#3A111E]/85" aria-hidden="true" />
        </div>

        <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#ECB57D]">
            Agenda mensal reservada
          </p>
          <h2 className="text-3xl sm:text-5xl font-light text-[#F0EDE4] text-balance leading-tight">
            Atendemos poucos clientes por mês. De propósito.
          </h2>
          <p className="text-base sm:text-lg text-[#F0EDE4]/90 leading-relaxed max-w-xl mx-auto">
            Para manter a curadoria individual, abrimos um número limitado de agendas a cada mês. As vagas de {SITE_CONFIG.mesAtual} estão sendo preenchidas.
          </p>

          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#521A2B]/90 border border-[#ECB57D]/60 rounded-[4px] text-sm text-[#ECB57D] tabular-nums">
            <FileSearch className="w-4 h-4" />
            <span>{SITE_CONFIG.vagasRestantes} agendas disponíveis este mês</span>
          </div>

          <div className="pt-2">
            <a
              href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.escassez)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-8 py-4 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] transition-colors inline-flex items-center gap-2.5"
            >
              <WhatsappIcon className="w-4 h-4" />
              <span>Garantir meu horário</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
