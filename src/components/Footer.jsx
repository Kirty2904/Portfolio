/**
 * Footer Component
 * Minimal footer with copyright and quick links
 */

import { profile } from '../data/profile'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {currentYear} {profile.name}. Built with React & Tailwind.
        </p>
        <div className="flex gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-primary-400 transition-colors text-sm"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-primary-400 transition-colors text-sm"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
