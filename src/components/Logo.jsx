import { logos } from '../data/logos';

// Brand logo for a technology id. Falls back to a lettered tile when no logo is available.
export function Logo({ id, size = 40, className = '' }) {
  const l = logos[id];
  if (!l) return null;
  if (l.src) return <img src={l.src} alt="" width={size} height={size} loading="lazy" decoding="async" className={className} />;
  if (l.Icon) return <l.Icon size={size} color={l.color} aria-hidden="true" className={className} />;
  return (
    <span aria-hidden="true" className={`logo-fallback ${className}`} style={{ width: size, height: size, background: l.color, fontSize: typeof size === 'number' ? size * 0.38 : undefined }}>
      {l.initials}
    </span>
  );
}
