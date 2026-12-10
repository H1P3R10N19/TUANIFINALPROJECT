import React, { useState } from 'react';
import { Check, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo, WhatsappIcon } from './BrandMark';
import { SITE_CONFIG, buildWhatsappUrl } from '../data/config';
import { CONDOMINIOS } from '../data/siteContent';
import type { NavParams, PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute, params?: NavParams) => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onNavigate, onOpenPrivacy }: FooterProps) {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [aceite, setAceite] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || whatsapp.replace(/\D/g, '').length < 10) {
      setErro('Informe seu nome e um número de WhatsApp válido com DDD.');
      return;
    }
    if (!aceite) {
      setErro('Confirme o aceite da política de privacidade para continuar.');
      return;
    }
    setErro('');
    setEnviado(true);
    const msg = `Olá! Sou ${nome.trim()} (WhatsApp ${whatsapp.trim()}) e gostaria de receber imóveis exclusivos da Alto Rio em primeira mão.`;
    window.open(buildWhatsappUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-[#3A111E] text-[#F0EDE4] border-t border-[#ECB57D]/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        {/* Newsletter / First-hand Exclusive Alert Strip */}
        <div className="pb-12 mb-12 border-b border-[#F0EDE4]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#ECB57D] mb-2">
              Curadoria em primeira mão
            </p>
            <h2 className="text-2xl sm:text-3xl font-light text-[#F0EDE4] text-balance">
              Receba imóveis exclusivos antes de irem ao mercado
            </h2>
          </div>

          <form onSubmit={handleSubscribe} className="lg:col-span-7 space-y-3" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                aria-label="Seu nome"
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#521A2B]/70 border border-[#F0EDE4]/20 rounded-[4px] text-[#F0EDE4] placeholder-[#F0EDE4]/55 text-sm focus:border-[#ECB57D]"
              />
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="WhatsApp com DDD"
                aria-label="WhatsApp com DDD"
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#521A2B]/70 border border-[#F0EDE4]/20 rounded-[4px] text-[#F0EDE4] placeholder-[#F0EDE4]/55 text-sm focus:border-[#ECB57D]"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 bg-[#ECB57D] text-[#521A2B] font-semibold text-sm rounded-[4px] hover:bg-[#F0EDE4] transition-colors whitespace-nowrap"
              >
                Receber seleção
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F0EDE4]/75">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aceite}
                  onChange={(e) => setAceite(e.target.checked)}
                  className="accent-[#ECB57D] w-4 h-4 rounded"
                />
                <span>
                  Concordo com a{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="underline text-[#ECB57D] hover:text-[#F0EDE4]"
                  >
                    Política de Privacidade
                  </button>
                  .
                </span>
              </label>
              {erro && <span className="text-[#ECB57D]">{erro}</span>}
              {enviado && !erro && (
                <span className="inline-flex items-center gap-1.5 text-[#ECB57D]">
                  <Check className="w-4 h-4" /> Cadastro encaminhado via WhatsApp.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="marfim" size="md" />
            <p className="text-sm text-[#F0EDE4]/80 leading-relaxed max-w-sm">
              Imobiliária boutique especializada em imóveis de alto padrão na Barra da Tijuca, Rio de Janeiro.
            </p>
            <div className="text-xs text-[#F0EDE4]/70 space-y-1">
              <p>{SITE_CONFIG.creci}</p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ECB57D] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.endereco}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#ECB57D]">Imóveis</h3>
            <ul className="space-y-2 text-sm text-[#F0EDE4]/85">
              {['Apartamento', 'Casa', 'Cobertura', 'Terreno'].map((tipo) => (
                <li key={tipo}>
                  <button
                    type="button"
                    onClick={() => onNavigate('imoveis', { tipo })}
                    className="hover:text-[#ECB57D] transition-colors"
                  >
                    {tipo === 'Apartamento'
                      ? 'Apartamentos'
                      : tipo === 'Casa'
                      ? 'Casas'
                      : tipo === 'Cobertura'
                      ? 'Coberturas'
                      : 'Terrenos'}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('lancamentos')}
                  className="hover:text-[#ECB57D] transition-colors"
                >
                  Lançamentos
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#ECB57D]">Condomínios</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#F0EDE4]/85">
              {CONDOMINIOS.map((c) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate('imoveis', { condominio: c.slug })}
                    className="hover:text-[#ECB57D] transition-colors text-left"
                  >
                    {c.nome}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('condominios')}
                  className="text-[#ECB57D] hover:underline text-left"
                >
                  Ver todos
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.28em] text-[#ECB57D]">Contato</h3>
            <ul className="space-y-2.5 text-sm text-[#F0EDE4]/85">
              <li>
                <a
                  href={buildWhatsappUrl(SITE_CONFIG.mensagensWhatsapp.header)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ECB57D] transition-colors"
                >
                  <WhatsappIcon className="w-4 h-4 text-[#ECB57D]" />
                  <span>{SITE_CONFIG.whatsappExibicao}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#ECB57D]" />
                <span>{SITE_CONFIG.telefoneExibicao}</span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#ECB57D] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#ECB57D]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ECB57D] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#ECB57D]" />
                  <span>{SITE_CONFIG.instagram}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#F0EDE4]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F0EDE4]/65">
          <p>© {new Date().getFullYear()} Alto Rio Imóveis. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => onNavigate('investir')} className="hover:text-[#ECB57D]">
              Investir na Barra
            </button>
            <button type="button" onClick={() => onNavigate('sobre')} className="hover:text-[#ECB57D]">
              A Imobiliária
            </button>
            <button type="button" onClick={() => onNavigate('anuncie')} className="hover:text-[#ECB57D]">
              Anuncie seu imóvel
            </button>
            <button type="button" onClick={onOpenPrivacy} className="hover:text-[#ECB57D]">
              Política de Privacidade
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
