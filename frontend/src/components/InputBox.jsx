import { useState } from "react";

const SparkleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
  </svg>
);

const BugIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6v-2a2 2 0 014 0v2" />
    <path d="M12 6v14" />
    <path d="M8 14h8" />
    <path d="M5 10h14" />
    <path d="M5 18h14" />
    <path d="M3 10l-1 2" />
    <path d="M21 10l1 2" />
    <path d="M3 14l-1-2" />
    <path d="M21 14l1-2" />
  </svg>
);

const InputBox = ({ onGenerate, onDebug, loading }) => {
  const [text, setText] = useState("");

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-[var(--accent)] opacity-0 group-focus-within:opacity-20 rounded-2xl blur transition-opacity duration-300" />
        <textarea
          rows="6"
          className="relative w-full p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-h)] shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent resize-none transition-all text-base leading-relaxed"
          placeholder="Describe what you want to build, or paste code to debug..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
        />
        <div className="absolute bottom-4 right-4 text-xs text-[var(--text)] opacity-60 font-medium bg-[var(--surface)] px-2 py-1 rounded-md border border-[var(--border)]">
          {text.length} chars
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-5 justify-center">
        <button
          onClick={() => onGenerate(text)}
          disabled={loading || !text.trim()}
          className="px-7 py-3 rounded-xl font-semibold text-white bg-[var(--accent)] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <SparkleIcon />
              Generate Code
            </>
          )}
        </button>

        <button
          onClick={() => onDebug(text)}
          disabled={loading || !text.trim()}
          className="px-7 py-3 rounded-xl font-semibold text-[var(--accent)] bg-[var(--accent-bg)] border border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin" />
              Debugging...
            </>
          ) : (
            <>
              <BugIcon />
              Debug Code
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputBox;

