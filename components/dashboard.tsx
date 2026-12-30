import {
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  FileText,
  Share2,
} from "lucide-react";
import Image from "next/image";
import portrait from "@/me.jpeg";
import { profile } from "@/lib/portfolio";
import snapshot from "@/lib/github-snapshot.json";
import { BrandIcon } from "./brand-icon";
import { LocationCard, StackMarquee } from "./dashboard-interactions";
import { Card, CardLabel, ExternalLink } from "./ui";

const dayMs = 86_400_000;

function ActivityCard() {
  const days = snapshot.days;
  const lastDay = days.at(-1);
  const lastDate = lastDay ? new Date(lastDay.date) : null;
  const firstWeek = lastDate
    ? Math.floor(lastDate.getTime() / dayMs) - lastDate.getUTCDay() - 25 * 7
    : 0;
  const displayDays = days.filter(
    (day) => Date.parse(day.date) / dayMs >= firstWeek,
  );
  const total = displayDays.reduce((sum, day) => sum + day.count, 0);
  const snapshotLabel = lastDate
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(lastDate)
    : "";
  const months = displayDays.flatMap(({ date }) => {
    const day = new Date(date);
    const column = Math.floor((day.getTime() / dayMs - firstWeek) / 7);
    return day.getUTCDate() === 1 && column < 24
      ? [
          {
            column,
            name: new Intl.DateTimeFormat("en", {
              month: "short",
              timeZone: "UTC",
            }).format(day),
          },
        ]
      : [];
  });

  return (
    <Card
      className="activity-card"
      order={3}
      aria-labelledby="activity-heading"
    >
      <div className="card-topline">
        <h2 id="activity-heading">
          <CardLabel icon={<BrandIcon name="GitHub" size={15} />}>
            GitHub activity
          </CardLabel>
        </h2>
        <ExternalLink
          href={profile.socials[0].url}
          className="icon-link"
          aria-label="View GitHub activity"
          title="View GitHub activity"
        >
          <ArrowUpRight size={17} />
        </ExternalLink>
      </div>
      {lastDate ? (
        <>
          <div className="activity-graphic">
            <div className="chart-months" aria-hidden="true">
              {months.map(({ column, name }) => (
                <span key={column} style={{ left: `${(column / 26) * 100}%` }}>
                  {name}
                </span>
              ))}
            </div>
            <svg
              className="contribution-chart"
              viewBox="0 0 259 69"
              role="img"
              aria-label={`${total} GitHub contributions across the last 26 calendar weeks through ${snapshotLabel}.`}
            >
              {displayDays.map(({ date, level, count }) => {
                const day = new Date(date);
                const column = Math.floor(
                  (day.getTime() / dayMs - firstWeek) / 7,
                );
                return (
                  <rect
                    key={date}
                    x={column * 10}
                    y={day.getUTCDay() * 10}
                    width="8"
                    height="8"
                    rx="1.6"
                    className={`contribution-level-${level}`}
                  >
                    <title>{`${date} · ${count} ${count === 1 ? "contribution" : "contributions"}`}</title>
                  </rect>
                );
              })}
            </svg>
          </div>
          <div className="activity-bottom">
            <p>
              <strong>{total.toLocaleString("en-IN")}</strong> contributions
              <span> · 26 weeks</span>
            </p>
            <span
              className="activity-date"
              title={`GitHub snapshot through ${snapshotLabel}`}
            >
              {snapshotLabel}
            </span>
          </div>
          {snapshot.publicRepositories !== null && (
            <span className="repository-count">
              {snapshot.publicRepositories} public repositories{" "}
              <span aria-hidden="true">·</span> GitHub snapshot
            </span>
          )}
        </>
      ) : (
        <p className="muted mt-4">
          The contribution snapshot is unavailable. Visit GitHub for the current
          calendar and public repositories.
        </p>
      )}
    </Card>
  );
}

export function Dashboard() {
  return (
    <section
      id="home"
      className="dashboard bento"
      aria-label="Portfolio overview"
      tabIndex={-1}
    >
      <Card className="intro-card" order={0} aria-labelledby="intro-heading">
        <div className="intro-copy">
          <p className="availability">
            <span className="availability-dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 id="intro-heading">
            {profile.name}
            <span className="name-point" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="intro-role">{profile.role}</p>
          <p className="intro-description">{profile.introduction}</p>
          <div className="intro-actions">
            <ExternalLink
              href={profile.resume}
              className="button button-primary"
              data-magnetic
            >
              <FileText size={16} aria-hidden="true" /> View resume{" "}
              <ArrowUpRight
                className="action-arrow"
                size={15}
                aria-hidden="true"
              />
            </ExternalLink>
            <a
              href="#contact"
              className="button button-secondary"
              data-magnetic
            >
              Contact me <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="portrait-stage">
          <div className="portrait-frame">
            <Image
              src={portrait}
              alt="Darshan R"
              sizes="(max-width: 579px) 116px, (max-width: 900px) 180px, 244px"
              preload
              quality={85}
            />
          </div>
        </div>
      </Card>
      <LocationCard />
      <Card className="stack-card" order={2} aria-labelledby="stack-heading">
        <div className="card-topline">
          <h2 id="stack-heading">
            <CardLabel icon={<CircuitBoard size={16} />}>Tech stack</CardLabel>
          </h2>
        </div>
        <StackMarquee />
      </Card>
      <ActivityCard />
      <Card className="social-card" order={4} aria-labelledby="social-heading">
        <h2 id="social-heading">
          <CardLabel icon={<Share2 size={15} />}>Find me online</CardLabel>
        </h2>
        <div className="social-grid">
          {profile.socials.map((social) => (
            <ExternalLink
              href={social.url}
              key={social.id}
              className="social-link"
            >
              <BrandIcon name={social.name} size={18} />
              <span>{social.name}</span>
              <ArrowUpRight
                className="social-arrow"
                size={12}
                aria-hidden="true"
              />
            </ExternalLink>
          ))}
        </div>
      </Card>
    </section>
  );
}
