import { useEffect, useRef, useState } from "react";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import {
  ShieldCheck,
  Award,
  Star,
  ExternalLink,
  Code2,
  Brain,
  BarChart2,
  Server,
  Layout,
  Database,
  Wrench,
  Cloud,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaLaptopCode,
  FaCode,
  FaTrophy,
} from "react-icons/fa";
import {
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiHtml5,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
  SiVite,
  SiFastapi,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiPostman,
  SiJupyter,
  SiVercel,
  SiCodeforces,
} from "react-icons/si";
import {
  personalInfo,
  experiences,
  education,
  projects,
  skills,
  skillCategories,
  profileHighlights,
  certifications,
  badges,
  achievements,
} from "./data/portfolio";
import Magnetic from "./components/ui/Magnetic";
import CommandPalette from "./components/ui/CommandPalette";
import InteractiveTerminal from "./components/ui/InteractiveTerminal";
import TechMarquee from "./components/ui/TechMarquee";

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Section({ children, id, shouldAnimate = true }) {
  return (
    <motion.section
      id={id}
      variants={shouldAnimate ? fade : undefined}
      initial={shouldAnimate ? "hidden" : false}
      whileInView={shouldAnimate ? "show" : undefined}
      viewport={shouldAnimate ? { once: true, margin: "-40px" } : undefined}
      className="section-shell h-full"
    >
      {children}
    </motion.section>
  );
}

function Label({ children }) {
  return <p className="section-label">{children}</p>;
}

function ZidioMark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 align-middle ${className}`}
    >
      <span className="relative inline-flex h-3.5 w-[24px] items-center justify-center rounded-[3px] bg-[#6C63FF]">
        <span className="text-[9px] font-bold text-white leading-none font-sans tracking-tight">
          ZD
        </span>
      </span>
      <span>Zidio Development</span>
    </span>
  );
}

function InfotactMark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 align-middle ${className}`}
    >
      <span className="relative inline-flex h-3.5 w-[22px] items-center justify-center rounded-[3px] bg-[#0EA5E9]">
        <span className="text-[9px] font-bold text-white leading-none font-sans tracking-tight">
          IS
        </span>
      </span>
      <span>Infotact Solutions</span>
    </span>
  );
}

function CreativeMark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 align-middle ${className}`}
    >
      <span className="relative inline-flex h-3.5 w-[22px] items-center justify-center rounded-[3px] bg-[#F59E0B]">
        <span className="text-[9px] font-bold text-white leading-none font-sans tracking-tight">
          CI
        </span>
      </span>
      <span>Creative Insight IT Academy</span>
    </span>
  );
}

function MedkartMark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 align-middle ${className}`}
    >
      <span className="relative inline-flex h-3.5 w-[22px] items-center justify-center rounded-[3px] bg-gradient-to-br from-[#2563EB] to-[#0D9488]">
        <span className="text-[9px] font-bold text-white leading-none font-sans tracking-tight">
          MK
        </span>
      </span>
      <span>Medkart Pharmacy</span>
    </span>
  );
}

