import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0ECE6] via-[#E8E1D7] to-[#DDD4C7] p-6 text-center ${className}`}
      >
        <Compass className="mb-3 h-7 w-7 text-[#8C6335]" strokeWidth={1.5} />
        <p className="font-display text-base font-medium text-[#1C1C1C]">
          {title || 'Projeto Sob Medida'}
        </p>
        <p className="mt-1 text-xs text-[#57534E]">Atelier Forma · São Paulo</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
