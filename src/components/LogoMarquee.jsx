import { categories } from '../data/skills';
import { logos } from '../data/logos';
import { Logo } from './Logo';

const all = [...new Set(categories.flatMap((c) => c.items))];
// Three rows, interleaved so neighbours differ. Speeds and directions vary per row.
const rows = [
  { ids: all.filter((_, i) => i % 3 === 0), duration: 46, reverse: false },
  { ids: all.filter((_, i) => i % 3 === 1), duration: 58, reverse: true },
  { ids: all.filter((_, i) => i % 3 === 2), duration: 40, reverse: false },
];

function Row({ ids, duration, reverse }) {
  // Each half repeats its logos until it is wider than any screen, so the -50% loop has no gap.
  const half = Array.from({ length: Math.ceil(16 / ids.length) }, () => ids).flat();
  const group = (hidden) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {half.map((id, i) => (
        <li key={`${id}-${i}`} className="marquee-chip">
          <Logo id={id} size={26} />
          <span>{logos[id].name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" style={{ '--dur': `${duration}s` }}>
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`}>{group(false)}{group(true)}</div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <div className="flex flex-col gap-4">
      {rows.map((r, i) => <Row key={i} {...r} />)}
    </div>
  );
}
