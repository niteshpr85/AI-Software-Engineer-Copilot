# 🤖 AI Software Engineer Copilot

> **An Agentic AI Developer Assistant** that plans, generates, debugs, reviews, and explains code across full-stack projects — like having a junior software engineer working beside you.

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Ollama](https://img.shields.io/badge/Ollama-000000?style=flat&logo=ollama&logoColor=white)](https://ollama.com/)
[![FAISS](https://img.shields.io/badge/FAISS-FF6F00?style=flat)](https://github.com/facebookresearch/faiss)

---

## 🚀 Live Demo

<img width="1899" height="870" alt="Screenshot 2026-04-25 011354" src="https://github.com/user-attachments/assets/c88e1afa-8ef1-403e-919b-ca7f9b2b3dd0" />


<img width="1781" height="853" alt="Screenshot 2026-04-25 011416" src="https://github.com/user-attachments/assets/340a17af-6646-4541-be67-76a53699bbe0" />



Open your browser and navigate to:



https://github.com/user-attachments/assets/43081e4e-97fc-490a-9853-48bf11ba866a





- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://127.0.0.1:8001](http://127.0.0.1:8001)
- **API Docs (Swagger UI)**: [http://127.0.0.1:8001/docs](http://127.0.0.1:8001/docs)

---

## 📌 Problem Statement

Most AI coding assistants suffer from three critical limitations:

1. **Single-turn responses** — They answer one prompt at a time without remembering context.
2. **No project-level awareness** — They treat every file in isolation.
3. **No reasoning pipeline** — They skip planning and jump straight to code, leading to poor architecture.

**AI Copilot solves this** with a **multi-agent orchestration layer** where specialized agents collaborate to produce production-ready code.

---

## ✨ Key Features

### 🧠 Multi-Agent Architecture

| Agent | Role | Output |
|-------|------|--------|
| **Planner** | Breaks user requests into structured implementation steps | Task roadmap, file structure, tech choices |
| **Coder** | Generates clean, modular code for each planned step | Backend + Frontend code |
| **Debugger** | Analyzes errors and produces corrected code with explanations | Fixed code + root cause analysis |
| **Reviewer** | Audits code for quality, security, and performance | Review report with suggestions |
| **Explainer** | Describes algorithm approach, time/space complexity, and edge cases | Interview-style explanation |
| **Executor** | Simulates or describes how code would run | Expected output trace |

### 🎨 Modern Website UI

- **Sticky glassmorphism navbar** with animated SVG logo
- **Hero section** with floating SVG illustrations and gradient typography
- **Feature grid** with 6 custom SVG icons and hover effects
- **Workspace** with glow-ring input, icon buttons, and tabbed output
- **Copy-to-clipboard** on every code block
- **Dark mode** support via `prefers-color-scheme`
- Fully responsive (mobile hamburger menu, adaptive grids)

### 📁 Multi-file Code Generation

```text
Input: "Build a todo app with FastAPI and React"
Output:
├── backend/
│   ├── main.py
│   ├── models.py
│   └── routes/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/
│   └── package.json
└── README.md
```

### 🐞 Debug & Fix

Paste any buggy code or error traceback. The Debugger Agent will:
- Identify the root cause
- Explain the fix in plain English
- Provide corrected, runnable code

### 🧠 Persistent Vector Memory

Powered by **FAISS**, the system stores embeddings of past interactions. When you ask a follow-up question, relevant context is retrieved automatically — no need to repeat yourself.

### 💬 Explain Like an Interview

Every solution includes:
- **Approach**: High-level strategy
- **Time Complexity**: Big-O analysis
- **Space Complexity**: Memory usage
- **Edge Cases**: Boundary conditions handled

---

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
│              (React + Vite + Tailwind CSS)                   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP
┌──────────────────────────▼──────────────────────────────────┐
│                    FastAPI Backend                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  /generate  │  │   /debug    │  │      /review        │  │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘  │
│         │                │                    │              │
│  ┌──────▼────────────────▼────────────────────▼──────────┐  │
│  │              Multi-Agent Orchestrator                  │  │
│  │  ┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐     │  │
│  │  │Planner │ │ Coder  │ │ Debugger │ │ Reviewer │     │  │
│  │  └───┬────┘ └───┬────┘ └────┬─────┘ └────┬─────┘     │  │
│  │      └──────────┴───────────┴────────────┘            │  │
│  └────────────────────────┬───────────────────────────────┘  │
│                           │                                  │
│  ┌────────────────────────▼───────────────────────────────┐  │
│  │              LLM Service (Ollama / Llama 3)             │  │
│  └────────────────────────────────────────────────────────┘  │
│                           │                                  │
│  ┌────────────────────────▼───────────────────────────────┐  │
│  │           Vector Memory (FAISS + Embeddings)            │  │
│  └────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Agent Collaboration Flow

```text
User Input
    │
    ▼
┌─────────────┐
│   Planner   │ ──→ Step-by-step roadmap
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    Coder    │ ──→ Structured code for each step
└──────┬──────┘
       │
       ├──→ ┌───────────┐ ──→ Root cause + fix
       │    │  Debugger │     (if error provided)
       │    └───────────┘
       │
       └──→ ┌───────────┐ ──→ Quality audit report
            │  Reviewer │
            └───────────┘
       │
       ▼
┌─────────────┐
│  Explainer  │ ──→ Approach + Complexity + Edge cases
└─────────────┘
```

---

## ⚙️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **FastAPI** | High-performance Python web framework |
| **Uvicorn** | ASGI server |
| **Pydantic** | Request/response validation |
| **Requests** | HTTP client for Ollama API |

### AI & Memory
| Technology | Purpose |
|------------|---------|
| **Ollama** | Local LLM inference server |
| **Llama 3** | Open-weight large language model |
| **FAISS** | Facebook AI Similarity Search (vector DB) |
| **NumPy** | Numerical computations for embeddings |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI library |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Axios** | HTTP client for API calls |

---

## 📂 Folder Structure

```text
ai-copilot/
│
├── backend/
│   ├── main.py                 # FastAPI entry point, CORS, route registration
│   ├── requirements.txt        # Python dependencies
│   │
│   ├── agents/                 # Multi-agent system
│   │   ├── __init__.py         # Agent exports
│   │   ├── base.py             # Base agent class with common LLM logic
│   │   ├── planner.py          # Task decomposition agent
│   │   ├── coder.py            # Code generation agent
│   │   ├── debugger.py         # Bug detection & fixing agent
│   │   ├── reviewer.py         # Code quality review agent
│   │   ├── explainer.py        # Algorithm explanation agent
│   │   └── executor.py         # Code simulation agent
│   │
│   ├── routes/                 # API route handlers
│   │   ├── __init__.py
│   │   ├── generate.py         # POST /generate
│   │   ├── debug.py            # POST /debug
│   │   └── review.py           # POST /review
│   │
│   └── services/               # Shared services
│       ├── __init__.py
│       ├── llm.py              # Ollama LLM client wrapper
│       └── memory.py           # FAISS vector store for context
│
├── frontend/
│   ├── index.html              # HTML entry point
│   ├── package.json            # Node dependencies & scripts
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind theme settings
│   ├── postcss.config.js       # PostCSS plugins
│   │
│   └── src/
│       ├── main.jsx            # React DOM entry
│       ├── App.jsx             # Root component
│       ├── index.css           # Global styles, CSS variables, animations
│       │
│       ├── pages/
│       │   └── Home.jsx        # Main page composing all sections
│       │
│       ├── components/
│       │   ├── Navbar.jsx      # Sticky nav with SVG logo & mobile menu
│       │   ├── HeroSection.jsx # Landing hero with animated SVG illustration
│       │   ├── FeaturesGrid.jsx# 6 feature cards with inline SVG icons
│       │   ├── InputBox.jsx    # Prompt textarea with glow & icon buttons
│       │   └── OutputBox.jsx   # Tabbed results with copy-to-clipboard
│       │
│       └── services/
│           └── api.js          # Axios client + API functions
│
├── README.md                   # You are here
└── TODO.md                     # Task tracking
```

---

## 🛠️ Installation & Setup

### Prerequisites

- **Python** 3.10+
- **Node.js** 18+
- **Ollama** installed ([Download](https://ollama.com/download))

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-copilot.git
cd ai-copilot
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**`requirements.txt`**:
```text
fastapi
uvicorn
requests
faiss-cpu
numpy
```

### 3. Pull the LLM Model

```bash
ollama pull llama3
```

Verify the model is available:
```bash
ollama list
```

> Expected output: `llama3:latest`

### 4. Start the Backend

```bash
uvicorn main:app --host 127.0.0.1 --port 8001 --reload
```

The API will be available at:
- Base URL: `http://127.0.0.1:8001`
- Interactive docs: `http://127.0.0.1:8001/docs`
- ReDoc: `http://127.0.0.1:8001/redoc`

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

The frontend will be available at:
- **Local**: `http://localhost:5173`

> **Note:** The dev server may use port `5174` if `5173` is already in use. Check the terminal output for the exact URL.

### 6. Production Build

To create an optimized production build:

```bash
cd frontend
npm run build
```

Static files will be generated in `frontend/dist/`.

---

## 🌐 API Reference

### Generate Code

Generates a plan, code, explanation, and output simulation for the given prompt.

```http
POST /generate?prompt={your_input}
```

**Example Request:**
```bash
curl -X POST "http://127.0.0.1:8001/generate?prompt=Build+a+Python+calculator"
```

**Example Response:**
```json
{
  "plan": "1. Define Calculator class\n2. Implement add, subtract, multiply, divide\n3. Add CLI interface",
  "code": "class Calculator:\n    def add(self, a, b):\n        return a + b\n    ...",
  "explanation": "We use a class to encapsulate operations...",
  "output": "Expected execution: Calculator().add(2, 3) → 5"
}
```

---

### Debug Code

Analyzes buggy code or error messages and returns a fix with explanation.

```http
POST /debug?input_text={code_or_error}
```

**Example Request:**
```bash
curl -X POST "http://127.0.0.1:8001/debug?input_text=def+divide(a,b):+return+a/b\nprint(divide(5,0))"
```

**Example Response:**
```json
{
  "result": "**Issue:** ZeroDivisionError when b=0\n\n**Fix:**\n```python\ndef divide(a, b):\n    if b == 0:\n        raise ValueError('Cannot divide by zero')\n    return a / b\n```\n\n**Explanation:** Always validate divisor before division."
}
```

---

### Review Code

Performs a quality audit on the provided code.

```http
POST /review?code={your_code}
```

**Example Request:**
```bash
curl -X POST "http://127.0.0.1:8001/review?code=def+sum(list):+return+sum(list)"
```

**Example Response:**
```json
{
  "result": "**Issues Found:**\n1. Shadowing built-in `sum` function\n2. Variable name `list` shadows built-in type\n\n**Suggestions:**\n- Rename parameter to `numbers`\n- Rename function to `calculate_sum`\n\n**Score:** 6/10"
}
```

---

## 🎨 UI Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Sticky glassmorphism header with logo, nav links, and CTA |
| **Hero** | Gradient headline, description, action buttons, animated SVG editor illustration |
| **Features** | 6 cards showcasing each agent with custom SVG icons |
| **Workspace** | Input area with glow effect + tabbed output (Plan, Code, Explain, Output, Review, Debug) |
| **Footer** | Branding, tech stack, and quick links |

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` (in textarea) | New line |
| `Ctrl + Enter` | Trigger Generate (planned) |

---

## 🧪 Testing

### Backend Health Check

```bash
curl http://127.0.0.1:8001/
```

Expected: `{"message":"AI Copilot Running 🚀"}`

### Frontend Check

Open `http://localhost:5173` in your browser. You should see:
1. Purple gradient "AI Copilot" logo in navbar
2. Hero section with floating code editor SVG
3. 6 feature cards
4. Workspace with textarea and buttons

---

## 🔧 Troubleshooting

### Backend Issues

| Issue | Solution |
|-------|----------|
| `ModuleNotFoundError: No module named 'fastapi'` | Activate venv: `venv\Scripts\activate` then `pip install -r requirements.txt` |
| `Connection refused` on port 8001 | Ensure uvicorn is running: `uvicorn main:app --host 127.0.0.1 --port 8001` |
| Ollama returns 404 | Run `ollama list` to verify `llama3` is pulled. If not: `ollama pull llama3` |
| CORS errors in browser | Backend CORS is configured to allow `*`. Ensure backend URL matches `http://127.0.0.1:8001` |

### Frontend Issues

| Issue | Solution |
|-------|----------|
| `npm install` fails | Ensure Node.js 18+ is installed: `node --version` |
| Port 5173 already in use | Vite will auto-switch to 5174. Check terminal for actual URL |
| Blank page / build errors | Check browser console for errors. Common: backend not running → API calls fail |
| Styles not applying | Ensure Tailwind CSS is properly configured. Check `postcss.config.js` |

### Ollama Issues

| Issue | Solution |
|-------|----------|
| `ollama` command not found | Add Ollama to system PATH or use full path |
| Slow responses | Llama 3 (4.7 GB) requires sufficient RAM. Close other applications |
| Model download fails | Check internet connection and disk space |

---

## 💥 Future Roadmap

- [ ] **GitHub Repository Analyzer** — Clone and analyze any public repo
- [ ] **Code → Diagram Generator** — Auto-generate architecture diagrams
- [ ] **Test Case Generator** — Produce unit tests for generated code
- [ ] **Code Execution Sandbox** — Safely run generated Python/JS code
- [ ] **Better Embeddings** — Integrate Sentence Transformers for semantic search
- [ ] **Multi-model Support** — Switch between Llama 3, Mistral, CodeLlama
- [ ] **Export Projects** — Download generated code as `.zip`
- [ ] **Chat History** — Persistent conversation threads in UI

---

## 🧠 Learning Outcomes

Building this project demonstrates proficiency in:

- **Multi-agent system design** — Orchestrating specialized AI agents
- **Local LLM integration** — Running models offline with Ollama
- **Vector databases** — Implementing semantic memory with FAISS
- **Full-stack architecture** — FastAPI backend + React frontend
- **Modern frontend development** — Vite, Tailwind, responsive design
- **API design** — RESTful endpoints with automatic documentation

---

## 💼 Why This Project Stands Out

| Aspect | Typical AI Tool | AI Copilot |
|--------|----------------|------------|
| Reasoning | Single-step | Multi-agent pipeline |
| Context | Per-message | Persistent vector memory |
| Quality | Raw output | Planned → Coded → Reviewed |
| Privacy | Cloud API | 100% local (Ollama) |
| UI | Chat interface | Professional website |

---

## 🤝 Contributing

Contributions are welcome! Areas where help is appreciated:

1. Adding support for more programming languages
2. Improving agent prompts for better code quality
3. Adding unit tests for backend agents
4. Enhancing the UI with additional animations
5. Dockerizing the entire stack

---

## 📜 License

MIT License — feel free to use, modify, and distribute.

---

## 📬 Contact

**Nitesh Prajapati**

📧 [niteshpr85@gmail.com](mailto:niteshpr85@gmail.com)

🔗 [LinkedIn](https://www.linkedin.com/in/niteshpr85)

---

> ⭐ If you found this project useful, please give it a star on GitHub!

