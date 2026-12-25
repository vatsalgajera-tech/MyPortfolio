import { useEffect, useRef, useState } from "react";
import { useTheme } from "./hooks/useTheme";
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

const inlineCliCommands = {
  help: "Available: about, experience, projects, skills, contact, clear, sudo",
  about:
    "Vatsal Gajera — Data Analyst Intern @ Medkart Pharmacy | MCA @ DDU (CGPA 8.07) | Python, ML & Full-Stack Developer.",
  experience:
    "1. Data Analyst Intern @ Medkart Pharmacy (Dec 2026–Present, Ahmedabad)\n2. Data Science Intern @ Zidio Development (2 mos)\n3. Python Dev Intern @ Infotact Solutions (2 mos)\n4. Web Dev Intern @ Creative Insight IT Academy (1 mo)",
  projects:
    "01 PolicyKart (Next.js, PostgreSQL)\n02 VendorBridge AI (MERN, AI Scoring)\n03 Sales Analysis Dashboard (T-SQL, Power BI, Python)\n04 Ride Fare & Time Delay Prediction (Scikit-Learn)\n05 Smile Face Classification (TensorFlow, CNN)\n06 Nexus University (MERN, Live on Vercel)",
  skills:
    "Languages: Python, SQL, Java, JavaScript\nData/ML: Pandas, NumPy, Scikit-Learn, TensorFlow, Power BI\nWeb: Next.js, React, Node.js, Express, FastAPI, Tailwind\nDB: PostgreSQL, MySQL, MongoDB",
  contact: `Email: ${personalInfo.email} | GitHub: github.com/vatsalgajera-tech | LinkedIn: linkedin.com/in/vatsalgajera`,
  sudo: "vatsal is not in the sudoers file. This incident will be reported. 😄",
};

function SectionHeader({ num, label, title, italic }) {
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
        <span className="font-serif italic font-normal text-ember-2">
          {italic}
        </span>
      </h2>
    </motion.div>
  );
}

