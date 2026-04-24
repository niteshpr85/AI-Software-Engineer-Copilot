const features = [
  {
    title: "Planner Agent",
    desc: "Breaks complex tasks into structured steps before writing a single line of code.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    title: "Coder Agent",
    desc: "Generates clean, modular code for backend, frontend, and full-stack projects.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    title: "Debugger Agent",
    desc: "Identifies issues, explains root causes, and provides corrected code instantly.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12h.01" />
        <path d="M8 20l4-8 4 8M6 4l4 8 4-8" />
      </svg>
    ),
    color: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  {
    title: "Reviewer Agent",
    desc: "Evaluates code quality, performance, and adherence to best practices.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    color: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
  {
    title: "Vector Memory",
    desc: "Stores and retrieves past interactions using FAISS for context-aware answers.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  {
    title: "Explainer Agent",
    desc: "Breaks down logic with approach, time complexity, and edge case analysis.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
    color: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  },
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="w-full py-20 px-4 bg-[var(--surface)] border-y border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-h)] mb-4">
            One Copilot. <span className="gradient-text">Six Agents.</span>
          </h2>
          <p className="text-[var(--text)] max-w-xl mx-auto">
            A modular multi-agent system where each agent specializes in a part of the software development lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--accent-border)] transition-all duration-300 hover:shadow-lg text-left"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-4 ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-[var(--text-h)] font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-[var(--text)] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;

