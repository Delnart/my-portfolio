export default function Ticker({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const text = items.join('  ·  ') + '  ·  ';

  return (
    <div className="relative z-[1] overflow-hidden border-y border-line bg-[#0d0d0f] py-4">
      <div
        className="flex w-max whitespace-nowrap"
        style={{ animation: 'marquee 32s linear infinite' }}
      >
        {[1, 2].map((k) => (
          <span
            key={k}
            aria-hidden={k === 2}
            className="pr-12 font-mono text-sm uppercase tracking-[0.14em] text-[#6b6b67]"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
