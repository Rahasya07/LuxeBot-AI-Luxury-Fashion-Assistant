import { useState } from 'react';
import { LuxeLogo } from './LuxeLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E9D9] via-[#FCF3F3] to-[#FFFDF8] p-6 text-center ${className}`}
      >
        <LuxeLogo size="sm" />
        {fallbackLabel && (
          <p className="mt-3 font-editorial text-[18px] text-[#59483F]">{fallbackLabel}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
