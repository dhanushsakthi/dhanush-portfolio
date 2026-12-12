// Projects — one card per project.
// Each card has a CSS gradient header (no images), a description,
// feature bullets, tech tags, and a live link where one exists.
// The gradient classes are written out here in full — Tailwind
// only generates CSS for class names it can see in the code,
// so they must NOT be built dynamically from strings.
import { projects, type ProjectGradient } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const gradients: Record<ProjectGradient, string> = {
  navy: "bg-gradient-to-r from-navy to-accent",
  blue: "bg-gradient-to-r from-accent to-sky-500",
  slate: "bg-gradient-to-r from-slate-700 to-slate-500",
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Projects" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              {/* Gradient header — styled, no image needed. */}
              <div className={`px-5 py-6 ${gradients[project.gradient]}`}>
                <h3 className="text-lg font-bold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/85">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  {project.context}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                {/* Feature bullets */}
                <ul className="mt-4 space-y-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 text-sm text-slate-600"
                    >
                      <span className="text-accent">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Live link — only shown when the project has one.
                    Internal demo pages stay in the same tab with no
                    external arrow; external sites open in a new tab. */}
                <div className="mt-auto pt-5">
                  {project.liveUrl ? (
                    project.liveUrl.startsWith("/") ? (
                      <a
                        href={project.liveUrl}
                        className="text-sm font-semibold text-accent hover:underline"
                      >
                        {project.liveLabel}
                      </a>
                    ) : (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-accent hover:underline"
                      >
                        Live Website: {project.liveLabel} →
                      </a>
                    )
                  ) : (
                    <span className="text-sm text-slate-400">
                      ML model — no live website
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
