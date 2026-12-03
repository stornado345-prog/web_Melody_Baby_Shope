import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { withBaseUrl } from '../utils/assetUrl';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Melody Baby Shop',
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDECEF] via-[#FFFBF3] to-[#FAF4EB] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#DF3F6B] shadow-sm">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold text-[#007CBE]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#2B6D94]">Tampilan gambar Melody Baby Shop</p>
      </div>
    );
  }

  return (
    <img
      src={withBaseUrl(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
