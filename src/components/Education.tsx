// Education — same two-line format as the resume:
// qualification + dates, then institution + CGPA.
import { education } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Education" />

        <div className="space-y-6">
          {education.map((item) => (
            <article key={item.qualification}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-navy">
                  {item.qualification}
                </h3>
                <p className="text-sm font-semibold whitespace-nowrap text-slate-600">
                  {item.period}
                </p>
              </div>
              <p className="mt-1 text-sm text-slate-600 sm:text-base">
                {item.institution}
                {item.detail ? ` · ${item.detail}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
