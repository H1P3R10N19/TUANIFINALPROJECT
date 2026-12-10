import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { ResponsivePhoto, WhatsappIcon } from './BrandMark';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/config';
import { CONDOMINIOS } from '../data/siteContent';
import type { NavParams, PageRoute } from './Header';

interface Hero3DProps {
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}

export function Hero3D({ onNavigate }: Hero3DProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const frameBackRef = useRef<HTMLDivElement>(null);
  const frameFrontRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  const [tipo, setTipo] = useState('');
  const [condominio, setCondominio] = useState('');
  const [quartos, setQuartos] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopPointer = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (prefersReduced || !isDesktopPointer) return;

    const section = heroRef.current;
    if (!section) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const applyTransforms = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(${(-currentX * 28).toFixed(2)}px, ${(-currentY * 22).toFixed(2)}px, 0) scale(1.1)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(${(currentX * 10).toFixed(2)}px, ${(currentY * 8).toFixed(2)}px, 0)`;
      }
      if (frameBackRef.current) {
        frameBackRef.current.style.transform = `translate3d(${(currentX * 18).toFixed(2)}px, ${(currentY * 14).toFixed(2)}px, 28px) rotateY(${(currentX * 7).toFixed(2)}deg) rotateX(${(-currentY * 7).toFixed(2)}deg)`;
      }
      if (frameFrontRef.current) {
        frameFrontRef.current.style.transform = `translate3d(${(currentX * 30).toFixed(2)}px, ${(currentY * 24).toFixed(2)}px, 68px) rotateY(${(currentX * 10).toFixed(2)}deg) rotateX(${(-currentY * 9).toFixed(2)}deg)`;
      }
      if (sealRef.current) {
        sealRef.current.style.transform = `translate3d(${(currentX * 38).toFixed(2)}px, ${(currentY * 30).toFixed(2)}px, 95px)`;
      }

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(applyTransforms);
      } else {
        rafId = 0;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(applyTransforms);
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(applyTransforms);
    };

    section.addEventListener('mousemove', handleMouseMove, { passive: true });
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('imoveis', {
      tipo: tipo || undefined,
      condominio: condominio || undefined,
      quartos: quartos || undefined,
    });
  };

  return (
    <div className="relative bg-[#F0EDE4]">
      <section
        ref={heroRef}
        className="relative min-h-[680px] lg:min-h-[780px] flex items-center overflow-hidden bg-[#3A111E] text-[#F0EDE4] pt-28 pb-32 sm:pb-36"
        style={{ perspective: '1200px' }}
      >
        {/* Layer 1: Background real house photo with 3D opposite mouse parallax */}
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hero-mobile-breath lg:animate-none"
          style={{ transform: 'scale(1.1)' }}
        >
          <ResponsivePhoto
            slug="/assets/aistudio/casa1-hero_cb59daa8.webp"
            alt="Residência contemporânea com piscina e deck de madeira na Barra da Tijuca"
            sizes="100vw"
            width={1920}
            height={1440}
            priority
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Wine-dark editorial left-to-right gradient scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3A111E]/95 via-[#3A111E]/80 to-[#3A111E]/38"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3A111E]/90 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Layer 2: Text Column */}
          <div
            ref={textRef}
            className="lg:col-span-7 space-y-6 will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#ECB57D]">
              BARRA DA TIJUCA · RIO DE JANEIRO
            </p>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-light uppercase leading-[1.08] tracking-[0.02em] text-[#F0EDE4] text-balance">
              O seu próximo endereço na Barra não está nos portais.
            </h1>

            <p className="text-base sm:text-lg text-[#F0EDE4]/90 leading-relaxed max-w-xl font-light">
              Curadoria de imóveis de alto padrão para quem compra com critério e investe para ver o patrimônio crescer.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-7 py-3.5 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] transition-colors inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Quero conhecer os imóveis</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('imoveis')}
                className="min-h-[48px] px-7 py-3.5 bg-transparent border border-[#F0EDE4]/55 text-[#F0EDE4] font-normal text-sm rounded-[4px] hover:border-[#ECB57D] hover:text-[#ECB57D] transition-colors whitespace-nowrap"
              >
                Ver imóveis
              </button>
            </div>

            <p className="pt-3 text-xs sm:text-[13px] text-[#F0EDE4]/80 tracking-wide">
              +{SITE_CONFIG.imoveisNegociados} imóveis negociados · Especialistas em Barra da Tijuca · Atendimento sob agendamento
            </p>
          </div>

          {/* Layer 3: Two overlapping 3D property frames (Desktop only) */}
          <div
            className="hidden lg:block lg:col-span-5 relative h-[470px]"
            style={{ transformStyle: 'preserve-3d' }}
            aria-hidden="true"
          >
            {/* Back Frame */}
            <div
              ref={frameBackRef}
              className="absolute right-0 top-2 w-[310px] h-[380px] rounded-[4px] overflow-hidden border border-[#ECB57D]/60 shadow-[0_28px_60px_rgba(20,5,10,0.65)] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              style={{ transform: 'translate3d(0,0,28px)' }}
            >
              <ResponsivePhoto
                slug="/assets/aistudio/casa2-card_79f7bf0b.webp"
                alt="Fachada contemporânea em madeira e brises na Barra da Tijuca"
                width={960}
                height={720}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {/* Front Frame */}
            <div
              ref={frameFrontRef}
              className="absolute left-2 bottom-2 w-[270px] h-[310px] rounded-[4px] overflow-hidden border border-[#ECB57D] shadow-[0_32px_68px_rgba(16,4,8,0.75)] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              style={{ transform: 'translate3d(0,0,68px)' }}
            >
              <ResponsivePhoto
                slug="cobertura-living"
                alt="Living de cobertura frente mar na Barra da Tijuca"
                sizes="280px"
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Ivory Architectural Seal */}
            <div
              ref={sealRef}
              className="absolute right-8 bottom-8 bg-[#F0EDE4] text-[#521A2B] px-5 py-3.5 rounded-[4px] border border-[#ECB57D] shadow-[0_18px_38px_rgba(16,4,8,0.45)] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              style={{ transform: 'translate3d(0,0,95px)' }}
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#7A3447] font-semibold">
                Exclusividade
              </p>
              <p className="text-sm font-medium text-[#521A2B] mt-0.5">
                Barra da Tijuca
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Quick Search Bar */}
      <div className="relative z-20 max-w-[1140px] mx-auto px-5 sm:px-8 -mt-14 sm:-mt-12">
        <form
          onSubmit={handleQuickSearch}
          className="bg-[#FFFFFF] border border-[#521A2B]/15 rounded-[4px] shadow-[0_16px_40px_rgba(58,17,30,0.12)] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-end"
          aria-label="Busca rápida de imóveis"
        >
          <div>
            <label htmlFor="qs-tipo" className="block text-[11px] uppercase tracking-[0.22em] text-[#6B5E61] mb-1.5">
              Tipo de imóvel
            </label>
            <select
              id="qs-tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm text-[#2A1F22]"
            >
              <option value="">Todos os tipos</option>
              <option value="Apartamento">Apartamento</option>
              <option value="Casa">Casa</option>
              <option value="Cobertura">Cobertura</option>
              <option value="Terreno">Terreno</option>
            </select>
          </div>

          <div>
            <label htmlFor="qs-condo" className="block text-[11px] uppercase tracking-[0.22em] text-[#6B5E61] mb-1.5">
              Condomínio
            </label>
            <select
              id="qs-condo"
              value={condominio}
              onChange={(e) => setCondominio(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm text-[#2A1F22]"
            >
              <option value="">Todos os condomínios</option>
              {CONDOMINIOS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qs-quartos" className="block text-[11px] uppercase tracking-[0.22em] text-[#6B5E61] mb-1.5">
              Quartos
            </label>
            <select
              id="qs-quartos"
              value={quartos}
              onChange={(e) => setQuartos(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm text-[#2A1F22]"
            >
              <option value="">Qualquer quantidade</option>
              <option value="3">3 ou mais quartos</option>
              <option value="4">4 ou mais quartos</option>
              <option value="5">5 ou mais quartos</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] px-5 py-2.5 bg-[#521A2B] text-[#F0EDE4] font-medium text-sm rounded-[4px] hover:bg-[#3A111E] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Search className="w-4 h-4" />
            <span>Buscar imóveis</span>
          </button>
        </form>
      </div>
    </div>
  );
}
