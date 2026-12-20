import { projects } from '../data/projects';
import { Stagger, StaggerItem } from '../animations/ScrollReveal';
import { Section } from '../components/Section';
import { ProjectCard } from '../components/ProjectCard';

export function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.id}><ProjectCard project={project} /></StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
