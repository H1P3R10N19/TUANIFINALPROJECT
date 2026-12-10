import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo, WhatsappIcon } from './BrandMark';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/config';
import { CONDOMINIOS } from '../data/siteContent';

export type PageRoute =
  | 'home'
  | 'imoveis'
  | 'imovel'
  | 'lancamentos'
  | 'condominios'
  | 'investir'
  | 'sobre'
  | 'anuncie'
  | 'contato';

export interface NavParams {
  tipo?: string;
  condominio?: string;
  quartos?: string;
  codigo?: string;
  secao?: string;
}

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const isTransparentMode = currentPage === 'home' && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (page: PageRoute, params?: NavParams) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page, params);
  };

  const navTextClass = isTransparentMode
    ? 'text-[#F0EDE4] hover:text-[#ECB57D]'
    : 'text-[#521A2B] hover:text-[#7A3447]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparentMode
            ? 'bg-gradient-to-b from-[#3A111E]/75 via-[#3A111E]/35 to-transparent py-4'
            : 'bg-[#F0EDE4]/95 backdrop-blur-md shadow-[0_1px_16px_rgba(58,17,30,0.08)] border-b border-[#521A2B]/10 py-3'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go('home')}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#ECB57D] rounded-[4px]"
            aria-label="Alto Rio Imóveis — Página inicial"
          >
            <BrandLogo variant={isTransparentMode ? 'marfim' : 'vinho'} size="sm" />
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-5 text-[13px] tracking-[0.02em] font-normal"
            aria-label="Navegação principal"
          >
            <button
              type="button"
              onClick={() => go('home')}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'home' ? 'underline underline-offset-8 decoration-[#ECB57D]' : ''
              }`}
            >
              Início
            </button>

            {/* Dropdown: Imóveis à Venda */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('imoveis')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'imoveis'}
                onClick={() => go('imoveis')}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                  currentPage === 'imoveis' || currentPage === 'imovel'
                    ? 'underline underline-offset-8 decoration-[#ECB57D]'
                    : ''
                }`}
              >
                <span>Imóveis à Venda</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
              </button>
              {openDropdown === 'imoveis' && (
                <div className="absolute left-0 top-full pt-1 w-52">
                  <div className="bg-[#F0EDE4] border border-[#521A2B]/15 rounded-[4px] shadow-[0_12px_32px_rgba(58,17,30,0.14)] py-2 text-[#2A1F22]">
                    {['Apartamento', 'Casa', 'Cobertura', 'Terreno'].map((tipo) => (
                      <button
                        key={tipo}
                        type="button"
                        onClick={() => go('imoveis', { tipo })}
                        className="w-full text-left px-4 py-2 text-[13px] hover:bg-[#E4D6C6]/60 hover:text-[#521A2B] transition-colors"
                      >
                        {tipo === 'Apartamento'
                          ? 'Apartamentos'
                          : tipo === 'Casa'
                          ? 'Casas'
                          : tipo === 'Cobertura'
                          ? 'Coberturas'
                          : 'Terrenos'}
                      </button>
                    ))}
                    <div className="my-1 border-t border-[#521A2B]/10" />
                    <button
                      type="button"
                      onClick={() => go('imoveis')}
                      className="w-full text-left px-4 py-2 text-[13px] font-medium text-[#521A2B] hover:bg-[#E4D6C6]/60"
                    >
                      Ver todos os imóveis
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('lancamentos')}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'lancamentos'
                  ? 'underline underline-offset-8 decoration-[#ECB57D]'
                  : ''
              }`}
            >
              Lançamentos
            </button>

            {/* Dropdown: Condomínios */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('condominios')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'condominios'}
                onClick={() => go('condominios')}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                  currentPage === 'condominios'
                    ? 'underline underline-offset-8 decoration-[#ECB57D]'
                    : ''
                }`}
              >
                <span>Condomínios</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
              </button>
              {openDropdown === 'condominios' && (
                <div className="absolute left-0 top-full pt-1 w-56">
                  <div className="bg-[#F0EDE4] border border-[#521A2B]/15 rounded-[4px] shadow-[0_12px_32px_rgba(58,17,30,0.14)] py-2 text-[#2A1F22]">
                    {CONDOMINIOS.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => go('imoveis', { condominio: c.slug })}
                        className="w-full text-left px-4 py-2 text-[13px] hover:bg-[#E4D6C6]/60 hover:text-[#521A2B] transition-colors"
                      >
                        {c.nome}
                      </button>
                    ))}
                    <div className="my-1 border-t border-[#521A2B]/10" />
                    <button
                      type="button"
                      onClick={() => go('condominios')}
                      className="w-full text-left px-4 py-2 text-[13px] font-medium text-[#521A2B] hover:bg-[#E4D6C6]/60"
                    >
                      Ver todos os condomínios
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('investir')}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'investir'
                  ? 'underline underline-offset-8 decoration-[#ECB57D]'
                  : ''
              }`}
            >
              Investir na Barra
            </button>

            {/* Dropdown: A Imobiliária */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('sobre')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'sobre'}
                onClick={() => go('sobre')}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                  currentPage === 'sobre' ? 'underline underline-offset-8 decoration-[#ECB57D]' : ''
                }`}
              >
                <span>A Imobiliária</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
              </button>
              {openDropdown === 'sobre' && (
                <div className="absolute left-0 top-full pt-1 w-48">
                  <div className="bg-[#F0EDE4] border border-[#521A2B]/15 rounded-[4px] shadow-[0_12px_32px_rgba(58,17,30,0.14)] py-2 text-[#2A1F22]">
                    <button
                      type="button"
                      onClick={() => go('sobre', { secao: 'historia' })}
                      className="w-full text-left px-4 py-2 text-[13px] hover:bg-[#E4D6C6]/60 hover:text-[#521A2B]"
                    >
                      Quem somos
                    </button>
                    <button
                      type="button"
                      onClick={() => go('sobre', { secao: 'equipe' })}
                      className="w-full text-left px-4 py-2 text-[13px] hover:bg-[#E4D6C6]/60 hover:text-[#521A2B]"
                    >
                      Nossa equipe
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('anuncie')}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'anuncie'
                  ? 'underline underline-offset-8 decoration-[#ECB57D]'
                  : ''
              }`}
            >
              Anuncie seu imóvel
            </button>

            <button
              type="button"
              onClick={() => go('contato')}
              className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'contato'
                  ? 'underline underline-offset-8 decoration-[#ECB57D]'
                  : ''
              }`}
            >
              Contato
            </button>
          </nav>

          {/* Desktop Primary CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.header)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 ${
                isTransparentMode
                  ? 'bg-[#ECB57D] text-[#521A2B] hover:bg-[#F0EDE4]'
                  : 'bg-[#521A2B] text-[#F0EDE4] hover:bg-[#3A111E]'
              }`}
            >
              <WhatsappIcon className="w-4 h-4" />
              <span>Fale com um especialista</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className={`xl:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[4px] transition-colors ${
                isTransparentMode
                  ? 'text-[#F0EDE4] hover:bg-[#F0EDE4]/10'
                  : 'text-[#521A2B] hover:bg-[#521A2B]/10'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3A111E]/70 backdrop-blur-sm xl:hidden flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            className="w-full h-full bg-[#3A111E] text-[#F0EDE4] flex flex-col justify-between overflow-y-auto p-6 sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#F0EDE4]/15">
                <BrandLogo variant="marfim" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F0EDE4] hover:text-[#ECB57D]"
                >
                  <X className="w-7 h-7" />
                </button>
              </div>

              <div className="mt-8 space-y-2">
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="w-full text-left py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D] border-b border-[#F0EDE4]/10"
                >
                  Início
                </button>

                {/* Accordion Imóveis */}
                <div className="border-b border-[#F0EDE4]/10">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'imoveis'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'imoveis' ? null : 'imoveis')
                    }
                    className="w-full flex items-center justify-between py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D]"
                  >
                    <span>Imóveis à Venda</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        mobileAccordion === 'imoveis' ? 'rotate-180 text-[#ECB57D]' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'imoveis' && (
                    <div className="pb-4 pl-4 flex flex-col gap-2 text-base text-[#F0EDE4]/85">
                      {['Apartamento', 'Casa', 'Cobertura', 'Terreno'].map((tipo) => (
                        <button
                          key={tipo}
                          type="button"
                          onClick={() => go('imoveis', { tipo })}
                          className="text-left py-2 hover:text-[#ECB57D]"
                        >
                          {tipo === 'Apartamento'
                            ? 'Apartamentos'
                            : tipo === 'Casa'
                            ? 'Casas'
                            : tipo === 'Cobertura'
                            ? 'Coberturas'
                            : 'Terrenos'}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => go('imoveis')}
                        className="text-left py-2 text-[#ECB57D] font-medium"
                      >
                        Ver todos
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => go('lancamentos')}
                  className="w-full text-left py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D] border-b border-[#F0EDE4]/10"
                >
                  Lançamentos
                </button>

                {/* Accordion Condomínios */}
                <div className="border-b border-[#F0EDE4]/10">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'condominios'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'condominios' ? null : 'condominios')
                    }
                    className="w-full flex items-center justify-between py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D]"
                  >
                    <span>Condomínios</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        mobileAccordion === 'condominios' ? 'rotate-180 text-[#ECB57D]' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'condominios' && (
                    <div className="pb-4 pl-4 flex flex-col gap-2 text-base text-[#F0EDE4]/85">
                      {CONDOMINIOS.map((c) => (
                        <button
                          key={c.slug}
                          type="button"
                          onClick={() => go('imoveis', { condominio: c.slug })}
                          className="text-left py-2 hover:text-[#ECB57D]"
                        >
                          {c.nome}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => go('condominios')}
                        className="text-left py-2 text-[#ECB57D] font-medium"
                      >
                        Ver todos
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => go('investir')}
                  className="w-full text-left py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D] border-b border-[#F0EDE4]/10"
                >
                  Investir na Barra
                </button>

                {/* Accordion A Imobiliária */}
                <div className="border-b border-[#F0EDE4]/10">
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === 'sobre'}
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'sobre' ? null : 'sobre')
                    }
                    className="w-full flex items-center justify-between py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D]"
                  >
                    <span>A Imobiliária</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        mobileAccordion === 'sobre' ? 'rotate-180 text-[#ECB57D]' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'sobre' && (
                    <div className="pb-4 pl-4 flex flex-col gap-2 text-base text-[#F0EDE4]/85">
                      <button
                        type="button"
                        onClick={() => go('sobre', { secao: 'historia' })}
                        className="text-left py-2 hover:text-[#ECB57D]"
                      >
                        Quem somos
                      </button>
                      <button
                        type="button"
                        onClick={() => go('sobre', { secao: 'equipe' })}
                        className="text-left py-2 hover:text-[#ECB57D]"
                      >
                        Nossa equipe
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => go('anuncie')}
                  className="w-full text-left py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D] border-b border-[#F0EDE4]/10"
                >
                  Anuncie seu imóvel
                </button>

                <button
                  type="button"
                  onClick={() => go('contato')}
                  className="w-full text-left py-3 text-2xl font-light tracking-wide text-[#F0EDE4] hover:text-[#ECB57D] border-b border-[#F0EDE4]/10"
                >
                  Contato
                </button>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.header)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#ECB57D] text-[#521A2B] font-semibold rounded-[4px] text-base"
              >
                <WhatsappIcon className="w-5 h-5" />
                <span>Fale com um especialista</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
