import { useState } from "react";

const TABS = [
  { key: "plan", label: "Plan", color: "text-blue-400", border: "border-blue-400/30", bg: "bg-blue-400/10" },
  { key: "code", label: "Code", color: "text-emerald-400", border: "border-emerald-400/30", bg: "bg-emerald-400/10" },
  { key: "explain", label: "Explain", color: "text-amber-400", border: "border-amber-400/30", bg: "bg-amber-400/10" },
  { key: "output", label: "Output", color: "text-cyan-400", border: "border-cyan-400/30", bg: "bg-cyan-400/10" },
  { key: "review", label: "Review", color: "text-purple-400", border: "border-purple-400/30", bg: "bg-purple-400/10" },
  { key: "debug", label: "Debug", color: "text-rose-400", border: "border-rose-400/30", bg: "bg-rose-400/10" },
];

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const OutputBox = ({ plan, code, explanation, output, review, debug, loadingReview }) => {
  const [activeTab, setActiveTab] = useState("plan");
  const [copied, setCopied] = useState(false);

  const hasPlan = !!plan;
  const hasCode = !!code;
  const hasExplain = !!explanation;
  const hasOutput = !!output;
  const hasReview = !!review;
  const hasDebug = !!debug;

  const visibleTabs = TABS.filter((t) => {
    if (t.key === "plan") return hasPlan;
    if (t.key === "code") return hasCode;
    if (t.key === "explain") return hasExplain;
    if (t.key === "output") return hasOutput;
    if (t.key === "review") return hasReview || hasPlan || hasCode;
    if (t.key === "debug") return hasDebug;
    return false;
  });

  const currentContent =
    activeTab === "plan"
      ? plan
      : activeTab === "code"
      ? code
      : activeTab === "explain"
      ? explanation
      : activeTab === "output"
      ? output
      : activeTab === "review"
      ? review
      : debug;

  const handleCopy = async () => {
    if (!currentContent) return;
    try {
      await navigator.clipboard.writeText(currentContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  if (visibleTabs.length === 0) {
    return (
      <div className="mt-10 p-10 rounded-2xl border border-dashed border-[var(--border)] text-[var(--text)] text-center opacity-60 bg-[var(--surface)]">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-4 opacity-50">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
        <p className="text-lg font-medium">Output will appear here</p>
        <p className="text-sm mt-1">Enter a prompt and click Generate or Debug</p>
      </div>
    );
  }

  return (
    <div className="mt-10 w-full max-w-4xl mx-auto">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--border)] pb-1 overflow-x-auto scrollbar-thin">
        {visibleTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg transition-all flex items-center whitespace-nowrap gap-2 ${
              activeTab === tab.key
                ? `${tab.bg} ${tab.color} border-t border-x ${tab.border}`
                : "text-[var(--text)] hover:text-[var(--text-h)]"
            }`}
          >
            {tab.label}
            {tab.key === "review" && loadingReview && (
              <span className="inline-block w-3 h-3 border-2 border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="relative bg-[var(--code-bg)] border border-[var(--border)] border-t-0 rounded-b-xl p-5 overflow-x-auto text-left min-h-[140px]">
        {activeTab === "review" && loadingReview && !review ? (
          <div className="text-[var(--text)] text-sm italic flex items-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin" />
            Reviewing code... please wait
          </div>
        ) : (
          <>
            <pre className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-[var(--text-h)] font-mono pr-10">
              {currentContent}
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 p-2 rounded-lg text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--border)] transition-all"
              title="Copy to clipboard"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OutputBox;

