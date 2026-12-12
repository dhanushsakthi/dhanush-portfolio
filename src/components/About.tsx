// About — short bio plus three focus cards.
// Strictly professional (IT only): no mention of his filmmaking
// passion anywhere on this portfolio.
import { about } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="About" />

        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-slate-600">
          {about.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}
        </div>

        {/* Three focus cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.focusAreas.map((area) => (
            <article
              key={area.title}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <h3 className="text-base font-bold text-navy">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {area.text}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
