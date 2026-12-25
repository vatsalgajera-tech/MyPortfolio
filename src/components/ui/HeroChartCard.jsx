import { useState } from "react";
import { motion } from "framer-motion";

const bars = [
  32, 54, 40, 78, 62, 90, 48, 84, 70, 96, 58, 86, 44, 74, 92, 52, 68, 38,
];

export default function HeroChartCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.25s ease-out",
      }}
      className="relative w-full max-w-[360px] p-4"
      aria-hidden="true"
    >
      {/* Soft cyan ambient glow behind bars */}
      <div className="pointer-events-none absolute inset-x-8 top-6 h-32 rounded-full bg-ember/15 blur-3xl" />

      {/* Rising & falling cyan bars that fade away smoothly at the bottom */}
      <div
        className="relative flex h-44 items-end gap-2"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 45%, rgba(0,0,0,0.55) 75%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 45%, rgba(0,0,0,0.55) 75%, transparent 100%)",
        }}
      >
        {bars.map((h, i) => {
          const low = Math.max(18, Math.round(h * 0.42));
          const high = Math.min(100, Math.round(h * 1.12));
          return (
            <motion.span
              key={i}
              className="w-full rounded-t-full bg-gradient-to-t from-[#06b6d4]/15 via-[#06b6d4]/80 to-[#67e8f9]"
              initial={{ height: `${h}%` }}
              animate={{
                height: [`${h}%`, `${high}%`, `${low}%`, `${h}%`],
              }}
              transition={{
                duration: 2.6 + (i % 5) * 0.38,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.11,
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
