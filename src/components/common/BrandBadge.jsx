import { personalData } from '../../data/personal';

/**
 * BrandBadge — Signature Comic Badge ("LALITH" + tilted skewed yellow stamp with thick cursive "Aditya").
 * Used in Navbar and Footer for consistent branding across the portfolio.
 */
export default function BrandBadge({
  size = 'md',
  inverted = false,
  className = '',
}) {
  const isSm = size === 'sm';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      {/* Heavy Condensed Uppercase */}
      <span
        className="uppercase text-[#111111] leading-none tracking-[0.02em]"
        style={{
          fontFamily: "'Anton', Impact, sans-serif",
          fontSize: isSm ? '1.22rem' : '1.62rem',
        }}
      >
        {personalData.brandName.first}
      </span>

      {/* Straight comic stamp with crisp Newsreader italic "Aditya" */}
      <span
        className={`inline-flex items-center justify-center rounded-[8px] border-[#111111] text-[#111111] transition-transform duration-150 group-hover:scale-[1.03] ${
          isSm
            ? 'ml-1 px-2 py-[3px] border-[2px] shadow-[2px_2px_0px_#111111]'
            : 'ml-1.5 px-2.5 sm:px-3 py-[4px] border-[2.5px] shadow-[2.5px_2.5px_0px_#111111]'
        } ${inverted ? 'bg-[#FFF8E7]' : 'bg-[#FFD60A]'}`}
      >
        <span
          className="normal-case leading-none whitespace-nowrap italic tracking-[-0.015em] pr-[3px]"
          style={{
            fontFamily: "'Newsreader', 'Instrument Serif', Georgia, serif",
            fontOpticalSizing: 'auto',
            fontVariationSettings: '"opsz" 36',
            fontWeight: 500,
            fontSize: isSm ? '1.08rem' : '1.38rem',
          }}
        >
          {personalData.brandName.last}
        </span>
      </span>
    </span>
  );
}
