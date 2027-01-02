/**
 * IosEmoji — Renders an emoji using Apple's official emoji images
 * sourced from the emoji-datasource-apple package via jsDelivr CDN.
 *
 * Usage:
 *   <IosEmoji emoji="😍" size={72} />
 *
 * Props:
 *   emoji  — The emoji character (e.g. "😍")
 *   size   — Width & height in px (default: 64)
 *   style  — Optional extra inline styles
 *   className — Optional className
 */

const IosEmoji = ({ emoji, size = 64, style = {}, className = '' }) => {
  const src = `https://emojicdn.elk.sh/${emoji}?style=apple`;

  return (
    <img
      src={src}
      alt={emoji}
      width={size}
      height={size}
      draggable={false}
      className={className}
      style={{
        display: 'inline-block',
        userSelect: 'none',
        ...style,
      }}
    />
  );
};

export default IosEmoji;
