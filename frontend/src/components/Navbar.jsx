import { useState } from "react";

const Logo = () => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="12" fill="url(#logoGrad)" />
    <path d="M14 18h20M14 24h14M14 30h10" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="36" cy="14" r="4" fill="#ffd93d" />
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop stopColor="#aa3bff" />
        <stop offset="1" stopColor="#6b8cff" />
      </linearGradient>
    </defs>
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("hero")}>
          <Logo />
          <span className="text-[var(--text-h)] font-semibold text-lg tracking-tight">AI Copilot</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text)]">
          <button onClick={() => scrollTo("features")} className="hover:text-[var(--accent)] transition-colors">Features</button>
          <button onClick={() => scrollTo("app")} className="hover:text-[var(--accent)] transition-colors">Workspace</button>
          <button onClick={() => scrollTo("footer")} className="hover:text-[var(--accent)] transition-colors">About</button>
        </div>

        <button
          onClick={() => scrollTo("app")}
          className="hidden md:inline-flex px-5 py-2 rounded-lg text-sm font-medium text-white bg-[var(--accent)] hover:opacity-90 transition-opacity shadow-md"
        >
          Launch
        </button>

        <button
          className="md:hidden p-2 text-[var(--text-h)]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm font-medium text-[var(--text)] border-t border-[var(--border)] pt-3">
          <button onClick={() => scrollTo("features")} className="text-left hover:text-[var(--accent)]">Features</button>
          <button onClick={() => scrollTo("app")} className="text-left hover:text-[var(--accent)]">Workspace</button>
          <button onClick={() => scrollTo("footer")} className="text-left hover:text-[var(--accent)]">About</button>
          <button onClick={() => scrollTo("app")} className="text-left text-[var(--accent)] font-semibold">Launch App →</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

