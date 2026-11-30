"use client";

import type { AppId } from "@/lib/types";
import { appVisuals, AppTile } from "./app-visuals";

const apps: AppId[] = [
  "about",
  "projects",
  "resume",
  "contact",
  "skills",
  "experience",
  "github",
  "opensource",
];

type AppGridProps = {
  onOpenApp: (id: AppId) => void;
};

export default function AppGrid({ onOpenApp }: AppGridProps) {
  return (
    <section className="glass rounded-[26px] p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Applications
        </p>
        <span className="text-[9.5px] font-medium text-white/25">
          Click to open
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-4 gap-x-1.5 gap-y-2.5">
        {apps.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onOpenApp(id)}
            className="group flex flex-col items-center gap-1.5 rounded-xl px-1 py-1.5 transition hover:bg-white/5 active:scale-95"
          >
            <AppTile
              id={id}
              size={52}
              className="transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-105"
            />
            <span className="text-center text-[9.5px] font-medium leading-tight tracking-tight text-white/80">
              {appVisuals[id].label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
