export const MARK_PATH =
  "M74 19 V14 a8 8 0 0 0 -8 -8 H14 a8 8 0 0 0 -8 8 V66 a8 8 0 0 0 8 8 H66 a8 8 0 0 0 8 -8 V61";

export function BrandMark({ className = "brand__mark", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d={MARK_PATH} stroke={stroke} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Brand({ href, label = "Ceratec Group home", large = false }: { href: string; label?: string; large?: boolean }) {
  return (
    <a href={href} className={large ? "brand brand--lg" : "brand"} aria-label={label}>
      <BrandMark />
      <span className="brand__type">
        <span className="brand__name">
          Cera<b>tec</b>
        </span>
        <span className="brand__group">Group</span>
        <span className="brand__tag">Exceeding Expectations</span>
      </span>
    </a>
  );
}
