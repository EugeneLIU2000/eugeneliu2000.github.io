'use client';

import { useRef, useState } from 'react';
import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { ArrowUpRight, X } from 'lucide-react';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
} from '@/components/ui/popover';
import publicationData from '@/content/publications.json';

// Oldest preprints start at the bottom; later work extends the route upward.
const route = [
  {
    id: '2403.03761',
    label: 'Inverse circuits',
    sprite: 7,
    x: 26,
    y: 94,
    labelSide: 'right' as const,
  },
  {
    id: '2403.04704',
    label: 'Inverse evolution',
    sprite: 6,
    x: 48,
    y: 87,
    labelSide: 'right' as const,
  },
  {
    id: '2405.03338',
    label: 'State localization',
    sprite: 5,
    x: 72,
    y: 80,
    labelSide: 'left' as const,
  },
  {
    id: '2411.14292',
    label: 'Symmetry tests',
    sprite: 4,
    x: 30,
    y: 73,
    labelSide: 'left' as const,
  },
  {
    id: '2412.01696',
    label: 'State properties',
    sprite: 2,
    x: 57,
    y: 66,
    labelSide: 'right' as const,
  },
  {
    id: '2501.16228',
    label: 'Quantum learning',
    sprite: 3,
    x: 24,
    y: 59,
    labelSide: 'left' as const,
  },
  {
    id: '2511.04608',
    label: 'Qubit routing',
    sprite: 1,
    x: 72,
    y: 51,
    labelSide: 'right' as const,
  },
  {
    id: '2607.26154',
    label: 'Quantum magic',
    sprite: 0,
    x: 46,
    y: 43,
    labelSide: 'left' as const,
  },
].map((hold) => {
  const paper = publicationData.publications.find(
    (entry) => entry.arxiv === hold.id,
  );
  if (!paper) throw new Error(`No publication found for hold ${hold.id}`);
  return { ...hold, paper };
});

const futureHolds = [
  [15, 6, 1, -20],
  [35, 4, 4, 18],
  [57, 7, 6, -12],
  [80, 5, 7, 20],
  [24, 13, 5, 9],
  [46, 12, 2, -9],
  [69, 15, 3, 13],
  [88, 17, 0, -15],
  [12, 23, 7, -25],
  [34, 21, 4, 13],
  [54, 22, 0, 30],
  [76, 25, 2, -10],
  [20, 32, 6, -10],
  [43, 30, 5, 17],
  [63, 32, 1, 30],
  [85, 34, 3, -13],
  [11, 40, 4, -16],
  [31, 38, 7, 15],
  [56, 37, 2, 22],
  [73, 41, 0, -9],
  [89, 46, 5, -12],
  [19, 48, 1, 17],
  [36, 52, 2, -15],
  [84, 57, 6, 12],
  [48, 57, 2, -14],
  [13, 64, 7, 23],
  [77, 66, 1, 12],
  [43, 71, 4, -16],
  [16, 78, 3, 17],
  [58, 77, 6, -19],
  [87, 84, 0, 15],
  [31, 86, 5, -11],
  [66, 91, 3, 18],
  [13, 92, 4, -8],
  [84, 95, 1, 13],
];

// Contact positions in the fourth illustration frame, relative to its cell.
const grip = [0.265, 0.221];
const supports = [
  [0.767, 0.81],
  [0.777, 0.398],
  [0.3, 0.751],
];
const highestHold = route.reduce((highest, hold) =>
  hold.y < highest.y ? hold : highest,
);

function buildSmoothPath(points: Array<{ x: number; y: number }>) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

const routePathD = buildSmoothPath(route);
const futurePathD = buildSmoothPath([
  { x: highestHold.x, y: highestHold.y },
  { x: 56, y: 37 },
  { x: 43, y: 30 },
  { x: 54, y: 22 },
  { x: 46, y: 12 },
]);

function spritePosition(sprite: number) {
  return `${((sprite % 4) * 100) / 3}% ${Math.floor(sprite / 4) * 100}%`;
}

