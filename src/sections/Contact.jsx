import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { ScrollReveal, Stagger, StaggerItem } from '../animations/ScrollReveal';
import { Section } from '../components/Section';
import { ContactForm } from '../components/ContactForm';
import { LinkButton } from '../components/LinkButton';

const channels = [
  { label: 'Email', Icon: Mail, color: '#2B628F', value: profile.email, href: profile.email && `mailto:${profile.email}` },
  { label: 'LinkedIn', Icon: FaLinkedin, color: '#0A66C2', value: profile.linkedin, href: profile.linkedin },
  { label: 'GitHub', Icon: FaGithub, color: '#1C2737', value: profile.github, href: profile.github },
];

export function Contact() {
  return (
    <Section id="contact" title="Get in touch" by="char" intro="Open to conversations about AI and machine learning, software projects and opportunities to learn.">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Stagger className="flex flex-col gap-4">
          {channels.map(({ label, Icon, color, value, href }) => (
            <StaggerItem key={label}>
              <LinkButton href={href} missing={`${label} not added yet`} className="card lift social flex w-full items-center gap-4 p-5 text-left">
                <span className="metal-badge social-ico" style={{ color }}><Icon size={20} aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block font-bold">{label}</span>
                  <span className="block break-all text-slate-soft">{value ? value.replace(/^https?:\/\/(www\.)?/, '') : 'To be added'}</span>
                </span>
              </LinkButton>
            </StaggerItem>
          ))}
        </Stagger>
        <ScrollReveal><ContactForm /></ScrollReveal>
      </div>
    </Section>
  );
}
