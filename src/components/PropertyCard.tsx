import React, { useState } from 'react';
import { Bath, BedDouble, CarFront, ChevronLeft, ChevronRight, Heart, Maximize2 } from 'lucide-react';
import { ResponsivePhoto, WhatsappIcon } from './BrandMark';
import type { Property } from '../data/imoveis';
import { buildWhatsappUrl } from '../data/config';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (codigo: string) => void;
  onViewDetails: (codigo: string) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
}: PropertyCardProps) {
  const [photoIdx, setPhotoIdx] = useState(0);

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev === 0 ? property.fotos.length - 1 : prev - 1));
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev === property.fotos.length - 1 ? 0 : prev + 1));
  };

  const visitMessage = `Olá! Tenho interesse no imóvel código ${property.codigo} (${property.tituloCurto}) e gostaria de agendar uma visita.`;

  return (
    <article className="group bg-[#FFFFFF] border border-[#521A2B]/12 rounded-[4px] overflow-hidden flex flex-col transition-all duration-300 hover:border-[#ECB57D] hover:shadow-[0_14px_34px_rgba(82,26,43,0.08)]">
      {/* 3-photo carousel */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E4D6C6]">
        <button
          type="button"
          onClick={() => onViewDetails(property.codigo)}
          className="block w-full h-full text-left"
          aria-label={`Ver detalhes de ${property.tituloCurto}`}
        >
          <ResponsivePhoto
            slug={property.fotos[photoIdx]}
            alt={`${property.tituloCurto} — foto ${photoIdx + 1}`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        {/* Top gradient scrim for crisp legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#3A111E]/55 to-transparent" />

        {/* Single architectural status label + Favorite button */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="pointer-events-auto px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] font-medium bg-[#3A111E]/90 text-[#F0EDE4] rounded-[2px]">
            {property.selo}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(property.codigo);
            }}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            aria-pressed={isFavorite}
            className="pointer-events-auto min-w-[40px] min-h-[40px] rounded-[4px] bg-[#F0EDE4]/90 hover:bg-[#F0EDE4] text-[#521A2B] inline-flex items-center justify-center transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-[#521A2B] text-[#521A2B]' : 'text-[#521A2B]'}`}
            />
          </button>
        </div>

        {/* Carousel Arrows */}
        <button
          type="button"
          onClick={prevPhoto}
          aria-label="Foto anterior"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-[4px] bg-[#3A111E]/65 hover:bg-[#521A2B] text-[#F0EDE4] inline-flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={nextPhoto}
          aria-label="Próxima foto"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-[4px] bg-[#3A111E]/65 hover:bg-[#521A2B] text-[#F0EDE4] inline-flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Photo dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {property.fotos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPhotoIdx(idx);
              }}
              aria-label={`Selecionar foto ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === photoIdx ? 'w-5 bg-[#ECB57D]' : 'w-1.5 bg-[#F0EDE4]/70'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between text-xs text-[#6B5E61] mb-1.5 tabular-nums">
            <span className="uppercase tracking-[0.2em]">{property.codigo}</span>
            <span>{property.prontoParaMorar ? 'Pronto para morar' : 'Na planta'}</span>
          </div>

          <h3 className="text-lg font-normal text-[#521A2B] leading-snug">
            <button
              type="button"
              onClick={() => onViewDetails(property.codigo)}
              className="text-left hover:text-[#7A3447] transition-colors"
            >
              {property.tituloCurto}
            </button>
          </h3>

          {/* Specs row */}
          <div className="mt-4 pt-3 border-t border-[#521A2B]/10 grid grid-cols-4 gap-2 text-xs text-[#2A1F22] tabular-nums">
            <div className="flex items-center gap-1.5" title="Área privativa">
              <Maximize2 className="w-3.5 h-3.5 text-[#7A3447] shrink-0" />
              <span>{property.area} m²</span>
            </div>
            <div className="flex items-center gap-1.5" title="Quartos">
              <BedDouble className="w-3.5 h-3.5 text-[#7A3447] shrink-0" />
              <span>{property.quartos > 0 ? `${property.quartos} qts` : 'Lote'}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Suítes">
              <Bath className="w-3.5 h-3.5 text-[#7A3447] shrink-0" />
              <span>{property.suites > 0 ? `${property.suites} st` : '—'}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Vagas">
              <CarFront className="w-3.5 h-3.5 text-[#7A3447] shrink-0" />
              <span>{property.vagas > 0 ? `${property.vagas} vg` : '—'}</span>
            </div>
          </div>
        </div>

        {/* Price + Actions */}
        <div className="pt-3 border-t border-[#521A2B]/10 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B5E61]">Valor</span>
            <span className="text-xl font-semibold text-[#521A2B] tabular-nums">
              {property.valorTexto}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(property.codigo)}
              className="min-h-[44px] px-3 py-2 text-[13px] font-medium text-[#521A2B] border border-[#521A2B]/30 rounded-[4px] hover:border-[#521A2B] hover:bg-[#E4D6C6]/45 transition-colors whitespace-nowrap"
            >
              Ver detalhes
            </button>
            <a
              href={buildWhatsappUrl(visitMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 text-[13px] font-medium bg-[#521A2B] text-[#F0EDE4] rounded-[4px] hover:bg-[#3A111E] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <WhatsappIcon className="w-3.5 h-3.5" />
              <span>Quero visitar</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
