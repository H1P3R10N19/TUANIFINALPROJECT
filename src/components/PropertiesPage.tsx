import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { IMOVEIS } from '../data/imoveis';
import { CONDOMINIOS } from '../data/siteContent';
import { PropertyCard } from './PropertyCard';
import type { NavParams, PageRoute } from './Header';

interface PropertiesPageProps {
  initialParams?: NavParams;
  favorites: string[];
  onToggleFavorite: (codigo: string) => void;
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}

type SortKey = 'recentes' | 'maior-valor' | 'menor-valor' | 'maior-area';

export function PropertiesPage({
  initialParams,
  favorites,
  onToggleFavorite,
  onNavigate,
}: PropertiesPageProps) {
  const [tipo, setTipo] = useState(initialParams?.tipo || '');
  const [condominio, setCondominio] = useState(initialParams?.condominio || '');
  const [quartos, setQuartos] = useState(initialParams?.quartos || '');
  const [suites, setSuites] = useState('');
  const [faixaValor, setFaixaValor] = useState('');
  const [areaMin, setAreaMin] = useState('');
  const [codigoBusca, setCodigoBusca] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('recentes');

  // Quick chips
  const [vistaMar, setVistaMar] = useState(false);
  const [comPiscina, setComPiscina] = useState(false);
  const [duplex, setDuplex] = useState(false);
  const [pronto, setPronto] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync when initialParams change from navigation clicks
  React.useEffect(() => {
    setTipo(initialParams?.tipo || '');
    setCondominio(initialParams?.condominio || '');
    setQuartos(initialParams?.quartos || '');
  }, [initialParams?.tipo, initialParams?.condominio, initialParams?.quartos]);

  const resetFilters = () => {
    setTipo('');
    setCondominio('');
    setQuartos('');
    setSuites('');
    setFaixaValor('');
    setAreaMin('');
    setCodigoBusca('');
    setVistaMar(false);
    setComPiscina(false);
    setDuplex(false);
    setPronto(false);
    setOnlyFavorites(false);
  };

  const filtered = useMemo(() => {
    const q = codigoBusca.trim().toLowerCase();
    const list = IMOVEIS.filter((item) => {
      if (tipo && item.tipo !== tipo) return false;
      if (condominio && item.condominio !== condominio) return false;
      if (quartos && item.quartos < Number(quartos)) return false;
      if (suites && item.suites < Number(suites)) return false;
      if (areaMin && item.area < Number(areaMin)) return false;
      if (q && !item.codigo.toLowerCase().includes(q) && !item.tituloCurto.toLowerCase().includes(q)) {
        return false;
      }
      if (faixaValor === 'ate-5' && (item.valor === null || item.valor > 5000000)) return false;
      if (faixaValor === '5-10' && (item.valor === null || item.valor < 5000000 || item.valor > 10000000)) {
        return false;
      }
      if (faixaValor === 'acima-10' && item.valor !== null && item.valor < 10000000) return false;
      if (vistaMar && !item.vistaMar) return false;
      if (comPiscina && !item.comPiscina) return false;
      if (duplex && !item.duplex) return false;
      if (pronto && !item.prontoParaMorar) return false;
      if (onlyFavorites && !favorites.includes(item.codigo)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'maior-valor') return (b.valor ?? 99999999) - (a.valor ?? 99999999);
      if (sortBy === 'menor-valor') return (a.valor ?? 99999999) - (b.valor ?? 99999999);
      if (sortBy === 'maior-area') return b.area - a.area;
      return b.dataCadastro.localeCompare(a.dataCadastro);
    });
  }, [
    tipo,
    condominio,
    quartos,
    suites,
    faixaValor,
    areaMin,
    codigoBusca,
    vistaMar,
    comPiscina,
    duplex,
    pronto,
    onlyFavorites,
    favorites,
    sortBy,
  ]);

  const filterForm = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
      <div>
        <label htmlFor="f-tipo" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Tipo
        </label>
        <select
          id="f-tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        >
          <option value="">Todos</option>
          <option value="Apartamento">Apartamento</option>
          <option value="Casa">Casa</option>
          <option value="Cobertura">Cobertura</option>
          <option value="Terreno">Terreno</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-condo" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Condomínio / Bairro
        </label>
        <select
          id="f-condo"
          value={condominio}
          onChange={(e) => setCondominio(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        >
          <option value="">Todos</option>
          {CONDOMINIOS.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-quartos" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Quartos
        </label>
        <select
          id="f-quartos"
          value={quartos}
          onChange={(e) => setQuartos(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        >
          <option value="">Todos</option>
          <option value="3">3+ quartos</option>
          <option value="4">4+ quartos</option>
          <option value="5">5+ quartos</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-suites" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Suítes
        </label>
        <select
          id="f-suites"
          value={suites}
          onChange={(e) => setSuites(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        >
          <option value="">Todas</option>
          <option value="3">3+ suítes</option>
          <option value="4">4+ suítes</option>
          <option value="5">5+ suítes</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-valor" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Faixa de valor
        </label>
        <select
          id="f-valor"
          value={faixaValor}
          onChange={(e) => setFaixaValor(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        >
          <option value="">Qualquer valor</option>
          <option value="ate-5">Até R$ 5 milhões</option>
          <option value="5-10">R$ 5M a R$ 10M</option>
          <option value="acima-10">Acima de R$ 10M</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-area" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Área mínima (m²)
        </label>
        <input
          id="f-area"
          type="number"
          min={0}
          placeholder="Ex.: 250"
          value={areaMin}
          onChange={(e) => setAreaMin(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        />
      </div>

      <div>
        <label htmlFor="f-codigo" className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5E61] mb-1">
          Código do imóvel
        </label>
        <input
          id="f-codigo"
          type="text"
          placeholder="Ex.: AR-1024"
          value={codigoBusca}
          onChange={(e) => setCodigoBusca(e.target.value)}
          className="w-full min-h-[44px] px-3 bg-[#F0EDE4]/60 border border-[#521A2B]/20 rounded-[4px] text-sm"
        />
      </div>
    </div>
  );

  return (
    <main className="pt-28 pb-24 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#7A3447] mb-2">
              Portfólio Barra da Tijuca
            </p>
            <h1 className="text-3xl sm:text-5xl font-light text-[#521A2B]">
              Imóveis à Venda
            </h1>
          </div>
          <p className="text-sm text-[#6B5E61] tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'imóvel selecionado' : 'imóveis selecionados'}
          </p>
        </div>

        {/* Desktop Filter Bar */}
        <section
          aria-label="Filtros de busca"
          className="hidden lg:block bg-[#FFFFFF] border border-[#521A2B]/15 rounded-[4px] p-6 mb-6"
        >
          {filterForm}
        </section>

        {/* Mobile Filter Trigger */}
        <div className="lg:hidden mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="min-h-[44px] px-5 py-2.5 bg-[#521A2B] text-[#F0EDE4] rounded-[4px] text-sm font-medium inline-flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filtrar</span>
          </button>

          <select
            aria-label="Ordenar imóveis"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="min-h-[44px] px-3 bg-[#FFFFFF] border border-[#521A2B]/20 rounded-[4px] text-sm text-[#2A1F22]"
          >
            <option value="recentes">Mais recentes</option>
            <option value="maior-valor">Maior valor</option>
            <option value="menor-valor">Menor valor</option>
            <option value="maior-area">Maior área</option>
          </select>
        </div>

        {/* Quick chips + Desktop sort */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-9">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Vista mar', active: vistaMar, toggle: () => setVistaMar(!vistaMar) },
              { label: 'Casas com piscina', active: comPiscina, toggle: () => setComPiscina(!comPiscina) },
              { label: 'Coberturas duplex', active: duplex, toggle: () => setDuplex(!duplex) },
              { label: 'Prontos para morar', active: pronto, toggle: () => setPronto(!pronto) },
              {
                label: `Favoritos (${favorites.length})`,
                active: onlyFavorites,
                toggle: () => setOnlyFavorites(!onlyFavorites),
              },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.toggle}
                className={`min-h-[40px] px-4 py-1.5 text-xs rounded-[4px] transition-colors whitespace-nowrap ${
                  chip.active
                    ? 'bg-[#521A2B] text-[#F0EDE4]'
                    : 'bg-[#FFFFFF] text-[#521A2B] border border-[#521A2B]/20 hover:border-[#521A2B]'
                }`}
              >
                {chip.label}
              </button>
            ))}

            {(tipo ||
              condominio ||
              quartos ||
              suites ||
              faixaValor ||
              areaMin ||
              codigoBusca ||
              vistaMar ||
              comPiscina ||
              duplex ||
              pronto ||
              onlyFavorites) && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[40px] px-3 py-1.5 text-xs text-[#7A3447] underline underline-offset-4"
              >
                Limpar filtros
              </button>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <label htmlFor="sort-desktop" className="text-xs uppercase tracking-[0.2em] text-[#6B5E61]">
              Ordenar
            </label>
            <select
              id="sort-desktop"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="min-h-[40px] px-3 bg-[#FFFFFF] border border-[#521A2B]/20 rounded-[4px] text-sm text-[#2A1F22]"
            >
              <option value="recentes">Mais recentes</option>
              <option value="maior-valor">Maior valor</option>
              <option value="menor-valor">Menor valor</option>
              <option value="maior-area">Maior área</option>
            </select>
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((imovel) => (
              <PropertyCard
                key={imovel.codigo}
                property={imovel}
                isFavorite={favorites.includes(imovel.codigo)}
                onToggleFavorite={onToggleFavorite}
                onViewDetails={(codigo) => onNavigate('imovel', { codigo })}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#521A2B]/15 rounded-[4px] p-12 text-center space-y-4">
            <p className="text-xl font-light text-[#521A2B]">
              Nenhum imóvel encontrado com essa combinação de filtros.
            </p>
            <p className="text-sm text-[#6B5E61]">
              Temos opções off-market não publicadas no portal. Fale com nossa curadoria ou redefina os filtros.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-6 py-2.5 bg-[#521A2B] text-[#F0EDE4] text-sm rounded-[4px] hover:bg-[#3A111E]"
            >
              Mostrar todos os imóveis
            </button>
          </div>
        )}
      </div>

      {/* Mobile Slide-Over Filter Panel */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3A111E]/60 backdrop-blur-sm lg:hidden flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFilterOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-[#F0EDE4] h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#521A2B]/15">
                <h2 className="text-xl font-light text-[#521A2B]">Filtrar imóveis</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Fechar filtros"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#521A2B]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              {filterForm}
            </div>

            <div className="pt-6 mt-6 border-t border-[#521A2B]/15 flex gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 min-h-[44px] border border-[#521A2B]/30 text-[#521A2B] rounded-[4px] text-sm"
              >
                Limpar
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 min-h-[44px] bg-[#521A2B] text-[#F0EDE4] rounded-[4px] text-sm font-medium"
              >
                Ver {filtered.length} imóveis
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
