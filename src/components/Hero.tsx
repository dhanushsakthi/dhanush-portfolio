// Hero — the first thing a recruiter sees.
// Developer-first: photo, name, title, tagline, and clear next steps.
import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="border-b border-slate-100 bg-white">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-8 px-6 py-16 sm:py-20">
        <div className="flex items-start gap-5">
          {/* Professional headshot in a circle. */}
          <Image
            src={profile.photo}
            alt="Dhanush S"
            width={96}
            height={96}
            priority
            className="h-20 w-20 shrink-0 rounded-full border border-slate-200 object-cover sm:h-24 sm:w-24"
          />
          <div>
            {/* Availability badge */}
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">
              {profile.title}
            </p>
          </div>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {profile.tagline}
        </p>

        {/* Main actions */}
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            View Projects
          </a>
          <a
            href={profile.resumeFile}
            download
            className="rounded-md border border-navy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-navy"
          >
            Contact Me
          </a>
        </div>

        {/* Contact links row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-accent hover:underline"
          >
            {profile.email}
          </a>
          <span className="text-slate-500">{profile.phone}</span>
          <span className="text-slate-500">{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
