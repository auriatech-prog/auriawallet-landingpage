interface AuriaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  fill?: string;
}

export function AuriaLogo({ size = 'md', fill = '#D5FB72' }: AuriaLogoProps) {
  const dimensions = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-8 h-8',
  }[size];

  return (
    <svg className={dimensions} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="6.5" y="4" width="6.5" height="24" rx="3.25" transform="rotate(16 6.5 4)" fill={fill} />
      <rect x="17.5" y="4" width="6.5" height="24" rx="3.25" transform="rotate(16 17.5 4)" fill={fill} />
    </svg>
  );
}