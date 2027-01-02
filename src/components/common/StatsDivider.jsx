import { statsTickerItems } from '../../data/tickers';

const SPARK_COLORS = ['#FF5D8F', '#FFD60A', '#00E5FF', '#4ADE80', '#FF8A00'];

function StatsTrack({ ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={ariaHidden || undefined}
    >
      {statsTickerItems.map((label, idx) => (
        <span key={label} className="inline-flex items-center">
          <span
            className="uppercase text-[#FFF8E7] tracking-[0.04em] leading-none"
            style={{
              fontFamily: "'Anton', Impact, sans-serif",
              fontSize: 'clamp(1.35rem, 2.5vw, 2rem)',
            }}
          >
            {label}
          </span>
          <span
            aria-hidden="true"
            className="mx-5 sm:mx-7 md:mx-9 text-lg sm:text-xl md:text-2xl leading-none select-none"
            style={{ color: SPARK_COLORS[idx % SPARK_COLORS.length] }}
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function StatsDivider() {
  return (
    <section
      aria-label="Portfolio highlights ticker"
      className="relative z-20 w-full overflow-hidden bg-[#111111] border-y-[4px] border-[#111111] py-3 sm:py-4 select-none"
    >
      <div className="flex w-max animate-marquee">
        <StatsTrack />
        <StatsTrack ariaHidden />
      </div>
    </section>
  );
}
