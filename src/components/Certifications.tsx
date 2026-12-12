// Certifications — one row per certificate, name on the left,
// date right-aligned (same style as the resume).
// No percentages anywhere.
import { certificatesDriveUrl, certifications } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 bg-slate-50">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Certifications" />

        <ul className="divide-y divide-slate-200">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="flex flex-wrap items-baseline justify-between gap-2 py-3"
            >
              <div>
                <p className="font-semibold text-slate-900">{cert.name}</p>
                {cert.detail && (
                  <p className="text-sm text-slate-500">{cert.detail}</p>
                )}
              </div>
              {cert.date && (
                <p className="text-sm font-semibold whitespace-nowrap text-slate-600">
                  {cert.date}
                </p>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-slate-600">
          Certificates:{" "}
          <a
            href={certificatesDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:underline"
          >
            View on Google Drive
          </a>
        </p>
      </div>
    </section>
  );
}
