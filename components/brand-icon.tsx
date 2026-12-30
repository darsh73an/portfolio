import { Database, Layers3, Network } from "lucide-react";
import {
  siCplusplus,
  siDocker,
  siExpress,
  siGeeksforgeeks,
  siGit,
  siGithub,
  siGraphql,
  siJavascript,
  siJsonwebtokens,
  siLeetcode,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVitest,
} from "simple-icons";
import type { CSSProperties } from "react";

const glyphs: Record<string, { path: string; hex?: string }> = {
  GitHub: siGithub,
  LinkedIn: {
    hex: "0A66C2",
    path: "M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.7 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.74H4.96V9.2h2.97v9.54ZM6.44 7.9c-.95 0-1.72-.77-1.72-1.72S5.49 4.46 6.44 4.46s1.72.77 1.72 1.72S7.39 7.9 6.44 7.9Zm12.3 10.84h-2.96v-4.64c0-1.11-.02-2.54-1.54-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.49V9.2h2.84v1.3h.04c.4-.75 1.36-1.54 2.81-1.54 3 0 3.56 1.98 3.56 4.55v5.23Z",
  },
  LeetCode: siLeetcode,
  GeeksforGeeks: siGeeksforgeeks,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "C++": siCplusplus,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  GraphQL: siGraphql,
  JWT: siJsonwebtokens,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  MongoDB: siMongodb,
  Prisma: siPrisma,
  "Next.js": siNextdotjs,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  Vitest: siVitest,
  Git: siGit,
  Docker: siDocker,
  Linux: siLinux,
  Postman: siPostman,
};
const neutral = new Set(["GitHub", "Next.js", "Express.js", "Prisma", "Linux"]);
const fallbackIcons = { SQL: Database, "REST APIs": Network, BullMQ: Layers3 };

export function BrandIcon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  const icon = glyphs[name];
  if (icon) {
    const color = icon.hex && !neutral.has(name) ? `#${icon.hex}` : undefined;
    return (
      <svg
        width={size}
        height={size}
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="brand-icon"
        style={{ "--brand": color } as CSSProperties}
      >
        <path fill="currentColor" d={icon.path} />
      </svg>
    );
  }
  const Icon = fallbackIcons[name as keyof typeof fallbackIcons] ?? Layers3;
  return <Icon size={size} aria-hidden="true" />;
}

export function Monogram() {
  return (
    <svg
      className="monogram"
      width="30"
      height="30"
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
    >
      <rect
        x=".5"
        y=".5"
        width="35"
        height="35"
        rx="10.5"
        fill="var(--brand-plate)"
        stroke="var(--brand-edge)"
      />
      <path
        d="M8.8 10.8h4.05a6.95 6.95 0 0 1 0 13.9H8.8zM19.5 10.8h4.15a3.7 3.7 0 0 1 0 7.4H20m2.9.1 4.3 6.4"
        stroke="var(--brand-ink)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
