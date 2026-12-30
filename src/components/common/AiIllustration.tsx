type Token =
  | 'bg1'
  | 'bg2'
  | 'plat'
  | 'plat2'
  | 'body'
  | 'body2'
  | 'robot'
  | 'ink'
  | 'line'
  | 'glow'
  | 'glow2'
  | 'accent';

function Stop({ offset, color, opacity = 1 }: { offset: string; color: Token; opacity?: number }) {
  return <stop offset={offset} style={{ stopColor: `var(--s-${color})`, stopOpacity: opacity }} />;
}

// Brain network: points inside the brain shape, and which points connect.
const NODES: [number, number][] = [
  [330, 150],
  [360, 125],
  [395, 115],
  [440, 110],
  [480, 125],
  [505, 150],
  [350, 180],
  [390, 160],
  [430, 150],
  [470, 170],
  [500, 195],
  [330, 210],
  [375, 215],
  [420, 200],
  [465, 220],
  [400, 245],
  [445, 250],
  [350, 240],
  [490, 240],
];

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [1, 7],
  [2, 7],
  [3, 8],
  [4, 9],
  [5, 10],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [6, 11],
  [7, 12],
  [8, 13],
  [9, 14],
  [10, 14],
  [11, 12],
  [12, 13],
  [13, 14],
  [12, 15],
  [13, 15],
  [14, 16],
  [15, 16],
  [11, 17],
  [17, 15],
  [16, 18],
  [14, 18],
];

const BRAIN_PATH =
  'M 300 210 C 280 180, 290 140, 330 125 C 340 95, 390 80, 420 95 C 450 75, 500 90, 505 125 C 535 135, 545 175, 525 200 C 540 225, 520 255, 490 255 C 480 275, 440 280, 420 265 C 400 280, 360 275, 350 255 C 315 258, 295 235, 300 210 Z';

const BAR_HEIGHTS = [20, 32, 26, 46, 60];

function Platform({
  x,
  y,
  delay,
  children,
}: {
  x: number;
  y: number;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className="animate-[ai-float_6s_ease-in-out_infinite] motion-reduce:animate-none"
        style={{ animationDelay: delay }}
      >
        <ellipse cy="12" rx="56" ry="16" className="fill-(--s-plat2)" />
        <ellipse rx="56" ry="16" className="fill-(--s-plat)" />
        <ellipse
          rx="44"
          ry="11"
          fill="none"
          className="stroke-(--s-glow2)"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        {children}
      </g>
    </g>
  );
}

function FlowPath({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="4 8"
      markerEnd="url(#ai-arrow)"
      className="animate-[ai-flow_1.6s_linear_infinite] stroke-(--s-glow2) motion-reduce:animate-none"
    />
  );
}