export default function App() {
  const { isDark, toggle } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liveIstClock, setLiveIstClock] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Experience & Document Modal state
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [docImgError, setDocImgError] = useState(false);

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
      subtitle: "Models that learn, not just report.",
      items:
        skillCategories.find((c) => c.category.includes("Data"))?.skills || [
          "Python",
          "Pandas",
          "NumPy",
          "Scikit-Learn",
          "TensorFlow",
          "OpenCV",
        ],
    },
    {
      num: "02",
      title: "Analytics & BI",
      subtitle: "Turning raw rows into clarity.",
      items: [
        "MySQL",
        "PostgreSQL",
        "T-SQL",
        "Power BI",
        "DAX",
        "Tableau",
        "Excel",
        "Jupyter Notebook",
      ],
    },
    {
      num: "03",
      title: "Full-Stack & Backend",
      subtitle: "APIs and interfaces built to ship.",
      items: [
        "Next.js",
        "React.js",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Django",
        "MongoDB",
        "Tailwind CSS",
      ],
    },
    {
      num: "04",
      title: "Languages & Tooling",
      subtitle: "Foundations, DSA, and delivery.",
      items: ["Python", "SQL", "Java", "JavaScript", "Git", "GitHub", "Postman", "Vercel"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg selection:bg-ember selection:text-white">
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[85] h-[2px] origin-left bg-ember pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <Navbar isDark={isDark} toggle={toggle} />
      <CommandPalette />
      <InteractiveTerminal />

      <main id="top" className="flex-1">
        {/* HERO */}
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
          <HeroCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-ember/10 blur-[140px]"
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

            {/* Massive 2-tone Hero Title + Profile Card */}
            <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="text-[clamp(3.8rem,15vw,10.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">
                  <span className="block text-fg">Vatsal</span>
                  <span className="outline-text block transition-colors duration-700 hover:text-fg">
                    Gajera
                  </span>
                </h1>
              </div>

              <div className="hidden lg:flex lg:col-span-4 justify-end">
                <div className="w-56 rounded-2xl border border-line bg-surface p-2.5 shadow-2xl">
                  <div className="aspect-[4/4.5] overflow-hidden rounded-xl border border-line bg-bg">
                    <img
                      src="/images/profile3.png"
                      alt="Vatsal Gajera"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      MCA · DDU (8.07)
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                      Active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pitch + CTAs */}
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="max-w-xl text-balance text-lg leading-relaxed text-muted md:text-xl lg:col-span-7">
                I turn raw datasets into clear business decisions, build
                predictive ML models, and ship full-stack web platforms that
                scale.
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
                { n: 4, s: "", d: 0, l: "Internships" },
                { n: 1450, s: "+", d: 0, l: "DSA problems solved" },
                { n: 8.07, s: "", d: 2, l: "MCA CGPA · DDU" },
                { n: 6, s: "", d: 0, l: "Flagship projects" },
                { n: 40, s: "+", d: 0, l: "Verified certifications" },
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
              title="Building software that scales,"
              italic="analyzing data that matters."
            />

            <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-7">
                <p className="text-balance text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-fg md:text-3xl">
                  {personalInfo.bio[0]}
                </p>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
                  {personalInfo.bio[1]}
                </p>

                <div className="mt-10 flex flex-wrap gap-2.5">
                  {[
                    "Data-driven decisions",
                    "Clean SQL & Python",
                    "End-to-end ML",
                    "Scalable full-stack",
                    "Always shipping",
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
                    <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
                    <span className="ml-3 font-mono text-[11px] text-muted">
                      whoami.yaml
                    </span>
                  </div>
                  <dl className="space-y-3.5 p-5 font-mono text-[13px] sm:p-6">
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">status:</dt>
                      <dd className="flex items-center gap-2 text-fg/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                        interning at Medkart Pharmacy
                      </dd>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">role:</dt>
                      <dd className="text-fg/90">Data Analyst Intern</dd>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">based_in:</dt>
                      <dd className="text-fg/90">
                        Ahmedabad · {liveIstClock || "--:--:--"} IST
                      </dd>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">focus:</dt>
                      <dd className="text-fg/90">
                        Data Analysis · ML · Next.js / MERN
                      </dd>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">education:</dt>
                      <dd className="text-fg/90">MCA, Dharmsinh Desai Univ.</dd>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-3">
                      <dt className="text-ember-2">dsa:</dt>
                      <dd className="text-fg/90">1450+ problems · CodeChef 3★</dd>
                    </div>
                  </dl>
                  <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-muted">
                    <span>
                      <span className="text-emerald-400">✓</span> all checks
                      passing
                    </span>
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
              title="Four internships,"
              italic="one growing scope."
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left sticky summary */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28 rounded-2xl border border-line bg-surface p-6 md:p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                    <span>Timeline</span>
                    <span className="text-ember-2">4 Roles</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em]">
                    Industry Experience
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    From frontend integration and Django backends to predictive
                    ML and retail pharmacy data analytics.
                  </p>
                  <ol className="relative mt-7">
                    <span
                      className="absolute left-[5px] top-2 bottom-2 w-px bg-line"
                      aria-hidden="true"
                    />
                    {experiences.map((exp, idx) => (
                      <li
                        key={exp.company}
                        onClick={() => setActiveExpIdx(idx)}
                        className="relative flex cursor-pointer gap-4 py-2.5 pl-6"
                      >
                        <span
                          className={`absolute left-0 top-[15px] h-[11px] w-[11px] rounded-full border-2 bg-surface transition-colors ${
                            activeExpIdx === idx
                              ? "border-ember"
                              : "border-line-strong"
                          }`}
                        />
                        <div className="flex-1">
                          <div
                            className={`text-sm font-medium transition-colors ${
                              activeExpIdx === idx ? "text-fg" : "text-muted"
                            }`}
                          >
                            {exp.company}
                          </div>
                          <div className="font-mono text-[11px] text-dim">
                            {exp.role} · {exp.period}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>

              {/* Right detailed timeline */}
              <div className="relative lg:col-span-8">
                <span
                  className="absolute left-[7px] top-3 bottom-3 w-px bg-line"
                  aria-hidden="true"
                />
                <ol className="space-y-6 md:space-y-8">
                  {experiences.map((exp, i) => (
                    <li key={exp.company} className="relative pl-9 md:pl-12">
                      <span
                        className={`absolute left-0 top-8 grid h-[15px] w-[15px] place-items-center rounded-full border-2 bg-bg ${
                          exp.isCurrent ? "border-ember" : "border-line-strong"
                        }`}
                        aria-hidden="true"
                      >
                        {exp.isCurrent && (
                          <span className="h-[5px] w-[5px] rounded-full bg-ember" />
                        )}
                      </span>

                      <article
                        className={`rounded-2xl border bg-surface p-6 transition-colors duration-500 md:p-8 ${
                          exp.isCurrent ? "border-ember/40" : "border-line"
                        }`}
                      >
                        <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                          <div>
                            <h3 className="flex flex-wrap items-center gap-3 text-2xl font-medium tracking-[-0.02em] md:text-3xl">
                              {exp.role}
                              {exp.isCurrent && (
                                <span className="rounded-full border border-ember/50 bg-ember/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ember-2">
                                  Present
                                </span>
                              )}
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

                          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted text-right">
                            <div>{exp.period}</div>
                            <div className="text-dim">{exp.location}</div>
                          </div>
                        </header>

                        <div className="mt-6 space-y-3">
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

                        {/* Offer Letter & Certificate Buttons */}
                        {(exp.offerLetter ||
                          exp.trainingCertificate ||
                          exp.internshipCertificate) && (
                          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                            {exp.offerLetter && (
                              <button
                                onClick={() =>
                                  openDocument(
                                    "Offer Letter",
                                    exp.company,
                                    exp.role,
                                    exp.offerLetter
                                  )
                                }
                                className="cert-btn"
                              >
                                <span className="cert-btn-dot" />
                                Offer Letter
                              </button>
                            )}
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
                  ))}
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
              title="Systems & models"
              italic="I've shipped."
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
                      <div className="flex min-w-0 flex-col p-7 md:p-10 lg:p-12">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
                          <span className="text-ember">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>
                            {proj.links?.live ? "Live Product" : "Featured"}
                          </span>
                        </div>

                        <h3 className="mt-7 text-balance text-3xl font-medium tracking-[-0.03em] md:text-4xl lg:text-5xl">
                          {proj.title}
                        </h3>
                        <p className="mt-3 font-serif text-xl italic text-ember-2 md:text-2xl">
                          {proj.subtitle}
                        </p>
                        <p className="mt-6 max-w-prose leading-relaxed text-muted">
                          {proj.description}
                        </p>

                        {proj.impact && (
                          <p className="mt-5 flex items-start gap-3 text-[15px]">
                            <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                              Impact
                            </span>
                            <span className="text-fg">{proj.impact}</span>
                          </p>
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
                      <div className="dot-grid relative flex min-w-0 items-center border-t border-line p-6 md:border-l md:border-t-0 md:p-8 lg:p-10">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,106,26,0.09),transparent)]"
                        />
                        <div className="relative w-full overflow-x-auto md:overflow-visible">
                          <div className="aspect-[16/10] min-w-[420px] md:min-w-0">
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
              title="Tools I reach for,"
              italic="and why."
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
                    2022 – 2027
                  </span>
                </div>
                <div className="mt-5 space-y-4">
                  {education.slice(0, 2).map((ed) => (
                    <div key={ed.institution}>
                      <h3 className="text-base font-medium leading-snug">
                        {ed.degree}
                      </h3>
                      <p className="text-sm text-muted">{ed.institution}</p>
                      <p className="font-mono text-[11px] text-ember-2 mt-0.5">
                        {ed.period} · {ed.score}
                      </p>
                    </div>
                  ))}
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
                  {(achievements?.stats || []).map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span>{s.label}</span>
                      <span className="font-mono text-xs text-ember-2">
                        {s.value}
                      </span>
                    </li>
                  ))}
                  {achievements?.hackathon && (
                    <li className="pt-1 font-mono text-[11px] text-dim">
                      • {achievements.hackathon.event} (
                      {achievements.hackathon.edition})
                    </li>
                  )}
                </ul>
              </div>

              {/* Certifications & Badges Card */}
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-fg/[0.06] to-transparent animate-shimmer"
                />
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-ember/40 bg-ember/10 text-ember-2">
                    <ShieldCheck size={20} />
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {certifications.length} Issuers
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-medium">
                  Verified Certifications
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[...new Set(certifications.map((c) => c.authority))].map(
                    (auth) => (
                      <span
                        key={auth}
                        className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {auth}
                      </span>
                    )
                  )}
                </div>
                {badges?.length > 0 && (
                  <p className="mt-4 font-mono text-[11px] text-dim">
                    +{badges.length} badge collections (IBM, NASA, GSSoC,
                    LeetCode)
                  </p>
                )}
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
          className="section-line relative overflow-hidden py-24 md:py-36"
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
              Let&apos;s build something
              <br />
              <span className="font-serif italic font-normal text-ember-2">
                reliable.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-balance text-lg leading-relaxed text-muted">
              Open to conversations about data analytics, machine learning, and
              full-stack engineering.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyEmail}
                aria-live="polite"
                className="group relative inline-flex min-w-[240px] items-center justify-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-ember hover:text-white"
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

      {/* FOOTER */}
      <footer className="section-line py-8">
        <div className="container-x flex flex-col gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
          <span>© 2026 Vatsal Gajera</span>
          <span>Built with React, Framer Motion &amp; Tailwind</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="link-underline self-start text-left transition-colors hover:text-fg md:self-auto"
          >
            Back to top ↑
          </button>
        </div>
      </footer>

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
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <h4 className="text-base font-medium text-fg">
                    {previewDoc.title}
                  </h4>
                  <p className="font-mono text-xs text-muted">
                    {previewDoc.company} · {previewDoc.role}
                  </p>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted hover:text-fg"
                  aria-label="Close modal"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="p-5">
                <div className="w-full overflow-hidden rounded-xl border border-line bg-white">
                  {docImgError ? (
                    <div className="p-10 text-center font-mono text-xs text-zinc-700 space-y-2">
                      <p className="text-sm font-semibold text-zinc-900">
                        Document not uploaded yet
                      </p>
                      <p>
                        Save your file to{" "}
                        <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-900">
                          public{previewDoc.files[currentPage]}
                        </code>{" "}
                        and it will load automatically.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={previewDoc.files[currentPage]}
                      alt={previewDoc.title}
                      onError={() => setDocImgError(true)}
                      className="max-h-[65vh] w-full object-contain"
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
