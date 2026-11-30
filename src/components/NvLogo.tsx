import React from 'react';

interface NvLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export const NvLogo: React.FC<NvLogoProps> = ({ size = 30, showWordmark = true }) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="nv-bg-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
          <linearGradient id="nv-n-grad" x1="10" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="nv-v-grad" x1="30" y1="16" x2="52" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Vault Shield Base */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="url(#nv-bg-grad)"
          stroke="url(#nv-n-grad)"
          strokeWidth="2.5"
        />
        <rect
          x="7"
          y="7"
          width="50"
          height="50"
          rx="12"
          stroke="#ffffff"
          strokeOpacity="0.07"
          strokeWidth="1"
        />

        {/* Geometric N */}
        <path
          d="M15 46V18L31 44V18"
          stroke="url(#nv-n-grad)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interlocking V */}
        <path
          d="M31 18L40.5 46L50 18"
          stroke="url(#nv-v-grad)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* glowing keystone node */}
        <circle cx="31" cy="18" r="3" fill="#22d3ee" />
      </svg>

      {showWordmark && (
        <div className="flex items-baseline gap-1.5">
          <span className="font-extrabold text-base tracking-tight text-white">
            Nv<span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">AULT</span>
          </span>
        </div>
      )}
    </div>
  );
};
