
import { useReducedMotion } from "framer-motion";

const rightCurves = [
  "M760 -120 C1110 100 1500 300 1350 600 C1250 850 1000 1050 850 1100",
  "M825 -120 C1160 100 1550 300 1400 600 C1300 850 1050 1050 905 1100",
  "M890 -120 C1210 100 1600 300 1450 600 C1350 850 1100 1050 960 1100",
  "M955 -120 C1260 100 1650 300 1500 600 C1400 850 1150 1050 1015 1100",
  "M1020 -120 C1310 100 1700 300 1550 600 C1450 850 1200 1050 1070 1100",
];

export default function FluidSilkBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="editorial-base"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#542334" stopOpacity=".15" />
            <stop offset="50%" stopColor="#B58A9D" stopOpacity=".55" />
            <stop offset="100%" stopColor="#783F55" stopOpacity=".15" />
          </linearGradient>

          <linearGradient
            id="editorial-glitter"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor="#F9EFE2" stopOpacity="0" />
            <stop offset="35%" stopColor="#D5A9BC" stopOpacity=".15" />
            <stop offset="48%" stopColor="#F9EFE2" stopOpacity=".9" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="52%" stopColor="#F9EFE2" stopOpacity=".9" />
            <stop offset="65%" stopColor="#D5A9BC" stopOpacity=".15" />
            <stop offset="100%" stopColor="#F9EFE2" stopOpacity="0" />
          </linearGradient>

          <filter
            id="glitter-glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="3" />
          </filter>

          <filter
            id="glitter-core"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* RIGHT SIDE - Static strips + moving glitter */}
        {rightCurves.map((path, index) => (
          <g key={`right-${index}`}>
            {/* Static burgundy strip */}
            <path
              d={path}
              stroke="url(#editorial-base)"
              strokeWidth="2.5"
              opacity=".8"
            />

            {!reducedMotion && (
              <>
                {/* Moving soft glitter glow */}
                <path
                  d={path}
                  pathLength="100"
                  stroke="url(#editorial-glitter)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="20 30"
                  className="editorial-glitter"
                  style={{
                    animationDelay: `${index * 0.6}s`,
                    animationDuration: `${2.8 + index * 0.25}s`,
                    filter: "url(#glitter-glow)",
                  }}
                />

                {/* Sharp glitter highlight */}
                <path
                  d={path}
                  pathLength="100"
                  stroke="url(#editorial-glitter)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="20 30"
                  className="editorial-glitter"
                  style={{
                    animationDelay: `${index * 0.6}s`,
                    animationDuration: `${2.8 + index * 0.25}s`,
                    filter: "url(#glitter-core)",
                  }}
                />
              </>
            )}
          </g>
        ))}
      </svg>

      {/* Soft background overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r
          from-[var(--bg-primary)] via-transparent
          to-[var(--bg-primary)]/30"
      />

      <style>
        {`
          .editorial-glitter {
            animation: glitter-flow linear infinite;
          }

          @keyframes glitter-flow {
            from {
              stroke-dashoffset: 0;
            }
            to {
              stroke-dashoffset: -100;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .editorial-glitter {
              animation: none !important;
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
}
