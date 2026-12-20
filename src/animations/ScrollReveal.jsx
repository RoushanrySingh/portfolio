import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from './variants';

// Reveals its content when it scrolls into view.
export function ScrollReveal({ children, className = '', delay = 0, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden: fadeUp.hidden,
        show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay } },
      }}
    >
      {children}
    </Tag>
  );
}

// Parent/child pair for staggered groups.
export function Stagger({ children, className = '', gap = 0.1, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger(gap)}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  );
}
