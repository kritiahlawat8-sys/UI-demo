'use client';

interface MarqueeProps {
  text: string;
}

export default function Marquee({ text }: MarqueeProps) {
  // Duplicate the text sequence to ensure a seamless infinite loop transitions
  const repeatedText = `${text} • ${text} • `;

  return (
    <div className="marquee-container marquee-fade-mask select-none">
      <div className="marquee-track">
        <span className="marquee-item">{repeatedText}</span>
        <span className="marquee-item">{repeatedText}</span>
        <span className="marquee-item">{repeatedText}</span>
        <span className="marquee-item">{repeatedText}</span>
      </div>
    </div>
  );
}
