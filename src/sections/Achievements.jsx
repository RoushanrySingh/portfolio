import { records } from '../data/journey';
import { Stagger, StaggerItem } from '../animations/ScrollReveal';
import { Section } from '../components/Section';
import { icons } from '../components/icons';

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <Stagger className="grid gap-5 md:grid-cols-2">
        {records.map((r) => {
          const Icon = icons[r.icon];
          return (
            <StaggerItem key={r.title} className="card p-7">
              <div className="flex items-center gap-4">
                <span className="metal-badge"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="text-lg font-bold">{r.title}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {r.items.length === 0 ? (
                  <li className="rounded-2xl border border-dashed border-titanium/60 p-4 text-slate-soft">To be added: {r.hint.toLowerCase()}.</li>
                ) : (
                  r.items.map((it) => (
                    <li key={it.title} className="rounded-2xl bg-white/70 p-4">
                      {it.link ? <a className="font-semibold underline" href={it.link} target="_blank" rel="noreferrer">{it.title}</a> : <p className="font-semibold">{it.title}</p>}
                      {it.detail && <p className="text-slate-soft">{it.detail}</p>}
                    </li>
                  ))
                )}
              </ul>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
