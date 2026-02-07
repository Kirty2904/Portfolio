/**
 * Hero Section
 * First impression - name, role, intro, and primary CTAs
 * Staggered animations for visual appeal
 */

import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-950/20 to-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent" />

      <div className="section-container relative z-10 text-center">
        {/* Badge - optional accent */}
        <p
          className="inline-block px-4 py-1.5 rounded-full text-sm font-mono text-primary-400 border border-primary-500/30 mb-6 animate-fade-in opacity-0"
          style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
        >
          Welcome to my portfolio
        </p>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slide-up opacity-0"
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          Hi, I'm <span className="text-primary-400">{profile.name}</span>
        </h1>

        <p
          className="text-xl md:text-2xl text-primary-400 font-medium mb-4 animate-slide-up opacity-0"
          style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
        >
          {profile.role}
        </p>

        <p
          className="max-w-2xl mx-auto text-slate-400 text-lg mb-10 animate-slide-up opacity-0"
          style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
        >
          {profile.intro}
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up opacity-0"
          style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
        >
          <a href="#projects" className="btn-primary">
            <span>View Projects</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a href="#contact" className="btn-secondary">
            <span>Contact Me</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          style={{ animationDuration: '2s' }}
        >
          <a href="#about" className="text-slate-500 hover:text-primary-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
