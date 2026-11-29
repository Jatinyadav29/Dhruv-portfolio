import { useState } from "react";
import { Link, useOutletContext } from "react-router";
import Banner from "../components/Banner";
import RoleRotator from "../components/RoleRotator";
import { TechTile } from "../components/TechIcons";
import {
  ArrowUpRight,
  CheckIcon,
  ClockIcon,
  FileIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  PinIcon,
  SunIcon,
} from "../components/icons";
import {
  ABOUT,
  CERTIFICATIONS,
  CONTACT,
  EDUCATION,
  LABELS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
  sectionTitle,
} from "../data/portfolio";
import type { LayoutCtx } from "../RootLayout";
import { Chip, Frame, MediaImage, Reveal, SectionTitle, StackPill } from "../shared";
import { useClock, useTheme } from "../theme";

const gmailHref = (email: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

export default function Home() {
  const { openPalette } = useOutletContext<LayoutCtx>();
  const { theme, toggleTheme } = useTheme();
  const { h12 } = useClock(PROFILE.timeZone);
  const [copied, setCopied] = useState(false);
  const [avatarOk, setAvatarOk] = useState(true);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main id="top" className="scroll-mt-4">
      <div className="md:pt-8">
        <Banner />
      </div>

      <div className="px-5 md:px-0">
        {/* profile row */}
        <Reveal className="relative -mt-12 flex flex-col items-center gap-3 text-center md:-mt-10 md:flex-row md:items-end md:justify-between md:gap-4 md:text-left">
          {PROFILE.note && (
            <span className="font-hand pointer-events-none absolute -top-2 -left-36 hidden -rotate-6 text-xl text-muted xl:block">
              {PROFILE.note}
              <svg className="mt-0.5 ml-3" width="90" height="10" viewBox="0 0 90 10" aria-hidden="true">
                <path d="M2 7 C 25 2, 55 2, 88 6" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          )}

          <div className="flex flex-col items-center gap-3 md:flex-row md:items-end md:gap-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-bg bg-chip shadow-xl md:h-28 md:w-28">
              {avatarOk ? (
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  onError={() => setAvatarOk(false)}
                  className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              ) : (
                // placeholder box until the real profile photo is added
                <span
                  role="img"
                  aria-label={`${LABELS.mediaPlaceholder}: ${PROFILE.photo}`}
                  className="flex h-full w-full items-center justify-center bg-linear-to-br from-fg/15 to-fg/5 font-hand text-4xl text-fg"
                >
                  {PROFILE.initials}
                </span>
              )}
            </div>
            <div className="md:pb-1">
              <h1 className="font-serif text-[34px] leading-none md:text-[40px]">{PROFILE.name}</h1>
              <p className="mt-0.5 text-[15px] text-muted">
                <RoleRotator roles={PROFILE.roles} />
              </p>
            </div>
          </div>

          <div className="absolute top-14 right-0 flex shrink-0 items-center gap-2 md:static md:pb-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="hidden h-9 items-center gap-1 rounded-lg border border-line bg-fg px-2.5 font-mono text-[11px] text-bg shadow-md transition-transform hover:-translate-y-0.5 sm:flex"
            >
              ⌘ K
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-fg text-bg shadow-md transition-transform hover:-translate-y-0.5 hover:rotate-12"
            >
              {theme === "dark" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            </button>
          </div>
        </Reveal>

        <Reveal delay={60} className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono md:justify-start text-[11.5px] text-muted">
          <span className="flex items-center gap-1">
            <PinIcon /> {PROFILE.location}
          </span>
          <span className="flex items-center gap-1 tabular-nums">
            <ClockIcon /> {h12} {PROFILE.timeZoneLabel}
          </span>
          {PROFILE.availability && (
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </span>
          )}
        </Reveal>

        {/* about */}
        <Reveal delay={120}>
          <ul className="mx-auto mt-10 max-w-[620px] space-y-4 text-center text-[15px] leading-relaxed text-muted md:mx-0 md:space-y-3 md:text-left">
            {ABOUT.map((line, i) => (
              <li key={i} className="md:flex md:gap-3">
                <span className="mt-[11px] hidden h-1 w-1 md:block shrink-0 rounded-full bg-muted/60" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* socials */}
        <Reveal delay={160} className="mt-10">
          <p className="mb-3 text-center text-sm text-muted md:text-left">
            {LABELS.socialsIntro} <b className="font-medium text-fg">{LABELS.socialsWord}</b>
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:justify-start">
            <Chip href={PROFILE.linkedin} icon={<LinkedInIcon size={15} />}>
              {LABELS.linkedin}
            </Chip>
            <Chip onClick={copyEmail} icon={copied ? <CheckIcon size={15} /> : <MailIcon size={15} />}>
              {copied ? LABELS.emailCopied : LABELS.email}
            </Chip>
            {PROFILE.resume && (
              <Chip href={PROFILE.resume} download={PROFILE.resumeFileName} icon={<FileIcon size={15} />}>
                {LABELS.resume}
              </Chip>
            )}
          </div>
        </Reveal>

        {/* skills */}
        <section id="stack" className="mt-20 scroll-mt-8">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 60} className={i > 0 ? "mt-10" : ""}>
              <SectionTitle>{g.title}</SectionTitle>
              {g.tiles && g.tiles.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2.5 md:justify-start">
                  {g.tiles.map((t) => (
                    <TechTile key={t.name} tech={t} />
                  ))}
                </div>
              )}
              {g.pills && g.pills.length > 0 && (
                <div className={`flex flex-wrap justify-center gap-2 md:justify-start ${g.tiles?.length ? "mt-3" : ""}`}>
                  {g.pills.map((l) => (
                    <span
                      key={l}
                      className="rounded-full border border-dashed border-fg/20 px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-fg"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </section>

        {/* education */}
        <section id="education" className="mt-20 scroll-mt-8">
          <Reveal>
            <SectionTitle>{sectionTitle("education")}</SectionTitle>
          </Reveal>
          <ol className="relative space-y-4 border-line md:ml-1 md:space-y-9 md:border-l">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.degree} delay={i * 80}>
                <li className="relative rounded-xl border border-line bg-card p-5 text-center md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pl-7 md:text-left">
                  <span className="absolute top-1.5 hidden md:block -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-bg bg-fg/70" />
                  <div className="flex flex-col items-center gap-1.5 md:flex-row md:flex-wrap md:items-baseline md:justify-between md:gap-2">
                    <h3 className="font-medium leading-snug">
                      {e.degree}
                      <span className="block text-sm text-muted md:inline md:text-base">
                        <span className="hidden md:inline"> · </span>
                        {e.school}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-muted">{e.period}</span>
                  </div>
                  {e.detail && <p className="mt-2.5 text-sm leading-relaxed text-muted">{e.detail}</p>}
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* projects */}
        <section id="projects" className="mt-20 scroll-mt-8">
          <Reveal>
            <div className="flex flex-col items-center md:flex-row md:items-baseline md:justify-between">
              <SectionTitle>{sectionTitle("projects")}</SectionTitle>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70} className={p.featured ? "sm:col-span-2" : ""}>
                <article className="group relative flex h-full flex-col rounded-xl border border-line bg-card p-5 text-center md:text-left transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_10px_40px_-12px_rgba(0,0,0,0.5)]">
                  <Link to={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="mb-5 block">
                    <Frame>
                      <MediaImage
                        src={p.media.cover}
                        alt=""
                        label={LABELS.mediaPlaceholder}
                        className={`block w-full bg-fg/5 object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                          p.featured ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
                        }`}
                      />
                    </Frame>
                  </Link>
                  <div className="flex flex-col items-center gap-2 md:flex-row md:items-start md:justify-between md:gap-3">
                    <div>
                      {p.tag && <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted">{p.tag}</span>}
                      <h3 className={`font-serif text-2xl leading-tight ${p.tag ? "mt-1" : ""}`}>{p.name}</h3>
                    </div>
                    {p.status && (
                      <span className="-order-1 flex items-center gap-1.5 rounded-full border border-emerald-500/30 md:order-none bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {p.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.brief}</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5 md:justify-start">
                    {p.stack.slice(0, 4).map((s) => (
                      <StackPill key={s}>{s}</StackPill>
                    ))}
                    {p.stack.length > 4 && <StackPill>+{p.stack.length - 4}</StackPill>}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-center gap-4 pt-5 text-[13px] md:justify-start">
                    <Link
                      to={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-chip px-3 py-1.5 font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-fg/25"
                    >
                      {LABELS.viewDetails}
                    </Link>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-muted hover:text-fg">
                        {LABELS.live} <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* work experience */}
        <section id="experience" className="mt-20 scroll-mt-8">
          <Reveal>
            <SectionTitle>{sectionTitle("experience")}</SectionTitle>
          </Reveal>
          <ol className="relative space-y-4 border-line md:ml-1 md:space-y-9 md:border-l">
            {WORK_EXPERIENCE.map((e, i) => (
              <Reveal key={`${e.org}-${e.role}`} delay={i * 80}>
                <li className="relative rounded-xl border border-line bg-card p-5 text-center md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pl-7 md:text-left">
                  <span className="absolute top-1.5 hidden md:block -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-bg bg-fg/70" />
                  <div className="flex flex-col items-center gap-1.5 md:flex-row md:flex-wrap md:items-baseline md:justify-between md:gap-2">
                    <h3 className="font-medium leading-snug">
                      {e.role}
                      <span className="block text-sm text-muted md:inline md:text-base">
                        <span className="hidden md:inline"> · </span>
                        {e.org}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-muted">
                      {e.period}
                      {e.duration && ` · ${e.duration}`}
                    </span>
                  </div>
                  {(e.type || e.location) && (
                    <p className="mt-1 font-mono text-[11px] text-muted">{[e.type, e.location].filter(Boolean).join(" · ")}</p>
                  )}
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                    {e.points.map((pt) => (
                      <li key={pt} className="md:flex md:gap-3">
                        <span className="mt-[9px] hidden h-1 w-1 md:block shrink-0 rounded-full bg-muted/60" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {e.credential && (
                    <p className="mt-3 font-mono text-[11px] text-muted">
                      {LABELS.credentialPrefix} <span className="text-fg/85">{e.credential}</span>
                    </p>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* licenses & certifications */}
        <section id="certifications" className="mt-20 scroll-mt-8">
          <Reveal>
            <SectionTitle>{sectionTitle("certifications")}</SectionTitle>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={`${c.issuer}-${c.title}`} delay={i * 70}>
                <article className="flex h-full flex-col rounded-xl border border-line bg-card p-5 text-center md:text-left transition-all duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-[0_10px_40px_-12px_rgba(0,0,0,0.5)]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted">{c.issuer}</span>
                  <h3 className="mt-1 font-serif text-2xl leading-tight">{c.title}</h3>
                  {c.date && <span className="mt-1 font-mono text-[11px] text-muted">{c.date}</span>}
                  {c.description && <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>}
                  {c.url && (
                    <div className="mt-auto flex justify-center pt-5 md:justify-start">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-chip px-3 py-1.5 text-[13px] font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-fg/25"
                      >
                        {c.urlLabel} <ArrowUpRight />
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* contact */}
        <Reveal className="mt-20">
          <div className="rounded-2xl border border-line bg-card p-6 text-center md:p-8">
            <p className="font-hand text-2xl text-muted">{CONTACT.heading}</p>
            {CONTACT.blurb && <p className="mx-auto mt-2 max-w-md text-sm text-muted">{CONTACT.blurb}</p>}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <a
                href={gmailHref(PROFILE.email)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Email ${PROFILE.name} via Gmail`}
                className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                <MailIcon size={15} />
                {CONTACT.emailButton}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${PROFILE.name} on LinkedIn`}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-chip px-4 py-2 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-fg/25"
              >
                <LinkedInIcon size={15} />
                {CONTACT.linkedinButton}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
