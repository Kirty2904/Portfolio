/**
 * Certifications Section
 * Displays 3 certificates with title, issuer, date, and optional link
 */

import { certifications } from '../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <p className="section-subtitle">Certifications</p>
      <h2 className="section-title">Credentials</h2>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {certifications.map((cert) => (
          <a
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-6 rounded-xl group hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 block"
          >
            <div className="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center mb-4 group-hover:bg-primary-500/30 transition-colors">
              <svg
                className="w-6 h-6 text-primary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
              {cert.title}
            </h3>
            <p className="text-slate-500 text-sm">{cert.issuer}</p>
            <p className="text-slate-600 text-xs mt-1">{cert.date}</p>
            <span className="inline-flex items-center gap-1 text-primary-400 text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              View Certificate
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
