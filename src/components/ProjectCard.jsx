import { logos } from '../data/logos';
import { Logo } from './Logo';
import { TiltCard } from './TiltCard';

// Name, short description and technologies. No links, media or feature lists by design.
export function ProjectCard({ project }) {
  return (
    <TiltCard className="project-card flex h-full flex-col p-7">
      <h3 className="display text-lg leading-snug sm:text-xl">{project.title}</h3>
      <p className="mt-4 flex-1 leading-relaxed text-slate-soft">{project.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
        {project.stack.map((id) => (
          <li key={id} className="chip inline-flex items-center gap-1.5"><Logo id={id} size={18} />{logos[id].name}</li>
        ))}
        {project.tags.map((t) => <li key={t} className="chip">{t}</li>)}
      </ul>
    </TiltCard>
  );
}
