import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  fallbackTitle?: string;
}

/**
 * Ensures zero broken image frames across the invitation with a graceful
 * warm heritage fallback surface if an asset fails to load.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'center',
  loading = 'lazy',
  priority = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3A0E19] via-[#5B1426] to-[#2A181B] text-[#DFC27D] p-6 text-center ${className}`}
      >
        <Flower2 className="h-8 w-8 opacity-75 mb-2" strokeWidth={1.2} />
        {fallbackTitle && (
          <p className="font-serif text-lg tracking-wide text-[#FBF7F0]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : loading}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
