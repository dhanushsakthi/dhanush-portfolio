// Contact — simple cards for each way to reach Dhanush,
// plus one clear "Email Me" button. No form, no backend needed.
import { profile } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const cards = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { label: "Location", value: profile.location, href: "" },
    { label: "LinkedIn", value: "linkedin.com/in/dhanush-s-15p", href: profile.linkedin },
    { label: "GitHub", value: "github.com/dhanushsakthi", href: profile.github },
  ];

  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto max-w-[1100px] px-6 py-14">
        <SectionHeading title="Contact" />

        <p className="max-w-2xl text-base leading-relaxed text-slate-600">
          I&apos;m open to full-stack web developer roles and freelance
          projects. The fastest way to reach me is email.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                {card.label}
              </p>
              {card.href ? (
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-1 block text-sm font-semibold break-words text-accent hover:underline"
                >
                  {card.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {card.value}
                </p>
              )}
            </div>
          ))}

          {/* Email call-to-action card */}
          <div className="flex flex-col justify-between rounded-lg bg-navy p-5">
            <p className="text-sm leading-relaxed text-white/85">
              Have a role or a project in mind? Send me an email — I usually
              reply within a day.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-block rounded-md bg-white px-4 py-2.5 text-center text-sm font-semibold text-navy transition-colors hover:bg-slate-100"
            >
              Email Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
