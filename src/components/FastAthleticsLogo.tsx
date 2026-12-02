'use client';

export default function FastAthleticsLogo({
  size = 'md',
  stacked = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  stacked?: boolean;
}) {
  const iconDim = size === 'sm' ? 32 : size === 'lg' ? 54 : 40;
  const titleClass =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : 'text-xl';
  const subClass =
    size === 'sm'
      ? 'text-[9px] tracking-[0.22em]'
      : size === 'lg'
      ? 'text-xs tracking-[0.28em]'
      : 'text-[10px] tracking-[0.25em]';

  return (
    <div
      className={`inline-flex ${
        stacked ? 'flex-col text-center' : 'flex-row text-left'
      } items-center gap-2.5 select-none`}
    >
      {/* Dynamic Track Lanes + Speed Wing + Biometric Pulse SVG Mark */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://w3.org"
        className="shrink-0"
        aria-label="FAST Athletics AMS Logo"
      >
        <defs>
          <linearGradient id="fastGradPrimary" x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="55%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#6EE7B7" />
          </linearGradient>
          <linearGradient id="fastGradAccent" x1="14" y1="48" x2="54" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>

        {/* Rounded Dark Badge */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="#0F172A"
          stroke="#1E293B"
          strokeWidth="2"
        />

        {/* Lane 1: Top Speed Wing */}
        <path
          d="M14 23H48L42 15H19L14 23Z"
          fill="url(#fastGradPrimary)"
        />

        {/* Lane 2: Mid Acceleration Bar + Biometric Pulse */}
        <path
          d="M14 35H25L28.5 28L33 41L36.5 33H43L46 27H33.5L32.5 29.5L28.5 20L23.5 30H16L14 35Z"
          fill="url(#fastGradAccent)"
        />

        {/* Lane 3: Lower Sprint Stem */}
        <path
          d="M14 49H23L27.5 39H18.5L14 49Z"
          fill="url(#fastGradPrimary)"
        />
      </svg>

      {/* Brand Wordmark */}
      <div className="leading-none">
        <div className={`font-black italic tracking-tight text-white ${titleClass}`}>
          FAST <span className="text-emerald-400 not-italic font-extrabold">ATHLETICS</span>
        </div>
        <div className={`font-bold uppercase text-slate-400 mt-1 ${subClass}`}>
          ATHLETE MANAGEMENT SYSTEM
        </div>
      </div>
    </div>
  );
}
