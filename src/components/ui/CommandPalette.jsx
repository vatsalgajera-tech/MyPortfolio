import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Briefcase,
  Code,
  Mail,
  ArrowRight,
  Monitor,
  Terminal,
  Award,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const commands = [
  { id: "about", label: "About", icon: User, href: "#about" },
  { id: "experience", label: "Experience", icon: Briefcase, href: "#experience" },
  { id: "work", label: "Projects", icon: Code, href: "#work" },
  { id: "stack", label: "Technical Skills", icon: Monitor, href: "#stack" },
  { id: "credentials", label: "Credentials", icon: Award, href: "#credentials" },
  { id: "terminal", label: "CLI Terminal", icon: Terminal, href: "#terminal" },
  { id: "contact", label: "Contact", icon: Mail, href: "#contact" },
  {
    id: "github",
    label: "GitHub Profile",
    icon: FaGithub,
    href: "https://github.com/vatsalgajera-tech",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn Profile",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/vatsalgajera/",
    external: true,
  },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const onSelect = (cmd) => {
    if (cmd.external) {
      window.open(cmd.href, "_blank", "noopener,noreferrer");
    } else {
      window.location.hash = cmd.href;
    }
    close();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown" && filteredCommands.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp" && filteredCommands.length > 0) {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
      );
    } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
      e.preventDefault();
      onSelect(filteredCommands[selectedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm"
          />
          <div
            onClick={close}
            className="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[12vh] sm:px-4 sm:pt-[15vh]"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
            >
              <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                <Search size={16} className="shrink-0 text-ember-2" />
                <input
                  id="command-palette-input"
                  name="command-palette-input"
                  aria-label="Command palette search"
                  autoFocus
                  placeholder="Type a section or link..."
                  className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  ESC
                </kbd>
              </div>

              <div className="max-h-[300px] overflow-y-auto p-2">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, idx) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => onSelect(cmd)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 transition-colors ${
                        selectedIndex === idx
                          ? "bg-ember/15 text-fg"
                          : "text-muted hover:bg-ember/10 hover:text-fg"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <cmd.icon
                          size={15}
                          className={
                            selectedIndex === idx ? "text-ember-2" : "text-muted"
                          }
                        />
                        <span className="text-sm font-medium">{cmd.label}</span>
                      </div>
                      {selectedIndex === idx && (
                        <ArrowRight size={14} className="text-ember-2" />
                      )}
                    </button>
                  ))
                ) : (
                  <p className="py-6 text-center font-mono text-xs text-muted">
                    No matching commands
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
