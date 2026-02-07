/**
 * DSA Section
 * Brief mention of DSA practice, problem-solving approach, coding profiles
 */

import { profile } from '../data/profile'

const platforms = [
  { name: 'LeetCode', url: profile.leetcode, icon: LeetCodeIcon },
  { name: 'HackerRank', url: profile.hackerrank, icon: HackerRankIcon },
  { name: 'CodeChef', url: profile.codechef, icon: CodeChefIcon },
  { name: 'GeeksforGeeks', url: profile.geeksforgeeks, icon: GfgIcon },
]

export default function DSA() {
  return (
    <section id="dsa" className="section-container">
      <p className="section-subtitle">DSA & Problem Solving</p>
      <h2 className="section-title">Thinking in algorithms</h2>

      <div className="max-w-3xl">
        <p className="text-slate-400 text-lg leading-relaxed mb-6">
          I practice <span className="text-white font-medium">Data Structures & Algorithms</span> to
          strengthen my problem-solving mindset. It helps me write cleaner code, optimize
          performance, and approach complex tasks systematically.
        </p>
        <p className="text-slate-400 text-lg leading-relaxed mb-6">
          I regularly solve problems on LeetCode, HackerRank, CodeChef, and GeeksforGeeks, focusing on
          understanding patterns and building intuition for efficient solutions. Whether it's
          frontend performance or backend logic, a strong DSA foundation always comes in handy.
        </p>

        {/* HackerRank achievements */}
        <div className="mb-8 flex flex-wrap gap-3">
          <span className="px-3 py-1.5 rounded-lg bg-primary-500/20 border border-primary-500/30 text-primary-400 text-sm font-medium">
            4★ C
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-primary-500/20 border border-primary-500/30 text-primary-400 text-sm font-medium">
            5★ C++
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-primary-500/20 border border-primary-500/30 text-primary-400 text-sm font-medium">
            5★ SQL
          </span>
          <span className="text-slate-500 text-sm self-center">— HackerRank badges</span>
        </div>

        {/* Coding profiles */}
        <div className="flex flex-wrap gap-4">
          {platforms.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg glass-card text-slate-300 hover:text-primary-400 hover:border-primary-500/30 transition-all duration-200 hover:scale-105"
            >
              <Icon />
              <span className="font-medium">{name}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function LeetCodeIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  )
}

function HackerRankIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c1.285 0 2.425.347 3.51 1.042l1.755-1.084 1.413 2.285-2.932 1.81c.028.296.042.596.042.907 0 1.328-.26 2.597-.745 3.753l2.824 1.538-1.406 2.284-3.064-1.67a7.723 7.723 0 01-1.973 1.348l-.489 3.265 2.393.878.459-3.062c.568.152 1.156.26 1.754.315l.447 3.066 2.392.878-.467-3.109a7.865 7.865 0 002.028-.257l.487 3.243 2.393.878-.479-3.188c.016-.01.032-.02.048-.032 2.51-1.216 4.267-3.65 4.267-6.497 0-.312-.014-.613-.042-.907l2.932-1.81-1.413-2.285-1.755 1.084A7.695 7.695 0 0012 0zM5.754 5.333c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946zm12.492 0c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946zM12 10.774c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946zm0 9.492c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946zM5.754 20.266c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946zm12.492 0c-1.075 0-1.946.871-1.946 1.946 0 1.075.871 1.946 1.946 1.946 1.075 0 1.946-.871 1.946-1.946 0-1.075-.871-1.946-1.946-1.946z" />
    </svg>
  )
}

function CodeChefIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.137 1.748v2.742h15.726V1.748H4.137zm0 4.133v9.096h15.726V5.881H4.137zm2.737 2.055h3.288v4.986H6.874V7.936zm5.489 0h3.288v4.986h-3.288V7.936zm5.489 0h3.288v4.986h-3.288V7.936zM4.137 18.252v2.742h15.726v-2.742H4.137z" />
    </svg>
  )
}

function GfgIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  )
}
