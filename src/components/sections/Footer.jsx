import BrandBadge from '../common/BrandBadge';
import IosEmoji from '../common/IosEmoji';

export default function Footer() {
  return (
    <footer className="py-5 px-5 bg-[#FFF8E7] border-t-[4px] border-[#111111] relative flex flex-row flex-wrap items-center justify-center gap-3 md:gap-4 text-[#111111]">
      <div className="text-xs sm:text-sm font-mono font-bold tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5">
        <span className="uppercase inline-flex flex-wrap items-center justify-center gap-1.5">
          <span>Made with</span>
          <IosEmoji emoji="☕" size={18} />
          <span>,</span>
          <IosEmoji emoji="❤️" size={18} />
          <span>&amp; Sai Abhyankkar playlist by</span>
        </span>
        <BrandBadge size="sm" />
      </div>
    </footer>
  );
}
