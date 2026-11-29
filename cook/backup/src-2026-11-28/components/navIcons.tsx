import type { ReactNode } from "react";
import type { NavIcon } from "../data/portfolio";
import { AwardIcon, BriefcaseIcon, CapIcon, FolderIcon, HomeIcon, LayersIcon } from "./icons";

const ICONS: Record<NavIcon, (size?: number) => ReactNode> = {
  home: (s) => <HomeIcon size={s} />,
  layers: (s) => <LayersIcon size={s} />,
  cap: (s) => <CapIcon size={s} />,
  folder: (s) => <FolderIcon size={s} />,
  briefcase: (s) => <BriefcaseIcon size={s} />,
  award: (s) => <AwardIcon size={s} />,
};

export const navIcon = (name: NavIcon, size?: number) => ICONS[name](size);
