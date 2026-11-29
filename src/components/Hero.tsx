import { BadgeCheck, FileDown, Mail, Sparkles, Volume2 } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/portfolio";
import { LinkedInIcon, ScribbleArrow } from "./Icons";
import Reveal from "./Reveal";
import RoleRotator from "./RoleRotator";

const roundBtn =
  "grid size-9 place-items-center rounded-full border border-line text-muted-fg transition-colors duration-200 hover:text-fg";

function speakName() {
  try {
    const u = new SpeechSynthesisUtterance(PROFILE.name);
    u.lang = "en-IN";
    window.speechSynthesis.speak(u);
  } catch {
    /* speech unavailable */
  }
}

export default function Hero() {
  const [bannerOk, setBannerOk] = useState(true);
  const [photoOk, setPhotoOk] = useState(true);

  const socials = [
    { label: "LinkedIn", href: PROFILE.linkedin, icon: LinkedInIcon },
    { label: "Email", href: `mailto:${PROFILE.email}`, icon: Mail },
  ];

  return (
    <section aria-label="Profile">
      {/* banner */}
      <div className="relative mt-16 h-[180px] overflow-hidden rounded-2xl md:mt-10 md:h-80">
        <div className="banner-sky absolute inset-0" aria-hidden="true">
          <div className="banner-stars absolute inset-0" />
          <svg className="absolute inset-x-0 bottom-0 h-[62%] w-full" viewBox="0 0 768 200" preserveAspectRatio="none">
            <path d="M0 120 L60 96 L118 112 L176 70 L230 98 L292 58 L350 92 L404 64 L470 100 L530 74 L600 104 L662 80 L720 96 L768 86 V200 H0Z" fill="#163240" opacity="0.7" />
            <path d="M0 150 L48 132 L102 146 L150 116 L196 138 L248 108 L286 126 L330 92 L352 98 L372 84 L392 100 L436 130 L498 118 L556 140 L616 122 L676 146 L732 128 L768 138 V200 H0Z" fill="#0d1f29" />
            <path d="M0 178 L70 164 L140 176 L222 158 L300 172 L380 160 L470 176 L560 162 L640 174 L768 160 V200 H0Z" fill="#070d12" />
            <path d="M367 86 h10 v-14 l-5 -6 l-5 6Z" fill="#0d1f29" />
          </svg>
        </div>
        {bannerOk && (
          <video
            src={PROFILE.banner}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setBannerOk(false)}
          />
        )}
      </div>

      {/* avatar row */}
      <div className="relative flex flex-wrap items-end justify-between gap-x-3 gap-y-3">
        <div className="relative flex items-end gap-3">
          <div className="relative -mt-12 ml-4 md:-mt-20 md:ml-10">
            <div className="grid size-24 place-items-center overflow-hidden rounded-full bg-muted ring-4 ring-bg md:size-[140px]">
              {photoOk ? (
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="size-full object-cover"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <span className="font-serif text-4xl italic text-muted-fg md:text-6xl" aria-label={PROFILE.name}>
                  {PROFILE.initials}
                </span>
              )}
            </div>

            {/* handwritten note, desktop only */}
            <div className="pointer-events-none absolute -top-2 -left-[150px] hidden select-none lg:block" aria-hidden="true">
              <span className="block -rotate-[8deg] font-hand text-2xl uppercase tracking-wide text-muted-fg">
                {PROFILE.note}
              </span>
              <ScribbleArrow className="ml-9 h-[60px] w-[70px] text-muted-fg" />
            </div>
          </div>

          <div className="mb-1 flex gap-2 md:mb-2">
            {PROFILE.resume ? (
              <a href={PROFILE.resume} download className={roundBtn} aria-label="Download resume" title="Download resume">
                <FileDown className="size-4" strokeWidth={1.75} />
              </a>
            ) : (
              <a
                href={`mailto:${PROFILE.email}?subject=Resume%20request`}
                className={roundBtn}
                aria-label="Request resume by email"
                title="Request resume"
              >
                <FileDown className="size-4" strokeWidth={1.75} />
              </a>
            )}
            <button type="button" onClick={speakName} className={roundBtn} aria-label="Hear how my name is pronounced" title="Pronounce name">
              <Volume2 className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <span className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-chip px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-fg md:mb-2 md:text-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {PROFILE.availability}
        </span>
      </div>

      <Reveal className="mt-4">
        <h1 className="flex items-center gap-2 font-serif text-3xl italic leading-tight tracking-tight text-fg">
          {PROFILE.name}
          <BadgeCheck className="size-5 fill-select text-bg" strokeWidth={2} aria-label="Verified" />
        </h1>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2 text-lg leading-8 text-subtle md:text-xl">
          <span>I'm a</span>
          <RoleRotator roles={PROFILE.rotatingRoles} />
          <span className="whitespace-nowrap">
            &amp; <span className="ml-1 font-semibold text-fg">{PROFILE.staticRole}</span>
          </span>
        </p>

        <p className="mt-2 text-[15px] text-fg/90 md:text-base">{PROFILE.tagline}</p>

        <ul className="mt-4 flex items-center gap-4">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="block text-fg/80 transition-colors duration-200 hover:text-fg"
              >
                <Icon className="size-6" strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={PROFILE.building.url}
          target="_blank"
          rel="noreferrer"
          className="group mt-4 inline-flex items-center gap-3"
        >
          <span className="grid size-11 place-items-center rounded-full bg-fg text-bg">
            <Sparkles className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] text-subtle">{PROFILE.building.label}</span>
            <span className="text-sm font-medium text-fg">{PROFILE.building.title}</span>
            <span className="text-xs text-subtle transition-colors group-hover:text-muted-fg">{PROFILE.building.detail}</span>
          </span>
        </a>
      </Reveal>
    </section>
  );
}
