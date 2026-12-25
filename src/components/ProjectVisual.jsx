import { motion } from "framer-motion";

export default function ProjectVisual({ title }) {
  if (title === "PolicyKart") {
    return (
      <svg
        viewBox="0 0 480 300"
        className="h-full w-full"
        role="img"
        aria-label="PolicyKart architecture diagram"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <rect
          x="140"
          y="18"
          width="330"
          height="264"
          rx="12"
          fill="rgba(255,255,255,0.025)"
          stroke="rgba(255,255,255,0.12)"
          strokeDasharray="3 4"
        />
        <text
          x="154"
          y="34"
          fontSize="8.5"
          fill="#9b9ba4"
          letterSpacing="0.12em"
        >
          NEXT.JS · POSTGRESQL · RBAC
        </text>
        <path
          d="M110,150 C130,150 130,74 156,74"
          fill="none"
          stroke="rgba(255,106,26,0.75)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="animate-dash"
        />
        <path
          d="M110,150 C130,150 130,150 156,150"
          fill="none"
          stroke="rgba(255,106,26,0.75)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="animate-dash"
        />
        <path
          d="M110,150 C130,150 130,226 156,226"
          fill="none"
          stroke="rgba(255,106,26,0.75)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="animate-dash"
        />
        <path
          d="M258,74 C290,74 290,150 326,150"
          fill="none"
          stroke="rgba(244,244,245,0.22)"
          strokeWidth="1.1"
        />
        <path
          d="M258,150 L326,150"
          fill="none"
          stroke="rgba(244,244,245,0.22)"
          strokeWidth="1.1"
        />
        <path
          d="M258,226 C290,226 290,150 326,150"
          fill="none"
          stroke="rgba(244,244,245,0.22)"
          strokeWidth="1.1"
        />
        <rect
          x="14"
          y="130"
          width="96"
          height="40"
          rx="9"
          fill="rgba(255,106,26,0.14)"
          stroke="rgba(255,138,70,0.85)"
        />
        <text
          x="62"
          y="148"
          textAnchor="middle"
          fontSize="10"
          fontWeight="500"
          fill="#ffb86b"
        >
          JWT Auth
        </text>
        <text x="62" y="160" textAnchor="middle" fontSize="7.5" fill="#9b9ba4">
          3 role portals
        </text>
        {[
          { y: 54, t: "Admin Portal", s: "doc verification" },
          { y: 130, t: "Agent Portal", s: "policy & commissions" },
          { y: 206, t: "Customer", s: "eligibility & claims" },
        ].map((n) => (
          <g key={n.t}>
            <rect
              x="156"
              y={n.y}
              width="102"
              height="40"
              rx="9"
              fill="rgba(18,18,22,0.96)"
              stroke="rgba(244,244,245,0.16)"
            />
            <text
              x="207"
              y={n.y + 18}
              textAnchor="middle"
              fontSize="10"
              fontWeight="500"
              fill="#f4f4f5"
            >
              {n.t}
            </text>
            <text
              x="207"
              y={n.y + 30}
              textAnchor="middle"
              fontSize="7.5"
              fill="#9b9ba4"
            >
              {n.s}
            </text>
          </g>
        ))}
        <rect
          x="326"
          y="124"
          width="124"
          height="52"
          rx="10"
          fill="rgba(18,18,22,0.96)"
          stroke="rgba(255,138,70,0.65)"
        />
        <text
          x="388"
          y="146"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="500"
          fill="#f4f4f5"
        >
          PostgreSQL
        </text>
        <text x="388" y="160" textAnchor="middle" fontSize="7.5" fill="#9b9ba4">
          Policies · Claims · Docs
        </text>
      </svg>
    );
  }

  if (title === "Sales Analysis Dashboard") {
    const bars = [
      28, 18, 24, 78, 36, 40, 22, 34, 84, 54, 26, 20,
      52, 26, 68, 16, 42, 58, 20, 70, 22, 76, 48, 56,
    ];
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-line bg-surface/90 text-[11px] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-fg/20" />
          <span className="h-2 w-2 rounded-full bg-fg/20" />
          <span className="h-2 w-2 rounded-full bg-fg/20" />
          <span className="ml-2 flex-1 rounded-md bg-fg/[0.05] px-2 py-0.5 font-mono text-[10px] text-muted">
            AdventureWorks DW 2019 · Power BI + T-SQL
          </span>
        </div>
        <div className="grid flex-1 grid-cols-5 gap-3 p-3">
          <div className="col-span-3 flex flex-col gap-3">
            <div className="rounded-lg border border-line p-3">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                Star Schema · FactInternetSales
              </div>
              <p className="mt-1 text-[12px] text-fg">
                58K+ internet sales records modeled with DAX measures
              </p>
            </div>
            <div className="flex flex-1 items-end gap-[3px] rounded-lg border border-line p-3">
              {bars.map((h, i) => {
                const minH = Math.max(12, Math.round(h * 0.45));
                const maxH = Math.min(92, Math.round(h * 1.15));
                return (
                  <motion.span
                    key={i}
                    className="w-full rounded-sm bg-[#ff6a1a]/85"
                    initial={{ height: `${h}%` }}
                    animate={{
                      height: [`${h}%`, `${maxH}%`, `${minH}%`, `${h}%`],
                    }}
                    transition={{
                      duration: 2.2 + (i % 5) * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: (i % 7) * 0.14,
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className="col-span-2 flex flex-col gap-3">
            <div className="rounded-lg border border-ember/40 bg-ember/10 p-3">
              <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ember-2">
                Records
              </div>
              <div className="mt-1 text-3xl font-medium tracking-tight text-fg">
                58K<span className="text-ember-2">+</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-3 rounded-lg border border-line p-3 font-mono text-[10px]">
              <div className="flex items-center justify-between text-muted">
                <span>Model</span>
                <span className="text-fg">Star Schema</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Metrics</span>
                <span className="text-fg">DAX KPIs</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Source</span>
                <span className="text-ember-2">T-SQL + .pbix</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Generic clean architecture diagram for remaining projects
  const configs = {
    "VendorBridge AI": {
      tag: "MERN · AI SCORING · PROCUREMENT ERP",
      left: { t: "RFQ Request", s: "buyer workflow" },
      mid: { t: "AI Scoring", s: "vendor ranking" },
      right: [
        { t: "Quotations", s: "auto comparison" },
        { t: "Approvals", s: "PO generation" },
        { t: "Analytics", s: "spend insights" },
      ],
    },
    "Ride Fare & Delay Prediction": {
      tag: "SCIKIT-LEARN · REGRESSION · CLASSIFICATION",
      left: { t: "Trip Features", s: "distance · traffic" },
      mid: { t: "ML Pipeline", s: "feature scaling" },
      right: [
        { t: "Fare Est.", s: "regression" },
        { t: "Travel Time", s: "duration model" },
        { t: "Delay Risk", s: "classification" },
      ],
    },
    "Smile Face Classification": {
      tag: "TENSORFLOW · KERAS · CNN",
      left: { t: "Face Image", s: "preprocessing" },
      mid: { t: "CNN Layers", s: "feature maps" },
      right: [
        { t: "Smile", s: "class 1" },
        { t: "Non-Smile", s: "class 0" },
        { t: "Confidence", s: "softmax score" },
      ],
    },
    "COVID-19 Data Analytics": {
      tag: "PYTHON · PANDAS · SEABORN · EDA",
      left: { t: "Global CSV", s: "worldwide cases" },
      mid: { t: "EDA Pipeline", s: "cleaning & stats" },
      right: [
        { t: "Global Trends", s: "time-series" },
        { t: "Country Split", s: "regional impact" },
        { t: "Charts", s: "matplotlib / seaborn" },
      ],
    },
  };

  const cfg = configs[title] || configs["VendorBridge AI"];

  return (
    <svg
      viewBox="0 0 480 300"
      className="h-full w-full"
      role="img"
      aria-label={`${title} architecture diagram`}
      style={{ fontFamily: "var(--font-mono)" }}
    >
      <rect
        x="248"
        y="18"
        width="222"
        height="264"
        rx="12"
        fill="rgba(255,255,255,0.025)"
        stroke="rgba(255,255,255,0.12)"
        strokeDasharray="3 4"
      />
      <text x="260" y="34" fontSize="8" fill="#9b9ba4" letterSpacing="0.1em">
        {cfg.tag}
      </text>
      <path
        d="M104,150 L132,150"
        fill="none"
        stroke="rgba(255,106,26,0.75)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className="animate-dash"
      />
      <path
        d="M234,150 C250,150 248,68 272,68"
        fill="none"
        stroke="rgba(255,106,26,0.75)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className="animate-dash"
      />
      <path
        d="M234,150 L272,150"
        fill="none"
        stroke="rgba(255,106,26,0.75)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className="animate-dash"
      />
      <path
        d="M234,150 C250,150 248,232 272,232"
        fill="none"
        stroke="rgba(255,106,26,0.75)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className="animate-dash"
      />
      <rect
        x="12"
        y="130"
        width="92"
        height="40"
        rx="9"
        fill="rgba(18,18,22,0.96)"
        stroke="rgba(244,244,245,0.16)"
      />
      <text
        x="58"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="500"
        fill="#f4f4f5"
      >
        {cfg.left.t}
      </text>
      <text x="58" y="160" textAnchor="middle" fontSize="7.5" fill="#9b9ba4">
        {cfg.left.s}
      </text>

      <rect
        x="132"
        y="130"
        width="102"
        height="40"
        rx="9"
        fill="rgba(255,106,26,0.14)"
        stroke="rgba(255,138,70,0.85)"
      />
      <text
        x="183"
        y="148"
        textAnchor="middle"
        fontSize="10"
        fontWeight="500"
        fill="#ffb86b"
      >
        {cfg.mid.t}
      </text>
      <text x="183" y="160" textAnchor="middle" fontSize="7.5" fill="#9b9ba4">
        {cfg.mid.s}
      </text>

      {cfg.right.map((r, idx) => {
        const y = 48 + idx * 82;
        return (
          <g key={r.t}>
            <rect
              x="272"
              y={y}
              width="176"
              height="40"
              rx="9"
              fill="rgba(18,18,22,0.96)"
              stroke="rgba(244,244,245,0.16)"
            />
            <text
              x="360"
              y={y + 18}
              textAnchor="middle"
              fontSize="10"
              fontWeight="500"
              fill="#f4f4f5"
            >
              {r.t}
            </text>
            <text
              x="360"
              y={y + 30}
              textAnchor="middle"
              fontSize="7.5"
              fill="#9b9ba4"
            >
              {r.s}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
