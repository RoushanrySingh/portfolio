import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { categories } from '../data/skills';
import { logos } from '../data/logos';
import { ease } from '../animations/variants';
import { Logo } from './Logo';
import { TiltCard } from './TiltCard';

const panel = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
};

// Category tabs with an animated logo grid. Hovering a card lifts it, scales the logo and adds a glow.
export function TechGrid() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active);

  const onKey = (e) => {
    const i = categories.findIndex((c) => c.id === active);
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = categories[(i + step + categories.length) % categories.length];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-2" onKeyDown={onKey}>
        {categories.map((c) => (
          <button
            key={c.id} id={`tab-${c.id}`} role="tab" type="button" aria-selected={active === c.id}
            aria-controls="skill-panel" tabIndex={active === c.id ? 0 : -1} onClick={() => setActive(c.id)}
            className={`tab ${active === c.id ? 'is-active' : ''}`}
          >
            {active === c.id && <motion.span layoutId="skill-tab" className="tab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative">{c.label}</span>
          </button>
        ))}
      </div>

      <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-6 [perspective:1000px]">
        <AnimatePresence mode="wait">
          <motion.ul
            key={active} variants={panel} initial="hidden" whileInView="show" exit="exit" viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {current.items.map((id) => (
              <motion.li key={id} variants={item}>
                <TiltCard max={10} className="logo-card">
                  <Logo id={id} size={46} className="logo-glyph" />
                  <span className="logo-name">{logos[id].name}</span>
                </TiltCard>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
