import { useEffect, useId, useRef, useState } from 'react';

// Layout constants (px). Top padding leaves room for the hover tooltip.
const HEIGHT = 282;
const PAD = { top: 44, right: 20, bottom: 46, left: 44 };
const TICKS = [0, 25, 50, 75, 100];

// Mild greys used for every label so they read as secondary to the black line.
const GREY_LABEL = '#8c8c8c';
const GREY_TICK = '#a8a8a8';
const GRID = '#ececec';
const AXIS = '#d4d4d4';
const INK = '#171717';

/**
 * Smooth curve through the points that never overshoots the data
 * (monotone cubic / Fritsch–Carlson), so the line can't dip above 100%
 * or between two close values.
 */
const monotonePath = (pts) => {
  const n = pts.length;
  if (n < 2) return '';

  const dx = [];
  const slope = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(pts[i + 1].x - pts[i].x);
    slope.push((pts[i + 1].y - pts[i].y) / dx[i]);
  }

  const t = [slope[0]];
  for (let i = 1; i < n - 1; i++) {
    t.push(slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2);
  }
  t.push(slope[n - 2]);

  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      t[i] = 0;
      t[i + 1] = 0;
      continue;
    }
    const a = t[i] / slope[i];
    const b = t[i + 1] / slope[i];
    const s = a * a + b * b;
    if (s > 9) {
      const tau = 3 / Math.sqrt(s);
      t[i] = tau * a * slope[i];
      t[i + 1] = tau * b * slope[i];
    }
  }

  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${pts[i].x + h},${pts[i].y + t[i] * h} ${pts[i + 1].x - h},${pts[i + 1].y - t[i + 1] * h} ${pts[i + 1].x},${pts[i + 1].y}`;
  }
  return d;
};

const SkillsLineGraph = ({ data }) => {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const [active, setActive] = useState(null);
  const gradientId = useId();

  // Track the container width so the SVG is drawn 1:1 in pixels (crisp text at any size).
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start the line-draw animation once the graph scrolls into view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const plotW = Math.max(width - PAD.left - PAD.right, 0);
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / data.length;

  const xAt = (i) => PAD.left + step * (i + 0.5);
  const yAt = (v) => PAD.top + (1 - v / 100) * plotH;

  const points = data.map((d, i) => ({ x: xAt(i), y: yAt(d.percentage) }));
  const linePath = monotonePath(points);
  const baseY = yAt(0);
  const areaPath = points.length
    ? `${linePath} L${points[points.length - 1].x},${baseY} L${points[0].x},${baseY} Z`
    : '';

  const handlePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.floor((e.clientX - rect.left - PAD.left) / step);
    setActive(Math.min(Math.max(i, 0), data.length - 1));
  };

  const activeItem = active !== null ? data[active] : null;
  const activePt = active !== null ? points[active] : null;

  const summary = data.map((d) => `${d.name} ${d.percentage}%`).join(', ');

  return (
    <div ref={wrapRef} className="relative w-full select-none" style={{ height: HEIGHT }}>
      {width > 0 && (
        <>
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label={`Line graph of expertise: ${summary}`}
            className="block overflow-visible"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={INK} stopOpacity="0.07" />
                <stop offset="100%" stopColor={INK} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal grid + y-axis labels */}
            {TICKS.map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={width - PAD.right}
                  y1={yAt(tick)}
                  y2={yAt(tick)}
                  stroke={tick === 0 ? AXIS : GRID}
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? undefined : '3 4'}
                />
                <text
                  x={PAD.left - 12}
                  y={yAt(tick)}
                  textAnchor="end"
                  dominantBaseline="middle"
                  fill={GREY_TICK}
                  className="font-mono"
                  style={{ fontSize: 10 }}
                >
                  {tick}%
                </text>
              </g>
            ))}

            {/* Vertical hairlines + x-axis labels (tech stack) */}
            {data.map((d, i) => {
              const words = d.name.split(' ');
              const isActive = active === i;
              return (
                <g key={d.name}>
                  <line x1={xAt(i)} x2={xAt(i)} y1={PAD.top} y2={baseY} stroke={GRID} strokeWidth="1" />
                  <text
                    x={xAt(i)}
                    y={baseY + 22}
                    textAnchor="middle"
                    fill={isActive ? INK : GREY_LABEL}
                    className="font-sans font-bold transition-colors duration-200"
                    style={{ fontSize: 11, letterSpacing: '0.14em' }}
                  >
                    {words.map((w, wi) => (
                      <tspan key={w} x={xAt(i)} dy={wi === 0 ? 0 : 14}>
                        {w}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}

            {/* Soft area under the line */}
            <path
              d={areaPath}
              fill={`url(#${gradientId})`}
              className="motion-reduce:transition-none"
              style={{ opacity: drawn ? 1 : 0, transition: 'opacity 1s ease-out 0.6s' }}
            />

            {/* The line itself, drawn in on first view */}
            <path
              d={linePath}
              pathLength="1"
              fill="none"
              stroke={INK}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              className="motion-reduce:transition-none"
              style={{
                strokeDashoffset: drawn ? 0 : 1,
                transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />

            {/* Hover guide in the hovered tech's colour */}
            {activeItem && (
              <line
                x1={activePt.x}
                x2={activePt.x}
                y1={PAD.top}
                y2={baseY}
                stroke={activeItem.color}
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {/* Data points */}
            {data.map((d, i) => {
              const isActive = active === i;
              return (
                <g
                  key={d.name}
                  tabIndex={0}
                  role="img"
                  aria-label={`${d.name} ${d.percentage}%`}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="outline-none motion-reduce:transition-none"
                  style={{ opacity: drawn ? 1 : 0, transition: `opacity 0.4s ease-out ${0.5 + i * 0.25}s` }}
                >
                  {isActive && <circle cx={points[i].x} cy={points[i].y} r="13" fill={d.color} opacity="0.16" />}
                  <circle
                    cx={points[i].x}
                    cy={points[i].y}
                    r={isActive ? 6 : 4.5}
                    fill={isActive ? d.color : INK}
                    stroke="#ffffff"
                    strokeWidth="2"
                    style={{ transition: 'r 0.15s ease-out, fill 0.15s ease-out' }}
                  />
                </g>
              );
            })}

            {/* Pointer capture layer (mouse, pen and touch) */}
            <rect
              x={PAD.left}
              y={0}
              width={plotW}
              height={HEIGHT}
              fill="transparent"
              onPointerMove={handlePointer}
              onPointerDown={handlePointer}
              onPointerLeave={() => setActive(null)}
            />
          </svg>

          {/* Tooltip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 whitespace-nowrap bg-neutral-900 px-3 py-2 rounded-sm shadow-lg"
            style={{
              left: activePt ? activePt.x : 0,
              top: activePt ? activePt.y - 16 : 0,
              transform: 'translate(-50%, -100%)',
              opacity: activeItem ? 1 : 0,
              transition: 'opacity 0.15s ease-out, left 0.2s ease-out, top 0.2s ease-out',
            }}
          >
            {activeItem && (
              <>
                <div className="flex items-center gap-2">
                  <span className="block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeItem.color }} />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400">
                    {activeItem.name}
                  </span>
                </div>
                <div className="font-mono text-lg font-bold leading-tight mt-0.5" style={{ color: activeItem.color }}>
                  {activeItem.percentage}%
                </div>
                <span className="absolute left-1/2 -bottom-1 w-2 h-2 -translate-x-1/2 rotate-45 bg-neutral-900" />
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default SkillsLineGraph;
