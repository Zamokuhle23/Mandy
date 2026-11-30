import type { ReactNode } from "react";
import type { AppId } from "@/lib/types";
import {
  BranchGlyph,
  BriefcaseGlyph,
  CodeGlyph,
  DocumentGlyph,
  GitHubGlyph,
  LayersGlyph,
  MailGlyph,
  UserGlyph,
} from "./icons";

type Visual = {
  label: string;
  bg: string;
  icon: ReactNode;
  iconWrapper?: string;
};

export const appVisuals: Record<AppId, Visual> = {
  about: {
    label: "About",
    bg: "bg-gradient-to-br from-[#a78bfa] via-[#7c3aed] to-[#4f46e5]",
    icon: <UserGlyph className="h-full w-full" />,
  },
  projects: {
    label: "Projects",
    bg: "bg-gradient-to-br from-[#38bdf8] via-[#3b82f6] to-[#4f46e5]",
    icon: <CodeGlyph className="h-full w-full" />,
  },
  github: {
    label: "GitHub",
    bg: "bg-gradient-to-br from-[#2d2d33] to-[#0b0b0f]",
    icon: <GitHubGlyph className="h-full w-full" />,
  },
  resume: {
    label: "Resume",
    bg: "bg-gradient-to-br from-[#fbbf24] via-[#f59e0b] to-[#ea580c]",
    icon: <DocumentGlyph className="h-full w-full" />,
  },
  skills: {
    label: "Skills",
    bg: "bg-gradient-to-br from-[#34d399] via-[#0d9488] to-[#0f766e]",
    icon: <LayersGlyph className="h-full w-full" />,
  },
  experience: {
    label: "Experience",
    bg: "bg-gradient-to-br from-[#818cf8] via-[#4f46e5] to-[#312e81]",
    icon: <BriefcaseGlyph className="h-full w-full" />,
  },
  contact: {
    label: "Contact",
    bg: "bg-gradient-to-br from-[#4ade80] via-[#22c55e] to-[#15803d]",
    icon: <MailGlyph className="h-full w-full" />,
  },
  opensource: {
    label: "Open Source",
    bg: "bg-gradient-to-br from-[#f472b6] via-[#db2777] to-[#7c3aed]",
    icon: <BranchGlyph className="h-full w-full" />,
  },
};

type AppTileProps = {
  id: AppId;
  size?: number;
  className?: string;
};

export function AppTile({ id, size = 60, className = "" }: AppTileProps) {
  const visual = appVisuals[id];
  const radius = size >= 48 ? "rounded-[17px]" : "rounded-[10px]";

  return (
    <span
      className={`app-icon relative grid shrink-0 place-items-center overflow-hidden text-white ${radius} ${visual.bg} ${
        visual.iconWrapper ?? "[&_svg]:h-[56%] [&_svg]:w-[56%]"
      } ${className}`}
      style={{ width: size, height: size }}
    >
      {visual.icon}
    </span>
  );
}
