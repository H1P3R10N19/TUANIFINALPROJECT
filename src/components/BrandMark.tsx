import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'vinho' | 'marfim';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ variant = 'vinho', size = 'md', className = '' }: BrandLogoProps) {
  const src =
    variant === 'marfim'
      ? '/assets/aistudio/logo-marfim_89a8e0d7.webp'
      : '/assets/aistudio/logo-vinho_d70d2bab.webp';

  const heightClass = size === 'sm' ? 'h-8 sm:h-9' : size === 'lg' ? 'h-11 sm:h-12' : 'h-9 sm:h-10';

  return (
    <img
      src={src}
      alt="Alto Rio Imóveis"
      width={600}
      height={156}
      decoding="sync"
      referrerPolicy="no-referrer"
      className={`w-auto object-contain shrink-0 ${heightClass} ${className}`}
    />
  );
}

export function BrandSymbol({
  variant = 'marfim',
  className = 'w-16 h-16',
}: {
  variant?: 'vinho' | 'marfim' | 'caramelo' | 'watermark';
  className?: string;
}) {
  const src =
    variant === 'vinho'
      ? '/assets/aistudio/simbolo-vinho_46ee8a91.webp'
      : '/assets/aistudio/simbolo-marfim_0adf6f7f.webp';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={411}
      height={600}
      referrerPolicy="no-referrer"
      className={`object-contain ${variant === 'watermark' ? 'opacity-[0.12]' : ''} ${className}`}
    />
  );
}

export function CurvedDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 28" fill="none" className="w-full h-7">
        <path
          d="M0 20C320 4 640 26 960 12C1180 3 1320 12 1440 18"
          stroke="#ECB57D"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function WhatsappIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.46 16.12C17.22 16.79 16.09 17.39 15.53 17.47C15.03 17.55 14.4 17.58 13.71 17.36C13.28 17.22 12.74 17.04 12.05 16.74C9.15 15.49 7.26 12.56 7.11 12.37C6.97 12.18 5.93 10.8 5.93 9.38C5.93 7.96 6.67 7.26 6.94 6.97C7.2 6.68 7.52 6.61 7.72 6.61C7.92 6.61 8.11 6.61 8.28 6.62C8.46 6.63 8.71 6.55 8.95 7.13C9.2 7.73 9.8 9.2 9.87 9.35C9.95 9.5 10 9.67 9.9 9.86C9.8 10.05 9.75 10.17 9.6 10.34C9.46 10.51 9.29 10.72 9.16 10.85C9.01 11 8.86 11.16 9.03 11.45C9.2 11.74 9.79 12.71 10.67 13.49C11.8 14.5 12.75 14.81 13.04 14.96C13.33 15.1 13.5 15.08 13.67 14.89C13.84 14.7 14.41 14.03 14.61 13.74C14.81 13.45 15.01 13.5 15.27 13.6C15.54 13.7 16.98 14.41 17.27 14.55C17.56 14.7 17.75 14.77 17.82 14.89C17.9 15.01 17.7 15.45 17.46 16.12Z" />
    </svg>
  );
}

interface ResponsivePhotoProps {
  slug: string;
  alt: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function ResponsivePhoto({
  slug,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  width = 1600,
  height = 1067,
  priority = false,
  className = 'w-full h-full object-cover',
  style,
}: ResponsivePhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#521A2B] via-[#3A111E] to-[#7A3447] flex flex-col items-center justify-center p-6 text-center ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <BrandSymbol variant="marfim" className="w-12 h-12 opacity-60 mb-3" />
        <span className="text-xs tracking-[0.2em] uppercase text-[#F0EDE4]/80">{alt}</span>
      </div>
    );
  }

  if (slug.startsWith('/')) {
    return (
      <img
        src={slug}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
        style={style}
      />
    );
  }

  return (
    <picture className="block w-full h-full">
      <source
        type="image/webp"
        srcSet={`/img/${slug}-480.webp 480w, /img/${slug}-960.webp 960w, /img/${slug}-1600.webp 1600w`}
        sizes={sizes}
      />
      <img
        src={`/img/${slug}-960.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
        style={style}
      />
    </picture>
  );
}
