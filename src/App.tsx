import React, { useEffect, useState } from 'react';
import { Header, type NavParams, type PageRoute } from './components/Header';
import { HomePage } from './components/HomePage';
import { PropertiesPage } from './components/PropertiesPage';
import { PropertyDetailPage } from './components/PropertyDetailPage';
import {
  AnunciePage,
  CondominiosPage,
  ContatoPage,
  InvestirPage,
  LancamentosPage,
  PrivacidadeModal,
  SobrePage,
} from './components/SubPages';
import { Footer } from './components/Footer';
import { WhatsappIcon } from './components/BrandMark';
import { SITE_CONFIG, buildWhatsappUrl } from './data/config';

const FAVORITES_KEY = 'altorio_favoritos_v1';

function readInitialRoute(): { page: PageRoute; params: NavParams } {
  try {
    const search = new URLSearchParams(window.location.search);
    const codigo = search.get('codigo') || undefined;
    const pageParam = search.get('p') as PageRoute | null;
    if (codigo) {
      return { page: 'imovel', params: { codigo } };
    }
    if (pageParam) {
      return {
        page: pageParam,
        params: {
          tipo: search.get('tipo') || undefined,
          condominio: search.get('condominio') || undefined,
          quartos: search.get('quartos') || undefined,
        },
      };
    }
  } catch {
    // ignore URL parse error
  }
  return { page: 'home', params: {} };
}

export default function App() {
  const initial = readInitialRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [navParams, setNavParams] = useState<NavParams>(initial.params);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(FAVORITES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const handleToggleFavorite = (codigo: string) => {
    setFavorites((prev) => {
      const next = prev.includes(codigo) ? prev.filter((c) => c !== codigo) : [...prev, codigo];
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  const handleNavigate = (page: PageRoute, params: NavParams = {}) => {
    setCurrentPage(page);
    setNavParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const url = new URL(window.location.href);
      url.search = '';
      if (page !== 'home') {
        url.searchParams.set('p', page);
      }
      if (params.tipo) url.searchParams.set('tipo', params.tipo);
      if (params.condominio) url.searchParams.set('condominio', params.condominio);
      if (params.quartos) url.searchParams.set('quartos', params.quartos);
      if (params.codigo) url.searchParams.set('codigo', params.codigo);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: 'Alto Rio Imóveis | Curadoria de Alto Padrão na Barra da Tijuca',
      imoveis: 'Imóveis à Venda na Barra da Tijuca | Alto Rio Imóveis',
      imovel: 'Detalhes do Imóvel | Alto Rio Imóveis',
      lancamentos: 'Lançamentos na Barra da Tijuca | Alto Rio Imóveis',
      condominios: 'Condomínios da Barra da Tijuca | Alto Rio Imóveis',
      investir: 'Investir na Barra da Tijuca | Alto Rio Imóveis',
      sobre: 'A Imobiliária | Alto Rio Imóveis',
      anuncie: 'Anuncie seu Imóvel | Alto Rio Imóveis',
      contato: 'Contato | Alto Rio Imóveis',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EDE4] text-[#2A1F22]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'imoveis' && (
          <PropertiesPage
            initialParams={navParams}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'imovel' && (
          <PropertyDetailPage
            codigo={navParams.codigo}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'lancamentos' && <LancamentosPage />}
        {currentPage === 'condominios' && <CondominiosPage onNavigate={handleNavigate} />}
        {currentPage === 'investir' && <InvestirPage />}
        {currentPage === 'sobre' && <SobrePage />}
        {currentPage === 'anuncie' && <AnunciePage />}
        {currentPage === 'contato' && <ContatoPage />}
      </div>

      <Footer onNavigate={handleNavigate} onOpenPrivacy={() => setPrivacyOpen(true)} />

      {/* Wine Floating WhatsApp Button (never standard green) */}
      <a
        href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.flutuante)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Alto Rio Imóveis no WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#521A2B] text-[#F0EDE4] border border-[#ECB57D]/60 shadow-[0_10px_28px_rgba(58,17,30,0.35)] hover:bg-[#3A111E] hover:scale-105 transition-all inline-flex items-center justify-center"
      >
        <WhatsappIcon className="w-6 h-6 text-[#F0EDE4]" />
      </a>

      {privacyOpen && <PrivacidadeModal onClose={() => setPrivacyOpen(false)} />}
    </div>
  );
}
