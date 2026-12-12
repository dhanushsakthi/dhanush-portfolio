// Footer — small closing line with the current year.
// "use client" + useEffect is needed here for one reason: Next.js 16
// prerenders pages to static HTML at BUILD time, and it refuses
// new Date() during that render (the value could change between
// renders). So we render a fixed fallback year first, then update
// it in the browser AFTER the page loads, inside useEffect.
// This is a real React pattern: "read it after mount, not during render".
"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  // Fallback year shown in the prerendered HTML; corrected in the
  // browser once the component mounts.
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-2 px-6 py-6 text-sm text-slate-500">
        <p>
          © {year} {profile.name} — {profile.title}
        </p>
        <p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            GitHub
          </a>
          {" · "}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
