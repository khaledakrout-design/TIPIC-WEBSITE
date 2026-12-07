import React from 'react';

interface TipicLogoProps {
  variant?: 'header' | 'full' | 'watermark';
  className?: string;
}

export const TipicShieldSvg: React.FC<{ className?: string }> = ({ className = 'w-11 h-12' }) => (
  <svg
    viewBox="0 0 120 138"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Sky Blue shield border */}
    <path
      d="M8 8H112V68C112 101 86 122 60 132C34 122 8 101 8 68V8Z"
      fill="#63c6e4"
    />
    {/* Crisp White inner frame */}
    <path
      d="M14 14H106V67C106 96.5 82.8 115.6 60 125C37.2 115.6 14 96.5 14 67V14Z"
      fill="#ffffff"
    />
    {/* Deep Indigo Dye shield core */}
    <path
      d="M20 20H100V66.5C100 92.5 79.6 109.4 60 118.2C40.4 109.4 20 92.5 20 66.5V20Z"
      fill="#084681"
    />
    {/* TIPIC monogram */}
    <text
      x="60"
      y="46"
      textAnchor="middle"
      fill="#63c6e4"
      fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
      fontWeight="700"
      fontSize="24"
      letterSpacing="1.2"
    >
      TIPIC
    </text>
    {/* Stylized ocean waves integrated under the monogram */}
    <path
      d="M26 56C34 52 42 52 50 57C58 62 66 64 76 62C84 60.5 90 57.5 94 55"
      stroke="#63c6e4"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M26 69C35 64 44 65 53 71C62 77 73 79 84 76C89 74.5 92.5 72.5 94.5 70.5"
      stroke="#63c6e4"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M30 82C39 78 48 80 57 86C66 92 77 93 88 87"
      stroke="#63c6e4"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M41 96C50 93 58 95 66 100C72 103.5 78 104 83 101"
      stroke="#63c6e4"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const TipicLogo: React.FC<TipicLogoProps> = ({ variant = 'header', className = '' }) => {
  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 120 138"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M12 12H108V68C108 98 84 118 60 127C36 118 12 98 12 68V12Z"
          stroke="#63c6e4"
          strokeWidth="3.5"
        />
        <text
          x="60"
          y="46"
          textAnchor="middle"
          fill="#63c6e4"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="1.2"
        >
          TIPIC
        </text>
        <path
          d="M26 57C34 53 42 53 50 58C58 63 66 65 76 63C84 61.5 90 58.5 94 56"
          stroke="#63c6e4"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M26 70C35 65 44 66 53 72C62 78 73 80 84 77C89 75.5 92.5 73.5 94.5 71.5"
          stroke="#63c6e4"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M30 83C39 79 48 81 57 87C66 93 77 94 88 88"
          stroke="#63c6e4"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'header') {
    return (
      <div className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
        <TipicShieldSvg className="w-9 h-10 sm:w-10 sm:h-11 shrink-0" />
        <span className="sm:hidden font-display font-bold text-lg tracking-tight text-[#084681] whitespace-nowrap shrink-0">
          TIPIC
        </span>
        <div className="hidden sm:flex flex-col leading-[1.15] text-[#084681] shrink-0">
          <span className="font-display font-semibold text-[10px] tracking-[0.06em] uppercase whitespace-nowrap">
            Tunisian International
          </span>
          <span className="font-display font-semibold text-[10px] tracking-[0.06em] uppercase whitespace-nowrap">
            Protection &amp; Indemnity
          </span>
          <span className="font-display font-semibold text-[10px] tracking-[0.06em] uppercase whitespace-nowrap">
            Correspondent
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 min-w-0 ${className}`}>
      <TipicShieldSvg className="w-11 h-12 sm:w-12 sm:h-14 shrink-0" />
      <div className="flex flex-col leading-[1.15] text-[#084681] min-w-0">
        <span className="font-display font-semibold text-[10px] sm:text-xs tracking-[0.05em] sm:tracking-[0.06em] uppercase">
          Tunisian International
        </span>
        <span className="font-display font-semibold text-[10px] sm:text-xs tracking-[0.05em] sm:tracking-[0.06em] uppercase">
          Protection &amp; Indemnity
        </span>
        <span className="font-display font-semibold text-[10px] sm:text-xs tracking-[0.05em] sm:tracking-[0.06em] uppercase">
          Correspondent
        </span>
      </div>
    </div>
  );
};
