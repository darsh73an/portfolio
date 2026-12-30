"use client";

import {
  ArrowUpRight,
  MapPin,
  Moon,
  Pause,
  Play,
  Sun,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import mapPaths from "@/lib/map-paths.json";
import { marqueeStack, profile } from "@/lib/portfolio";
import { BrandIcon } from "./brand-icon";
import { Card, CardLabel, ExternalLink } from "./ui";

const clockFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribeClock(callback: () => void) {
  const interval = window.setInterval(callback, 1000);
  document.addEventListener("visibilitychange", callback);
  return () => {
    window.clearInterval(interval);
    document.removeEventListener("visibilitychange", callback);
  };
}

function getMinute() {
  return Math.floor(Date.now() / 60_000) * 60_000;
}

export function LocationCard() {
  const minute = useSyncExternalStore(subscribeClock, getMinute, () => null);
  const time = minute === null ? "—:—" : clockFormatter.format(minute);
  const hour = minute === null ? null : Number(time.slice(0, 2));
  const daylight = hour !== null && hour >= 6 && hour < 18;
  const [zoomed, setZoomed] = useState(false);
  const { latitude, longitude } = profile.coordinates;
  const pinX = (longitude - 57) * 10.5;
  const pinY = (36 - latitude) * 10.5;

  return (
    <Card
      className="location-card"
      order={1}
      aria-labelledby="location-heading"
    >
      <div className="card-topline">
        <CardLabel icon={<MapPin size={16} />}>Based in</CardLabel>
        <ExternalLink
          className="icon-link"
          href={profile.map}
          aria-label="Open Bengaluru on OpenStreetMap"
          title="Open Bengaluru on OpenStreetMap"
        >
          <ArrowUpRight size={18} />
        </ExternalLink>
      </div>
      <h2 id="location-heading">{profile.location}</h2>
      <div
        className={`location-map ${daylight ? "location-day" : ""} ${zoomed ? "location-zoomed" : ""}`}
      >
        <svg
          viewBox="61 104 324 180"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="geo-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M28 0H0V28"
                fill="none"
                stroke="currentColor"
                strokeWidth=".55"
              />
            </pattern>
            <pattern
              id="geo-land"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".8" fill="currentColor" />
            </pattern>
          </defs>
          <rect
            width="520"
            height="430"
            fill="url(#geo-grid)"
            className="map-grid"
          />
          <g
            className="map-geography"
            style={{ transformOrigin: `${pinX}px ${pinY}px` }}
          >
            {mapPaths.map((path, index) => (
              <path
                key={index}
                d={path}
                className="map-land"
                fill="url(#geo-land)"
              />
            ))}
            <circle className="map-ring" cx={pinX} cy={pinY} r="13" />
            <circle
              className="map-ring"
              cx={pinX}
              cy={pinY}
              r="23"
              opacity=".45"
            />
            <circle className="map-point" cx={pinX} cy={pinY} r="4.5" />
          </g>
        </svg>
        <span className="map-coordinates">
          {latitude.toFixed(2)}° N &nbsp; {longitude.toFixed(2)}° E
        </span>
        <button
          type="button"
          className="map-zoom icon-button"
          onClick={() => setZoomed(!zoomed)}
          aria-label={zoomed ? "Zoom out of map" : "Zoom in on Bengaluru"}
          title={zoomed ? "Zoom out" : "Zoom in"}
        >
          {zoomed ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
        </button>
      </div>
      <div className="location-bottom">
        <div className="local-clock">
          <time
            aria-label={
              minute === null
                ? "India Standard Time"
                : `${time} India Standard Time`
            }
          >
            {time}
          </time>
          <span>IST</span>
        </div>
        <div className="day-period">
          {hour !== null &&
            (daylight ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={14} aria-hidden="true" />
            ))}{" "}
          <span>Local time</span>
        </div>
      </div>
    </Card>
  );
}

export function StackMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="stack-content">
      <div className="tech-window" data-paused={paused}>
        <div className="tech-track">
          {[false, true].map((duplicate) => (
            <div
              className="tech-run"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
            >
              {marqueeStack.map((technology) => (
                <span
                  key={technology}
                  className="tech-symbol"
                  tabIndex={duplicate ? undefined : 0}
                  role={duplicate ? undefined : "img"}
                  aria-labelledby={
                    duplicate
                      ? undefined
                      : `tip-${technology.replace(/[^a-z]/gi, "")}`
                  }
                  onFocus={
                    duplicate
                      ? undefined
                      : (event) => {
                          event.currentTarget.scrollIntoView({
                            block: "nearest",
                            inline: "nearest",
                            behavior: "instant",
                          });
                        }
                  }
                >
                  <BrandIcon name={technology} size={24} />
                  <span
                    className="tech-tooltip"
                    id={
                      duplicate
                        ? undefined
                        : `tip-${technology.replace(/[^a-z]/gi, "")}`
                    }
                    role={duplicate ? undefined : "tooltip"}
                  >
                    {technology}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="stack-bottom">
        <a href="#skills" className="inline-link">
          Explore skills <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="icon-button marquee-control"
          aria-label={
            paused ? "Play technology logos" : "Pause technology logos"
          }
          title={paused ? "Play logos" : "Pause logos"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </div>
  );
}
