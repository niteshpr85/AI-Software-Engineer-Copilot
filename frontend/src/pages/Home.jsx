import { useState } from "react";
import FeaturesGrid from "../components/FeaturesGrid";
import HeroSection from "../components/HeroSection";
import InputBox from "../components/InputBox";
import Navbar from "../components/Navbar";
import OutputBox from "../components/OutputBox";
import { debugCode, generateCode, reviewCode } from "../services/api";

const Home = () => {
  const [plan, setPlan] = useState("");
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [output, setOutput] = useState("");
  const [review, setReview] = useState("");
  const [debug, setDebug] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingReview, setLoadingReview] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setPlan("");
    setCode("");
    setExplanation("");
    setOutput("");
    setReview("");
    setDebug("");

    const res = await generateCode(text);
    if (res.success) {
      setPlan(res.data.plan || "");
      setCode(res.data.code || "");
      setExplanation(res.data.explanation || "");
      setOutput(res.data.output || "");
      fetchReview(res.data.code || "");
    } else {
      setError(res.error);
    }
    setLoading(false);
  };

  const fetchReview = async (codeText) => {
    if (!codeText.trim()) return;
    setLoadingReview(true);
    const res = await reviewCode(codeText);
    if (res.success) {
      setReview(res.data.result || "");
    }
    setLoadingReview(false);
  };

  const handleDebug = async (text) => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setPlan("");
    setCode("");
    setExplanation("");
    setOutput("");
    setReview("");
    setDebug("");

    const res = await debugCode(text);
    if (res.success) {
      setDebug(res.data.result || "");
    } else {
      setError(res.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <Navbar />
      <HeroSection />
      <FeaturesGrid />

      {/* Workspace Section */}
      <section id="app" className="w-full py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-h)] mb-3">
              Workspace
            </h2>
            <p className="text-[var(--text)]">
              Type your idea or paste broken code. The agents will handle the rest.
            </p>
          </div>

          <InputBox onGenerate={handleGenerate} onDebug={handleDebug} loading={loading} />

          {error && (
            <div className="mt-6 w-full max-w-3xl mx-auto p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm text-center flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <OutputBox
            plan={plan}
            code={code}
            explanation={explanation}
            output={output}
            review={review}
            debug={debug}
            loadingReview={loadingReview}
          />
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="w-full py-10 px-4 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="48" height="48" rx="10" fill="url(#footLogo)" />
              <path d="M14 18h20M14 24h14M14 30h10" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="36" cy="14" r="4" fill="#ffd93d" />
              <defs>
                <linearGradient id="footLogo" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#aa3bff" />
                  <stop offset="1" stopColor="#6b8cff" />
                </linearGradient>
              </defs>
            </svg>
            <span className="text-[var(--text-h)] font-semibold text-sm">AI Copilot</span>
          </div>
          <p className="text-[var(--text)] text-xs opacity-70">
            Built with FastAPI · Ollama · React · FAISS
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[var(--text)] hover:text-[var(--accent)] transition-colors text-xs font-medium">Docs</a>
            <a href="#" className="text-[var(--text)] hover:text-[var(--accent)] transition-colors text-xs font-medium">GitHub</a>
            <a href="#" className="text-[var(--text)] hover:text-[var(--accent)] transition-colors text-xs font-medium">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

