import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface InstitutionalPhotoProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  aspectClass?: string;
}

export const InstitutionalPhoto: React.FC<InstitutionalPhotoProps> = ({
  src,
  alt,
  className = '',
  caption,
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex h-full w-full flex-col">
      <div className={`relative overflow-hidden bg-[#123B70] ${aspectClass} ${className}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#123B70] to-[#0B274D] p-6 text-center text-white">
            <Building2 className="mb-3 h-10 w-10 text-[#F5C400]" aria-hidden="true" />
            <p className="font-editorial text-lg font-semibold">{alt}</p>
            <p className="mt-1 text-xs text-white/75">BIFEPS · Young Professionals Program</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#263445]/75">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