function ArchitecturalWhiteWall() {
  return (
    <svg
      className="wall-architecture"
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Subtle skylight & folded-plaster plane shading on pure white */}
        <linearGradient id="wall-overhang" x1="50%" y1="0%" x2="54%" y2="100%">
          <stop offset="0%" stopColor="var(--wall-plane-edge)" />
          <stop offset="52%" stopColor="var(--wall-plane-mid)" />
          <stop offset="100%" stopColor="var(--wall-plane-deep)" />
        </linearGradient>

        <linearGradient id="wall-left-facet" x1="100%" y1="45%" x2="0%" y2="55%">
          <stop offset="0%" stopColor="var(--wall-plane-mid)" />
          <stop offset="65%" stopColor="var(--wall-plane-soft)" />
          <stop offset="100%" stopColor="var(--wall-plane-edge)" />
        </linearGradient>

        <linearGradient
          id="wall-right-facet"
          x1="0%"
          y1="42%"
          x2="100%"
          y2="58%"
        >
          <stop offset="0%" stopColor="var(--wall-plane-soft)" />
          <stop offset="100%" stopColor="var(--wall-plane-edge)" />
        </linearGradient>

        {/* Directional cast shadow dropping down from the main overhang lip */}
        <linearGradient
          id="wall-lip-shadow"
          x1="50%"
          y1="0%"
          x2="47%"
          y2="100%"
        >
          <stop offset="0%" stopColor="var(--wall-shadow-strong)" />
          <stop offset="35%" stopColor="var(--wall-shadow-soft)" />
          <stop offset="100%" stopColor="rgba(17, 27, 36, 0)" />
        </linearGradient>

        {/* Soft ambient shadow falling rightward off the left dihedral crease */}
        <linearGradient
          id="wall-left-crease-shadow"
          x1="0%"
          y1="50%"
          x2="100%"
          y2="50%"
        >
          <stop offset="0%" stopColor="var(--wall-shadow-soft)" />
          <stop offset="100%" stopColor="rgba(17, 27, 36, 0)" />
        </linearGradient>

        {/* Soft vertical fade for crease hairlines so no line terminates sharply */}
        <linearGradient id="wall-crease-fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(17, 27, 36, 0)" />
          <stop offset="16%" stopColor="var(--wall-crease)" />
          <stop offset="84%" stopColor="var(--wall-crease)" />
          <stop offset="100%" stopColor="rgba(17, 27, 36, 0)" />
        </linearGradient>

        <filter
          id="volume-shadow"
          x="-25%"
          y="-25%"
          width="160%"
          height="160%"
        >
          <feDropShadow
            dx="7"
            dy="12"
            stdDeviation="11"
            floodColor="#111b24"
            floodOpacity="0.075"
          />
        </filter>
      </defs>

      {/* Main luminous gallery-white central face */}
      <rect width="1440" height="1000" fill="var(--background)" />

      {/* Left angled dihedral plane */}
      <polygon
        points="0,0 280,0 385,178 132,1000 0,1000"
        fill="url(#wall-left-facet)"
      />

      {/* Top skylight wedge */}
      <polygon
        points="280,0 595,0 385,178"
        fill="var(--wall-plane-bright)"
      />

      {/* Upper overhanging ceiling plane */}
      <polygon
        points="595,0 1356,0 1196,278 385,178"
        fill="url(#wall-overhang)"
      />

      {/* Right angled return wall */}
      <polygon
        points="1356,0 1440,0 1440,1000 1368,1000 1196,278"
        fill="url(#wall-right-facet)"
      />

      {/* Cast overhang shadow falling down onto the white main wall */}
      <polygon
        points="385,178 1196,278 1228,412 342,306"
        fill="url(#wall-lip-shadow)"
      />

      {/* Soft dihedral ambient shadow along left fold */}
      <polygon
        points="385,178 448,186 218,1000 132,1000"
        fill="url(#wall-left-crease-shadow)"
      />

      {/* Sculptural white architectural climbing volume — lower left negative space */}
      <g filter="url(#volume-shadow)">
        <polygon
          points="126,568 258,496 270,584"
          fill="var(--wall-plane-bright)"
        />
        <polygon
          points="258,496 270,584 218,656 126,568"
          fill="var(--wall-plane-mid)"
        />
        <line
          x1="126"
          y1="568"
          x2="270"
          y2="584"
          stroke="var(--wall-crease)"
          strokeWidth="0.9"
        />
      </g>

      {/* Sculptural white architectural climbing volume — mid-right negative space */}
      <g filter="url(#volume-shadow)">
        <polygon
          points="1108,618 1246,562 1208,656"
          fill="var(--wall-plane-bright)"
        />
        <polygon
          points="1108,618 1208,656 1166,736"
          fill="var(--wall-plane-deep)"
        />
        <polygon
          points="1246,562 1208,656 1166,736"
          fill="var(--wall-plane-soft)"
        />
        <line
          x1="1108"
          y1="618"
          x2="1208"
          y2="656"
          stroke="var(--wall-crease)"
          strokeWidth="0.9"
        />
      </g>

      {/* Subtle architectural fold ridges */}
      <g fill="none" strokeWidth="1">
        <line
          x1="385"
          y1="178"
          x2="1196"
          y2="278"
          stroke="var(--wall-crease-strong)"
        />
        <line
          x1="385"
          y1="178"
          x2="132"
          y2="1000"
          stroke="url(#wall-crease-fade)"
        />
        <line
          x1="1196"
          y1="278"
          x2="1368"
          y2="1000"
          stroke="url(#wall-crease-fade)"
        />
        <line
          x1="595"
          y1="0"
          x2="385"
          y2="178"
          stroke="url(#wall-crease-fade)"
        />
        <line
          x1="1356"
          y1="0"
          x2="1196"
          y2="278"
          stroke="url(#wall-crease-fade)"
        />
      </g>
    </svg>
  );
}

