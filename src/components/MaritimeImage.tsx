import React, { useState } from 'react';
import { Anchor } from 'lucide-react';

interface MaritimeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export const MaritimeImage: React.FC<MaritimeImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#084681] to-[#2a5f92] text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Anchor className="w-8 h-8 text-[#63c6e4] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-white/85 text-center">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
    />
  );
};
