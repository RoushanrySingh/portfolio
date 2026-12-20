import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Users } from 'lucide-react';
import { timeline } from '../data/journey';
import { ScrollReveal } from '../animations/ScrollReveal';
import { Section } from '../components/Section';

const kinds = { experience: Briefcase, education: GraduationCap, leadership: Users };

export function Education() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <Section id="education" title="Education and experience">
      <div ref={ref} className="relative max-w-3xl pl-16">
        <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-0.5 bg-silver/60" />
        <motion.div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-0.5 origin-top bg-steel" style={{ scaleY }} />
        <ol className="space-y-8">
          {timeline.map((e) => {
            const Icon = kinds[e.kind];
            return (
              <li key={e.title} className="relative">
                <motion.span
                  className="metal-badge absolute -left-16 top-5" initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <Icon size={20} aria-hidden="true" />
                </motion.span>
                <ScrollReveal>
                  <div className="card p-7">
                    <p className="font-semibold text-steel">{e.period}</p>
                    <h3 className="mt-1 text-xl font-bold leading-snug">{e.title}</h3>
                    <p className="mt-1 text-slate-soft">{e.org}</p>
                    {e.points.length > 0 && <ul className="mt-4 space-y-2">{e.points.map((t) => <li key={t} className="feature">{t}</li>)}</ul>}
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
