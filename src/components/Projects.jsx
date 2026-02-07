/**
 * Projects Section
 * 3-4 project cards with title, description, tech stack, links
 * Hover effects and responsive grid
 */

import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <p className="section-subtitle">Projects</p>
      <h2 className="section-title">Things I've built</h2>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {projects.map((project) => (
          <article
            key={project.id}
            className="glass-card p-6 rounded-xl group hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

            {/* Tech stack tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-xs font-mono bg-slate-700/50 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-primary-400 transition-colors flex items-center gap-1 text-sm font-medium"
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-primary-400 transition-colors flex items-center gap-1 text-sm font-medium"
              >
                <ExternalIcon />
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* Inline SVG icons - avoid extra HTTP requests */
function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
}
