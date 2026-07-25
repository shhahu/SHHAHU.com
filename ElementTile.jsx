import Link from 'next/link';

export default function ElementTile({ number, symbol, title, description, href }) {
  const content = (
    <div className="element-tile group h-full">
      <div className="flex items-start justify-between">
        <span className="atomic-number">{number}</span>
        <span className="symbol">{symbol}</span>
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-paper">{title}</h3>
      <p className="mt-2 font-body text-sm leading-relaxed text-muted">{description}</p>
      {href && (
        <span className="mt-4 inline-block font-mono text-xs text-reagent opacity-0 transition group-hover:opacity-100">
          open →
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    );
  }
  return content;
}
