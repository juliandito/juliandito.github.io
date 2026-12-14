import type { Project } from '../types'

type ProjectCardProps = {
  project: Project
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-haspopup="dialog"
      className="project-card group h-full overflow-hidden border border-base-300 bg-base-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info/70"
    >
      <figure className="relative aspect-video overflow-hidden bg-base-200">
        <img src={project.thumbnail} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
        <img src={project.thumbnail} alt="" className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
      </figure>
      <div className="flex flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="scope-badge" data-scope={project.scope}>{project.scope}</span>
            <span className="text-xs font-medium text-base-content/60">{project.role}</span>
          </div>
          <span className="project-arrow" aria-hidden="true">↗</span>
        </div>
        <h3 className="font-display mt-5 text-2xl font-semibold leading-tight tracking-normal sm:text-3xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-base-content/65">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2" aria-label="Project highlights">
          {project.highlights.slice(0, 3).map((highlight) => (
            <li key={highlight} className="tech-label">{highlight}</li>
          ))}
        </ul>
      </div>
    </button>
  )
}
