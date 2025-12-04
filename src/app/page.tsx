const SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Responsive Design",
  "UI / UX",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16 sm:px-6 lg:px-8">
        {/* NAVBAR */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-indigo-600">
              portfolio
            </p>
            <p className="text-sm font-medium text-slate-900">
              Your Name · Frontend Engineer
            </p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">
              About
            </a>
            <a
              href="#projects"
              className="hover:text-indigo-600 transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:text-indigo-600 transition-colors"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* HERO */}
        <section
          id="about"
          className="mt-12 grid items-start gap-10 lg:grid-cols-[3fr,2fr]"
        >
          {/* Left: text */}
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              I build
              <span className="block bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                clean, reliable web interfaces
              </span>
              for modern products.
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-slate-600">
              Frontend engineer focused on React, Next.js, performance and
              polished UI for SaaS, dashboards and internal tools.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-300/50 hover:bg-indigo-700 transition"
              >
                View selected work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-900 hover:border-slate-400 hover:bg-slate-50 transition"
              >
                Let&apos;s work together
              </a>
            </div>
          </div>

          {/* Right: snapshot card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-indigo-100">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-500 mb-2">
              Snapshot
            </p>
            <p className="text-sm text-slate-700">
              Based in [Your City], I work with React, TypeScript and Next.js to
              ship production-ready interfaces for B2B SaaS, analytics and
              internal tools.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Experience</p>
                <p className="font-semibold text-slate-900">X+ years</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Focus</p>
                <p className="font-semibold text-slate-900">
                  Dashboards, workflows, SaaS
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="mt-16 space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-600">
                Skills
              </p>
              <h2 className="text-lg font-semibold text-slate-900">
                What I work with
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              JavaScript · React · Next.js · UI Engineering
            </p>
          </div>
          <div className="flex flex-wrap gap-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-16 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Projects
            </p>
            <h2 className="text-lg font-semibold text-slate-900">
              Selected work
            </h2>
            <p className="text-xs text-slate-500">
              A small sample of recent interfaces.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    B2B SaaS Analytics Dashboard
                  </h3>
                  <p className="text-xs text-slate-500">
                    Frontend Engineer · 2024
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-700">
                Responsive analytics dashboard with reusable components,
                role-based layouts and clean data visualisation.
              </p>
            </div>

            <div className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Corporate Marketing Site Refresh
                  </h3>
                  <p className="text-xs text-slate-500">
                    Frontend Developer · 2023
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-700">
                Rebuilt a corporate marketing site with improved performance,
                modern layout and consistent brand visuals.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-16 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Contact
            </p>
            <h2 className="text-lg font-semibold text-slate-900">
              Let&apos;s connect
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm text-sm text-slate-700">
              <p>
                I&apos;m open to frontend roles, freelance work and collaboration on
                modern web projects. Share a short brief and I&apos;ll get back to
                you.
              </p>
              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Email
                </p>
                <a
                  href="mailto:your.email@example.com"
                  className="text-indigo-600 underline underline-offset-4 decoration-indigo-200 hover:decoration-indigo-400"
                >
                  your.email@example.com
                </a>
              </div>
            </div>

            <form className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-500">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-500">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-500">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button
                type="button"
                className="inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-indigo-700 transition"
              >
                Send message
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-slate-200 pt-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Your Name · Built with Next.js & Tailwind
        </footer>
      </div>
    </main>
  );
}
