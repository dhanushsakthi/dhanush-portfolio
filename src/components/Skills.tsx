// Skills — grouped lists of skills, rendered as simple tags.
// No level bars, no percentages: honest lists only.
// The "Currently Learning" group gets a different style so a
// recruiter can see at a glance what is in progress.
import { skillGroups } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Skills" />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const isLearning = group.label === "Currently Learning";
            return (
              <div
                key={group.label}
                className={`rounded-lg border bg-white p-6 ${
                  isLearning
                    ? "border-dashed border-accent/60"
                    : "border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-navy">
                    {group.label}
                  </h3>
                  {/* "In progress" badge, only on the learning group. */}
                  {isLearning && (
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                      In progress
                    </span>
                  )}
                </div>
                {group.note && (
                  <p className="mt-1 text-sm text-slate-500">{group.note}</p>
                )}
                {/* Skill tags */}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
