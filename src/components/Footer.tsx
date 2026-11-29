import { ArrowUpRight, Mail } from "lucide-react";
import { FOOTER, NAV, PROFILE, SITE } from "../data/portfolio";
import { scrollToId } from "../lib";
import { LinkedInIcon } from "./Icons";

const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-subtle";

export default function Footer() {
  const explore: { label: string; onClick?: () => void; href?: string }[] = NAV.map((n) => ({
    label: n.label,
    onClick: () => scrollToId(n.id),
  }));
  if (PROFILE.resume) explore.splice(4, 0, { label: "Resume", href: PROFILE.resume });

  const elsewhere = [
    { label: "LinkedIn", href: PROFILE.linkedin, icon: LinkedInIcon },
    { label: "Email", href: `mailto:${PROFILE.email}`, icon: Mail },
  ];

  return (
    <footer id="contact" className="border-t border-line bg-band pt-24 pb-36">
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6 lg:px-0">
        <div className="mx-auto max-w-[728px]">
          <div className="grid gap-6 md:grid-cols-[1fr_250px] md:items-end">
            <div>
              <p className={label}>{FOOTER.label}</p>
              <a href={`mailto:${PROFILE.email}`} className="group mt-3 inline-flex items-start gap-1 text-fg">
                <span className="relative text-5xl leading-tight tracking-tight md:text-[68px]">
                  {FOOTER.cta}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-fg transition-transform duration-300 group-hover:scale-x-100" />
                </span>
                <ArrowUpRight
                  className="mt-1 size-6 text-subtle transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>
            <p className="text-[13px] leading-6 text-muted-fg/80 md:mb-2">{FOOTER.blurb}</p>
          </div>

          <div className="mt-14 h-px bg-line" />

          <div className="mt-16 grid gap-10 md:grid-cols-[1fr_250px]">
            <nav aria-label="Explore">
              <p className={label}>Explore</p>
              <ul className="mt-4 flex max-w-[300px] flex-wrap gap-x-4 gap-y-3 text-[13px] text-muted-fg">
                {explore.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href} className="transition-colors hover:text-fg">
                        {l.label}
                      </a>
                    ) : (
                      <button type="button" onClick={l.onClick} className="transition-colors hover:text-fg">
                        {l.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className={label}>Elsewhere</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {elsewhere.map(({ label: l, href, icon: Icon }) => (
                  <li key={l}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      aria-label={l}
                      title={l}
                      className="grid size-10 place-items-center rounded-md border border-line bg-chip text-fg/75 transition-colors hover:text-fg"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.6} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle md:flex-row md:justify-between">
            <span>
              © {SITE.year} {PROFILE.name}. {FOOTER.rights}
            </span>
            <span>{FOOTER.signoff}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
