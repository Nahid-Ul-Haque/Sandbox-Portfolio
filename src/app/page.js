import { PROFILE, PROJECTS } from "@/data/portfolio";
import RateLimiterDemo from "@/components/sandboxes/RateLimiterDemo";
import AskCodebaseDrawer from "@/components/AskCodebaseDrawer";
import HealthBadge from "@/components/HealthBadge";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Hero / Profile Section */}
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {/* <span className="h-2 w-2 rounded-full bg-emerald-500" /> */}
              <HealthBadge />
            </span>
            <span className="text-xs text-zinc-500">
              Next.js App Router · Node.js
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-lg font-medium text-zinc-600 dark:text-zinc-400">
              {PROFILE.role}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PROFILE.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {PROFILE.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Projects / Case Studies */}
        <section className="mt-10 space-y-8">
          <h2 className="text-xl font-semibold">Case Studies & Live Sandbox</h2>

          <div className="grid gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="font-medium text-zinc-500">Problem</p>
                    <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-zinc-500">
                      Constraint / Trade-off
                    </p>
                    <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {project.constraint}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-zinc-500">Outcome</p>
                    <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Live Sandbox for Rate Limiter */}
                {project.hasSandbox && (
                  <div className="mt-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                    <RateLimiterDemo tradeOffNote={project.whatToImproveNext} />
                  </div>
                )}

                {!project.hasSandbox && (
                  <p className="mt-4 border-t border-zinc-200 pt-3 text-xs text-zinc-500 dark:border-zinc-800">
                    <strong>Next improvement:</strong>{" "}
                    {project.whatToImproveNext}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Floating AI Drawer */}
      <AskCodebaseDrawer />
    </main>
  );
}
