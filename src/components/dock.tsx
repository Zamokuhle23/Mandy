"use client";

import type { AppId } from "@/lib/types";
import { appVisuals, AppTile } from "./app-visuals";

const primaryDockApps: AppId[] = [
  "about",
  "projects",
  "resume",
  "contact",
  "github",
];

const extraDockApps: AppId[] = ["skills", "experience", "opensource"];

type DockProps = {
  openApp: AppId | null;
  minimized: boolean;
  onOpenApp: (id: AppId) => void;
};

export default function Dock({ openApp, minimized, onOpenApp }: DockProps) {
  return (
    <div className="fixed bottom-2 left-1/2 z-30 -translate-x-1/2 sm:bottom-3">
      <div className="flex items-end gap-1.5 rounded-[22px] border border-white/15 bg-[#0a0c12]/55 px-2.5 py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:gap-2 sm:px-3">
        {primaryDockApps.map((id) => (
          <DockButton
            key={id}
            id={id}
            open={openApp === id}
            minimized={minimized}
            onOpenApp={onOpenApp}
            className="flex"
          />
        ))}

        <span className="mx-0.5 hidden h-8 w-px self-center bg-white/10 sm:block" />

        {extraDockApps.map((id) => (
          <DockButton
            key={id}
            id={id}
            open={openApp === id}
            minimized={minimized}
            onOpenApp={onOpenApp}
            className="hidden sm:flex"
          />
        ))}
      </div>
    </div>
  );
}

function DockButton({
  id,
  open,
  minimized,
  onOpenApp,
  className,
}: {
  id: AppId;
  open: boolean;
  minimized: boolean;
  onOpenApp: (id: AppId) => void;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpenApp(id)}
      aria-label={`Open ${appVisuals[id].label}`}
      className={`group relative flex-col items-center transition duration-200 hover:-translate-y-2 hover:scale-110 active:scale-95 ${className}`}
    >
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/10 bg-black/75 px-2 py-1 text-[10px] font-medium text-white/85 opacity-0 shadow-lg backdrop-blur transition group-hover:opacity-100">
        {appVisuals[id].label}
      </span>
      <AppTile id={id} size={48} />
      <span
        className={`mt-1 h-1 w-1 rounded-full transition ${
          open
            ? minimized
              ? "bg-white/35"
              : "bg-white/85"
            : "bg-transparent"
        }`}
      />
    </button>
  );
}
