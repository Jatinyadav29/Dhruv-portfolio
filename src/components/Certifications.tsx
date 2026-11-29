import { ArrowUpRight, Award } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { CERTIFICATIONS, type Certification } from "../data/portfolio";
import { reducedMotion } from "../lib";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function IssuerLogo({ cert }: { cert: Certification }) {
  const [ok, setOk] = useState(Boolean(cert.logo));
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-chip" aria-hidden="true">
      {ok ? (
        <img src={cert.logo} alt="" className="size-[22px]" onError={() => setOk(false)} />
      ) : (
        <span className="grid size-[22px] place-items-center rounded-full bg-muted text-[11px] font-semibold text-muted-fg">
          {cert.issuer.replace(/^.*\(/, "").charAt(0)}
        </span>
      )}
    </span>
  );
}

function CertRow({ cert }: { cert: Certification }) {
  return (
    <div className="relative flex flex-col gap-3 rounded-xl border border-line-strong bg-card px-4 py-3.5 transition-colors duration-200 hover:bg-card-hover sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
        <IssuerLogo cert={cert} />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-fg md:truncate" title={cert.title}>
            {cert.title}
          </h3>
          <p className="mt-0.5 text-xs text-subtle">
            {cert.issuer} · Issued {cert.issued}
          </p>
          {cert.credentialId && <p className="mt-0.5 font-mono text-[11px] text-faint">ID: {cert.credentialId}</p>}
          {cert.skills && cert.skills.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Skills">
              {cert.skills.map((s) => (
                <li key={s} className="rounded-full border border-line px-2 py-0.5 text-[11px] leading-4 text-muted-fg">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {/* the ::after overlay stretches the link over the whole row so the full card is tappable */}
      <a
        href={cert.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Show credential: ${cert.title} (opens in a new tab)`}
        className="ml-[52px] inline-flex w-fit shrink-0 items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-muted-fg transition-colors duration-200 after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:bg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-select sm:ml-0"
      >
        Show credential
        <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Certifications() {
  return (
    <Reveal as="section" id="certifications" className="mt-14 scroll-mt-6">
      <SectionHeading icon={Award}>Licenses &amp; Certifications</SectionHeading>
      <ul className="space-y-2.5">
        {CERTIFICATIONS.map((c, i) => (
          <motion.li
            key={c.url}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.07 }}
          >
            <CertRow cert={c} />
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}
