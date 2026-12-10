import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CarFront,
  Check,
  Heart,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { IMOVEIS } from '../data/imoveis';
import { buildWhatsappUrl } from '../data/config';
import { ResponsivePhoto, WhatsappIcon } from './BrandMark';
import type { NavParams, PageRoute } from './Header';

interface PropertyDetailPageProps {
  codigo?: string;
  favorites: string[];
  onToggleFavorite: (codigo: string) => void;
  onNavigate: (page: PageRoute, params?: NavParams) => void;
}

export function PropertyDetailPage({
  codigo,
  favorites,
  onToggleFavorite,
  onNavigate,
}: PropertyDetailPageProps) {
  const property = IMOVEIS.find((p) => p.codigo === codigo) || IMOVEIS[0];
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isFav = favorites.includes(property.codigo);
  const visitUrl = buildWhatsappUrl(
    `Olá! Vi o imóvel código ${property.codigo} (${property.tituloCurto}) no site da Alto Rio e gostaria de agendar uma visita.`
  );

  // Inject Residence/Offer JSON-LD dynamically for SEO
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'property-jsonld';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Residence',
      name: property.tituloCurto,
      description: property.descricao,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Barra da Tijuca, Rio de Janeiro',
        addressRegion: 'RJ',
        addressCountry: 'BR',
      },
      offers: {
        '@type': 'Offer',
        price: property.valor ?? undefined,
        priceCurrency: 'BRL',
      },
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById('property-jsonld')?.remove();
    };
  }, [property]);

  return (
    <main className="pt-28 pb-28 bg-[#F0EDE4] min-h-screen">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('imoveis')}
            className="inline-flex items-center gap-2 text-sm text-[#521A2B] hover:text-[#7A3447]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos imóveis</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(property.codigo)}
            className="min-h-[40px] px-4 py-2 border border-[#521A2B]/25 bg-[#FFFFFF] rounded-[4px] text-xs uppercase tracking-[0.18em] text-[#521A2B] inline-flex items-center gap-2"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-[#521A2B]' : ''}`} />
            <span>{isFav ? 'Salvo nos favoritos' : 'Salvar imóvel'}</span>
          </button>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="lg:col-span-8 aspect-[16/10] rounded-[4px] overflow-hidden bg-[#E4D6C6] relative group"
            aria-label="Ampliar foto principal"
          >
            <ResponsivePhoto
              slug={property.fotos[activePhoto]}
              alt={`${property.tituloCurto} — imagem principal`}
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#3A111E]/85 text-[#F0EDE4] text-xs rounded-[4px]">
              Ampliar galeria
            </span>
          </button>

          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {property.fotos.map((slug, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActivePhoto(idx)}
                className={`aspect-[16/10] lg:aspect-[16/8.6] rounded-[4px] overflow-hidden border-2 transition-all ${
                  activePhoto === idx ? 'border-[#521A2B]' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <ResponsivePhoto
                  slug={slug}
                  alt={`${property.tituloCurto} — miniatura ${idx + 1}`}
                  sizes="300px"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3 pb-6 border-b border-[#521A2B]/15">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#7A3447] tabular-nums">
                <span>{property.selo}</span>
                <span aria-hidden="true">·</span>
                <span>Código {property.codigo}</span>
                <span aria-hidden="true">·</span>
                <span>{property.prontoParaMorar ? 'Pronto para morar' : 'Na planta'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-light text-[#521A2B]">
                {property.tituloCurto}
              </h1>
            </div>

            {/* Key metrics strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Maximize2, label: 'Área privativa', val: `${property.area} m²` },
                {
                  icon: BedDouble,
                  label: 'Quartos',
                  val: property.quartos > 0 ? `${property.quartos}` : 'Terreno',
                },
                { icon: Bath, label: 'Suítes', val: property.suites > 0 ? `${property.suites}` : '—' },
                { icon: CarFront, label: 'Vagas', val: property.vagas > 0 ? `${property.vagas}` : '—' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] p-4"
                  >
                    <Icon className="w-4 h-4 text-[#7A3447] mb-2" strokeWidth={1.5} />
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B5E61]">
                      {stat.label}
                    </p>
                    <p className="text-xl font-medium text-[#521A2B] mt-0.5 tabular-nums">
                      {stat.val}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#521A2B]">Sobre o imóvel</h2>
              <p className="text-base text-[#2A1F22] leading-relaxed">{property.descricao}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#521A2B]">Características</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.caracteristicas.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#2A1F22] bg-[#FFFFFF] border border-[#521A2B]/10 rounded-[4px] p-3.5"
                  >
                    <Check className="w-4 h-4 text-[#7A3447] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#E4D6C6]/65 border border-[#521A2B]/12 rounded-[4px] p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#7A3447]">
                <MapPin className="w-4 h-4" />
                <span>Localização aproximada</span>
              </div>
              <p className="text-base font-medium text-[#521A2B]">{property.subRegiao}</p>
              <p className="text-sm text-[#6B5E61]">{property.localizacaoAproximada}</p>
            </div>
          </div>

          {/* Sticky Sidebar CTA */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 bg-[#3A111E] text-[#F0EDE4] rounded-[4px] p-7 border border-[#ECB57D]/35 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#ECB57D]">Valor pedido</p>
                <p className="text-3xl font-light text-[#F0EDE4] mt-1 tabular-nums">
                  {property.valorTexto}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#F0EDE4]/15 text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#F0EDE4]/70">Condomínio</span>
                  <span>{property.condominioMensal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F0EDE4]/70">IPTU</span>
                  <span>{property.iptuAnual}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F0EDE4]/70">Código</span>
                  <span>{property.codigo}</span>
                </div>
              </div>

              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3.5 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] transition-colors inline-flex items-center justify-center gap-2.5"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Agendar visita ({property.codigo})</span>
              </a>

              <p className="text-xs text-[#F0EDE4]/75 leading-relaxed">
                Atendimento individual sob agendamento. Receba o dossiê completo de planta e documentação antes da visita.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3A111E]/95 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Fechar ampliação"
            className="absolute top-5 right-5 min-w-[44px] min-h-[44px] text-[#F0EDE4] hover:text-[#ECB57D] inline-flex items-center justify-center"
          >
            <X className="w-7 h-7" />
          </button>
          <div className="max-w-5xl w-full aspect-[16/10]" onClick={(e) => e.stopPropagation()}>
            <ResponsivePhoto
              slug={property.fotos[activePhoto]}
              alt={property.tituloCurto}
              sizes="100vw"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
