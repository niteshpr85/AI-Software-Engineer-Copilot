const HeroSVG = () => (
  <svg viewBox="0 0 500 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-w-lg mx-auto drop-shadow-xl">
    {/* Window frame */}
    <rect x="60" y="40" width="380" height="280" rx="16" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
    {/* Title bar */}
    <rect x="60" y="40" width="380" height="36" rx="16" fill="var(--code-bg)" />
    <rect x="60" y="60" width="380" height="16" fill="var(--code-bg)" />
    {/* Dots */}
    <circle cx="84" cy="58" r="5" fill="#ff5f57" />
    <circle cx="102" cy="58" r="5" fill="#febc2e" />
    <circle cx="120" cy="58" r="5" fill="#28c840" />
    {/* Code lines */}
    <rect x="88" y="100" width="140" height="10" rx="5" fill="var(--border)" opacity="0.6" />
    <rect x="88" y="122" width="220" height="10" rx="5" fill="var(--accent)" opacity="0.25" />
    <rect x="88" y="144" width="180" height="10" rx="5" fill="var(--border)" opacity="0.6" />
    <rect x="88" y="166" width="260" height="10" rx="5" fill="var(--border)" opacity="0.4" />
    <rect x="88" y="188" width="100" height="10" rx="5" fill="#34d399" opacity="0.4" />
    <rect x="88" y="210" width="200" height="10" rx="5" fill="var(--border)" opacity="0.6" />
    <rect x="88" y="232" width="160" height="10" rx="5" fill="var(--accent)" opacity="0.2" />
    {/* Cursor */}
    <rect x="260" y="122" width="3" height="12" rx="1.5" fill="var(--accent)" className="animate-pulse" />
    {/* AI Spark / Orb */}
    <g className="animate-float">
      <circle cx="390" cy="260" r="32" fill="url(#sparkGrad)" opacity="0.9" />
      <path d="M390 236l4 18 18 4-18 4-4 18-4-18-18-4 18-4 4-18z" fill="white" />
    </g>
    {/* Connecting lines from spark to code */}
    <path d="M360 240 Q340 200 300 180" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" fill="none" />
    <path d="M365 260 Q320 240 290 220" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" fill="none" />
    {/* Floating icons */}
    <g className="animate-float" style={{ animationDelay: "1s" }}>
      <rect x="20" y="120" width="36" height="36" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <rect x="30" y="132" width="16" height="4" rx="2" fill="var(--accent)" />
      <rect x="30" y="140" width="10" height="4" rx="2" fill="var(--border)" />
    </g>
    <g className="animate-float" style={{ animationDelay: "2s" }}>
      <rect x="430" y="100" width="36" height="36" rx="10" fill="var(--surface)" stroke="var(--border)" />
      <circle cx="448" cy="118" r="8" stroke="var(--accent)" strokeWidth="2" fill="none" />
      <line x1="454" y1="124" x2="458" y2="128" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
    </g>
    <defs>
      <radialGradient id="sparkGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(390 260) rotate(90) scale(32)">
        <stop stopColor="#c084fc" />
        <stop offset="1" stopColor="#aa3bff" />
      </radialGradient>
    </defs>
  </svg>
);

const HeroSection = () => {
  const scrollToApp = () => {
    const el = document.getElementById("app");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="w-full pt-12 pb-20 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--accent)] bg-[var(--accent-bg)] border border-[var(--accent-border)] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]"></span>
            </span>
            Powered by Local LLM
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-h)] mb-6">
            Your <span className="gradient-text">Agentic</span><br />
            Developer Copilot
          </h1>
          <p className="text-lg text-[var(--text)] leading-relaxed mb-8 max-w-md">
            Plan, generate, debug, review, and explain code across your entire project — like a junior software engineer working beside you.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToApp}
              className="px-8 py-3.5 rounded-xl font-semibold text-white bg-[var(--accent)] hover:opacity-90 transition-all shadow-lg hover:shadow-xl animate-pulse-glow flex items-center gap-2"
            >
              Start Building
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button
              onClick={scrollToApp}
              className="px-8 py-3.5 rounded-xl font-semibold text-[var(--text-h)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-all flex items-center gap-2"
            >
              Try Demo
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[var(--accent)] opacity-10 blur-3xl rounded-full" />
          <HeroSVG />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

