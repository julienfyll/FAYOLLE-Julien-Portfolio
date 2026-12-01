import Link from "next/link";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const statusStyles: Record<Project["status"], string> = {
    Production: "bg-[var(--emerald-soft)] text-[var(--emerald)] border-[var(--emerald)]/30",
    "Open Source": "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30",
    "In Progress · R&D": "bg-[var(--amber-soft)] text-[var(--amber)] border-[var(--amber)]/30",
    Shipped: "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-strong)]",
  };

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-code text-xs text-[var(--text-muted)]">
            {project.organization} · {project.period}
          </span>
          <div className="flex items-center gap-1.5">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-medium ${statusStyles[project.status]}`}
            >
              {project.status}
            </span>
            {project.access === "NDA · Case Study" ? (
              <span
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]"
                title="Private codebase — Architecture Case Study"
              >
                <Lock className="h-2.5 w-2.5" />
                NDA
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]"
                title="Public GitHub repository"
              >
                <Github className="h-2.5 w-2.5" />
                Repo
              </span>
            )}
          </div>
        </div>

        <h3 className="flex items-start justify-between gap-2 text-lg font-semibold tracking-tight text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
          <span>{project.title}</span>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        {/* Key metrics strip */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-2"
            >
              <div className="font-mono-code text-sm font-semibold text-[var(--text)]">
                {metric.value}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)] leading-tight">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stack pills */}
      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
        {project.stack.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--text-secondary)]"
          >
            {tech}
          </span>
        ))}
        {project.stack.length > 6 && (
          <span className="rounded-md px-1.5 py-0.5 font-mono-code text-[11px] text-[var(--text-muted)]">
            +{project.stack.length - 6}
          </span>
        )}
      </div>
    </Link>
  );
}
