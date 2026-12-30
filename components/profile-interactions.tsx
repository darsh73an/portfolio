"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, Copy, Download, FileText, X } from "lucide-react";
import { animate, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "@/lib/portfolio";
import { ExternalLink } from "./ui";

export function ResumePreview() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="resume-thumbnail">
        <Image
          src={profile.resumeThumbnail}
          alt=""
          width={670}
          height={868}
          sizes="(max-width: 560px) 200px, 215px"
        />
        <span>
          <FileText size={14} aria-hidden="true" /> Preview resume
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="resume-dialog">
          <div className="resume-dialog-header">
            <div>
              <Dialog.Title>Darshan R · Resume</Dialog.Title>
              <Dialog.Description>
                Open the original PDF to read the full document or follow its
                links.
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="icon-button"
              aria-label="Close resume preview"
            >
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="resume-paper">
            <ExternalLink
              href={profile.resume}
              aria-label="Open original resume PDF"
            >
              <Image
                src={profile.resumeThumbnail}
                alt="Preview of Darshan’s one-page resume with a summary, skills, projects, and education."
                width={670}
                height={868}
                sizes="(max-width: 620px) 88vw, 550px"
              />
            </ExternalLink>
          </div>
          <div className="resume-dialog-actions">
            <ExternalLink
              href={profile.resume}
              className="button button-primary"
            >
              Open PDF <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
            <a
              href={profile.resume}
              download="Darshan-R-Resume.pdf"
              className="button button-secondary"
            >
              <Download size={16} aria-hidden="true" /> Download
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const target = useRef<HTMLSpanElement>(null);
  const inView = useInView(target, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (
      !inView ||
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const controls = animate(0, value, {
      duration: 0.85,
      ease: "easeOut",
      onUpdate: (next) => setCount(Math.round(next)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <span ref={target} className="counter">
      <span aria-hidden="true">
        {reducedMotion ? value : count}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}

const subscribeYear = () => () => {};
const getYear = () => new Date().getFullYear();

export function CopyrightYear({ initialYear }: { initialYear: number }) {
  const year = useSyncExternalStore(subscribeYear, getYear, () => initialYear);
  return <time dateTime={String(year)}>{year}</time>;
}

export function CopyEmail() {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (reset.current) clearTimeout(reset.current);
    },
    [],
  );

  async function copy() {
    if (reset.current) clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback("copied");
      reset.current = setTimeout(() => setFeedback("idle"), 2600);
    } catch {
      setFeedback("failed");
    }
  }

  return (
    <>
      <button type="button" className="button button-secondary" onClick={copy}>
        {feedback === "copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        {feedback === "copied" ? "Copied" : "Copy email"}
      </button>
      <p
        role="status"
        className={feedback === "failed" ? "copy-feedback" : "sr-only"}
      >
        {feedback === "copied"
          ? "Email copied to clipboard."
          : feedback === "failed"
            ? `Clipboard unavailable. Email: ${profile.email}`
            : ""}
      </p>
    </>
  );
}
