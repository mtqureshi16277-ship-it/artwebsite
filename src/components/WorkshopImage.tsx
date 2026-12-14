import {useState} from 'react';
import {Wrench} from 'lucide-react';

interface WorkshopImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function WorkshopImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: WorkshopImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#16181D] via-[#121418] to-[#0B0C0E] p-6 text-center border border-white/[0.08] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
          <Wrench className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-sm text-zinc-400 leading-relaxed">{alt}</p>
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
