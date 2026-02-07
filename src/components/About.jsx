/**
 * About Me Section
 * Background as CS student, frontend interest, DSA practice
 */

export default function About() {
  return (
    <section id="about" className="section-container">
      <div className="max-w-3xl">
        <p className="section-subtitle">About Me</p>
        <h2 className="section-title">Computer Science • Building & Solving</h2>
        <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
          <p>
            I'm <span className="text-white font-medium">Kirty Singh</span>, a{' '}
            <span className="text-white font-medium">Computer Science student</span> passionate about
            both theory and application. I enjoy bridging core CS concepts — algorithms, data
            structures, OOP — with real-world development.
          </p>
          <p>
            On the frontend, I build clean, responsive UIs with React and Tailwind, focusing on
            usability and performance. I also practice <span className="text-primary-400">DSA</span> on
            LeetCode and CodeChef to sharpen my problem-solving and algorithmic thinking.
          </p>
          <p>
            As a CS student, I believe in a strong foundation: understanding how things work under the
            hood, writing efficient code, and designing scalable solutions — whether it's a UI
            component or a competitive programming problem.
          </p>
        </div>

        {/* Highlights - CS-first identity */}
        <div className="mt-10 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-400">CS</span>
            <span className="text-slate-500">Student</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-400">DSA</span>
            <span className="text-slate-500">Practicing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-400">Frontend</span>
            <span className="text-slate-500">Developer</span>
          </div>
        </div>
      </div>
    </section>
  )
}
