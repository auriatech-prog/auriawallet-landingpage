import type { CurrencyCode } from '../../types/wallet';

interface CurrencyFlagProps {
  currency: CurrencyCode;
  size?: 'sm' | 'md' | 'lg';
}

export function CurrencyFlag({ currency, size = 'lg' }: CurrencyFlagProps) {
  const sizeClass = {
    sm: 'w-6 h-6',
    md: 'w-7 h-7',
    lg: 'w-9 h-9',
  }[size];

  if (currency === 'USD') {
    return (
      <svg className={`${sizeClass} rounded-full shrink-0 border border-white/15`} viewBox="0 0 32 32">
        <rect width="32" height="32" fill="#B22234" />
        <path d="M0 4h32M0 10h32M0 16h32M0 22h32M0 28h32" stroke="#FFF" strokeWidth="2.5" />
        <rect width="16" height="17" fill="#3C3B6E" />
      </svg>
    );
  }

  if (currency === 'EUR') {
    return (
      <svg className={`${sizeClass} rounded-full shrink-0 border border-white/15`} viewBox="0 0 32 32">
        <rect width="32" height="32" fill="#003399" />
        <circle
          cx="16"
          cy="16"
          r="7.5"
          fill="none"
          stroke="#FFCC00"
          strokeWidth="2"
          strokeDasharray="1.5 2.4"
        />
      </svg>
    );
  }

  return (
    <span className={`${sizeClass} rounded-full overflow-hidden border border-white/15 shrink-0 flex flex-col`}>
      <span className="h-1/3 bg-[#74ACDF]" />
      <span className="h-1/3 bg-white flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-[#F6B40E]" />
      </span>
      <span className="h-1/3 bg-[#74ACDF]" />
    </span>
  );
}