export function BoulderingResearch() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const pinnedIdRef = useRef<string | null>(null);
  const keyboardPinRef = useRef<string | null>(null);
  const [handles] = useState(() =>
    Object.fromEntries(
      route.map((hold) => [hold.id, PopoverPrimitive.createHandle()]),
    ),
  );

  return (
    <div
      className="publication-climb"
      id="publication-wall"
      aria-labelledby="wall-title"
    >
      <ArchitecturalWhiteWall />
      <div className="climb-toolbar">
        <div>
          <h3 id="wall-title">Publication wall</h3>
          <p>
            Follow the route from 2024 upward. Hover a hold to preview, or click
            to keep it open.
          </p>
        </div>
        <div className="climb-legend">
          <span className="route-note">
            <i aria-hidden="true" /> Published and preprint route
          </span>
          <span className="future-note">
            <i aria-hidden="true" /> Space for future papers
          </span>
        </div>
      </div>
      <div className="wall-surface">
        <div
          className="climbing-canvas"
          aria-label="Climbing route through eight papers"
        >
          <svg
            className="route-path-layer"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={futurePathD} className="route-path-future" />
            <path
              d={routePathD}
              className="route-path-line"
              data-active={openId !== null ? 'true' : undefined}
            />
          </svg>
          {futureHolds.map(([x, y, sprite, angle], index) => (
            <span
              key={index}
              className="future-hold rock-sprite"
              aria-hidden="true"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                backgroundPosition: spritePosition(sprite),
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
              }}
            />
          ))}
          {supports.map(([x, y], index) => (
            <span
              key={index}
              aria-hidden="true"
              className="support-hold rock-sprite"
              style={{
                left: `calc(${highestHold.x}% + ${x - grip[0]} * var(--climber-size))`,
                top: `calc(${highestHold.y}% + ${(y - grip[1]) * 2} * var(--climber-size))`,
                backgroundPosition: spritePosition(index + 4),
              }}
            />
          ))}
          {route.map((hold) => {
            const year = (
              hold.paper.publicationDate || hold.paper.firstSubmitted
            ).slice(0, 4);
            return (
              <Popover
                key={hold.id}
                handle={handles[hold.id]}
                open={openId === hold.id}
                onOpenChange={(open, details) => {
                  if (
                    details.reason === 'trigger-hover' &&
                    pinnedIdRef.current
                  ) {
                    details.cancel();
                    return;
                  }
                  if (!open && pinnedIdRef.current === hold.id) {
                    pinnedIdRef.current = null;
                    keyboardPinRef.current = null;
                    setPinnedId(null);
                  }
                  setOpenId((current) =>
                    open ? hold.id : current === hold.id ? null : current,
                  );
                }}
              >
                <PopoverTrigger
                  id={`hold-${hold.id}`}
                  handle={handles[hold.id]}
                  className="paper-hold"
                  style={{ left: `${hold.x}%`, top: `${hold.y}%` }}
                  openOnHover={pinnedId === null}
                  delay={160}
                  closeDelay={300}
                  data-pinned={pinnedId === hold.id || undefined}
                  onClick={(event) => {
                    // Use one explicit click transition for both early and late hover previews.
                    event.preventBaseUIHandler();
                    if (pinnedIdRef.current === hold.id) {
                      handles[hold.id].close();
                      return;
                    }
                    pinnedIdRef.current = hold.id;
                    keyboardPinRef.current = event.detail === 0 ? hold.id : null;
                    setPinnedId(hold.id);
                    handles[hold.id].open(`hold-${hold.id}`);
                  }}
                  aria-label={hold.paper.title}
                >
                  <span
                    className="rock-sprite"
                    aria-hidden="true"
                    style={{ backgroundPosition: spritePosition(hold.sprite) }}
                  />
                  <span
                    className={`hold-caption hold-caption-${hold.labelSide}`}
                    aria-hidden="true"
                  >
                    <span className="hold-caption-title">{hold.label}</span>
                    <span className="hold-caption-year">{year}</span>
                  </span>
                </PopoverTrigger>
                <PopoverContent
                  className="paper-preview"
                  side="bottom"
                  align="center"
                  sideOffset={14}
                  initialFocus={(type) =>
                    type === 'keyboard' || keyboardPinRef.current === hold.id
                  }
                  data-paper={hold.id}
                >
                  <div className="paper-preview-topline">
                    <p>
                      {hold.paper.status === 'Preprint'
                        ? 'Preprint'
                        : 'Publication'}{' '}
                      · {year}
                    </p>
                    <PopoverPrimitive.Close
                      className="preview-close"
                      type="button"
                      aria-label="Close paper details"
                    >
                      <X size={16} aria-hidden="true" />
                    </PopoverPrimitive.Close>
                  </div>
                  <PopoverTitle className="paper-preview-title">
                    <a
                      href={
                        hold.paper.doi
                          ? `https://doi.org/${hold.paper.doi}`
                          : hold.paper.arxivUrl
                      }
                    >
                      {hold.paper.title}
                    </a>
                  </PopoverTitle>
                  <p className="authors">
                    {hold.paper.authors.map((author, i) => (
                      <span key={author}>
                        {i > 0 ? ', ' : ''}
                        {author === 'Yingjian Liu' ? (
                          <strong>{author}</strong>
                        ) : (
                          author
                        )}
                      </span>
                    ))}
                  </p>
                  <p className="paper-preview-venue">
                    {hold.paper.venue ===
                    '2026 ACM/IEEE 53rd Annual International Symposium on Computer Architecture (ISCA)'
                      ? 'International Symposium on Computer Architecture (ISCA)'
                      : hold.paper.venue || 'arXiv preprint'}
                    {hold.paper.volume ? ` ${hold.paper.volume}` : ''}
                    {hold.paper.articleNumber
                      ? `, ${hold.paper.articleNumber}`
                      : ''}
                    {hold.paper.pages ? `, pp. ${hold.paper.pages}` : ''}
                  </p>
                  <div className="paper-links">
                    <a href={hold.paper.arxivUrl}>
                      arXiv <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    {hold.paper.doi && (
                      <a href={`https://doi.org/${hold.paper.doi}`}>
                        Published paper{' '}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {hold.paper.codeUrl && (
                      <a href={hold.paper.codeUrl}>
                        Code <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            );
          })}
          <div
            className="route-climber"
            aria-hidden="true"
            style={{ left: `${highestHold.x}%`, top: `${highestHold.y}%` }}
          >
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}
