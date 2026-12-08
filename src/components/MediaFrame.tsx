import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveMediaUrl } from '../lib/mediaRegistry';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel = 'Siri Gowri Studio Photo',
}) => {
  const [hasError, setHasError] = useState(false);
  const resolved = resolveMediaUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!resolved || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FAFAFA] border border-[#E5E5E5] text-center p-6 ${className}`}
      >
        <div className="w-10 h-10 border border-[#D4D4D4] flex items-center justify-center mb-3 text-[#666666]">
          <ImageOff className="w-4 h-4 stroke-[1.5]" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#555555] font-medium">
          {fallbackLabel}
        </p>
        <p className="text-[11px] text-[#888888] mt-1">Local media frame ready</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F9F9F9] ${className}`}>
      <img
        src={resolved}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
};
