import { currentlyTickerItems } from '../../data/tickers';

function MarqueeTrack({ ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={ariaHidden || undefined}
    >
      {currentlyTickerItems.map((text, idx) => (
        <span key={idx} className="inline-flex items-center">
          <span className="font-mono font-black tracking-[0.06em] text-[#111111] text-xs sm:text-sm">
            {text}
          </span>
          <span className="mx-6 sm:mx-8 text-[#FF5D8F] font-black text-base select-none" aria-hidden="true">
            ★
          </span>
        </span>
      ))}
    </div>
  );
}

export default function CurrentlyTicker() {
  return (
    <section
      aria-label="Current updates ticker"
      className="relative z-20 w-full overflow-hidden bg-[#52A0FF] pt-12 sm:pt-16 pb-6 sm:pb-8"
    >
      {/* Signature Tilted Yellow Comic Caption Ribbon */}
      <div className="relative z-10 w-[112%] -ml-[6%] -rotate-[1.5deg] origin-center bg-[#FFD60A] border-y-[4px] border-[#111111] py-3 sm:py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          <MarqueeTrack />
          <MarqueeTrack ariaHidden />
        </div>
      </div>
    </section>
  );
}
