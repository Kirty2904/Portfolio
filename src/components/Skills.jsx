/**
 * Skills Section
 * Categorized: Frontend, CS Fundamentals, Tools
 * Hover effects and visual grouping
 */

import { skills } from '../data/skills'

// Map skill names to colors - use full Tailwind classes (no dynamic strings)
const skillCategories = [
  { key: 'frontend', dotClass: 'bg-primary-500', tagClass: 'border-primary-500/30 hover:border-primary-500/60 hover:bg-primary-500/10 text-primary-400' },
  { key: 'csFundamentals', dotClass: 'bg-accent-500', tagClass: 'border-accent-500/30 hover:border-accent-500/60 hover:bg-accent-500/10 text-accent-400' },
  { key: 'databases', dotClass: 'bg-emerald-500', tagClass: 'border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-500/10 text-emerald-400' },
  { key: 'tools', dotClass: 'bg-slate-500', tagClass: 'border-slate-600 hover:border-slate-500 hover:bg-slate-700/30 text-slate-300' },
]

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <p className="section-subtitle">Skills</p>
      <h2 className="section-title">What I work with</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {skillCategories.map(({ key, dotClass, tagClass }) => {
          const category = skills[key]
          if (!category) return null

          return (
            <div
              key={key}
              className="glass-card p-6 rounded-xl hover:border-slate-600/80 transition-all duration-300 group"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${dotClass}`} />
                {category.title}
                {category.note && (
                  <span className="text-xs font-normal text-slate-500">({category.note})</span>
                )}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 ${tagClass}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
