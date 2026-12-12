// Shared section heading — every section on the site uses this,
// so all headings look identical (navy, uppercase, thin rule).
// Usage: <SectionHeading title="Projects" />
export default function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-sm font-bold tracking-[0.15em] text-navy uppercase">
        {title}
      </h2>
      {/* Thin navy rule under the heading, like the resume. */}
      <div className="mt-2 h-px w-full bg-navy/30" />
    </div>
  );
}
