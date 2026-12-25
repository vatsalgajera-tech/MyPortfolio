import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import {
  ArrowUpRight,
  ArrowDown,
  Award,
  Check,
  Copy,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  personalInfo,
  experiences,
  education,
  projects,
  skillCategories,
  certifications,
  badges,
  achievements,
} from "./data/portfolio";
import Magnetic from "./components/ui/Magnetic";
import CommandPalette from "./components/ui/CommandPalette";
import InteractiveTerminal from "./components/ui/InteractiveTerminal";
import TechMarquee from "./components/ui/TechMarquee";
import ProjectVisual from "./components/ProjectVisual";
import HeroCanvas from "./components/ui/HeroCanvas";
import CountUp from "./components/ui/CountUp";
import CustomCursor from "./components/ui/CustomCursor";
import HeroChartCard from "./components/ui/HeroChartCard";

const inlineCliCommands = {
  help: "Available: about, experience, projects, skills, contact, clear, sudo",
  about:
    "Vatsal Gajera — Data Analyst Intern @ Medkart Pharmacy | MCA @ DDU (CGPA 8.03) | Python, ML & Full-Stack Developer.",
  experience:
    "1. Data Analyst Intern @ Medkart Pharmacy (Dec 2026–Present, Ahmedabad)\n2. Data Science Intern @ Zidio Development (2025, 2 mos)\n3. Python Dev Intern @ Infotact Solutions (2025, 2 mos)\n4. Web Dev Intern @ Creative Insight IT Academy (2024, 1 mo)",
  projects:
    "01 PolicyKart (Next.js, PostgreSQL)\n02 Ride Fare & Delay Prediction (Scikit-Learn)\n03 Smile Face Classification (TensorFlow, Keras, CNN)\n04 Sales Analysis Dashboard (SQL, Power BI, Python)\n05 COVID-19 Data Analytics (Python, Pandas, Seaborn)",
  skills:
    "Languages: SQL, Python, Java, JavaScript\nData/ML: Pandas, NumPy, Scikit-Learn, TensorFlow, Keras, Power BI\nWeb: Next.js, React, Node.js, Express, FastAPI, Tailwind\nDB: PostgreSQL, MySQL, MongoDB",
  contact: `Email: ${personalInfo.email} | GitHub: github.com/vatsalgajera-tech | LinkedIn: linkedin.com/in/vatsalgajera`,
  sudo: "vatsal is not in the sudoers file. This incident will be reported. 😄",
};

function getTotalExperienceLabel() {
  const now = new Date();
  const medkartMonths = Math.max(
    1,
    (now.getFullYear() - 2026) * 12 + (now.getMonth() - 11) + 1
  );
  const totalMonths = medkartMonths + 2 + 2 + 1;
  if (totalMonths < 12) return `${totalMonths} mos`;
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  return mos > 0
    ? `${yrs} ${yrs === 1 ? "yr" : "yrs"} ${mos} ${mos === 1 ? "mo" : "mos"}`
    : `${yrs} ${yrs === 1 ? "yr" : "yrs"}`;
}

