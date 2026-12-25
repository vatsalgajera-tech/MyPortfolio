import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, Minimize2, Maximize2 } from "lucide-react";

const commands = {
  help: "Available commands: about, experience, projects, skills, certifications, badges, achievements, contact, hobbies, clear, exit",
  about:
    "Vatsal Gajera — Data Analyst Intern @ Medkart Pharmacy | MCA @ DDU (CGPA 8.03) | Python & Full-Stack Developer | Ahmedabad, Gujarat.",
  experience:
    "1. Data Analyst Intern @ Medkart Pharmacy (Ahmedabad, Dec 2026–Present) — Applying SQL and Python to pharmacy business data.\n2. Data Science Intern @ Zidio Development (2025, 2 months) — Explored data and practised predictive modelling.\n3. Python Dev Intern @ Infotact Solutions (2025, 2 months) — Strengthened Python & OOP through project work.\n4. Web Dev Intern @ Creative Insight IT Academy (2024, 1 month) — Built my foundation in web development.",
  projects:
    "1. PolicyKart (Next.js, PostgreSQL, RBAC)\n2. VendorBridge AI — Procurement ERP (MERN, AI Scoring)\n3. Sales Analysis Dashboard (T-SQL, Power BI, Python — 58K+ records)\n4. Ride Fare & Delay Prediction (Python, Scikit-Learn)\n5. Smile Face Classification (TensorFlow, Keras, CNN)\n6. COVID-19 Data Analytics (Python, Pandas, Seaborn)",
  skills:
    "Languages & CS: SQL, Python, Java, JavaScript, HTML, CSS, Data Structures, Algorithms, OOP\nAnalytics & BI: Data Analysis, Cleaning, EDA, Visualization, Statistics, Power BI, DAX, T-SQL, Excel, Tableau\nData Science & AI: ML, Deep Learning, AI, Computer Vision, Digital Image Processing, Pandas, NumPy, Matplotlib, Seaborn, Scikit-Learn, TensorFlow, Keras, OpenCV\nWeb & DB: React.js, Next.js, Node.js, Express.js, FastAPI, Tailwind CSS, JWT, RBAC, MySQL, PostgreSQL, MongoDB\nTools: Git, GitHub, Jupyter Notebook, Postman, Vercel",
  achievements:
    "1450+ problems solved across all platforms.\nCodeChef: 1783 rating (3★) — 698+ solved.\nLeetCode: 1460 rating — 210+ solved.\nCodeforces: 1186 rating — 115+ solved.\nHackerRank: 5★ — Python, Java, SQL.\nGeeksforGeeks: 151+ problems.\nCode360: 428+ submissions.\nGSSoC 2026 Open Source Contributor.\nOdoo x KSV Hackathon 2026 participant.",
  certifications:
    "IBM (5): ML Essentials, DS Methodology, DS Tools, DS 101, Python 101.\nNASA (2): Open Science Essentials, Open Science 101.\nLinkedIn (2): Microsoft Azure Essentials, GitHub Career Essentials.\nHackerRank (8): SQL Advanced/Intermediate/Basic, Python Basic, Problem Solving Int/Basic, Java Basic, CSS Basic.\nScaler Topics (5): DS Fundamentals, Python & SQL for DS, Python Skill Test, Python Course, SQL Course.\nCode360 (5): ML Fundamentals, AI Fundamentals, OOPs in Python, Python Basics I & II.\nCoursera (4): Python, Excel, Google Ads, WordPress.\nUdemy (6): SQL, Python Dev, Python Full Stack, Django REST, HTML/CSS/JS/React, SQL Programming.\nUniversity Workshops (2): C Programming, Software Testing.\nLetsUpgrade (1): Zero to Python Hero.",
  badges:
    "IBM Skills Network (5): ML Essentials, DS Methodologies, DS Tools, DS 101, Python for DS.\nNASA (2): Open Science Essentials, Open Science 101.\nGSSoC 2026 (7): First Steps, Profile Complete, Discord Verified, Point Scorer, Role Contributor, Bounty Hunter, Bounty Master.\nLeetCode (4): 50 Days Badge, Introduction to Pandas, Quest for Data, Top SQL 50.",
  hobbies:
    "Problem Solving, Competitive Programming, Data Science, Open Source, Hackathons, Music, Travel.",
  contact:
    "Email: vatsalgajera.tech@gmail.com | Phone: +91 9723140922 | LinkedIn: linkedin.com/in/vatsalgajera | GitHub: github.com/vatsalgajera-tech",
  clear: "CLEAR",
};

export default function InteractiveTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [history, setHistory] = useState([
    'Welcome to Vatsal\'s Terminal. Type "help" to see available commands.',
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("open-terminal", handleOpen);
    return () => window.removeEventListener("open-terminal", handleOpen);
  }, []);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const cmd = input.toLowerCase().trim();
      if (cmd === "exit") {
        setIsOpen(false);
        setInput("");
        return;
      }
      if (cmd === "clear") {
        setHistory([]);
      } else if (commands[cmd]) {
        const lines = commands[cmd].split("\n");
        setHistory((prev) => [...prev, `> ${input}`, ...lines]);
      } else if (cmd !== "") {
        setHistory((prev) => [
          ...prev,
          `> ${input}`,
          `Command not found: ${cmd}. Type "help" for list of commands.`,
        ]);
      }
      setInput("");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            drag
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`fixed bottom-4 right-3 sm:bottom-6 sm:right-5 z-[95] w-[calc(100vw-1.5rem)] max-w-lg bg-[#0b0b0e] rounded-2xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.65)] border border-white/10 ${isMinimized ? "h-11" : "h-[380px] sm:h-[410px]"}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0f0f12] border-b border-white/10 cursor-move">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[11px] text-[#9b9ba4]">
                  vatsal@portfolio: ~ — zsh
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-white/10 rounded text-[#9b9ba4] hover:text-white transition-colors"
                  aria-label="Minimize terminal"
                >
                  {isMinimized ? (
                    <Maximize2 size={12} />
                  ) : (
                    <Minimize2 size={12} />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-red-500/20 rounded group"
                  aria-label="Close terminal"
                >
                  <X
                    size={12}
                    className="text-[#9b9ba4] group-hover:text-red-400"
                  />
                </button>
              </div>
            </div>

            {/* Content */}
            {!isMinimized && (
              <div className="flex flex-col h-[calc(410px-44px)] p-4 sm:p-5 font-mono text-[13px] bg-[#0b0b0e]">
                <div
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto space-y-2 text-[#9b9ba4]"
                >
                  {history.map((line, i) => (
                    <p
                      key={i}
                      className={`whitespace-pre-line ${
                        line.startsWith(">") ? "text-[#ffb86b]" : ""
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-3">
                  <span className="shrink-0 text-[#ff6a1a]">
                    vatsal@portfolio ~ %
                  </span>
                  <input
                    id="terminal-input"
                    name="terminal-input"
                    aria-label="Terminal input"
                    autoFocus
                    placeholder="type a command…"
                    className="flex-1 bg-transparent border-none outline-none text-[#f4f4f5] placeholder:text-[#5f5f68]"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
