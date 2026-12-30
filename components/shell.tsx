"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  CodeXml,
  Command as CommandIcon,
  FileText,
  FolderOpen,
  House,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { profile, sections } from "@/lib/portfolio";
import { projects } from "@/lib/projects";
import { Monogram } from "./brand-icon";
import { ExternalLink } from "./ui";

const navIcons = [House, FolderOpen, CodeXml, Mail];
type Section = (typeof sections)[number]["id"];
export const themeKey = "darshan-portfolio-theme";

function subscribeTheme(onChange: () => void) {
  window.addEventListener("portfolio-theme", onChange);
  return () => {
    window.removeEventListener("portfolio-theme", onChange);
  };
}

function readTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function setTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // The active tab can still change themes when storage is disabled.
  }
  window.dispatchEvent(new Event("portfolio-theme"));
}

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "dark");
  const [active, setActive] = useState<Section>("home");
  const [open, setOpen] = useState(false);
  const home = pathname === "/";
  const current = home
    ? active
    : pathname.startsWith("/projects/")
      ? "projects"
      : undefined;
  const themeLabel =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const findActive = () => {
      const atPageEnd =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;
      if (atPageEnd) {
        setActive("contact");
        return;
      }
      const position = Math.min(window.innerHeight * 0.35, 240);
      const visible = [...sections].reverse().find(({ id }) => {
        const node = document.getElementById(id);
        return node && node.getBoundingClientRect().top <= position;
      });
      setActive(visible?.id ?? "home");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(findActive);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !event.repeat
      ) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    setTheme(readTheme() === "dark" ? "light" : "dark");
  }

  function goTo(href: string) {
    setOpen(false);
    if (home && href.startsWith("/#")) {
      const id = href.slice(2);
      requestAnimationFrame(() => {
        window.location.hash = id;
        document.getElementById(id)?.focus({ preventScroll: true });
      });
    } else {
      router.push(href);
    }
  }

  return (
    <header className="dock">
      <Link
        className="dock-brand"
        href="/#home"
        aria-label="Darshan R, home"
        scroll
      >
        <Monogram />
        <span>Darshan R</span>
      </Link>
      <nav className="dock-nav" aria-label="Main navigation">
        {sections.map(({ id, label }, index) => {
          const Icon = navIcons[index];
          const props = {
            className: "dock-link",
            "aria-current": current === id ? ("location" as const) : undefined,
            "aria-label": label,
            title: label,
          };
          const body = (
            <>
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </>
          );
          return home ? (
            <a key={id} href={`#${id}`} {...props}>
              {body}
            </a>
          ) : (
            <Link key={id} href={`/#${id}`} {...props}>
              {body}
            </Link>
          );
        })}
      </nav>
      <div className="dock-actions">
        <button
          type="button"
          className="icon-button command-trigger"
          aria-label="Open command palette"
          title="Commands (Ctrl or ⌘ + K)"
          aria-keyshortcuts="Control+k Meta+k"
          onClick={() => setOpen(true)}
        >
          <CommandIcon size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
        >
          {theme === "dark" ? (
            <Sun size={18} aria-hidden="true" />
          ) : (
            <Moon size={17} aria-hidden="true" />
          )}
        </button>
        <ExternalLink
          className="dock-resume"
          href={profile.resume}
          aria-label="Resume (PDF, new tab)"
          title="Resume (PDF)"
        >
          <FileText size={16} aria-hidden="true" />
          <span>Resume</span>
          <ArrowUpRight
            className="dock-resume-arrow"
            size={13}
            aria-hidden="true"
          />
        </ExternalLink>
      </div>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content
            className="command-dialog"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const trigger =
                document.querySelector<HTMLButtonElement>(".command-trigger");
              if (trigger?.offsetWidth) trigger.focus();
            }}
          >
            <Dialog.Title className="sr-only">Command palette</Dialog.Title>
            <Dialog.Description className="sr-only">
              Search pages or actions. Use the arrow keys to navigate and Enter
              to select.
            </Dialog.Description>
            <Command label="Search commands" loop>
              <div className="command-input">
                <Search size={19} aria-hidden="true" />
                <Command.Input
                  placeholder="Search pages or actions…"
                  autoFocus
                />
                <Dialog.Close
                  className="icon-button"
                  aria-label="Close command palette"
                >
                  <X size={18} aria-hidden="true" />
                </Dialog.Close>
              </div>
              <Command.List>
                <Command.Empty>No matching commands.</Command.Empty>
                <Command.Group heading="Navigate">
                  {sections.map(({ id, label }, index) => {
                    const Icon = navIcons[index];
                    return (
                      <Command.Item key={id} onSelect={() => goTo(`/#${id}`)}>
                        <Icon size={16} />
                        {label}
                      </Command.Item>
                    );
                  })}
                  {projects.map((project) => (
                    <Command.Item
                      key={project.slug}
                      onSelect={() => goTo(`/projects/${project.slug}`)}
                    >
                      <FolderOpen size={16} />
                      {project.name} case study
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Actions">
                  <Command.Item
                    onSelect={() => {
                      toggleTheme();
                      setOpen(false);
                    }}
                  >
                    <Sun size={16} />
                    {themeLabel}
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      window.open(
                        profile.resume,
                        "_blank",
                        "noopener,noreferrer",
                      );
                      setOpen(false);
                    }}
                  >
                    <FileText size={16} />
                    View resume
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      window.location.href = `mailto:${profile.email}`;
                      setOpen(false);
                    }}
                  >
                    <Mail size={16} />
                    Email Darshan
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
            <div className="command-footer">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> Navigate
              </span>
              <span>
                <kbd>↵</kbd> Select
              </span>
              <span>
                <kbd>Esc</kbd> Close
              </span>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}

export function CardEffects() {
  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let button: HTMLElement | null = null;
    function clearButton() {
      button?.style.removeProperty("--magnet-x");
      button?.style.removeProperty("--magnet-y");
      button = null;
    }
    function move(event: PointerEvent) {
      if (!motionQuery.matches || event.pointerType !== "mouse") return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = target.closest<HTMLElement>("[data-spotlight]");
        if (card) {
          const box = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
          card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
        }
        const next = target.closest<HTMLElement>("[data-magnetic]");
        if (button !== next) clearButton();
        if (next) {
          button = next;
          const box = next.getBoundingClientRect();
          next.style.setProperty(
            "--magnet-x",
            `${(event.clientX - box.left - box.width / 2) * 0.065}px`,
          );
          next.style.setProperty(
            "--magnet-y",
            `${(event.clientY - box.top - box.height / 2) * 0.12}px`,
          );
        }
      });
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearButton);
    return () => {
      cancelAnimationFrame(frame);
      clearButton();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clearButton);
    };
  }, []);
  return null;
}