function SectionHeader({ num, label, title, italic, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14 md:mb-20"
    >
      <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
        <span className="text-ember">{num}</span>
        <span className="h-px w-8 bg-line-strong" />
        <span>{label}</span>
      </div>
      <h2 className="text-balance text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-fg sm:text-5xl md:text-6xl lg:text-7xl">
        {title}{" "}
        {italic && (
          <span className="font-serif italic font-normal text-ember-2">
            {italic}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liveIstClock, setLiveIstClock] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Experience & Document Modal state
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [expProgress, setExpProgress] = useState(0);
  const expTimelineRef = useRef(null);
  const expCardRefs = useRef([]);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [docImgError, setDocImgError] = useState(false);
  const [showCredsModal, setShowCredsModal] = useState(false);
  const [credsTab, setCredsTab] = useState("certs");

  // Inline 06 CLI state
  const [cliHistory, setCliHistory] = useState([
    'Welcome to vatsal.sh. Type "help" to get started.',
  ]);
  const [cliInput, setCliInput] = useState("");
  const cliScrollRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);

      if (expTimelineRef.current) {
        const rect = expTimelineRef.current.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.45;
        const progress = Math.max(
          0,
          Math.min(1, (triggerY - rect.top) / Math.max(1, rect.height))
        );
        setExpProgress(progress);

        let closestIdx = 0;
        let minDiff = Infinity;
        expCardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const cardTop = el.getBoundingClientRect().top;
          const diff = Math.abs(cardTop - window.innerHeight * 0.35);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });
        setActiveExpIdx(closestIdx);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        setLiveIstClock(
          new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          })
        );
      } catch {
        setLiveIstClock("--:--:--");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setPreviewDoc(null);
        setShowCredsModal(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  useEffect(() => {
    if (cliScrollRef.current) {
      cliScrollRef.current.scrollTop = cliScrollRef.current.scrollHeight;
    }
  }, [cliHistory]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCliKeyDown = (e) => {
    if (e.key !== "Enter") return;
    const cmd = cliInput.trim().toLowerCase();
    setCliInput("");
    if (!cmd) return;
    if (cmd === "clear") {
      setCliHistory([]);
      return;
    }
    const response =
      inlineCliCommands[cmd] ||
      `zsh: command not found: ${cmd}. Type "help" for commands.`;
    setCliHistory((prev) => [...prev, `vatsal@portfolio ~ % ${cmd}`, response]);
  };

  const openDocument = (title, company, role, files) => {
    setCurrentPage(0);
    setDocImgError(false);
    setPreviewDoc({
      title,
      company,
      role,
      files: Array.isArray(files) ? files : [files],
    });
  };

  // Group stack into 4 clean editorial cards matching 04 Stack
  const stackCards = [
    {
      num: "01",
      title: "Data Science & AI",
      subtitle: "Analysis, modelling and computer vision",
      items: [
        "Data Science",
        "Machine Learning",
        "Deep Learning",
        "Artificial Intelligence",
        "Computer Vision",
        "Digital Image Processing",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Scikit-Learn",
        "TensorFlow",
        "Keras",
        "OpenCV",
      ],
    },
    {
      num: "02",
      title: "Analytics & BI",
      subtitle: "Querying, reporting and dashboards",
      items: [
        "Data Analysis",
        "Data Cleaning",
        "Exploratory Data Analysis",
        "Data Visualization",
        "Statistics",
        "Power BI",
        "DAX",
        "Microsoft Excel",
        "Tableau",
        "MySQL",
        "PostgreSQL",
      ],
    },
    {
      num: "03",
      title: "Full-Stack & Backend",
      subtitle: "Web interfaces, APIs and databases",
      items: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Tailwind CSS",
        "JWT Authentication",
        "Role-Based Access Control",
        "MongoDB",
      ],
    },
    {
      num: "04",
      title: "Languages & Tools",
      subtitle: "Programming and development workflow",
      items: [
        "SQL",
        "Python",
        "Java",
        "JavaScript",
        "HTML",
        "CSS",
        "Data Structures",
        "Algorithms",
        "Object-Oriented Programming",
        "Git",
        "GitHub",
        "Jupyter Notebook",
        "Postman",
        "Vercel",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg selection:bg-ember selection:text-white">
      <HeroCanvas />
      <CustomCursor />
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[85] h-[2px] origin-left bg-ember pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Navbar />
      <CommandPalette />
      <InteractiveTerminal />

      <main id="top" className="relative z-10 flex-1">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-ember/15 blur-[130px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-28 sm:pb-12 lg:pt-32"
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
              <span className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse-dot" />
                Data Analyst Intern{" "}
                <span className="hidden sm:inline">— Medkart Pharmacy</span>
              </span>
              <span className="hidden md:inline">
                Ahmedabad, Gujarat, India · {liveIstClock || "--:--:--"} IST
              </span>
            </div>

            {/* Massive Hero Title + 3D Interactive Chart Card */}
            <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h1 className="text-[clamp(3.1rem,15vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">
                  <span className="block text-fg">Vatsal</span>
                  <span className="block text-fg">Gajera</span>
                </h1>
              </div>

              <div className="hidden lg:flex lg:col-span-5 justify-end">
                <HeroChartCard />
              </div>
            </div>

            {/* Pitch + CTAs */}
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="max-w-2xl text-lg leading-[1.65] text-muted md:text-xl lg:col-span-7">
                I turn business data into clear reports and predictions using
                SQL, Python and Power BI. I also build the web apps that put
                them to work.
              </p>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <Magnetic strength={0.2}>
                  <a
                    href="#work"
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors duration-500 ease-out-expo hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      View work <ArrowDown size={15} />
                    </span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/40"
                  >
                    Get in touch
                  </a>
                </Magnetic>

                <div className="ml-1 flex items-center gap-1.5">
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg/40 hover:text-fg"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg/40 hover:text-fg"
                  >
                    <FaLinkedin size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* KPI Metrics Strip */}
            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { n: 10, s: "+", d: 0, l: "Projects" },
                { n: 1783, s: "", d: 0, l: "CodeChef rating" },
                { n: 1450, s: "+", d: 0, l: "DSA problems" },
                { n: 5, s: "★", d: 0, l: "HackerRank" },
                { n: 8.03, s: "", d: 2, l: "MCA CGPA" },
              ].map((stat) => (
                <div key={stat.l} className="flex flex-col gap-1.5">
                  <dt className="order-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {stat.l}
                  </dt>
                  <dd className="order-1 text-4xl font-medium tabular-nums tracking-[-0.04em] md:text-5xl">
                    <CountUp
                      target={stat.n}
                      suffix={stat.s}
                      decimals={stat.d}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>

        {/* DUAL-ROW MARQUEE */}
        <TechMarquee />

        {/* 01 — ABOUT */}
        <section id="about" className="section-line relative py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="01"
              label="About"
              title="From raw data"
              italic="to useful decisions."
            />

            <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-7">
                <p className="text-xl font-normal leading-[1.55] tracking-[-0.015em] text-fg md:text-2xl">
                  I&apos;m a Data Analyst Intern at Medkart Pharmacy and an MCA
                  student at Dharmsinh Desai University (2025–2027).
                </p>
                <p className="mt-6 max-w-2xl text-base leading-[1.75] text-muted md:text-[17px]">
                  At work, I use SQL, Python and Excel to clean, check and
                  summarize pharmacy business data. In my projects, I have built
                  a Power BI sales dashboard, machine learning models for ride
                  fare and delay, a CNN image classifier and role-based web
                  platforms. I&apos;m open to Data Analyst, Data Science and
                  AI/ML roles.
                </p>

                <div className="mt-10 flex flex-wrap gap-2.5">
                  {[
                    "SQL & Python Analysis",
                    "Power BI & Data Modeling",
                    "Machine Learning & Deep Learning",
                    "Full-Stack Development",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:border-ember/60 hover:text-fg"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* whoami.yaml sticky card */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28 rounded-2xl border border-line bg-surface">
                  <div className="flex items-center gap-2 border-b border-line px-5 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                    <span className="ml-3 font-mono text-[11px] text-muted">
                      whoami.yaml
                    </span>
                  </div>
                  <dl className="space-y-3.5 p-4 font-mono text-[12px] sm:p-6 sm:text-[13px]">
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">status:</dt>
                      <dd className="flex items-center gap-2 text-fg/90">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse-dot" />
                        interning at Medkart Pharmacy
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">role:</dt>
                      <dd className="text-fg/90">Data Analyst Intern</dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">based_in:</dt>
                      <dd className="text-fg/90">
                        Ahmedabad · {liveIstClock || "--:--:--"} IST
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">focus:</dt>
                      <dd className="text-fg/90">
                        Data Analytics · Machine Learning · Full-Stack
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">education:</dt>
                      <dd className="text-fg/90">MCA, Dharmsinh Desai Univ.</dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-2 sm:grid-cols-[100px_1fr] sm:gap-3">
                      <dt className="text-ember-2">dsa:</dt>
                      <dd className="text-fg/90">1450+ problems · CodeChef 3★</dd>
                    </div>
                  </dl>
                  <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-muted">
                    <span>Open to opportunities</span>
                    <span>4 internships</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — EXPERIENCE */}
        <section id="experience" className="section-line py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="02"
              label="Experience"
              title="Four internships across data,"
              italic="Python and web."
              subtitle="From building web pages to working with pharmacy business data."
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left sticky summary */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28 rounded-2xl border border-line bg-surface p-6 md:p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                    <span>Timeline</span>
                    <span className="text-ember-2">
                      {getTotalExperienceLabel()}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em]">
                    6 months of internship experience
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    From web foundations and Python OOP to predictive ML and
                    pharmacy business data.
                  </p>
                  <ol className="relative mt-7">
                    <span
                      className="absolute left-[5px] top-2 bottom-2 w-px bg-line"
                      aria-hidden="true"
                    />
                    {experiences.map((exp, idx) => (
                      <li
                        key={exp.company}
                        onClick={() => {
                          setActiveExpIdx(idx);
                          expCardRefs.current[idx]?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }}
                        className="relative flex cursor-pointer gap-4 py-2.5 pl-6"
                      >
                        <span
                          className={`absolute left-0 top-[15px] h-[11px] w-[11px] rounded-full border-2 bg-surface transition-colors ${activeExpIdx === idx
                            ? "border-ember"
                            : "border-line-strong"
                            }`}
                        />
                        <div className="flex-1">
                          <div
                            className={`text-sm font-medium transition-colors ${activeExpIdx === idx ? "text-fg" : "text-muted"
                              }`}
                          >
                            {exp.company}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-dim">
                            <div>{exp.role}</div>
                            <div>{exp.period}</div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>

              {/* Right detailed timeline */}
              <div ref={expTimelineRef} className="relative lg:col-span-8">
                <span
                  className="absolute left-[7px] top-3 bottom-3 w-px bg-line"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-[7px] top-3 bottom-3 w-[2px] -ml-[0.5px] origin-top bg-ember transition-transform duration-150"
                  aria-hidden="true"
                  style={{ transform: `scaleY(${expProgress})` }}
                />
                <ol className="space-y-6 md:space-y-8">
                  {experiences.map((exp, i) => {
                    const isActive = activeExpIdx === i;
                    return (
                      <li
                        key={exp.company}
                        ref={(el) => (expCardRefs.current[i] = el)}
                        className="relative pl-7 sm:pl-9 md:pl-12"
                      >
                        <span
                          className={`absolute left-0 top-8 grid h-[15px] w-[15px] place-items-center rounded-full border-2 bg-bg transition-colors duration-300 ${isActive ? "border-ember" : "border-line-strong"
                            }`}
                          aria-hidden="true"
                        >
                          <span
                            className={`h-[5px] w-[5px] rounded-full bg-ember transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"
                              }`}
                          />
                        </span>

                        <article
                          className={`rounded-2xl border bg-surface p-5 transition-colors duration-500 sm:p-6 md:p-8 ${isActive ? "border-ember/40" : "border-line"
                            }`}
                        >
                          <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                            <div className="min-w-0">
                              <h3 className="flex flex-wrap items-center gap-3 text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                                {exp.role}
                              </h3>
                              <a
                                href={exp.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex items-center gap-1 text-sm text-ember-2 hover:underline"
                              >
                                {exp.company}
                                <ArrowUpRight size={13} />
                              </a>
                            </div>

                            <div className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-muted text-left sm:text-right">
                              <div>{exp.period}</div>
                              <div className="mt-0.5 text-dim">{exp.location}</div>
                            </div>
                          </header>

                          <div className="mt-6 space-y-3">
                            {exp.summary && (
                              <p className="text-muted">{exp.summary}</p>
                            )}
                            {exp.points.map((pt, pIdx) => (
                              <p
                                key={pIdx}
                                className="flex gap-3 text-[15px] leading-relaxed text-fg/85"
                              >
                                <span
                                  className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-ember"
                                  aria-hidden="true"
                                />
                                <span>{pt}</span>
                              </p>
                            ))}
                          </div>

                          <ul className="mt-6 flex flex-wrap gap-2">
                            {exp.tech.map((t) => (
                              <li
                                key={t}
                                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>

                          {/* Certificate Buttons (Offer letters kept private) */}
                          {(exp.trainingCertificate ||
                            exp.internshipCertificate) && (
                              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                                {exp.trainingCertificate && (
                                  <button
                                    onClick={() =>
                                      openDocument(
                                        "Training Certificate",
                                        exp.company,
                                        exp.role,
                                        exp.trainingCertificate
                                      )
                                    }
                                    className="cert-btn"
                                  >
                                    <span className="cert-btn-dot" />
                                    Training
                                  </button>
                                )}
                                {exp.internshipCertificate && (
                                  <button
                                    onClick={() =>
                                      openDocument(
                                        "Internship Certificate",
                                        exp.company,
                                        exp.role,
                                        exp.internshipCertificate
                                      )
                                    }
                                    className="cert-btn"
                                  >
                                    <span className="cert-btn-dot" />
                                    Certificate
                                  </button>
                                )}
                              </div>
                            )}
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — SELECTED WORK (Sticky Stacked 2-Column Cards) */}
        <section id="work" className="section-line py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="03"
              label="Selected work"
              title="Selected"
              italic="projects"
            />

            <div>
              {projects.map((proj, i) => (
                <div
                  key={proj.title}
                  className="mb-6 md:sticky md:mb-[8vh]"
                  style={{ top: `${92 + i * 14}px` }}
                >
                  <article className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_-20px_80px_rgba(0,0,0,0.45)]">
                    <div className="grid md:min-h-[min(68vh,660px)] md:grid-cols-2">
                      {/* Left Content */}
                      <div className="flex min-w-0 flex-col p-5 sm:p-7 md:p-10 lg:p-12">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                          <span className="text-ember">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {i < 3 && (
                            <span className="text-ember-2">Featured</span>
                          )}
                        </div>

                        <h3 className="mt-7 text-balance text-3xl font-medium tracking-[-0.03em] md:text-4xl lg:text-5xl">
                          {proj.title}
                        </h3>
                        <p className="mt-3 font-serif text-xl italic text-ember-2 md:text-2xl">
                          {proj.subtitle}
                        </p>
                        <p className="mt-5 max-w-prose leading-relaxed text-muted">
                          {proj.description}
                        </p>

                        {proj.highlights && (
                          <ul className="mt-4 space-y-2">
                            {proj.highlights.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex gap-2.5 text-sm leading-relaxed text-fg/85"
                              >
                                <span
                                  className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ember"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-auto pt-8">
                          <ul className="flex flex-wrap gap-2">
                            {proj.tech.map((t) => (
                              <li
                                key={t}
                                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 flex flex-wrap gap-5">
                            {proj.links?.live && (
                              <a
                                href={proj.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-underline inline-flex items-center gap-1 text-sm font-medium text-fg"
                              >
                                Live app <ArrowUpRight size={15} />
                              </a>
                            )}
                            {proj.links?.source && (
                              <a
                                href={proj.links.source}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-underline inline-flex items-center gap-1 text-sm font-medium text-fg"
                              >
                                Source <ArrowUpRight size={15} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Architecture / UI Visual */}
                      <div className="dot-grid relative flex min-w-0 items-center border-t border-line p-4 sm:p-6 md:border-l md:border-t-0 md:p-8 lg:p-10">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(6,182,212,0.1),transparent)]"
                        />
                        <div className="relative w-full">
                          <div className="w-full md:aspect-[16/10]">
                            <ProjectVisual title={proj.title} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — STACK (2x2 Grid) */}
        <section id="stack" className="section-line py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="04"
              label="Stack"
              title="Technical"
              italic="skills"
            />

            <div className="grid gap-4 md:grid-cols-2">
              {stackCards.map((card, idx) => (
                <motion.div
                  key={card.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="h-full rounded-2xl border border-line bg-surface p-7 md:p-8 transition-colors hover:border-ember/40"
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-medium tracking-[-0.01em] md:text-2xl">
                      {card.title}
                    </h3>
                    <span className="font-mono text-[11px] text-muted">
                      {card.num}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-lg italic text-ember-2">
                    {card.subtitle}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {card.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-[13px] text-fg/85 transition-colors hover:border-ember/60 hover:bg-ember/10 hover:text-fg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — CREDENTIALS & EDUCATION (3-Column Bento) */}
        <section id="credentials" className="section-line py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="05"
              label="Credentials"
              title="Certified, ranked,"
              italic="still learning."
            />

            <div className="grid gap-4 md:grid-cols-3">
              {/* Education Card */}
              <div className="rounded-2xl border border-line bg-surface p-7">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                    Education
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    2019 – 2027
                  </span>
                </div>
                <div className="mt-5 space-y-4">
                  {education.slice(0, 2).map((ed) => (
                    <div key={`${ed.degree}-${ed.period}`}>
                      <h3 className="text-sm font-medium leading-snug text-fg">
                        {ed.degree}
                      </h3>
                      <p className="text-xs text-muted">{ed.institution}</p>
                      <p className="font-mono text-[11px] text-ember-2 mt-0.5">
                        {ed.period} · {ed.score}
                      </p>
                    </div>
                  ))}
                  <div className="border-t border-line pt-3 space-y-2.5 font-mono text-[11px] text-muted">
                    <div>
                      <p>XII · 93.43% (99.91 PR)</p>
                      <p className="text-ember-2">100/100 in Statistics</p>
                    </div>
                    <div>
                      <p>X · 88.00% (99.03 PR)</p>
                      <p className="text-ember-2">96/100 in Science</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Competitive Programming Card */}
              <div className="rounded-2xl border border-line bg-surface p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-ember/40 bg-ember/10 text-ember-2">
                    <Award size={20} />
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    1450+ Solved
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-medium">
                  Competitive Programming
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  <li className="flex items-center justify-between gap-2">
                    <span>Problems Solved</span>
                    <span className="font-mono text-xs text-ember-2">1450+</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>CodeChef</span>
                    <span className="font-mono text-xs text-ember-2">
                      1783 (3★)
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>LeetCode</span>
                    <span className="font-mono text-xs text-ember-2">1460</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>HackerRank (Python &amp; SQL)</span>
                    <span className="font-mono text-xs text-ember-2">5★</span>
                  </li>
                </ul>
              </div>

              {/* Certifications & Badges Card */}
              <div className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-fg/[0.06] to-transparent animate-shimmer"
                />
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-ember/40 bg-ember/10 text-ember-2">
                    <ShieldCheck size={20} />
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {certifications.length} Certs · {badges.length} Badges
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-medium">
                  Data &amp; AI Certifications
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-muted">
                  {certifications
                    .filter(
                      (c) => c.authority === "IBM" || c.authority === "NASA"
                    )
                    .slice(0, 6)
                    .map((c) => (
                      <li key={`${c.authority}-${c.name}`}>
                        <button
                          type="button"
                          onClick={() =>
                            openDocument(c.name, c.authority, c.year, c.image)
                          }
                          className="flex w-full items-center justify-between gap-2 text-left transition-colors hover:text-fg"
                        >
                          <span className="truncate text-fg/85">{c.name}</span>
                          <span className="shrink-0 font-mono text-[10px] text-ember-2">
                            {c.authority}
                          </span>
                        </button>
                      </li>
                    ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setCredsTab("certs");
                    setShowCredsModal(true);
                  }}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-4 py-2 font-mono text-[11px] text-ember-2 transition-colors hover:border-ember hover:bg-ember/20"
                >
                  View all {certifications.length} certs &amp; {badges.length}{" "}
                  badges →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — CLI (Inline Terminal) */}
        <section id="terminal" className="section-line py-24 md:py-36">
          <div className="container-x">
            <SectionHeader
              num="06"
              label="CLI"
              title="Prefer a"
              italic="terminal?"
            />

            <div className="overflow-hidden rounded-2xl border border-line bg-[#0b0b0e] shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[11px] text-muted">
                  vatsal@portfolio: ~ — zsh
                </span>
              </div>
              <div
                ref={cliScrollRef}
                className="h-[340px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-6"
              >
                <div className="space-y-2 text-fg/85">
                  {cliHistory.map((line, i) => (
                    <p key={i} className="whitespace-pre-line text-muted">
                      {line}
                    </p>
                  ))}
                </div>
                <div className="mt-3 flex gap-3">
                  <span className="shrink-0 text-ember">
                    vatsal@portfolio ~ %
                  </span>
                  <input
                    id="inline-cli-input"
                    name="inline-cli-input"
                    aria-label="Inline terminal input"
                    className="w-full bg-transparent text-fg outline-none placeholder:text-dim"
                    placeholder="type a command (help, about, experience, projects)…"
                    spellCheck={false}
                    autoCapitalize="none"
                    autoCorrect="off"
                    autoComplete="off"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    onKeyDown={handleCliKeyDown}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — CONTACT */}
        <section
          id="contact"
          className="section-line relative overflow-hidden pt-24 pb-24 md:pt-32 md:pb-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-ember/10 blur-[160px]"
          />
          <div className="container-x relative">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              <span className="text-ember">07</span>
              <span className="h-px w-8 bg-line-strong" />
              <span>Contact</span>
            </div>

            <h2 className="mt-8 text-[clamp(2.75rem,8.5vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
              Let&apos;s{" "}
              <span className="font-serif italic font-normal text-ember-2">
                connect.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-[1.7] text-muted">
              I&apos;m open to conversations about data analytics, machine
              learning and full-stack development.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyEmail}
                aria-live="polite"
                className="group relative inline-flex w-full sm:w-auto sm:min-w-[240px] items-center justify-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-ember hover:text-white"
              >
                <Mail size={15} />
                <span>{copiedEmail ? "Email copied!" : personalInfo.email}</span>
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              </button>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/40"
              >
                <FaLinkedin size={15} /> LinkedIn <ArrowUpRight size={14} />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/40"
              >
                <FaGithub size={15} /> GitHub <ArrowUpRight size={14} />
              </a>

              <a
                href="/Vatsal_Gajera_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
              >
                Download resume <ArrowUpRight size={14} />
              </a>
            </div>

            <dl className="mt-20 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={personalInfo.socials.email}
                    className="link-underline text-fg"
                  >
                    {personalInfo.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                  Based in
                </dt>
                <dd className="mt-2 text-fg">
                  Ahmedabad, Gujarat, India
                  <span className="block text-sm text-muted">
                    {liveIstClock || "--:--:--"} IST (UTC+5:30)
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                  Currently
                </dt>
                <dd className="mt-2 text-fg">
                  Data Analyst Intern
                  <span className="block text-sm text-muted">
                    at Medkart Pharmacy
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      {/* All Certifications & Badges Browser Modal */}
      <AnimatePresence>
        {showCredsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCredsModal(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
                <div>
                  <h4 className="text-lg font-medium text-fg">
                    Certifications &amp; Badges
                  </h4>
                  <p className="font-mono text-[11px] text-muted">
                    Click any item to open and view the credential
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCredsTab("certs")}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${credsTab === "certs"
                      ? "bg-ember text-white"
                      : "border border-line text-muted hover:text-fg"
                      }`}
                  >
                    Certifications ({certifications.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCredsTab("badges")}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${credsTab === "badges"
                      ? "bg-ember text-white"
                      : "border border-line text-muted hover:text-fg"
                      }`}
                  >
                    Badges ({badges.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCredsModal(false)}
                    className="ml-2 grid h-8 w-8 place-items-center rounded-full border border-line text-muted hover:text-fg"
                    aria-label="Close credentials modal"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
                {credsTab === "certs"
                  ? certifications.map((c, idx) => (
                    <button
                      key={`cert-${idx}`}
                      type="button"
                      onClick={() =>
                        openDocument(c.name, c.authority, c.year, c.image)
                      }
                      className="group flex flex-col justify-between rounded-xl border border-line bg-bg/70 p-4 text-left transition-colors hover:border-ember/60 hover:bg-ember/5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ember-2">
                          <span>{c.authority}</span>
                          <span className="text-muted">{c.year}</span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-fg group-hover:text-white">
                          {c.name}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-muted group-hover:text-ember-2">
                        View certificate <ArrowUpRight size={12} />
                      </span>
                    </button>
                  ))
                  : badges.map((b, idx) => (
                    <button
                      key={`badge-${idx}`}
                      type="button"
                      onClick={() =>
                        openDocument(b.name, b.issuer, b.year, b.image)
                      }
                      className="group flex flex-col justify-between rounded-xl border border-line bg-bg/70 p-4 text-left transition-colors hover:border-ember/60 hover:bg-ember/5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={b.image}
                          alt={b.name}
                          className="h-11 w-11 shrink-0 rounded-lg border border-line bg-white/5 object-contain p-1"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-ember-2">
                            {b.issuer}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-fg line-clamp-2">
                            {b.name}
                          </p>
                        </div>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] text-muted group-hover:text-ember-2">
                        View badge <ArrowUpRight size={12} />
                      </span>
                    </button>
                  ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document / Offer Letter Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_100px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-medium text-fg sm:text-base">
                    {previewDoc.title}
                  </h4>
                  <p className="truncate font-mono text-[11px] text-muted sm:text-xs">
                    {previewDoc.company} · {previewDoc.role}
                  </p>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ember/50 hover:text-fg"
                  aria-label="Close modal"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="overflow-y-auto p-4 sm:p-5">
                <div className="w-full overflow-hidden rounded-xl border border-line bg-bg/90">
                  {docImgError ? (
                    <div className="p-8 text-center font-mono text-xs text-muted space-y-2 sm:p-10">
                      <p className="text-sm font-semibold text-fg">
                        Document preview unavailable
                      </p>
                      <p>
                        Expected file at{" "}
                        <code className="rounded bg-surface px-1.5 py-0.5 text-ember-2">
                          public{previewDoc.files[currentPage]}
                        </code>
                      </p>
                    </div>
                  ) : (
                    <img
                      src={previewDoc.files[currentPage]}
                      alt={previewDoc.title}
                      onError={() => setDocImgError(true)}
                      className="max-h-[58vh] w-full object-contain sm:max-h-[65vh]"
                    />
                  )}
                </div>
                {previewDoc.files.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                      className="cert-btn"
                      disabled={currentPage === 0}
                      onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    >
                      Prev
                    </button>
                    <span className="font-mono text-xs text-muted">
                      {currentPage + 1} / {previewDoc.files.length}
                    </span>
                    <button
                      className="cert-btn"
                      disabled={currentPage === previewDoc.files.length - 1}
                      onClick={() =>
                        setCurrentPage((p) =>
                          Math.min(previewDoc.files.length - 1, p + 1)
                        )
                      }
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grain" aria-hidden="true" />
      <Analytics />
    </div>
  );
}
