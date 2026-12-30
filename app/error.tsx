"use client";

import { RotateCcw } from "lucide-react";
import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="page-shell missing-shell" tabIndex={-1}>
      <section className="card missing-card">
        <h1>
          Something went wrong<span aria-hidden="true">.</span>
        </h1>
        <p>Try opening the page again.</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="button button-primary"
            onClick={reset}
          >
            <RotateCcw size={16} aria-hidden="true" /> Try again
          </button>
          <Link href="/" className="button button-secondary">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
