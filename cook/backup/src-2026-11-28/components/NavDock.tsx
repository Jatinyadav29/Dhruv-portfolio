import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { SECTIONS } from "../data/portfolio";
import { scrollToSection } from "./CommandPalette";
import { navIcon } from "./navIcons";

export default function NavDock() {
  const [active, setActive] = useState("top");
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname !== "/") return setActive("projects");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = innerHeight * 0.4;
        let current = "top";
        for (const { id } of SECTIONS.slice(1)) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < line) current = id;
        }
        if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1].id;
        setActive(current);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const go = (id: string) => (pathname === "/" ? scrollToSection(id) : navigate(`/#${id}`));

  const btn = (isActive: boolean) =>
    `group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${
      isActive ? "bg-fg text-bg shadow-md" : "text-muted hover:bg-fg/10 hover:text-fg"
    }`;

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-max items-center gap-1 rounded-full border border-line bg-chip/85 p-1.5 shadow-xl backdrop-blur-md lg:sticky lg:inset-x-auto lg:top-24 lg:bottom-auto lg:mx-0 lg:flex-col"
    >
      {SECTIONS.map((item) => (
        <button key={item.id} type="button" aria-label={item.navLabel} onClick={() => go(item.id)} className={btn(active === item.id)}>
          {navIcon(item.icon)}
          <Tip>{item.navLabel}</Tip>
        </button>
      ))}
    </nav>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-chip px-2 py-1 font-mono text-[10px] text-fg opacity-0 shadow transition-opacity duration-150 group-hover:opacity-100 lg:top-1/2 lg:left-auto lg:right-12 lg:-translate-x-0 lg:-translate-y-1/2">
      {children}
    </span>
  );
}
