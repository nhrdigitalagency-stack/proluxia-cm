import { useState } from 'react';
import { QuintessentiallyMark } from './QuintessentiallyMark';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#191919] flex flex-col items-center justify-center p-6 text-center text-[#F2F2F2]"
      >
        <QuintessentiallyMark className="w-9 h-9 mb-3" color="#F2F2F2" />
        <span className="font-editorial text-lg tracking-wide text-[#F2F2F2]">
          {fallbackLabel || 'Quintessentially'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
