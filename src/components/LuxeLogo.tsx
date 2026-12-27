interface LuxeLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showMark?: boolean;
  className?: string;
}

export function LuxeLogo({ size = 'md', showMark = true, className = '' }: LuxeLogoProps) {
  const markSize = size === 'sm' ? 20 : size === 'lg' ? 30 : 24;
  const wordmarkClass =
    size === 'sm'
      ? 'text-[19px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[30px] tracking-[0.26em]'
        : 'text-[22px] tracking-[0.24em]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      {showMark && (
        <svg
          width={markSize}
          height={markSize}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M16 2.5L29.5 16L16 29.5L2.5 16L16 2.5Z"
            stroke="#D6B879"
            strokeWidth="1.25"
          />
          <path
            d="M16 7.2L24.8 16L16 24.8L7.2 16L16 7.2Z"
            stroke="#B76E79"
            strokeWidth="1.15"
          />
          <path
            d="M13 11.2V20.8H19.4"
            stroke="#59483F"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.6" cy="11.2" r="1.35" fill="#B76E79" />
        </svg>
      )}
      <span
        className={`font-editorial font-semibold text-[#59483F] leading-none ${wordmarkClass}`}
      >
        LUXEBOT
      </span>
    </span>
  );
}
