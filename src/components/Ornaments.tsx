import { motion } from 'framer-motion';

interface DividerProps {
  tone?: 'gold' | 'burgundy' | 'light';
  className?: string;
}

/**
 * Animated symmetrical Indian lotus & hairline rule section divider.
 */
export function FloralDivider({ tone = 'gold', className = '' }: DividerProps) {
  const strokeColor =
    tone === 'light'
      ? '#DFC27D'
      : tone === 'burgundy'
        ? '#5B1426'
        : '#B08633';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.78 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-16 sm:w-28 opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${strokeColor} 100%)`,
        }}
      />
      <svg
        width="36"
        height="22"
        viewBox="0 0 36 22"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M18 2C15.5 7 15.5 13 18 18C20.5 13 20.5 7 18 2Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill={strokeColor}
          fillOpacity="0.14"
        />
        <path
          d="M18 18C13.5 16 10 11.5 9 6.5C13 8 16 12 18 18Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M18 18C22.5 16 26 11.5 27 6.5C23 8 20 12 18 18Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M18 18C11.5 18.5 5.5 16 2.5 11.5C7 11.5 12.5 13.5 18 18Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.8"
        />
        <path
          d="M18 18C24.5 18.5 30.5 16 33.5 11.5C29 11.5 23.5 13.5 18 18Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.8"
        />
        <circle cx="18" cy="20" r="1.4" fill={strokeColor} />
      </svg>
      <span
        className="h-px w-16 sm:w-28 opacity-60"
        style={{
          background: `linear-gradient(270deg, transparent 0%, ${strokeColor} 100%)`,
        }}
      />
    </motion.div>
  );
}

/**
 * Delicate corner botanical flourish for archival invitation cards and frames.
 */
export function CornerFlourish({
  position,
  color = '#C49A45',
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
  className?: string;
}) {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M2 54V16C2 8.268 8.268 2 16 2H54"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <path
        d="M7 42V18C7 11.925 11.925 7 18 7H42"
        stroke={color}
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      <path
        d="M11 11C15 11 18 14 18 18C14 18 11 15 11 11Z"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.18"
      />
      <circle cx="11" cy="11" r="1.5" fill={color} />
      <path
        d="M18 11C21.5 9 24.5 9.5 27 11"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      <path
        d="M11 18C9 21.5 9.5 24.5 11 27"
        stroke={color}
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * Compact royal crest emblem featuring the couple's initials inside a lotus halo.
 */
export function RoyalMonogramCrest({
  monogram = 'A & A',
  tone = 'gold',
  size = 'md',
}: {
  monogram?: string;
  tone?: 'gold' | 'light';
  size?: 'sm' | 'md' | 'lg';
}) {
  const stroke = tone === 'light' ? '#DFC27D' : '#B08633';
  const textClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
        ? 'text-sm'
        : 'text-xl';
  const dim =
    size === 'lg' ? 'h-24 w-24 sm:h-28 sm:w-28' : size === 'sm' ? 'h-12 w-12' : 'h-20 w-20';

  return (
    <div className={`relative flex items-center justify-center ${dim}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="54" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.55" />
        <circle cx="60" cy="60" r="48" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" strokeOpacity="0.65" />
        <circle cx="60" cy="60" r="42" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            d="M60 4C62.5 9 62.5 13 60 15C57.5 13 57.5 9 60 4Z"
            fill={stroke}
            fillOpacity="0.55"
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
      </svg>
      <span
        className={`font-serif tracking-[0.12em] font-medium whitespace-nowrap ${textClass}`}
        style={{ color: tone === 'light' ? '#F3DFAA' : '#5B1426' }}
      >
        {monogram}
      </span>
    </div>
  );
}
