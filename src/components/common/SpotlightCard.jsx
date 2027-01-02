import { useRef, useState } from 'react';

/**
 * Reusable Luminous Spotlight Glass container.
 * Tracks pointer position to project a smooth radial spotlight across the surface
 * and illuminate a razor-thin specular border highlight right under the cursor.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(59, 91, 255, 0.22)',
  borderGlowColor = 'rgba(147, 177, 255, 0.55)',
  radiusClass = 'rounded-2xl',
  style = {},
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${radiusClass} ${className}`}
      style={style}
    >
      {/* Surface radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
          zIndex: 0,
        }}
      />

      {/* Specular cursor-tracking rim glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radiusClass} transition-opacity duration-300`}
        style={{
          opacity: pos.active ? 1 : 0,
          padding: '1px',
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, ${borderGlowColor}, transparent 65%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          zIndex: 30,
        }}
      />

      {children}
    </div>
  );
}
