"use client";

import Link from "next/link";
import { Download, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { profile } from "@/data/profile";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-code text-xs font-bold text-[var(--accent)]">
            JF
          </span>
          <span>Julien Fayolle</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[var(--text-secondary)] md:flex">
          <Link href="/#projects" className="transition hover:text-[var(--text)]">
            Projects
          </Link>
          <Link href="/#stack" className="transition hover:text-[var(--text)]">
            Stack
          </Link>
          <Link href="/#about" className="transition hover:text-[var(--text)]">
            About
          </Link>
          <Link href="/#contact" className="transition hover:text-[var(--text)]">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)] cursor-pointer"
            aria-label="Toggle color theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume (EN)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