export default function App() {
  const { isDark, toggle } = useTheme();
  const shouldAnimate = true;
  const [previewDoc, setPreviewDoc] = useState(null);
  const [openBadgeIssuer, setOpenBadgeIssuer] = useState(null);
  const audioContextRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const themeAudioRef = useRef(null);
  const [typedName, setTypedName] = useState("");
  const [catState, setCatState] = useState("idle");
  const [catPawing, setCatPawing] = useState(false);
  const [previewCert, setPreviewCert] = useState(null);
  const [selectedAuthority, setSelectedAuthority] = useState(null);
  const [openExp, setOpenExp] = useState(null);
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [liveIstClock, setLiveIstClock] = useState("");
  const [docImgError, setDocImgError] = useState(false);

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
          }) + " IST"
        );
      } catch {
        setLiveIstClock("IST");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const pointerRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const pointerFrameRef = useRef(null);

  useEffect(() => {
    const playClickTone = () => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(520, now);
      oscillator.frequency.exponentialRampToValueAtTime(380, now + 0.06);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.03, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.09);
    };

    const onClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-theme-toggle="true"]')) return;
      if (target.closest("a, button")) {
        playClickTone();
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const handleThemeToggle = () => {
    if (themeAudioRef.current) {
      themeAudioRef.current.currentTime = 0;
      themeAudioRef.current.play().catch(() => {});
    }
    toggle();
  };

  const playCatTapTone = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioCtx();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      200,
      ctx.currentTime + 0.1,
    );
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.15);
  };

  const handleCatTap = () => {
    if (catPawing) return;
    setCatPawing(true);
    setCatState("clicked");
    playCatTapTone();

    window.setTimeout(() => {
      setCatPawing(false);
      setCatState("idle");
    }, 400);
  };

  useEffect(() => {
    const fullName = personalInfo.name;
    let index = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      if (deleting) {
        index = Math.max(0, index - 1);
      } else {
        index = Math.min(fullName.length, index + 1);
      }

      setTypedName(fullName.slice(0, index));

      if (!deleting && index === fullName.length) {
        deleting = true;
        timeoutId = window.setTimeout(tick, 1100);
        return;
      }

      if (deleting && index === 0) {
        deleting = false;
        timeoutId = window.setTimeout(tick, 220);
        return;
      }

      timeoutId = window.setTimeout(tick, deleting ? 55 : 90);
    };

    tick();

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const pointer = pointerRef.current;
    if (!pointer) return;

    const onMove = (event) => {
      pointerTargetRef.current = { x: event.clientX, y: event.clientY };
      pointer.style.opacity = "1";
    };

    const onLeave = () => {
      pointer.style.opacity = "0";
    };

    const render = () => {
      const current = pointerCurrentRef.current;
      const target = pointerTargetRef.current;

      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;

      pointer.style.transform = `translate3d(${current.x - 14}px, ${current.y - 14}px, 0)`;
      pointerFrameRef.current = window.requestAnimationFrame(render);
    };

    pointerFrameRef.current = window.requestAnimationFrame(render);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);

      if (pointerFrameRef.current) {
        window.cancelAnimationFrame(pointerFrameRef.current);
      }
    };
  }, []);

  const sections = [
    { label: "About", href: "#about" },
    { label: "Connect", href: "#contact" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Certifications", href: "#certifications" },
    { label: "Badges", href: "#badges" },
  ];

  const socialItems = [
    {
      label: "LinkedIn",
      href: personalInfo.socials.linkedin,
      icon: FaLinkedin,
    },
    { label: "GitHub", href: personalInfo.socials.github, icon: FaGithub },
    { label: "Mail", href: personalInfo.socials.email, icon: FaEnvelope },
  ];

  const codingItems = [
    {
      label: "LeetCode",
      href: personalInfo.socials.leetcode,
      icon: FaLaptopCode,
    },
    { label: "CodeChef", href: personalInfo.socials.codechef, icon: FaCode },
    {
      label: "Codeforces",
      href: personalInfo.socials.codeforces,
      icon: SiCodeforces,
    },
    {
      label: "HackerRank",
      href: personalInfo.socials.hackerrank,
      icon: FaTrophy,
    },
    { label: "Code360", href: personalInfo.socials.code360, icon: FaCode },
    {
      label: "GeeksforGeeks",
      href: personalInfo.socials.geeksforgeeks,
      icon: FaCode,
    },
  ];

  const skillIconMap = {
    Python: SiPython,
    SQL: SiMysql,
    Java: SiOpenjdk,
    JavaScript: SiJavascript,
    HTML5: SiHtml5,
    CSS3: SiHtml5,
    NumPy: SiNumpy,
    Pandas: SiPandas,
    Matplotlib: SiPython,
    Seaborn: SiPython,
    "Scikit-Learn": SiScikitlearn,
    TensorFlow: SiTensorflow,
    OpenCV: SiOpencv,
    Tableau: ShieldCheck,
    "Power BI": ShieldCheck,
    React: SiReact,
    "Tailwind CSS": SiTailwindcss,
    Vite: SiVite,
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    FastAPI: SiFastapi,
    PostgreSQL: SiPostgresql,
    MySQL: SiMysql,
    MongoDB: SiMongodb,
    Git: SiGit,
    GitHub: SiGit,
    Postman: SiPostman,
    "Jupyter Notebook": SiJupyter,
    "VS Code": SiPython,
    Azure: ShieldCheck,
    Vercel: SiVercel,
    "MongoDB Atlas": SiMongodb,
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen relative overflow-x-clip transition-colors duration-200">
        <audio
          ref={themeAudioRef}
          src="/audio/theme-click.wav"
          preload="auto"
        />
        <div
          ref={pointerRef}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden h-7 w-7 rounded-full border border-[color:var(--line)] bg-[color:var(--accent-soft)] opacity-0 transition-opacity duration-300 md:block"
        />
        <div className="pointer-events-none absolute -top-20 -left-20 h-[300px] w-[300px] rounded-full bg-stone-200/40 blur-2xl dark:bg-stone-800/35" />
        <div className="pointer-events-none absolute top-[28%] -right-16 h-[260px] w-[260px] rounded-full bg-emerald-100/30 blur-2xl dark:bg-emerald-400/10" />
        <div
          className={`pointer-events-none absolute inset-0 mesh-overlay ${isDark ? "opacity-25" : "opacity-60"}`}
        />

        <Navbar isDark={isDark} toggle={handleThemeToggle} />
        <div
          className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-[color:var(--accent)] origin-left pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
        <CommandPalette />
        <InteractiveTerminal />

        <main
          id="top"
          className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-28 pb-20 space-y-6"
        >
          {/* Hero */}
          <motion.div
            variants={shouldAnimate ? fade : undefined}
            initial={shouldAnimate ? "hidden" : false}
            animate={shouldAnimate ? "show" : undefined}
            className="glass-card paper-panel p-6 sm:p-8 md:p-10 relative overflow-hidden"
          >
            <div className="relative flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[color:var(--line)]">
              <span className="inline-flex items-center gap-2 mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
                <span className="h-2 w-2 rounded-full bg-[color:var(--accent)] animate-pulse" />
                Data Analyst Intern — Medkart Pharmacy
              </span>
              {liveIstClock && (
                <span className="mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[color:var(--dim)]">
                  Ahmedabad / Rajkot, India · {liveIstClock}
                </span>
              )}
            </div>

            <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="order-2 lg:order-1">
                <p className="mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[color:var(--accent-2)] mb-3 leading-relaxed">
                  Data Analyst · Data Scientist · Python &amp; Full-Stack Dev
                </p>

                <h1 className="font-sans font-bold tracking-tight text-5xl sm:text-6xl md:text-7xl leading-[0.95] max-w-3xl mb-5">
                  <span className="block text-[color:var(--txt)]">Vatsal</span>
                  <span className="block text-outline">Gajera</span>
                </h1>

                <p className="text-sm md:text-base max-w-2xl text-[color:var(--muted)] leading-relaxed">
                  I turn raw datasets into clear business decisions, build predictive ML models, and ship full-stack web platforms that scale.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Magnetic strength={0.2}>
                    <a
                      href="#projects"
                      className="mono text-xs px-5 py-2.5 rounded-full bg-[color:var(--txt)] text-[color:var(--bg-0)] hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 font-medium"
                    >
                      View work ↓
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <a
                      href={personalInfo.socials.email}
                      className="mono text-xs px-5 py-2.5 rounded-full border border-[color:var(--line-strong)] hover:border-[color:var(--accent)] hover:bg-[color:var(--accent-soft)] transition-colors block"
                    >
                      Get in touch
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <a
                      href={personalInfo.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono text-xs px-4 py-2.5 rounded-full border border-[color:var(--line)] hover:bg-[color:var(--accent-soft)] transition-colors block"
                    >
                      GitHub ↗
                    </a>
                  </Magnetic>
                </div>
              </div>

              <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[240px] sm:max-w-xs">
                  <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-orange-500/15 via-amber-500/10 to-transparent blur-2xl" />
                  <div className="relative rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--card-strong)] p-3 shadow-xl">
                    <div className="overflow-hidden rounded-[1.5rem] border border-[color:var(--line)] bg-zinc-900 aspect-[4/5]">
                      <img
                        src="/images/profile3.png"
                        alt="Profile picture of Vatsal Gajera"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold leading-tight">
                          Vatsal Gajera
                        </p>
                        <p className="mono text-[11px] text-[color:var(--muted)]">
                          Data Analyst Intern @ Medkart
                        </p>
                        <p className="mono text-[11px] text-[color:var(--muted)]">
                          MCA · DDU (CGPA 8.07)
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--emerald)] animate-pulse" />
                        <span className="mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="relative mt-8 pt-6 border-t border-[color:var(--line)] grid grid-cols-2 sm:grid-cols-5 gap-4">
              {[
                { val: "4", label: "Internships" },
                { val: "1450+", label: "DSA Problems Solved" },
                { val: "8.07", label: "MCA CGPA · DDU" },
                { val: "6", label: "Flagship Projects" },
                { val: "40+", label: "Verified Certs" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-[color:var(--txt)]">
                    {stat.val}
                  </p>
                  <p className="mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--muted)] mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 1. About & 2. Connect Grid */}
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
            <Section id="about" shouldAnimate={shouldAnimate}>
              <Label>01 — About</Label>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">
                Building software that scales,{" "}
                <span className="serif-accent">analyzing data that matters.</span>
              </h2>
              <div className="space-y-3">
                {personalInfo.bio.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm md:text-[15px] text-[color:var(--muted)] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
              {/* whoami.yaml card */}
              <div className="mt-5 rounded-2xl border border-[color:var(--line)] bg-[color:var(--card-strong)] p-4 mono text-xs">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[color:var(--line)] text-[10px] text-[color:var(--muted)]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                    <span className="ml-1">whoami.yaml</span>
                  </span>
                  <span className="text-[color:var(--emerald)]">✓ active</span>
                </div>
                <div className="space-y-1 text-[11px] leading-relaxed">
                  <p>
                    <span className="text-[color:var(--accent-2)]">role:</span>{" "}
                    <span className="text-[color:var(--txt)]">Data Analyst Intern @ Medkart Pharmacy</span>
                  </p>
                  <p>
                    <span className="text-[color:var(--accent-2)]">focus:</span>{" "}
                    <span className="text-[color:var(--txt)]">Data Analytics · ML · Full-Stack (Next.js / MERN)</span>
                  </p>
                  <p>
                    <span className="text-[color:var(--accent-2)]">education:</span>{" "}
                    <span className="text-[color:var(--txt)]">MCA @ Dharmsinh Desai University (2025–2027)</span>
                  </p>
                </div>
              </div>
              {/* Social links */}
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[color:var(--line)]">
                {socialItems.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[color:var(--line)] bg-[color:var(--card-strong)] px-2 py-2.5 hover:border-[color:var(--accent)] hover:bg-[color:var(--accent-soft)] transition-colors min-w-0"
                  >
                    <s.icon
                      size={13}
                      className="text-[color:var(--accent)] flex-shrink-0"
                    />
                    <span className="mono text-[11px] text-[color:var(--txt)] truncate">
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </Section>

            <Section id="contact" shouldAnimate={shouldAnimate}>
              <Label>Connect</Label>
              <div className="flex flex-col gap-2.5">
                {codingItems.map((s) => (
                  <Magnetic key={s.label} strength={0.15}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono text-xs px-3 py-2 rounded-xl border border-[color:var(--line)] hover:bg-[color:var(--accent-soft)] transition-colors inline-flex items-center gap-2 w-full"
                    >
                      <s.icon size={13} className="text-[color:var(--muted)]" />
                      {s.label}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </Section>
          </div>

          {/* 3. Experience */}
          <Section id="experience" shouldAnimate={shouldAnimate}>
            <Label>02 — Experience</Label>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-5">
              Four internships,{" "}
              <span className="serif-accent">one growing scope.</span>
            </h2>

            <div className="space-y-3">
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className="border border-[color:var(--line)] rounded-[24px] bg-[color:var(--card-strong)] overflow-hidden hover:border-[color:var(--line-strong)] transition-colors"
                >
                  <div
                    onClick={() => setOpenExp(openExp === i ? null : i)}
                    className="p-4 md:p-5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-base font-semibold hover:opacity-70 transition-opacity inline-flex items-center"
                          >
                            {exp.company === "Medkart Pharmacy" ? (
                              <MedkartMark />
                            ) : exp.company === "Zidio Development" ? (
                              <ZidioMark />
                            ) : exp.company === "Infotact Solutions" ? (
                              <InfotactMark />
                            ) : exp.company === "Creative Insight IT Academy" ? (
                              <CreativeMark />
                            ) : (
                              exp.company
                            )}
                          </a>
                          {exp.isCurrent && (
                            <span className="mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-[color:var(--emerald)] border border-emerald-500/30">
                              Present
                            </span>
                          )}
                        </div>

                        <p className="mono text-xs text-[color:var(--muted)] mt-1">
                          {exp.role}
                        </p>

                        <div className="mono text-xs text-[color:var(--muted)] flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5">
                          <span>{exp.location}</span>
                          <span className="sm:inline hidden opacity-50">·</span>
                          <span className="whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {exp.tech.slice(0, 5).map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                          {exp.offerLetter && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentPage(0);
                                setDocImgError(false);
                                setPreviewDoc({
                                  title: "Offer Letter",
                                  company: exp.company,
                                  role: exp.role,
                                  files: Array.isArray(exp.offerLetter)
                                    ? exp.offerLetter
                                    : [exp.offerLetter],
                                  type: "image",
                                });
                              }}
                              className="cert-btn"
                            >
                              <span className="cert-btn-dot" />
                              📄 Offer Letter
                            </button>
                          )}

                          {exp.trainingCertificate && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentPage(0);
                                setPreviewDoc({
                                  title: "Training Certificate",
                                  company: exp.company,
                                  role: exp.role,
                                  files: [exp.trainingCertificate],
                                  type: "image",
                                });
                              }}
                              className="cert-btn"
                            >
                              <span className="cert-btn-dot" />
                              🎓 Training
                            </button>
                          )}

                          {exp.internshipCertificate && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentPage(0);
                                setPreviewDoc({
                                  title: "Internship Certificate",
                                  company: exp.company,
                                  role: exp.role,
                                  files: [exp.internshipCertificate],
                                  type: "image",
                                });
                              }}
                              className="cert-btn"
                            >
                              <span className="cert-btn-dot" />
                              🏅 Internship
                            </button>
                          )}
                        </div>
                      </div>

                      <motion.div
                        animate={{ rotate: openExp === i ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-lg text-[color:var(--muted)] flex-shrink-0"
                      >
                        ▼
                      </motion.div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {openExp === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 border-t border-[color:var(--line)]">
                          <ul className="space-y-2 pt-4">
                            {exp.points.map((pt, j) => (
                              <li
                                key={j}
                                className="flex items-start gap-2.5 text-xs md:text-sm text-[color:var(--muted)] leading-relaxed"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] flex-shrink-0" />
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <AnimatePresence>
              {previewDoc && (
                <>
                  {/* Backdrop */}
                  <motion.div
                    className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setPreviewDoc(null)}
                  />

                  {/* Modal */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 16 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
                  >
                    <div
                      className="relative w-full max-w-2xl rounded-3xl border border-[color:var(--line)] bg-[color:var(--card-strong)] shadow-2xl overflow-hidden"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* ── Header ── */}
                      <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-[color:var(--line)]">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[color:var(--txt)] leading-snug">
                            {previewDoc.title}
                          </p>
                          {previewDoc.company && (
                            <p className="mono text-[11px] text-[color:var(--muted)] mt-0.5">
                              {previewDoc.company}
                              {previewDoc.role && (
                                <span className="opacity-60">
                                  {" "}
                                  &middot; {previewDoc.role}
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => setPreviewDoc(null)}
                          className="flex-shrink-0 w-8 h-8 rounded-full border border-[color:var(--line)] flex items-center justify-center text-[color:var(--muted)] hover:text-[color:var(--txt)] hover:bg-[color:var(--accent-soft)] hover:border-[color:var(--accent)] transition text-sm"
                        >
                          ✕
                        </button>
                      </div>

                      {/* ── Image area ── */}
                      <div className="p-4 sm:p-5">
                        {previewDoc.type === "pdf" ? (
                          <iframe
                            src={previewDoc.file}
                            title={previewDoc.title}
                            className="w-full h-[75vh] rounded-xl bg-white"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-3">
                            {/* White certificate frame */}
                            <div className="w-full rounded-2xl overflow-hidden border border-[color:var(--line)] bg-white shadow-inner">
                              {docImgError ? (
                                <div className="p-8 text-center text-zinc-700 mono text-xs space-y-2">
                                  <p className="font-semibold text-sm text-zinc-900">
                                    Document not uploaded yet
                                  </p>
                                  <p>
                                    Place the file at{" "}
                                    <code className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-900">
                                      public
                                      {
                                        (previewDoc.files || [
                                          previewDoc.file,
                                        ])[currentPage]
                                      }
                                    </code>{" "}
                                    and it will appear here automatically.
                                  </p>
                                </div>
                              ) : (
                                <img
                                  src={
                                    (previewDoc.files || [previewDoc.file])[
                                      currentPage
                                    ]
                                  }
                                  alt={previewDoc.title}
                                  onError={() => setDocImgError(true)}
                                  className="w-full object-contain max-h-[65vh]"
                                />
                              )}
                            </div>

                            {/* Pagination */}
                            {(previewDoc.files || []).length > 1 && (
                              <div className="flex items-center gap-3">
                                <button
                                  className="cert-btn"
                                  disabled={currentPage === 0}
                                  onClick={() =>
                                    setCurrentPage((p) => Math.max(0, p - 1))
                                  }
                                  style={{
                                    opacity: currentPage === 0 ? 0.4 : 1,
                                  }}
                                >
                                  ← Previous
                                </button>
                                <span className="mono text-[11px] text-[color:var(--muted)]">
                                  {currentPage + 1} / {previewDoc.files.length}
                                </span>
                                <button
                                  className="cert-btn"
                                  disabled={
                                    currentPage === previewDoc.files.length - 1
                                  }
                                  onClick={() =>
                                    setCurrentPage((p) =>
                                      Math.min(
                                        previewDoc.files.length - 1,
                                        p + 1,
                                      ),
                                    )
                                  }
                                  style={{
                                    opacity:
                                      currentPage ===
                                      previewDoc.files.length - 1
                                        ? 0.4
                                        : 1,
                                  }}
                                >
                                  Next →
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </Section>

          {/* 4. Projects */}
          <Section id="projects" shouldAnimate={shouldAnimate}>
            <Label>03 — Selected Work</Label>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-5">
              Systems &amp; models{" "}
              <span className="serif-accent">I&apos;ve shipped.</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {projects.map((proj, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="rounded-[24px] border border-[color:var(--line)] hover:border-[color:var(--accent)]/40 bg-[color:var(--card-strong)] p-5 flex flex-col transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="mono text-[10px] tracking-[0.18em] text-[color:var(--accent-2)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {proj.links.live && (
                      <span className="mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-[color:var(--emerald)] border border-emerald-500/25">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="mb-1">
                    <p className="text-base font-semibold">{proj.title}</p>
                    <p className="mono text-xs text-[color:var(--muted)]">
                      {proj.subtitle}
                    </p>
                  </div>
                  <p className="text-sm text-[color:var(--muted)] leading-relaxed mt-2 mb-3">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <div className="mb-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--accent-soft)]/50 px-3 py-2">
                      <p className="mono text-[10px] uppercase tracking-[0.15em] text-[color:var(--accent-2)] mb-0.5">
                        Impact
                      </p>
                      <p className="text-xs text-[color:var(--txt)] leading-snug">
                        {proj.impact}
                      </p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-auto">
                    {proj.links.frontend && (
                      <a
                        href={proj.links.frontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-xs text-[color:var(--muted)] hover:text-[color:var(--txt)] underline underline-offset-4"
                      >
                        Frontend
                      </a>
                    )}
                    {proj.links.backend && (
                      <a
                        href={proj.links.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-xs text-[color:var(--muted)] hover:text-[color:var(--txt)] underline underline-offset-4"
                      >
                        Backend
                      </a>
                    )}
                    {proj.links.source && (
                      <a
                        href={proj.links.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-xs text-[color:var(--muted)] hover:text-[color:var(--txt)] underline underline-offset-4"
                      >
                        Source
                      </a>
                    )}
                    {proj.links.live && (
                      <a
                        href={proj.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-xs text-[color:var(--muted)] hover:text-[color:var(--txt)] underline underline-offset-4"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* 5. Education & 6. Beyond Code Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            <Section id="education" shouldAnimate={shouldAnimate}>
              <Label>Education</Label>
              <div className="space-y-4">
                {education.map((ed, i) => {
                  const isSchool = ed.stream !== undefined;
                  return (
                    <div
                      key={i}
                      className="relative rounded-2xl border border-[color:var(--line)] bg-[color:var(--card-strong)] px-4 py-3 overflow-hidden"
                    >
                      {/* Accent stripe */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl"
                        style={{
                          background: isSchool
                            ? "linear-gradient(to bottom, #F59E0B, #FBBF24)"
                            : "linear-gradient(to bottom, var(--accent), #34d399)",
                        }}
                      />
                      <div className="pl-3">
                        {/* Degree badge */}
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="min-w-0">
                            <p className="text-sm font-semibold leading-tight">
                              {ed.institution}
                            </p>
                            <p className="mono text-xs text-[color:var(--muted)] mt-0.5">
                              {ed.degree}
                            </p>
                            {isSchool && (
                              <p className="mono text-[10px] text-[color:var(--muted)] opacity-70">
                                {ed.stream}
                              </p>
                            )}
                          </div>
                          <span className="flex-shrink-0 mono text-[10px] px-2 py-0.5 rounded-full border border-[color:var(--line)] text-[color:var(--muted)] whitespace-nowrap">
                            {ed.period}
                          </span>
                        </div>
                        {/* Score row */}
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="mono text-[11px] font-semibold text-[color:var(--txt)]">
                            {ed.score}
                          </span>
                          {ed.pr && (
                            <span className="mono text-[10px] text-[color:var(--muted)]">
                              · {ed.pr}
                            </span>
                          )}
                          {ed.highlight && (
                            <span
                              className="inline-flex items-center gap-1 mono text-[9px] px-2 py-0.5 rounded-full font-medium"
                              style={{
                                background: "rgba(245,158,11,0.12)",
                                color: "#F59E0B",
                                border: "1px solid rgba(245,158,11,0.3)",
                              }}
                            >
                              ★ {ed.highlight}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Section>
            <Section id="highlights" shouldAnimate={shouldAnimate}>
              <Label>Profile Highlights</Label>

              <div className="space-y-4">
                <div>
                  <p className="mono text-[11px] font-semibold uppercase tracking-wider text-[color:var(--muted)] mb-2">
                    Technical Interests
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {profileHighlights.interests.map((item) => (
                      <div
                        key={item}
                        className="mono text-xs px-3 py-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--card-strong)]/50 text-[color:var(--muted)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mono text-[11px] font-semibold uppercase tracking-wider text-[color:var(--muted)] mb-2">
                    Relevant Coursework
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {profileHighlights.coursework.map((item) => (
                      <div
                        key={item}
                        className="mono text-xs px-3 py-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--card-strong)]/50 text-[color:var(--muted)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mono text-[11px] font-semibold uppercase tracking-wider text-[color:var(--muted)] mb-2">
                    Current Focus
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {profileHighlights.focus.map((item) => (
                      <div
                        key={item}
                        className="mono text-xs px-3 py-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--card-strong)]/50 text-[color:var(--muted)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          </div>

          {/* 7. Skills */}
          <Section id="skills" shouldAnimate={shouldAnimate}>
            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
                Skills
              </p>
              <button
                onClick={() => setShowSkillModal(true)}
                className="cert-btn"
              >
                <span className="cert-btn-dot" />
                View All Skills
              </button>
            </div>

            {/* Default flat grid — all skills as pills */}
            <div className="flex flex-wrap gap-2">
              {skillCategories
                .flatMap(({ skills: catSkills }) => catSkills)
                .map((s) => {
                  const Icon = skillIconMap[s];
                  return (
                    <motion.span
                      key={s}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[color:var(--line)] bg-[color:var(--card-strong)] mono text-[11px] text-[color:var(--txt)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors cursor-default"
                    >
                      {Icon && <Icon size={12} className="flex-shrink-0" />}
                      {s}
                    </motion.span>
                  );
                })}
            </div>

            {/* Skill grouped modal */}
            <AnimatePresence>
              {showSkillModal && (
                <>
                  <motion.div
                    className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowSkillModal(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 16 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
                  >
                    <div
                      className="relative w-full max-w-3xl max-h-[85vh] rounded-3xl border border-[color:var(--line)] bg-[color:var(--card-strong)] shadow-2xl flex flex-col overflow-hidden"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Modal header */}
                      <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--line)] flex-shrink-0">
                        <div>
                          <p className="text-sm font-bold text-[color:var(--txt)]">
                            All Skills
                          </p>
                          <p className="mono text-[11px] text-[color:var(--muted)] mt-0.5">
                            {skillCategories.length} categories &middot;{" "}
                            {skillCategories.reduce(
                              (a, c) => a + c.skills.length,
                              0,
                            )}{" "}
                            skills
                          </p>
                        </div>
                        <button
                          onClick={() => setShowSkillModal(false)}
                          className="w-8 h-8 rounded-full border border-[color:var(--line)] flex items-center justify-center text-[color:var(--muted)] hover:text-[color:var(--txt)] hover:bg-[color:var(--accent-soft)] hover:border-[color:var(--accent)] transition text-sm flex-shrink-0"
                        >
                          &#x2715;
                        </button>
                      </div>

                      {/* Scrollable categories */}
                      <div className="overflow-y-auto p-5 space-y-6 skill-modal-scroll">
                        {(() => {
                          const catIconMap = {
                            code: Code2,
                            brain: Brain,
                            chart: BarChart2,
                            server: Server,
                            layout: Layout,
                            database: Database,
                            wrench: Wrench,
                            cloud: Cloud,
                          };
                          return skillCategories.map(
                            ({ category, icon, skills: catSkills }) => {
                              const CatIcon = catIconMap[icon] || Code2;
                              return (
                                <div key={category}>
                                  {/* Category header */}
                                  <div className="flex items-center gap-2 mb-2.5">
                                    <span className="w-5 h-5 rounded-md bg-[color:var(--accent-soft)] flex items-center justify-center flex-shrink-0">
                                      <CatIcon
                                        size={11}
                                        className="text-[color:var(--accent)]"
                                      />
                                    </span>
                                    <p className="mono text-[11px] font-semibold text-[color:var(--muted)]">
                                      {category}
                                    </p>
                                    <span className="mono text-[10px] text-[color:var(--muted)] opacity-50">
                                      &middot; {catSkills.length}
                                    </span>
                                  </div>
                                  {/* Skills grid */}
                                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                                    {catSkills.map((s) => {
                                      const Icon = skillIconMap[s];
                                      return (
                                        <motion.div
                                          key={s}
                                          whileHover={{ y: -2 }}
                                          className="flex items-center gap-2.5 rounded-xl border border-[color:var(--line)] bg-[color:var(--card-strong)] px-3 py-2.5 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors group"
                                        >
                                          <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                                            {Icon ? (
                                              <Icon
                                                size={13}
                                                className="text-[color:var(--accent)]"
                                              />
                                            ) : (
                                              <CatIcon
                                                size={11}
                                                className="text-[color:var(--accent)] opacity-60"
                                              />
                                            )}
                                          </span>
                                          <span className="mono text-[11px] text-[color:var(--txt)] group-hover:text-[color:var(--accent)] transition-colors leading-tight">
                                            {s}
                                          </span>
                                        </motion.div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            },
                          );
                        })()}
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </Section>

          {/* 8. Achievements */}
          <Section id="achievements" shouldAnimate={shouldAnimate}>
            <Label>Achievements</Label>

            {/* Stat counters */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              {achievements.stats.map((stat, i) => (
                <motion.a
                  key={i}
                  href={stat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="group relative rounded-2xl border border-[color:var(--line)] bg-[color:var(--card-strong)] p-4 overflow-hidden text-center cursor-pointer"
                  style={{
                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 8px 28px ${stat.color}28`;
                    e.currentTarget.style.borderColor = `${stat.color}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "";
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-[0.06] group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    style={{
                      background: `radial-gradient(circle at top left, ${stat.color}, transparent 70%)`,
                    }}
                  />

                  <div
                    className="text-2xl md:text-3xl font-bold leading-none mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>

                  <p className="mono text-[11px] font-semibold text-[color:var(--txt)] leading-tight">
                    {stat.label}
                  </p>

                  <p className="mono text-[10px] text-[color:var(--muted)] mt-0.5">
                    {stat.sub}
                  </p>

                  <ExternalLink
                    size={11}
                    className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-40 transition-opacity"
                    style={{ color: stat.color }}
                  />

                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl opacity-60"
                    style={{
                      background: `linear-gradient(to right, transparent, ${stat.color}, transparent)`,
                    }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Platform cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
              {achievements.platforms.map((pl, i) => (
                <motion.a
                  key={i}
                  href={pl.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="group relative rounded-2xl border border-[color:var(--line)] bg-[color:var(--card-strong)] p-3 flex flex-col items-center text-center gap-2 overflow-hidden"
                  style={{
                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 8px 28px ${pl.color}28`;
                    e.currentTarget.style.borderColor = `${pl.color}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "";
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    style={{
                      background: `radial-gradient(circle at center, ${pl.color}0e, transparent 70%)`,
                    }}
                  />
                  {/* Initials badge */}
                  <div
                    className="relative w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-[11px] tracking-tight flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${pl.color}ee, ${pl.color}88)`,
                    }}
                  >
                    {pl.initials}
                  </div>
                  <p className="mono text-[11px] font-semibold text-[color:var(--txt)] leading-none">
                    {pl.name}
                  </p>
                  {pl.rating && (
                    <p
                      className="text-base font-bold leading-none"
                      style={{ color: pl.color }}
                    >
                      {pl.rating}
                    </p>
                  )}
                  <span
                    className="mono text-[9px] px-1.5 py-0.5 rounded-full border font-medium leading-none"
                    style={{
                      borderColor: `${pl.color}55`,
                      color: pl.color,
                      background: `${pl.color}11`,
                    }}
                  >
                    {pl.badge}
                  </span>
                  <p className="mono text-[10px] text-[color:var(--muted)]">
                    {pl.solved}
                    {!pl.rating && ""}
                    {pl.rating ? " solved" : ""}
                  </p>
                  <ExternalLink
                    size={10}
                    className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-40 transition-opacity"
                    style={{ color: pl.color }}
                  />
                </motion.a>
              ))}
            </div>

            {/* GSSoC 2026 Open Source highlight */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.005 }}
                className="relative rounded-2xl border overflow-hidden h-full"
                style={{
                  borderColor: `${achievements.openSource.color}44`,
                  background: `linear-gradient(135deg, ${achievements.openSource.color}08 0%, transparent 50%)`,
                }}
              >
                {/* Glow orb */}
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ background: achievements.openSource.color }}
                />
                <div className="relative p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Icon badge */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-[13px] shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${achievements.openSource.color}, ${achievements.openSource.color}99)`,
                    }}
                  >
                    GS
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-[color:var(--txt)]">
                        {achievements.openSource.program}
                      </p>
                      <span
                        className="mono text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wide"
                        style={{
                          background: `${achievements.openSource.color}22`,
                          color: achievements.openSource.color,
                          border: `1px solid ${achievements.openSource.color}55`,
                        }}
                      >
                        {achievements.openSource.edition}
                      </span>
                      <span className="mono text-[9px] px-2 py-0.5 rounded-full font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                        Open Source
                      </span>
                    </div>
                    <p className="mono text-xs text-[color:var(--muted)] leading-relaxed mb-3">
                      {achievements.openSource.description}
                    </p>
                    {/* Badge pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {achievements.openSource.badges.map((b) => (
                        <span
                          key={b}
                          className="mono text-[9px] px-2 py-0.5 rounded-full border font-medium"
                          style={{
                            borderColor: `${achievements.openSource.color}44`,
                            color: achievements.openSource.color,
                            background: `${achievements.openSource.color}0d`,
                          }}
                        >
                          ★ {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
              {/* Odoo x KSV Hackathon 2026 */}
              <motion.div
                whileHover={{ scale: 1.005 }}
                className="relative rounded-2xl border overflow-hidden h-full"
                style={{
                  borderColor: `${achievements.hackathon.color}44`,
                  background: `linear-gradient(135deg, ${achievements.hackathon.color}08 0%, transparent 50%)`,
                }}
              >
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ background: achievements.hackathon.color }}
                />

                <div className="relative p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-[13px] shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${achievements.hackathon.color}, ${achievements.hackathon.color}99)`,
                    }}
                  >
                    OD
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-[color:var(--txt)]">
                        {achievements.hackathon.event}
                      </p>

                      <span
                        className="mono text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wide"
                        style={{
                          background: `${achievements.hackathon.color}22`,
                          color: achievements.hackathon.color,
                          border: `1px solid ${achievements.hackathon.color}55`,
                        }}
                      >
                        {achievements.hackathon.edition}
                      </span>

                      <span className="mono text-[9px] px-2 py-0.5 rounded-full font-medium bg-violet-500/10 text-violet-500 border border-violet-500/30">
                        Hackathon
                      </span>
                    </div>

                    <p className="mono text-xs text-[color:var(--muted)] leading-relaxed mb-3">
                      {achievements.hackathon.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {achievements.hackathon.highlights.map((item) => (
                        <span
                          key={item}
                          className="mono text-[9px] px-2 py-0.5 rounded-full border font-medium"
                          style={{
                            borderColor: `${achievements.hackathon.color}44`,
                            color: achievements.hackathon.color,
                            background: `${achievements.hackathon.color}0d`,
                          }}
                        >
                          ★ {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Academic Excellence — 100/100 Statistics */}
              <motion.div
                whileHover={{ scale: 1.005 }}
                className="relative rounded-2xl border overflow-hidden mb-4"
                style={{
                  borderColor: "#EAB30844",
                  background:
                    "linear-gradient(135deg, #EAB30808 0%, transparent 50%)",
                }}
              >
                {/* Glow orb */}
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ background: "#EAB308" }}
                />
                <div className="relative p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Icon badge */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                    style={{
                      background: "linear-gradient(135deg, #EAB308, #CA8A04)",
                    }}
                  >
                    𝛂
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-[color:var(--txt)]">
                        100/100 in Statistics
                      </p>
                      <span
                        className="mono text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wide"
                        style={{
                          background: "#EAB30822",
                          color: "#EAB308",
                          border: "1px solid #EAB30855",
                        }}
                      >
                        HSC 2022
                      </span>
                      <span className="mono text-[9px] px-2 py-0.5 rounded-full font-medium bg-yellow-500/10 text-yellow-500 border border-yellow-500/30">
                        Academic Excellence
                      </span>
                    </div>
                    <p className="mono text-xs text-[color:var(--muted)] leading-relaxed mb-3">
                      Achieved 100/100 in Statistics and secured 93.43% overall,
                      placing in the 99.91 percentile statewide in Class XII.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Perfect Score · 100/100",
                        "93.43% Overall",
                        "99.91 Percentile",
                        "Commerce Stream",
                        "L.G. Dholakiya School",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="mono text-[9px] px-2 py-0.5 rounded-full border font-medium"
                          style={{
                            borderColor: "#EAB30844",
                            color: "#EAB308",
                            background: "#EAB3080d",
                          }}
                        >
                          ★ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Academic Excellence — 96/100 Science in 10th */}
              <motion.div
                whileHover={{ scale: 1.005 }}
                className="relative rounded-2xl border overflow-hidden mb-4"
                style={{
                  borderColor: "#06B6D444",
                  background:
                    "linear-gradient(135deg, #06B6D408 0%, transparent 50%)",
                }}
              >
                {/* Glow orb */}
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-20 pointer-events-none"
                  style={{ background: "#06B6D4" }}
                />
                <div className="relative p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Icon badge */}
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                    style={{
                      background: "linear-gradient(135deg, #06B6D4, #0891B2)",
                    }}
                  >
                    ⌬
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-[color:var(--txt)]">
                        96/100 in Science
                      </p>
                      <span
                        className="mono text-[9px] px-2 py-0.5 rounded-full font-bold tracking-wide"
                        style={{
                          background: "#06B6D422",
                          color: "#06B6D4",
                          border: "1px solid #06B6D455",
                        }}
                      >
                        SSC 2020
                      </span>
                      <span className="mono text-[9px] px-2 py-0.5 rounded-full font-medium bg-cyan-500/10 text-cyan-500 border border-cyan-500/30">
                        Academic Excellence
                      </span>
                    </div>
                    <p className="mono text-xs text-[color:var(--muted)] leading-relaxed mb-3">
                      Achieved 96/100 in Science and secured 88.00% overall with
                      a 99.03 percentile in Class X.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "96/100 in Science",
                        "88.00% Overall",
                        "99.03 Percentile",
                        "General Stream",
                        "L.G. Dholakiya School",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="mono text-[9px] px-2 py-0.5 rounded-full border font-medium"
                          style={{
                            borderColor: "#06B6D444",
                            color: "#06B6D4",
                            background: "#06B6D40d",
                          }}
                        >
                          ★ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Section>

          {/* 9. Certifications */}
          <Section id="certifications" shouldAnimate={shouldAnimate}>
            <div className="flex justify-between items-center mb-4">
              <Label>Certifications</Label>

              <span className="mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent)] border border-[color:var(--accent)]/20">
                {certifications.length} Total
              </span>
            </div>
            {(() => {
              const grouped = certifications.reduce((acc, cert) => {
                if (!acc[cert.authority]) acc[cert.authority] = [];
                acc[cert.authority].push(cert);
                return acc;
              }, {});
              const authorityColors = {
                IBM: "#0062FF",
                NASA: "#0B3C91",
                LinkedIn: "#0A66C2",
                HackerRank: "#00EA64",
                "Scaler Topics": "#EC0775",
                Code360: "#F5761A",
                Coursera: "#0056D2",
                Udemy: "#A435F0",
                Infosys: "#007CC3",
                Microsoft: "#F25022",
                CISCO: "#47A00C",
                "Workshops & Others": "#10B981",
              };
              return (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {Object.entries(grouped).map(([authority, certs]) => (
                      <div
                        key={authority}
                        onClick={() => setSelectedAuthority(authority)}
                        className="group relative h-44 rounded-2xl border border-[color:var(--line)] bg-[color:var(--card-strong)] cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-center text-center p-4 overflow-hidden"
                        style={{
                          borderColor: `${authorityColors[authority]}22`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = `0 10px 30px ${authorityColors[authority]}30`;
                          e.currentTarget.style.borderColor = `${authorityColors[authority]}66`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = "none";
                          e.currentTarget.style.borderColor = `${authorityColors[authority]}22`;
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            background: `radial-gradient(circle at center, ${authorityColors[authority]}22 0%, transparent 75%)`,
                          }}
                        />
                        <span
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-3"
                          style={{
                            background: authorityColors[authority] || "#6B7280",
                          }}
                        >
                          {authority.charAt(0)}
                        </span>

                        <p className="text-sm font-semibold text-[color:var(--txt)]">
                          {authority}
                        </p>

                        <p className="mono text-xs text-[color:var(--muted)] mt-1">
                          {certs.length} Certificates
                        </p>
                      </div>
                    ))}
                  </div>

                  <AnimatePresence>
                    {selectedAuthority && (
                      <>
                        {/* Blur Background */}
                        <motion.div
                          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onClick={() => setSelectedAuthority(null)}
                        />

                        {/* Modal */}
                        <motion.div
                          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                        >
                          <div className="w-full max-w-4xl rounded-3xl border border-[color:var(--line)] bg-[color:var(--card)] p-6 shadow-2xl">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="text-lg font-bold">
                                {selectedAuthority}
                              </h3>

                              <button
                                onClick={() => setSelectedAuthority(null)}
                                className="text-xl"
                              >
                                ✕
                              </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
                              {grouped[selectedAuthority]?.map((cert, i) => (
                                <div
                                  key={i}
                                  onClick={() => setPreviewCert(cert)}
                                  className="cursor-pointer rounded-xl border border-[color:var(--line)] p-3 hover:border-[color:var(--accent)] transition-all"
                                >
                                  <div className="flex gap-3 items-start">
                                    <Award
                                      size={18}
                                      className="flex-shrink-0 mt-1"
                                      style={{
                                        color:
                                          authorityColors[selectedAuthority] ||
                                          "#6B7280",
                                      }}
                                    />

                                    <div>
                                      <p className="text-sm font-medium">
                                        {cert.name}
                                      </p>

                                      <p className="mono text-xs text-[color:var(--muted)] mt-1">
                                        {cert.year}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </>
              );
            })()}
          </Section>

          {/* 9. Badges */}
          <Section id="badges" shouldAnimate={shouldAnimate}>
            <div className="flex items-center justify-between mb-4">
              <Label>Badges</Label>

              <div className="flex items-center gap-3">
                <span className="mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent)] border border-[color:var(--accent)]/20">
                  {badges.length} Total
                </span>

                <a
                  href={personalInfo.socials.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 mono text-[11px] text-[color:var(--muted)] hover:text-[color:var(--accent)] transition-colors group"
                >
                  View all on Credly
                  <ExternalLink
                    size={11}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>

            {(() => {
              const grouped = badges.reduce((acc, b) => {
                if (!acc[b.issuer]) acc[b.issuer] = [];
                acc[b.issuer].push(b);
                return acc;
              }, {});

              return (
                <>
                  {/* 4-col card grid — same style as certifications */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {Object.entries(grouped).map(([issuer, issuerBadges]) => {
                      const color = issuerBadges[0].color || "#6B7280";
                      return (
                        <div
                          key={issuer}
                          onClick={() => setOpenBadgeIssuer(issuer)}
                          className="group relative h-44 rounded-2xl border bg-[color:var(--card-strong)] cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-center text-center p-4 overflow-hidden"
                          style={{ borderColor: `${color}22` }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = `0 10px 30px ${color}30`;
                            e.currentTarget.style.borderColor = `${color}66`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = "none";
                            e.currentTarget.style.borderColor = `${color}22`;
                          }}
                        >
                          {/* Hover radial glow */}
                          <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{
                              background: `radial-gradient(circle at center, ${color}22 0%, transparent 75%)`,
                            }}
                          />

                          {/* Avatar */}
                          <span
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-3 relative z-10"
                            style={{ background: color }}
                          >
                            {issuer.charAt(0)}
                          </span>

                          {/* Name */}
                          <p className="text-sm font-semibold text-[color:var(--txt)] relative z-10 leading-tight px-1">
                            {issuer}
                          </p>

                          {/* Count */}
                          <p className="mono text-xs text-[color:var(--muted)] mt-1 relative z-10">
                            {issuerBadges.length} Badge
                            {issuerBadges.length > 1 ? "s" : ""}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Badge Modal — same pattern as certifications */}
                  <AnimatePresence>
                    {openBadgeIssuer && (
                      <>
                        {/* Backdrop */}
                        <motion.div
                          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onClick={() => setOpenBadgeIssuer(null)}
                        />

                        {/* Modal */}
                        <motion.div
                          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className="w-full max-w-3xl rounded-3xl border border-[color:var(--line)] bg-[color:var(--card)] p-6 sm:p-8 shadow-2xl max-h-[85vh] flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {/* Modal header */}
                            <div className="flex items-center justify-between mb-5 flex-shrink-0">
                              <div className="flex items-center gap-3">
                                <span
                                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                                  style={{
                                    background:
                                      grouped[openBadgeIssuer]?.[0]?.color ||
                                      "#6B7280",
                                  }}
                                >
                                  {openBadgeIssuer.charAt(0)}
                                </span>
                                <div>
                                  <h3 className="text-base font-bold text-[color:var(--txt)]">
                                    {openBadgeIssuer}
                                  </h3>
                                  <p className="mono text-[11px] text-[color:var(--muted)]">
                                    {grouped[openBadgeIssuer]?.length} Badge
                                    {grouped[openBadgeIssuer]?.length > 1
                                      ? "s"
                                      : ""}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => setOpenBadgeIssuer(null)}
                                className="w-8 h-8 rounded-full border border-[color:var(--line)] flex items-center justify-center text-[color:var(--muted)] hover:text-[color:var(--txt)] hover:bg-[color:var(--accent-soft)] hover:border-[color:var(--accent)] transition text-sm"
                              >
                                ✕
                              </button>
                            </div>

                            {/* Badge grid */}
                            <div className="overflow-y-auto no-scrollbar p-2 -m-2">
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {grouped[openBadgeIssuer]?.map((badge, i) => (
                                  <div
                                    key={i}
                                    className="rounded-2xl border overflow-hidden flex flex-col cursor-default transition-all duration-300"
                                    style={{ borderColor: `${badge.color}22` }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.boxShadow = `0 0 0 2px ${badge.color}55, 0 8px 24px ${badge.color}30`;
                                      e.currentTarget.style.borderColor = `${badge.color}66`;
                                      e.currentTarget.style.background = `linear-gradient(160deg, ${badge.color}14 0%, var(--card-strong) 60%)`;
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.boxShadow = "none";
                                      e.currentTarget.style.borderColor = `${badge.color}22`;
                                      e.currentTarget.style.background = "";
                                    }}
                                  >
                                    {/* Badge image */}
                                    <div
                                      className="flex items-center justify-center p-8 pb-6"
                                      style={{
                                        background: `radial-gradient(circle at center, ${badge.color}18, ${badge.color}04 70%)`,
                                      }}
                                    >
                                      <img
                                        src={badge.image}
                                        alt={badge.name}
                                        className="w-20 h-20 object-contain"
                                      />
                                    </div>
                                    {/* Badge name */}
                                    <div
                                      className="px-4 pb-4 pt-3 border-t flex-1 flex items-center justify-center"
                                      style={{
                                        borderColor: `${badge.color}25`,
                                      }}
                                    >
                                      <p className="text-[11px] font-semibold leading-snug line-clamp-2 text-center text-[color:var(--txt)]">
                                        {badge.name}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </>
              );
            })()}
          </Section>

          {/* Certificate Preview Modal */}
          {previewCert && (
            <div
              className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setPreviewCert(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-[color:var(--card-strong)] rounded-2xl border border-[color:var(--line)] shadow-2xl max-w-3xl w-full overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-[color:var(--line)]">
                  <div>
                    <p className="text-sm font-semibold text-[color:var(--txt)]">
                      {previewCert.name}
                    </p>
                    <p className="mono text-[10px] text-[color:var(--muted)]">
                      {previewCert.authority} · {previewCert.year}
                    </p>
                  </div>
                  <button
                    onClick={() => setPreviewCert(null)}
                    className="w-8 h-8 rounded-full border border-[color:var(--line)] flex items-center justify-center text-[color:var(--muted)] hover:text-[color:var(--txt)] hover:bg-[color:var(--accent-soft)] transition"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-4">
                  <img
                    src={previewCert.image}
                    alt={previewCert.name}
                    className="w-full rounded-xl object-contain max-h-[65vh]"
                  />
                </div>
              </motion.div>
            </div>
          )}

          <TechMarquee />

          {/* Footer */}
          <footer className="pt-4 pb-4">
            <p className="mono text-xs text-[color:var(--muted)]">
              © {new Date().getFullYear()} Vatsal Gajera
            </p>
          </footer>
        </main>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-5 right-5 z-50 select-none"
        >
          <button
            type="button"
            className="pixel-cat-root"
            onClick={handleCatTap}
            onMouseEnter={() => {
              if (catState === "clicked") return;
              setCatState("hover-1"); // image_3
              setTimeout(() => {
                setCatState((prev) => (prev === "hover-1" ? "hover-2" : prev)); // image_2
              }, 150);
            }}
            onMouseLeave={() => {
              if (catState !== "clicked") {
                setCatState("idle");
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleCatTap();
              }
            }}
            aria-label="Interactive cat"
          >
            {catState === "idle" && (
              <div className="pixel-cat-zz">
                <span className="pixel-cat-z1">z</span>
                <span className="pixel-cat-z2">z</span>
                <span className="pixel-cat-z3">z</span>
              </div>
            )}
            <div className="pixel-cat-img-wrap">
              <img
                src="/images/image_1.png"
                alt=""
                style={{ opacity: catState === "idle" ? 1 : 0 }}
              />
              <img
                src="/images/image_3.png"
                alt=""
                style={{ opacity: catState === "hover-1" ? 1 : 0 }}
              />
              <img
                src="/images/image_2.png"
                alt=""
                style={{ opacity: catState === "hover-2" ? 1 : 0 }}
              />
              <img
                src="/images/image_4.png"
                alt=""
                style={{ opacity: catState === "clicked" ? 1 : 0 }}
              />
            </div>
          </button>
        </motion.div>
      </div>
      <Analytics />
    </div>
  );
}