export default function AiIllustration({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className="ai-scene absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="ai-bg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" color="bg1" />
          <Stop offset="1" color="bg2" />
        </linearGradient>
        <radialGradient id="ai-glow">
          <Stop offset="0" color="glow2" opacity={0.55} />
          <Stop offset="1" color="glow2" opacity={0} />
        </radialGradient>
        <radialGradient id="ai-brain" cx="40%" cy="30%" r="80%">
          <Stop offset="0" color="glow2" opacity={0.95} />
          <Stop offset="1" color="glow" opacity={0.6} />
        </radialGradient>
        <linearGradient id="ai-beam" x1="0" y1="1" x2="0" y2="0">
          <Stop offset="0" color="glow2" opacity={0.55} />
          <Stop offset="1" color="glow2" opacity={0} />
        </linearGradient>
        <linearGradient id="ai-bar" x1="0" y1="1" x2="0" y2="0">
          <Stop offset="0" color="glow" />
          <Stop offset="1" color="glow2" />
        </linearGradient>
        <linearGradient id="ai-body" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" color="body" />
          <Stop offset="1" color="body2" />
        </linearGradient>
        <pattern id="ai-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" className="stroke-(--s-line)" strokeOpacity="0.08" />
        </pattern>
        <filter id="ai-blur">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <marker
          id="ai-arrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-(--s-glow2)" />
        </marker>
      </defs>

      <rect width="800" height="500" fill="url(#ai-bg)" />
      <rect width="800" height="500" fill="url(#ai-grid)" />
      <ellipse cx="400" cy="190" rx="260" ry="190" fill="url(#ai-glow)" />

      {/* Data flow lines */}
      <FlowPath d="M 290 160 C 335 190, 315 255, 342 306" />
      <FlowPath d="M 275 332 L 322 332" />
      <FlowPath d="M 458 306 C 485 255, 465 190, 510 160" />
      <FlowPath d="M 478 332 L 525 332" />

      {/* Centre platform and light beam */}
      <ellipse
        cx="400"
        cy="338"
        rx="100"
        ry="28"
        className="fill-(--s-glow)"
        opacity="0.5"
        filter="url(#ai-blur)"
      />
      <ellipse cx="400" cy="346" rx="82" ry="24" className="fill-(--s-plat2)" />
      <ellipse cx="400" cy="332" rx="82" ry="24" className="fill-(--s-plat)" />
      <ellipse cx="400" cy="332" rx="58" ry="16" className="fill-(--s-glow2)" opacity="0.85" />
      <ellipse
        cx="400"
        cy="332"
        rx="70"
        ry="20"
        fill="none"
        className="stroke-(--s-glow2)"
        strokeWidth="2"
      />
      <polygon points="345,330 455,330 440,240 360,240" fill="url(#ai-beam)" />

      {/* Brain */}
      <g transform="translate(400 172) scale(0.78) translate(-417 -178)">
        <path d={BRAIN_PATH} fill="url(#ai-brain)" className="stroke-(--s-glow2)" strokeWidth="3" />
        <path
          d="M 410 100 C 400 140, 420 180, 405 262 M 330 160 C 350 175, 370 170, 385 185 M 440 130 C 460 145, 480 140, 500 160 M 345 225 C 365 215, 385 225, 400 215 M 430 225 C 450 235, 470 230, 490 215"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {LINKS.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={NODES[from][0]}
            y1={NODES[from][1]}
            x2={NODES[to][0]}
            y2={NODES[to][1]}
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        ))}
        {NODES.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#ffffff" fillOpacity="0.95" />
        ))}
      </g>

      {/* Chart platform */}
      <Platform x={255} y={140} delay="0s">
        {BAR_HEIGHTS.map((height, index) => (
          <rect
            key={index}
            x={-34 + index * 15}
            y={-6 - height}
            width="11"
            height={height}
            rx="3"
            className={index === BAR_HEIGHTS.length - 1 ? 'fill-(--s-accent)' : undefined}
            fill={index === BAR_HEIGHTS.length - 1 ? undefined : 'url(#ai-bar)'}
          />
        ))}
        <polyline
          points="-38,-34 -14,-50 4,-42 38,-80"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-(--s-accent)"
        />
        <polygon points="44,-87 39.2,-71.3 28.8,-80.7" className="fill-(--s-accent)" />
      </Platform>

      {/* Database platform */}
      <Platform x={545} y={140} delay="1.2s">
        {[-22, -46, -70].map((top, index) => (
          <g key={top}>
            <rect x="-34" y={top} width="68" height="22" fill="url(#ai-body)" />
            <ellipse cx="0" cy={top + 22} rx="34" ry="9" className="fill-(--s-body2)" />
            <ellipse cx="0" cy={top} rx="34" ry="9" className="fill-(--s-body)" />
            <circle cx="-18" cy={top + 14} r="2.5" className="fill-(--s-glow2)" />
            <circle
              cx="-8"
              cy={top + 14}
              r="2.5"
              className={index === 0 ? 'fill-(--s-accent)' : 'fill-(--s-glow2)'}
            />
          </g>
        ))}
      </Platform>

      {/* Laptop platform */}
      <Platform x={215} y={335} delay="2.4s">
        <g transform="skewY(-6)">
          <rect x="-40" y="-68" width="80" height="50" rx="5" className="fill-(--s-ink)" />
          <rect
            x="-40"
            y="-68"
            width="80"
            height="50"
            rx="5"
            fill="none"
            className="stroke-(--s-glow2)"
            strokeWidth="2"
          />
          {[
            [-24, -30],
            [-14, -42],
            [-4, -36],
            [8, -50],
            [16, -40],
            [26, -54],
            [-30, -44],
            [0, -26],
          ].map(([cx, cy], index) => (
            <circle
              key={index}
              cx={cx}
              cy={cy}
              r="2.5"
              className={index % 3 === 0 ? 'fill-(--s-accent)' : 'fill-(--s-glow2)'}
            />
          ))}
        </g>
        <polygon points="-46,-12 46,-12 58,2 -58,2" fill="url(#ai-body)" />
      </Platform>

      {/* Robot platform */}
      <Platform x={585} y={335} delay="3.6s">
        <line x1="0" y1="-92" x2="0" y2="-104" className="stroke-(--s-robot)" strokeWidth="3" />
        <circle cx="0" cy="-107" r="4.5" className="fill-(--s-accent)" />
        <rect x="-22" y="-54" width="44" height="34" rx="12" className="fill-(--s-robot)" />
        <ellipse cx="-30" cy="-38" rx="6" ry="12" className="fill-(--s-robot)" />
        <ellipse cx="30" cy="-38" rx="6" ry="12" className="fill-(--s-robot)" />
        <rect x="-26" y="-92" width="52" height="38" rx="15" className="fill-(--s-robot)" />
        <rect x="-20" y="-85" width="40" height="22" rx="11" className="fill-(--s-ink)" />
        <circle cx="-9" cy="-74" r="5" className="fill-(--s-glow2)" />
        <circle cx="9" cy="-74" r="5" className="fill-(--s-glow2)" />
        <circle cx="0" cy="-36" r="4" className="fill-(--s-glow2)" />
      </Platform>

      {/* Floating particles */}
      {[
        [130, 90],
        [670, 70],
        [90, 250],
        [720, 260],
        [400, 40],
        [330, 440],
        [480, 450],
      ].map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={index % 2 === 0 ? 3 : 2}
          className="fill-(--s-glow2)"
          opacity="0.6"
        />
      ))}
    </svg>
  );
}
