/**
 * ZineDecor.jsx — Reusable Dark Editorial Zine / Studio Print primitives.
 * Matches the stark charcoal (#0C0C0C) + paper white (#F5F3EE) + warm amber-gold (#F5A623) system.
 */

export function ZineTitle({
  top,
  script,
  size = 'clamp(3.2rem, 8.5vw, 7.2rem)',
  scriptSize = 'clamp(2.2rem, 5.2vw, 4.4rem)',
  className = '',
}) {
  return (
    <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
      <h2
        className="uppercase text-center leading-[0.88] tracking-[0.015em] text-[#F5F3EE]"
        style={{
          fontFamily: "'Anton', Impact, sans-serif",
          fontWeight: 400,
          fontSize: size,
        }}
      >
        {top}
      </h2>

      {script && (
        <span
          aria-hidden="true"
          className="pointer-events-none block text-center leading-none -mt-[0.52em] -rotate-[4deg] text-[#F5A623] drop-shadow-[0_4px_18px_rgba(0,0,0,0.82)]"
          style={{
            fontFamily: "'Sacramento', 'Allison', cursive",
            fontWeight: 400,
            fontSize: scriptSize,
          }}
        >
          {script}
        </span>
      )}
    </div>
  );
}

export function DoodleSquiggle({ className = '', color = '#F5A623' }) {
  return (
    <svg
      viewBox="0 0 84 42"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M5 33C13 13 24 13 28 24C32 35 44 35 49 19C54 3 66 5 79 21"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleArrow({ className = '', color = '#F5F3EE' }) {
  return (
    <svg
      viewBox="0 0 110 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M8 52C32 48 64 38 92 12"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M78 10L95 9L91 26"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSparkle({ className = '', color = '#F5A623' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 2L21.5 14.5L34 18L21.5 21.5L18 34L14.5 21.5L2 18L14.5 14.5L18 2Z"
        fill={color}
      />
    </svg>
  );
}

export function TornPaperEdge({ fill = '#F2EFE9', className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-9 sm:h-12 md:h-14 ${className}`}
    >
      <path
        d="M0,26 L28,18 L54,28 L86,12 L119,24 L152,16 L186,29 L224,14 L258,25 L292,11 L328,26 L365,17 L398,27 L434,13 L468,23 L502,15 L538,29 L576,12 L612,24 L648,14 L685,26 L722,10 L758,22 L794,15 L830,28 L868,12 L904,24 L940,16 L976,27 L1012,11 L1048,25 L1084,15 L1120,28 L1158,13 L1194,24 L1230,16 L1266,27 L1304,12 L1340,24 L1378,15 L1412,26 L1440,18 L1440,54 L0,54 Z"
        fill={fill}
      />
    </svg>
  );
}
