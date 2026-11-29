import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export default function SectionHeading({
  icon: Icon,
  children,
  right,
}: {
  icon: LucideIcon;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="flex items-center gap-2.5 font-serif text-4xl italic leading-none tracking-tight text-fg">
        <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {children}
      </h2>
      {right}
    </div>
  );
}
