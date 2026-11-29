import { ArrowUpRight, FolderOpen, LayoutGrid, List } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { PROJECTS, PROJECTS_VISIBLE, TECH, type Project } from "../data/portfolio";
import { reducedMotion } from "../lib";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TechLogo from "./TechLogo";

const TONES = {
  green: "border-green-500 bg-green-300/20 text-green-200 light:text-green-800",
  red: "border-red-500 bg-red-300/20 text-red-200 light:text-red-800",
};
const DOTS = { green: "bg-green-500", red: "bg-red-500" };

function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-[6px] text-[13px] leading-none font-medium ${TONES[status.tone]}`}>
      <span className={`size-1.5 rounded-full ${DOTS[status.tone]}`} aria-hidden="true" />
      {status.label}
    </span>
  );
}

function Thumb({ project, className = "" }: { project: Project; className?: string }) {
  const [imgOk, setImgOk] = useState(true);
  const [videoOk, setVideoOk] = useState(true);
  const video = useRef<HTMLVideoElement>(null);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-chip ${className}`}
      onMouseEnter={() => {
        if (!reducedMotion) video.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        const v = video.current;
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      }}
    >
      <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-105">
        {imgOk ? (
          <img src={project.cover} alt="" className="size-full object-cover" onError={() => setImgOk(false)} />
        ) : (
          <div
            className="grid size-full place-items-center"
            style={{ background: `radial-gradient(120% 100% at 50% 0%, ${project.tint}, var(--chip) 72%)` }}
          >
            <span className="px-4 text-center font-serif text-2xl italic text-faint">{project.title}</span>
          </div>
        )}
      </div>
      {videoOk && (
        <video
          ref={video}
          src={project.video}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setVideoOk(false)}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function StackIcons({ stack }: { stack: string[] }) {
  return (
    <ul className="flex" aria-label="Built with">
      {stack.map((id, i) => (
        <li
          key={id}
          title={TECH[id].name}
          className={`grid size-9 place-items-center rounded-full border border-line bg-card text-fg ring-2 ring-bg ${i ? "-ml-2.5" : ""}`}
        >
          <span className="sr-only">{TECH[id].name}</span>
          <TechLogo tech={TECH[id]} className="size-5" />
        </li>
      ))}
    </ul>
  );
}

function GridCard({ project }: { project: Project }) {
  return (
    <a href={project.live} target="_blank" rel="noreferrer" className="group block" aria-label={`${project.name} (opens live site)`}>
      <Thumb project={project} className="aspect-[16/10]" />
      <div className="mt-6 flex items-start justify-between gap-3">
        <h3 className="font-serif text-3xl italic leading-none tracking-tight text-fg">{project.title}</h3>
        <ArrowUpRight
          className="mt-0.5 size-5 shrink-0 text-subtle transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 text-xs text-subtle">{project.category}</p>
      <p className="mt-4 line-clamp-2 text-sm leading-6 text-muted-fg/75">{project.description}</p>
      <div className="mt-5 flex items-center justify-between">
        <StackIcons stack={project.stack} />
        <StatusBadge status={project.status} />
      </div>
    </a>
  );
}

function ListRow({ project }: { project: Project }) {
  return (
    <a href={project.live} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-3" aria-label={`${project.name} (opens live site)`}>
      <Thumb project={project} className="aspect-[16/10] w-[120px] shrink-0" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-serif text-2xl italic leading-tight text-fg">{project.title}</h3>
        <p className="text-xs text-subtle">{project.category}</p>
      </div>
      <StatusBadge status={project.status} />
      <ArrowUpRight className="size-5 shrink-0 text-subtle transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}

export default function Projects() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? PROJECTS : PROJECTS.slice(0, PROJECTS_VISIBLE);

  const toggle = (
    <div className="flex items-center gap-3" role="group" aria-label="Project layout">
      {(
        [
          ["list", List],
          ["grid", LayoutGrid],
        ] as const
      ).map(([v, Icon]) => (
        <button
          key={v}
          type="button"
          onClick={() => setView(v)}
          aria-label={`${v} view`}
          aria-pressed={view === v}
          className={`transition-colors ${view === v ? "text-fg" : "text-subtle hover:text-muted-fg"}`}
        >
          <Icon className="size-6" strokeWidth={1.5} />
        </button>
      ))}
    </div>
  );

  return (
    <Reveal as="section" id="projects" className="mt-10 scroll-mt-6">
      <SectionHeading icon={FolderOpen} right={toggle}>
        Projects
      </SectionHeading>

      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
          <AnimatePresence initial={false}>
            {items.map((p) => (
              <motion.div
                key={p.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <GridCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="divide-y divide-line">
          {items.map((p) => (
            <ListRow key={p.slug} project={p} />
          ))}
        </div>
      )}

      {PROJECTS.length > PROJECTS_VISIBLE && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="rounded-md bg-muted px-3 py-1.5 text-[13px] font-medium text-fg transition-colors hover:bg-card-hover"
          >
            {showAll ? "Show fewer projects" : "Show all projects"}
          </button>
        </div>
      )}
    </Reveal>
  );
}
