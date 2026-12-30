import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

type CardProps = ComponentProps<"article"> & { order?: number };

export function Card({
  children,
  className = "",
  order,
  style,
  ...props
}: CardProps) {
  return (
    <article
      {...props}
      data-spotlight
      className={`card ${order !== undefined ? "card-enter" : ""} ${className}`}
      style={{ "--entrance-order": order, ...style } as CSSProperties}
    >
      {children}
    </article>
  );
}

export function CardLabel({
  children,
  icon,
  className = "",
}: {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span className={`card-label ${className}`}>
      {icon}
      {children}
    </span>
  );
}

export function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a {...props} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function InlineLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <ExternalLink href={href} className="inline-link">
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </ExternalLink>
  );
}
