import type { ReactNode } from "react";

type Item = { label: ReactNode; className?: string };
type Props = { items: Item[] };

export function Marquee({ items }: Props) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {doubled.map((it, i) => (
          <span key={i} className={`marquee__item ${it.className ?? ""}`}>
            {it.label}
          </span>
        ))}
      </div>
    </div>
  );
}
