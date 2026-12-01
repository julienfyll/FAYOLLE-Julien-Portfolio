import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  Lock,
  Scale,
  Target,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Julien Fayolle`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <article className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
      {/* Back link */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--text-muted)] transition hover:text-[var(--text)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to all projects</span>
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-[var(--text-muted)]">
          <span>{project.organization}</span>
          <span>·</span>
          <span>{project.period}</span>
          <span>·</span>
          <span>{project.location}</span>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-3 text-base text-[var(--text-secondary)] sm:text-lg">
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-3.5 py-2 text-xs font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View Public Repository</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-code text-xs text-[var(--text-secondary)]">
              <Lock className="h-3.5 w-3.5 text-[var(--amber)]" />
              Private / NDA Codebase · Architecture Case Study
            </span>
          )}

          <span className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono-code text-xs text-[var(--text-secondary)]">
            Status: {project.status}
          </span>
        </div>

        {/* Metrics Bar */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
            >
              <div className="font-mono-code text-xl font-bold text-[var(--text)]">{m.value}</div>
              <div className="mt-1 text-xs text-[var(--text-muted)]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Section 1: Context & Constraints */}
      <section className="mt-12">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
          <Target className="h-3.5 w-3.5" />
          <span>01 / Context &amp; Constraints</span>
        </div>
        <h2 className="mt-2 text-xl font-semibold text-[var(--text)]">
          The Operational Problem
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {project.context.problem}
        </p>

        <ul className="mt-5 space-y-2.5">
          {project.context.constraints.map((c) => (
            <li
              key={c}
              className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/60 p-3.5 text-sm text-[var(--text-secondary)]"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 2: System Architecture & SVG Diagram */}
      <section className="mt-14">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
          <Layers className="h-3.5 w-3.5" />
          <span>02 / System Architecture</span>
        </div>
        <h2 className="mt-2 text-xl font-semibold text-[var(--text)]">
          End-to-End Design &amp; Data Flow
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {project.architecture.overview}
        </p>

        {/* Custom Vector Diagram */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 sm:p-6">
          <div className="min-w-[640px]">
            <ProjectDiagram diagramId={project.diagramId} />
          </div>
        </div>

        {/* Components breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.architecture.components.map((comp) => (
            <div
              key={comp.name}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
            >
              <h3 className="font-mono-code text-xs font-semibold text-[var(--text)]">
                {comp.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {comp.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Engineering Trade-offs */}
      <section className="mt-14">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--amber)]">
          <Scale className="h-3.5 w-3.5" />
          <span>03 / Engineering &amp; Business Trade-offs</span>
        </div>
        <h2 className="mt-2 text-xl font-semibold text-[var(--text)]">
          Key Architectural Decisions
        </h2>

        <div className="mt-5 space-y-4">
          {project.tradeoffs.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <h3 className="text-base font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-[var(--accent)]">
                Decision: {item.decision}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.rationale}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Evaluation & Impact */}
      <section className="mt-14">
        <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--emerald)]">
          <Cpu className="h-3.5 w-3.5" />
          <span>04 / Evaluation &amp; Impact</span>
        </div>
        <h2 className="mt-2 text-xl font-semibold text-[var(--text)]">
          Verification Protocol &amp; Measured Outcomes
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {project.evaluation.methodology}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
            <h3 className="font-mono-code text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Measured Results
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.evaluation.results.map((res) => (
                <li key={res} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--emerald)]/30 bg-[var(--emerald-soft)] p-5">
            <h3 className="font-mono-code text-xs uppercase tracking-wider text-[var(--emerald)]">
              Business &amp; Engineering Impact
            </h3>
            <p className="mt-2.5 text-sm font-semibold text-[var(--text)]">
              {project.impact.headline}
            </p>
            <ul className="mt-3 space-y-2">
              {project.impact.points.map((pt) => (
                <li key={pt} className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  • {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <nav className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition hover:border-[var(--border-strong)]"
          >
            <span className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--text-muted)]">
              <ArrowLeft className="h-3 w-3" /> Previous Case Study
            </span>
            <div className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
              {prevProject.title}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-right transition hover:border-[var(--border-strong)]"
          >
            <span className="inline-flex items-center justify-end gap-1 font-mono-code text-xs text-[var(--text-muted)]">
              Next Case Study <ArrowRight className="h-3 w-3" />
            </span>
            <div className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
              {nextProject.title}
            </div>
          </Link>
        )}
      </nav>
    </article>
  );
}
