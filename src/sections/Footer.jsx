import { navLinks } from '../data/navigation';
import { profile } from '../data/profile';
import { LinkButton } from '../components/LinkButton';

export function Footer() {
  const socials = [
    ['Email', profile.email && `mailto:${profile.email}`],
    ['LinkedIn', profile.linkedin],
    ['GitHub', profile.github],
  ];
  return (
    <footer className="relative pt-10">
      <div aria-hidden="true" className="chrome-bar" />
      <div className="shell flex flex-col gap-8 py-12">
        <p className="display chrome-text text-2xl uppercase sm:text-4xl">{profile.name}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {navLinks.map((l) => <li key={l.id}><a className="hover:text-steel hover:underline" href={`#${l.id}`}>{l.label}</a></li>)}
          </ul>
        </nav>
        <ul className="flex flex-wrap gap-3">
          {socials.map(([label, href]) => (
            <li key={label}><LinkButton href={href} missing="Not added yet" className="btn btn-small">{label}</LinkButton></li>
          ))}
        </ul>
        <p className="text-sm text-slate-soft">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
