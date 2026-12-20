import { aboutCards, aboutFacts, aboutLead } from '../data/about';
import { AnimatedText } from '../animations/AnimatedText';
import { Counter } from '../animations/Counter';
import { Stagger, StaggerItem } from '../animations/ScrollReveal';
import { Section } from '../components/Section';
import { TiltCard } from '../components/TiltCard';
import { icons } from '../components/icons';

export function About() {
  return (
    <Section id="about" title="About me">
      <AnimatedText text={aboutLead} className="display mb-12 max-w-4xl text-2xl leading-snug sm:text-3xl" />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {aboutCards.map((c, i) => {
          const Icon = icons[c.icon];
          return (
            <StaggerItem key={c.title} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <TiltCard className="h-full p-6">
                <Icon className="text-steel" size={24} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-soft">{c.text}</p>
              </TiltCard>
            </StaggerItem>
          );
        })}
      </Stagger>
      <Stagger as="dl" className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {aboutFacts.map((f) => (
          <StaggerItem key={f.label} className="flex flex-col-reverse justify-end border-l-2 border-silver pl-5">
            <dt className="mt-2 text-slate-soft">{f.label}</dt>
            <dd className="display chrome-text text-4xl"><Counter from={f.from} to={f.to} decimals={f.decimals} suffix={f.suffix} /></dd>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
