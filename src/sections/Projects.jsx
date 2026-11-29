import { useReducedMotion } from 'framer-motion'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import { projects } from '../data/projects.js'

/**
 * Projects section displaying each confirmed project card from data in a responsive grid.
 */
export function Projects() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Section id="projects">
      <SectionHeading order={3} title="Projects" />
      <p className="-mt-4 mb-8 font-mono text-xs uppercase tracking-wider text-muted">
        {projects.length} projects
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </Section>
  )
}
