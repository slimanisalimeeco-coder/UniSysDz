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
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="UniSysDz Algerian Operating System Logo"
        className="shrink-0"
      >
        {/* Outer rounded OS tile */}
        <rect x="3" y="3" width="58" height="58" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="2" />

        {/* Left Algerian Emerald Green half-pane */}
        <path
          d="M17 5H32V59H17C10.3726 59 5 53.6274 5 47V17C5 10.3726 10.3726 5 17 5Z"
          fill="#059669"
        />

        {/* Right Crisp Alabaster White half-pane */}
        <path
          d="M32 5H47C53.6274 5 59 10.3726 59 17V47C59 53.6274 53.6274 59 47 59H32V5Z"
          fill="#F8FAFC"
        />

        {/* Subtle geometric window grid hairlines */}
        <line x1="32" y1="5" x2="32" y2="59" stroke="#0F172A" strokeOpacity="0.14" strokeWidth="1.5" />
        <line x1="5" y1="32" x2="59" y2="32" stroke="#0F172A" strokeOpacity="0.14" strokeWidth="1.5" />

        {/* Algerian Crimson Crescent */}
        <path
          d="M36.5 21.8C34.9 20.9 33 20.5 31 20.7C25.1 21.2 20.7 26.4 21.2 32.4C21.7 38.4 26.9 42.8 32.9 42.3C34.5 42.2 35.9 41.7 37.1 41C35.2 43.3 32.3 44.8 29 44.8C22.4 44.8 17 39.4 17 32.8C17 26.2 22.4 20.8 29 20.8C31.9 20.8 34.5 21.8 36.5 21.8Z"
          fill="#D21034"
        />

        {/* Algerian Crimson Five-Pointed Star */}
        <path
          d="M39.5 26.2L41.05 30.35L45.45 30.55L42.0 33.3L43.18 37.55L39.5 35.12L35.82 37.55L37.0 33.3L33.55 30.55L37.95 30.35L39.5 26.2Z"
          fill="#D21034"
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
