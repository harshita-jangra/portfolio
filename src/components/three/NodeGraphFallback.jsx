const FALLBACK_NODES = [
  { x: 64, y: 88, accent: false },
  { x: 118, y: 46, accent: true },
  { x: 190, y: 38, accent: false },
  { x: 256, y: 66, accent: false },
  { x: 288, y: 134, accent: true },
  { x: 264, y: 214, accent: false },
  { x: 204, y: 266, accent: false },
  { x: 126, y: 262, accent: true },
  { x: 68, y: 218, accent: false },
  { x: 44, y: 152, accent: false },
  { x: 146, y: 108, accent: false },
  { x: 212, y: 116, accent: false },
  { x: 184, y: 186, accent: true },
  { x: 118, y: 184, accent: false },
]

const FALLBACK_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 0],
  [0, 10],
  [1, 10],
  [2, 11],
  [3, 11],
  [4, 11],
  [5, 12],
  [6, 12],
  [7, 13],
  [8, 13],
  [9, 13],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 10],
]

/**
 * Lightweight inline SVG fallback for the 3D node-graph centerpiece using CSS theme tokens.
 */
export function NodeGraphFallback() {
  return (
    <svg
      viewBox="0 0 330 310"
      fill="none"
      aria-hidden="true"
      className="h-full w-full select-none opacity-75"
    >
      <g className="text-muted" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1">
        {FALLBACK_EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={FALLBACK_NODES[a].x}
            y1={FALLBACK_NODES[a].y}
            x2={FALLBACK_NODES[b].x}
            y2={FALLBACK_NODES[b].y}
          />
        ))}
      </g>

      {FALLBACK_NODES.map((node, idx) => (
        <circle
          key={idx}
          cx={node.x}
          cy={node.y}
          r={node.accent ? 4.2 : 3}
          fill="currentColor"
          className={node.accent ? 'text-accent' : 'text-text/75'}
        />
      ))}
    </svg>
  )
}
