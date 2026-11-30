"use client";

import { useState } from "react";
import type { AppId } from "@/lib/types";
import { appVisuals, AppTile } from "./app-visuals";
import AboutApp from "./apps/about";
import ContactApp from "./apps/contact";
import ExperienceApp from "./apps/experience";
import GitHubApp from "./apps/github";
import OpenSourceApp from "./apps/open-source";
import ProjectsApp from "./apps/projects";
import ResumeApp from "./apps/resume";
import SkillsApp from "./apps/skills";

type AppWindowProps = {
  app: AppId;
  onClose: () => void;
  onMinimize: () => void;
  onOpenApp: (id: AppId) => void;
  notify: (message: string) => void;
};

export default function AppWindow({
  app,
  onClose,
  onMinimize,
  onOpenApp,
  notify,
}: AppWindowProps) {
  const [maximized, setMaximized] = useState(false);
  const title = appVisuals[app].label;

  const windowClass = maximized
    ? "fixed left-2 right-2 top-9 bottom-16 z-40 flex flex-col overflow-hidden rounded-[16px] border border-white/15 bg-[#0a0c12]/95 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl animate-window-in sm:left-4 sm:right-4 sm:top-11 sm:bottom-20 lg:left-4 lg:right-4 lg:bottom-24 lg:top-12"
    : "fixed left-2 right-2 top-9 bottom-20 z-40 flex flex-col overflow-hidden rounded-[18px] border border-white/15 bg-[#0a0c12]/95 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl animate-window-in sm:left-6 sm:right-6 sm:top-12 sm:bottom-24 lg:left-1/2 lg:right-auto lg:top-1/2 lg:h-[min(760px,78dvh)] lg:w-[min(1120px,90vw)] lg:-translate-x-1/2 lg:-translate-y-1/2";

  return (
    <div
      className={`${windowClass} app-surface`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-white/10 bg-white/[0.045] px-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <TrafficLight
            className="bg-[#ff5f57]"
            label="Close window"
            symbol="×"
            onClick={onClose}
          />
          <TrafficLight
            className="bg-[#febc2e]"
            label="Minimize window"
            symbol="−"
            onClick={onMinimize}
          />
          <TrafficLight
            className="bg-[#28c840]"
            label={maximized ? "Restore window" : "Maximize window"}
            symbol={maximized ? "↙" : "↗"}
            onClick={() => setMaximized((value) => !value)}
          />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-[11.5px] font-medium text-white/55">
          <AppTile id={app} size={16} />
          <span className="truncate">{title}</span>
        </div>

        <div className="w-[52px]" aria-hidden />
      </div>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto bg-[#0a0c12]">
        <div className="mx-auto min-h-full w-full max-w-[920px] bg-[radial-gradient(120%_60%_at_15%_0%,rgba(56,189,248,0.09),transparent_60%)] px-5 pb-10 pt-5 sm:px-7 sm:pt-6">
          {app === "about" ? <AboutApp onOpenApp={onOpenApp} /> : null}
          {app === "projects" ? <ProjectsApp /> : null}
          {app === "github" ? <GitHubApp onOpenApp={onOpenApp} /> : null}
          {app === "resume" ? <ResumeApp /> : null}
          {app === "skills" ? <SkillsApp /> : null}
          {app === "experience" ? <ExperienceApp /> : null}
          {app === "contact" ? <ContactApp notify={notify} /> : null}
          {app === "opensource" ? <OpenSourceApp /> : null}
        </div>
      </div>
    </div>
  );
}

function TrafficLight({
  className,
  label,
  symbol,
  onClick,
}: {
  className: string;
  label: string;
  symbol: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`group grid h-3 w-3 place-items-center rounded-full ${className} transition hover:brightness-110 active:brightness-90`}
    >
      <span className="text-[8px] font-bold leading-none text-black/60 opacity-0 transition group-hover:opacity-100">
        {symbol}
      </span>
    </button>
  );
}
