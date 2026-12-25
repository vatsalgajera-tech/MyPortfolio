import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Terminal, Menu, X } from "lucide-react";

const navSections = [
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "work", label: "Work", href: "#work" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar({ isDark, toggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("about");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        setIstTime(
          now.toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
        );
      } catch {
        setIstTime("--:--");
      }
    };
    updateTime();
    const id = setInterval(updateTime, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 220;
      for (let i = navSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(navSections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(navSections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openTerminal = () =>
    window.dispatchEvent(new CustomEvent("open-terminal"));

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      <div className="container-x flex h-[72px] items-center justify-between">
        {/* Left: Monogram + Name + Live IST */}
        <a
          href="#top"
          aria-label="Back to top"
          className="group flex items-center gap-3"
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-full border border-line-strong bg-surface font-mono text-xs tracking-[0.1em] text-fg transition-colors duration-500 group-hover:border-ember group-hover:text-ember">
            VG
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-ember animate-pulse-dot" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium text-fg">Vatsal Gajera</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              <span>{istTime || "--:--"}</span> · IST
            </span>
          </span>
        </a>

        {/* Center: Floating Pill Nav */}
        <nav
          aria-label="Primary"
          className={`hidden items-center rounded-full border p-1 transition-all duration-500 md:flex ${
            scrolled
              ? "border-line bg-surface/85 backdrop-blur-md shadow-lg"
              : "border-transparent bg-transparent"
          }`}
        >
          {navSections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={section.href}
                className={`relative rounded-full px-3.5 py-2 text-[13px] tracking-[-0.01em] transition-colors duration-300 ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-fg/[0.07]" />
                )}
                <span className="relative z-10">{section.label}</span>
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-0.5 -translate-x-1/2 rounded-full bg-ember" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CLI + Theme + CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            onClick={openTerminal}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-ember/50 hover:text-fg sm:inline-flex"
            title="Open Terminal"
          >
            <Terminal size={12} />
            CLI
          </button>

          <button
            onClick={toggle}
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg/40 hover:text-fg"
            aria-label="Toggle theme"
            data-theme-toggle="true"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <a
            href="/Vatsal_Gajera_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hidden items-center gap-1 px-2 text-[13px] text-muted transition-colors hover:text-fg md:inline-flex"
          >
            Resume ↗
          </a>

          <a
            href="#contact"
            className="hidden rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-ember hover:text-white md:inline-flex"
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-fg md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="container-x md:hidden"
          >
            <div className="mt-2 rounded-2xl border border-line bg-surface/95 p-4 backdrop-blur-md shadow-2xl">
              <div className="grid grid-cols-2 gap-2">
                {navSections.map((section) => (
                  <a
                    key={section.id}
                    href={section.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-line px-3 py-2.5 text-center font-mono text-xs text-muted transition-colors hover:border-ember/50 hover:text-fg"
                  >
                    {section.label}
                  </a>
                ))}
              </div>
              <button
                onClick={() => {
                  openTerminal();
                  setMenuOpen(false);
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-bg/60 py-2.5 font-mono text-xs text-muted hover:text-fg"
              >
                <Terminal size={13} />
                Open Terminal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
