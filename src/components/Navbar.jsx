import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X } from "lucide-react";

const navSections = [
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "work", label: "Work", href: "#work" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const openTerminal = () =>
    window.dispatchEvent(new CustomEvent("open-terminal"));

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      {/* Feathered backdrop blur + gradient fade — smooth transition like Hero bars */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 backdrop-blur-md transition-opacity duration-300 ${
          scrolled
            ? "bg-gradient-to-b from-black via-black/75 to-transparent opacity-100"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent opacity-85"
        }`}
        style={{
          maskImage:
            "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.2) 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 30%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.2) 82%, transparent 100%)",
        }}
      />
      <div className="container-x relative flex h-[72px] items-center justify-between gap-4">
        {/* Left: Monogram + Name + Live IST */}
        <a
          href="#top"
          aria-label="Back to top"
          className="group flex shrink-0 items-center gap-3"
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
          className="hidden items-center rounded-full border border-line bg-surface/90 p-1 md:flex"
        >
          {navSections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={section.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] tracking-[-0.01em] transition-colors duration-300 ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-fg/[0.08]" />
                )}
                <span className="relative z-10">{section.label}</span>
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-0.5 -translate-x-1/2 rounded-full bg-ember" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CLI + Resume + CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            onClick={openTerminal}
            className="hidden items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-ember/50 hover:text-fg sm:inline-flex"
            title="Open Terminal"
          >
            <Terminal size={12} />
            CLI
          </button>

          <a
            href="/Vatsal_Gajera_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hidden items-center gap-1 text-[13px] text-muted transition-colors hover:text-fg md:inline-flex"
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
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong bg-surface text-fg md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-black/75 px-6 pb-8 pt-4 backdrop-blur-2xl md:hidden"
          >
            {/* Top row: VG monogram + Close button */}
            <div className="flex items-center justify-between">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label="Back to top"
                className="relative grid h-9 w-9 place-items-center rounded-full border border-line-strong bg-surface font-mono text-xs tracking-[0.1em] text-fg"
              >
                VG
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-ember animate-pulse-dot" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-ember/60 hover:text-ember"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            {/* Bottom-anchored numbered links + footer row */}
            <div className="mt-auto">
              <nav aria-label="Mobile navigation" className="divide-y divide-line border-b border-line">
                {navSections.map((section, idx) => (
                  <motion.a
                    key={section.id}
                    href={section.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.04 * idx,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-baseline justify-between py-3.5 transition-colors"
                  >
                    <span className="text-3xl font-medium tracking-[-0.03em] text-fg transition-colors group-hover:text-ember-2">
                      {section.label}
                    </span>
                    <span className="font-mono text-xs text-muted transition-colors group-hover:text-ember">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.24 }}
                className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
              >
                <a
                  href="/Vatsal_Gajera_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="transition-colors hover:text-fg"
                >
                  Resume ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/vatsalgajera/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="transition-colors hover:text-fg"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://github.com/vatsalgajera-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="transition-colors hover:text-fg"
                >
                  GitHub ↗
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openTerminal();
                  }}
                  className="transition-colors hover:text-ember-2"
                >
                  CLI &gt;_
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
