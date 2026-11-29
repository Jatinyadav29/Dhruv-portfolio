import { CodeXml } from "lucide-react";
import { TECH, TECH_STACK } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TechLogo from "./TechLogo";

function Chip({ id, hidden }: { id: string; hidden?: boolean }) {
  const tech = TECH[id];
  return (
    <li
      aria-hidden={hidden || undefined}
      className="group mr-3 flex h-10 shrink-0 items-center gap-2 rounded-full border border-line bg-chip px-4 text-sm font-medium text-subtle transition duration-200 hover:scale-105 hover:text-fg"
    >
      <TechLogo tech={tech} className="size-5 text-fg" />
      {tech.name}
    </li>
  );
}

export default function TechStack() {
  return (
    <Reveal as="section" id="stack" className="mt-8">
      <SectionHeading icon={CodeXml}>Tech Stack</SectionHeading>
      <div className="marquee-mask overflow-hidden py-1">
        <ul className="marquee-track flex w-max" aria-label="Technologies">
          {TECH_STACK.map((id) => (
            <Chip key={id} id={id} />
          ))}
          {TECH_STACK.map((id) => (
            <Chip key={`dup-${id}`} id={id} hidden />
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
