import { ScrollReveal } from '../animations/ScrollReveal';
import { Section } from '../components/Section';
import { FloatingLogos } from '../components/FloatingLogos';
import { TechGrid } from '../components/TechGrid';
import { LogoMarquee } from '../components/LogoMarquee';

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" by="char" intro="The languages, frameworks and tools I work with and keep learning.">
      <ScrollReveal><FloatingLogos /></ScrollReveal>
      <div className="mt-14"><TechGrid /></div>
      <ScrollReveal className="mt-14"><LogoMarquee /></ScrollReveal>
    </Section>
  );
}
