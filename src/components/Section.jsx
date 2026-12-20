import { AnimatedText } from '../animations/AnimatedText';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../animations/ScrollReveal';
import { ease } from '../animations/variants';

export function Section({ id, title, intro, children, by = 'word' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-24 py-20 md:py-32">
      <div className="shell">
        <motion.div aria-hidden="true" className="section-line mb-10" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} />
        <div className="mb-12 max-w-2xl md:mb-16">
          <div id={`${id}-title`}>
            <AnimatedText as="h2" by={by} text={title} className="display text-3xl sm:text-4xl md:text-5xl" />
          </div>
          {intro && (
            <ScrollReveal delay={0.15}>
              <p className="mt-5 text-lg leading-relaxed text-slate-soft">{intro}</p>
            </ScrollReveal>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
