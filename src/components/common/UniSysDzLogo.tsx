import React from 'react';
import { Language } from '../../types/os';

interface UniSysDzLogoProps {
  size?: number;
  showText?: boolean;
  showSlogan?: boolean;
  showCredit?: boolean;
  lang?: Language;
  className?: string;
}

export const UniSysDzLogo: React.FC<UniSysDzLogoProps> = ({
  size = 28,
  showText = false,
  showSlogan = false,
  showCredit = false,
  lang = 'en',
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const tealGradId = `unisysdz-teal-${uid}`;
  const silverGradId = `unisysdz-silver-${uid}`;
  const coreGradId = `unisysdz-core-${uid}`;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="UniSysDz Operating System Logo"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={tealGradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id={silverGradId} x1="12" y1="14" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id={coreGradId} x1="22" y1="20" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Deep obsidian OS tile */}
        <rect x="2" y="2" width="60" height="60" rx="15" fill="#0B1120" stroke="#1E293B" strokeWidth="2" />

        {/* Subtle warm amber outer ring accent */}
        <path
          d="M15 24C15 14.611 22.611 7 32 7C41.389 7 49 14.611 49 24V34C49 44.493 40.493 53 30 53C19.507 53 11 44.493 11 34"
          stroke="#F59E0B"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Interlocking brushed silver U-ribbon (left & bottom sweep) */}
        <path
          d="M16 18V33C16 42.389 23.611 50 33 50C42.389 50 50 42.389 50 33V16H44.5V33C44.5 39.351 39.351 44.5 33 44.5C26.649 44.5 21.5 39.351 21.5 33V18H16Z"
          fill={`url(#${silverGradId})`}
        />

        {/* Luminous emerald teal upper/outer architectural orbital arc */}
        <path
          d="M14 28C14 17.507 22.507 9 33 9C39.6 9 45.41 12.37 48.8 17.48L43.9 20.6C41.52 17.02 37.53 14.7 33 14.7C25.66 14.7 19.7 20.66 19.7 28V32.5C19.7 39.84 25.66 45.8 33 45.8C39.55 45.8 45.0 41.06 46.1 34.8H51.8C50.56 44.22 42.62 51.5 33 51.5C22.507 51.5 14 42.993 14 32.5V28Z"
          fill={`url(#${tealGradId})`}
          fillOpacity="0.92"
        />

        {/* Hexagonal Kernel Core outer emerald bezel */}
        <polygon
          points="32,19 43,25.4 43,38.2 32,44.6 21,38.2 21,25.4"
          fill={`url(#${tealGradId})`}
          stroke="#F59E0B"
          strokeOpacity="0.7"
          strokeWidth="0.9"
        />

        {/* Hexagonal Kernel Core brushed titanium face */}
        <polygon
          points="32,22.5 40,27.1 40,36.5 32,41.1 24,36.5 24,27.1"
          fill={`url(#${coreGradId})`}
        />

        {/* Precision inner core facet line */}
        <path
          d="M32 22.5V31.8M32 31.8L40 27.1M32 31.8L24 27.1"
          stroke="#0B1120"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {(showText || showSlogan || showCredit) && (
        <div className="min-w-0">
          {showText && (
            <div className="text-base font-bold tracking-tight leading-tight">UniSysDz</div>
          )}
          {showSlogan && (
            <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
              {lang === 'ar'
                ? 'نظام تشغيل جزائري أصلي ومستقل · نواة Linux و Rust'
                : 'Independent Algerian Operating System · Native Rust & Linux Kernel'}
            </div>
          )}
          {showCredit && (
            <div className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
              Developed by Slimani Salim
            </div>
          )}
        </div>
      )}
    </div>
  );
};
