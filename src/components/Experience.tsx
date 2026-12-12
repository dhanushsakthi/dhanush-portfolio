// Experience — a simple vertical timeline.
// Role and company on the left, dates right-aligned (like the resume).
import { experience } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Experience" />

        <div className="space-y-10 border-l-2 border-navy/20 pl-6 sm:pl-8">
          {experience.map((job) => (
            <article key={job.role} className="relative">
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-navy bg-white sm:-left-[39px]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-navy">
                  {job.role} — {job.company}
                </h3>
                <p className="text-sm font-semibold whitespace-nowrap text-slate-600">
                  {job.period}
                </p>
              </div>
              <ul className="mt-3 space-y-1.5">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet.slice(0, 40)}
                    className="flex gap-2 text-sm leading-relaxed text-slate-600 sm:text-base"
                  >
                    <span className="text-accent">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
