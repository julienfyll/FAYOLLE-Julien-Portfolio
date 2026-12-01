import {
  ArrowDownRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getProjectsByTier } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export default function HomePage() {
  const flagshipProjects = getProjectsByTier("flagship");
  const appliedProjects = getProjectsByTier("applied");
  const fullstackProjects = getProjectsByTier("fullstack");

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--emerald)]/30 bg-[var(--emerald-soft)] px-3.5 py-1 font-mono-code text-xs text-[var(--emerald)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
            {profile.availability}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              <span>Explore Case Studies</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (EN)</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <CopyEmailButton compact />
          </div>

          {/* Hero Proof Metrics */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.heroMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-5"
              >
                <div className="font-mono-code text-2xl font-bold tracking-tight text-[var(--text)]">
                  {m.value}
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--text)]">{m.label}</div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        {/* Tier 1: Flagship */}
        <div>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                01 / Flagship Production, MLOps &amp; R&amp;D
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                End-to-End Systems &amp; Production Operations
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-muted)]">
              Click any project for the full system architecture diagram, engineering trade-offs, and evaluation protocol.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5">
            {flagshipProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        {/* Tier 2: Applied AI & ML Engineering Sprints */}
        <div className="mt-20">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--emerald)]">
              02 / Applied AI &amp; ML Engineering
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Multi-Domain Engineering Sprints &amp; Benchmarks
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
              Intensive 7-week industry sprints (Centrale Digital Lab) and applied ML challenges demonstrating rapid domain acculturation, clean engineering delivery, and measurable trade-offs.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {appliedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        {/* Tier 3: Full-Stack / Creative Engineering */}
        <div className="mt-20">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--amber)]">
              03 / Full-Stack &amp; Creative Engineering
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Product Craftsmanship Beyond Notebooks
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5">
            {fullstackProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Stack Section */}
      <section id="stack" className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
            <Terminal className="h-3.5 w-3.5" />
            <span>Technical Stack</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Production-Tested Tools &amp; Frameworks
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profile.coreStack.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
              >
                <h3 className="text-sm font-semibold text-[var(--text)]">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Background</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Pragmatic Engineering, Grounded in Operations
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                I am not a theoretical researcher chasing leaderboard decimals—I focus on shipping AI systems that survive real data, tight latency/cost budgets, and human workflows. Whether building a Kubernetes ROCm serving node or aligning a support RAG with a CTO&apos;s 60/40 escalation policy, my priority is verifiable impact.
              </p>

              <div className="mt-8 space-y-3">
                <h3 className="font-mono-code text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Leadership &amp; Commitments
                </h3>
                {profile.beyondCode.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--text)]">{item.title}</span>
                      <span className="font-mono-code text-xs text-[var(--accent)]">{item.metric}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-mono-code text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Education
              </h3>
              <div className="mt-4 space-y-4">
                {profile.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[var(--text)]">
                        {edu.institution}
                      </h4>
                      <span className="font-mono-code text-xs text-[var(--text-muted)]">
                        {edu.period} · {edu.location}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--accent)]">{edu.degree}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {edu.highlights}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-wider text-[var(--emerald)]">
                Available April 2027 · Paris or Marseille
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
                Let&apos;s talk Applied AI, MLOps, or Tech Strategy.
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[var(--text-secondary)]">
                Open to 6-month End-of-Studies Internships (PFE) in Applied AI Engineering, MLOps, or Data/AI Advisory.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
            <span>© {new Date().getFullYear()} Julien Fayolle · Built with Next.js &amp; Tailwind CSS</span>
            <span className="font-mono-code">FAYOLLE-Julien-Portfolio.vercel.app</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
