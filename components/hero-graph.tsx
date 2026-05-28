"use client";

import { useState } from "react";

type Node = { id: string; label: string; x: number; y: number };

const CENTER = { x: 50, y: 50 };

// Hexagonal-ish satellite layout around the central node
const NODES: Node[] = [
  { id: "ai",           label: "AI",           x: 50, y: 11 },
  { id: "crm",          label: "CRM",          x: 87, y: 30 },
  { id: "workflow",     label: "Workflow",     x: 87, y: 70 },
  { id: "dashboard",    label: "Dashboard",    x: 50, y: 89 },
  { id: "ops",          label: "Ops",          x: 13, y: 70 },
  { id: "integrations", label: "Integrations", x: 13, y: 30 },
];

/**
 * Subtle enterprise-architecture node graph for the hero.
 * Pure SVG + CSS animation (no JS animation loop). Respects reduced-motion.
 */
export function HeroGraph() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* Ambient glow behind the graph */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(59,130,246,0.12), transparent 60%)",
        }}
      />

      <svg
        viewBox="0 0 100 100"
        className="hero-graph relative h-full w-full overflow-visible"
        role="img"
        aria-label="Diagram of Alotive's connected operational infrastructure: a central node linked to AI, CRM, Workflow, Dashboard, Ops, and Integrations."
      >
        {/* Connecting lines */}
        {NODES.map((n) => {
          const active = hovered === n.id;
          return (
            <line
              key={`line-${n.id}`}
              x1={CENTER.x}
              y1={CENTER.y}
              x2={n.x}
              y2={n.y}
              stroke={active ? "rgba(96,165,250,0.7)" : "rgba(58,58,66,0.9)"}
              strokeWidth={active ? 0.6 : 0.4}
              className="transition-[stroke,stroke-width] duration-300"
            />
          );
        })}

        {/* Data-flow packets traveling satellite → center */}
        {NODES.map((n, i) => (
          <circle key={`packet-${n.id}`} r="0.9" fill="#60a5fa" className="hero-packet">
            <animateMotion
              dur={`${3 + (i % 3) * 0.7}s`}
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
              path={`M ${n.x},${n.y} L ${CENTER.x},${CENTER.y}`}
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="linear"
            />
          </circle>
        ))}

        {/* Satellite nodes */}
        {NODES.map((n) => {
          const active = hovered === n.id;
          const labelAbove = n.y < 20;
          const labelBelow = n.y > 80;
          const labelLeft = n.x < 30;
          const dy = labelAbove ? -6 : labelBelow ? 9 : 0.8;
          const dx = labelLeft ? -5 : n.x > 70 ? 5 : 0;
          const anchor = labelLeft ? "end" : n.x > 70 ? "start" : "middle";

          return (
            <g
              key={`node-${n.id}`}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-default"
            >
              {/* Pulse ring */}
              <circle
                cx={n.x}
                cy={n.y}
                r="2.6"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="0.4"
                className="hero-pulse"
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
              />
              {/* Node dot */}
              <circle
                cx={n.x}
                cy={n.y}
                r={active ? 3 : 2.4}
                fill={active ? "#60a5fa" : "#141417"}
                stroke={active ? "#60a5fa" : "#3a3a42"}
                strokeWidth="0.5"
                className="transition-all duration-300"
              />
              {/* Label */}
              <text
                x={n.x + dx}
                y={n.y + dy}
                textAnchor={anchor}
                className="hero-graph-label"
                fill={active ? "#f4f4f5" : "#a1a1a8"}
              >
                {n.label}
              </text>
            </g>
          );
        })}

        {/* Central Alotive node */}
        <g>
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="9"
            fill="none"
            stroke="rgba(96,165,250,0.25)"
            strokeWidth="0.4"
            className="hero-core-ring"
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
          />
          <circle
            cx={CENTER.x}
            cy={CENTER.y}
            r="6.5"
            fill="#0f1830"
            stroke="#60a5fa"
            strokeWidth="0.6"
          />
          <text
            x={CENTER.x}
            y={CENTER.y + 0.6}
            textAnchor="middle"
            className="hero-graph-core-label"
            fill="#f4f4f5"
          >
            Alotive
          </text>
        </g>
      </svg>
    </div>
  );
}
