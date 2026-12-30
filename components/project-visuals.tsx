"use client";

import {
  Braces,
  ChevronRight,
  FlaskConical,
  GitBranch,
  Network,
  Route,
} from "lucide-react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { scoreRoles, type ProjectSlug } from "@/lib/projects";

const numberFormat = new Intl.NumberFormat("en");

function ScorePreview() {
  const [activeRole, setActiveRole] = useState(0);
  const reduceMotion = useReducedMotion();
  const role = scoreRoles[activeRole];
  const circumference = 2 * Math.PI * 46;
  const offset = Math.PI / -2;
  const segments = role.weights.map(([name, weight], index) => {
    const precedingWeight = role.weights
      .slice(0, index)
      .reduce((total, [, share]) => total + share, 0);
    const start = offset + (precedingWeight / 100) * 2 * Math.PI;
    return { name, weight, start, index };
  });

  return (
    <LazyMotion features={domAnimation}>
      <div
        className="project-visual scoring-visual"
        aria-label="Interactive DevRank scoring illustration"
      >
        <div className="visual-top">
          <span>
            <Network size={14} /> Role scoring
          </span>
          <span className="visual-tag">Illustration</span>
        </div>
        <div className="score-content">
          <div className="score-donut" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="56" className="score-outer" />
              <circle cx="60" cy="60" r="46" className="score-base" />
              {segments.map(({ name, weight, start, index }) => (
                <m.circle
                  key={name}
                  cx="60"
                  cy="60"
                  r="46"
                  className={`score-segment score-tone-${index}`}
                  initial={false}
                  animate={{
                    strokeDasharray: `${(circumference * weight) / 100 - 4} ${circumference}`,
                  }}
                  transform={`rotate(${(start * 180) / Math.PI} 60 60)`}
                  transition={{ duration: reduceMotion ? 0 : 0.3 }}
                />
              ))}
            </svg>
            <div>
              <strong>100%</strong>
              <span>Total weight</span>
            </div>
          </div>
          <ul
            className="score-legend"
            aria-label={`${role.name} scoring weights`}
          >
            {role.weights.map(([name, weight], index) => (
              <li key={name}>
                <span className={`score-dot score-tone-${index}`} />
                <span>{name}</span>
                <strong>{numberFormat.format(weight)}%</strong>
              </li>
            ))}
          </ul>
        </div>
        <div
          className="score-controls"
          role="group"
          aria-label="Select a developer role"
        >
          {scoreRoles.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={activeRole === index}
              onClick={() => setActiveRole(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {role.name} ·{" "}
          {role.weights
            .map(([name, weight]) => `${name} ${weight}%`)
            .join(", ")}
        </span>
      </div>
    </LazyMotion>
  );
}

const graphNodes = [
  {
    name: "utils.ts",
    kind: "Changed",
    icon: Braces,
    detail: "Changed module used by the service.",
  },
  {
    name: "service.ts",
    kind: "Direct",
    icon: Braces,
    detail: "Imports the changed module directly · 1 hop.",
  },
  {
    name: "GET /users",
    kind: "Transitive",
    icon: Route,
    detail: "Calls the service that uses the change · 2 hops.",
  },
  {
    name: "users.test.ts",
    kind: "Transitive",
    icon: FlaskConical,
    detail: "Exercises the service that uses the change · 2 hops.",
  },
] as const;

function GraphPreview() {
  const [selected, setSelected] = useState(0);
  const markerId = useId();
  return (
    <div
      className="project-visual graph-visual"
      aria-label="Interactive ImpactLens dependency illustration"
    >
      <div className="visual-top">
        <span>
          <GitBranch size={15} /> Change propagation
        </span>
        <span className="visual-tag">Illustration</span>
      </div>
      <div
        className="graph-stage"
        role="group"
        aria-label="Inspect a dependency node"
      >
        <svg
          viewBox="0 0 480 144"
          preserveAspectRatio="none"
          className="graph-wires"
          aria-hidden="true"
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path
                d="M1 1 6 4 1 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </marker>
          </defs>
          <path d="M133 72H178" markerEnd={`url(#${markerId})`} />
          <path
            data-dimmed={selected === 3}
            d="M305 72C336 72 324 37 355 37"
            markerEnd={`url(#${markerId})`}
          />
          <path
            data-dimmed={selected === 2}
            d="M305 72C336 72 324 107 355 107"
            markerEnd={`url(#${markerId})`}
          />
        </svg>
        {graphNodes.map(({ name, kind, icon: Icon }, index) => (
          <button
            key={name}
            type="button"
            className={`graph-node graph-node-${index}`}
            data-kind={kind.toLowerCase()}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>{kind}</span>
            <strong>
              <Icon size={13} aria-hidden="true" />
              {name}
            </strong>
          </button>
        ))}
      </div>
      <div className="graph-readout" role="status">
        <ChevronRight size={15} aria-hidden="true" />
        {graphNodes[selected].detail}
      </div>
    </div>
  );
}

export function ProjectVisual({ slug }: { slug: ProjectSlug }) {
  return slug === "devrank" ? <ScorePreview /> : <GraphPreview />;
}
