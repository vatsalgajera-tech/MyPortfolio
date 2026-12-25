const techItems = [
  "Python",
  "SQL",
  "Data Science",
  "Machine Learning",
  "Deep Learning",
  "Scikit-Learn",
  "TensorFlow",
  "Keras",
  "OpenCV",
  "Pandas",
  "NumPy",
  "Next.js",
  "React.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "PostgreSQL",
  "MySQL",
  "Java",
  "JavaScript",
];

export default function TechMarquee() {
  const rowOne = [...techItems, ...techItems];
  const rowTwo = [...[...techItems].reverse(), ...[...techItems].reverse()];

  return (
    <section
      aria-label="Technologies"
      className="section-line relative py-10 md:py-14"
    >
      {/* Row 1: Solid */}
      <div
        className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex shrink-0 items-center gap-10 pr-10 will-change-transform group-hover:[animation-play-state:paused] animate-marquee">
          {rowOne.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap text-4xl font-medium tracking-[-0.03em] text-fg md:text-6xl"
            >
              {item}
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#8b5cf6]" />
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Outlined Reverse */}
      <div
        className="group relative mt-4 flex w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex shrink-0 items-center gap-10 pr-10 will-change-transform group-hover:[animation-play-state:paused] animate-marquee-reverse">
          {rowTwo.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap outline-text text-4xl font-medium tracking-[-0.03em] md:text-6xl"
            >
              {item}
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#8b5cf6]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
