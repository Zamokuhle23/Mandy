"use client";

import { useContent } from "@/lib/content-context";
import type { AppId } from "@/lib/types";
import { appVisuals, AppTile } from "./app-visuals";
import { ArrowRight, CodeGlyph, LayersGlyph } from "./icons";

type HomeScreenProps = {
  unlocked: boolean;
  onOpenApp: (id: AppId) => void;
};

const gridApps: AppId[] = [
  "about",
  "projects",
  "resume",
  "contact",
  "skills",
  "experience",
  "github",
  "opensource",
];

const dockApps: AppId[] = ["projects", "resume", "contact", "github"];

export default function HomeScreen({ unlocked, onOpenApp }: HomeScreenProps) {
  const { profile, projects } = useContent();

  return (
    <div
      className={`absolute inset-0 z-10 flex flex-col px-6 pb-6 pt-16 transition-all duration-700 ${
        unlocked
          ? "pointer-events-auto scale-100 opacity-100"
          : "pointer-events-none scale-[1.05] opacity-0"
      }`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <section className="glass relative overflow-hidden rounded-[28px] p-4">
        <span className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#38bdf8]/35 blur-3xl" />
        <span className="absolute -bottom-20 left-2 h-44 w-44 rounded-full bg-[#7c3aed]/35 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-8 right-2 text-[110px] font-black leading-none tracking-[-0.08em] text-white/[0.055]">
          {"</>"}
        </span>

        <div className="relative">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[8.5px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            {profile.availability.replace(/\.$/, "")}
          </div>

          <p className="mt-3 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.13em] text-white/45">
            {profile.title}
          </p>
          <h2 className="mt-1 max-w-[270px] text-[23px] font-semibold leading-[1.05] tracking-[-0.035em]">
            {profile.name}
          </h2>
          <p className="mt-1.5 max-w-[280px] text-[11px] leading-snug text-white/55">
            I build backend systems, AI applications and practical software.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenApp("resume")}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black transition active:scale-[0.98]"
            >
              View resume
              <ArrowRight className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onOpenApp("contact")}
              className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white/80 transition active:scale-[0.98]"
            >
              Contact
            </button>
          </div>
        </div>
      </section>

      <div className="mt-4 grid grid-cols-4 justify-items-center gap-x-2 gap-y-4">
        {gridApps.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onOpenApp(id)}
            className="flex w-full flex-col items-center gap-1.5 transition active:scale-95"
          >
            <AppTile id={id} size={54} />
            <span className="text-center text-[10px] font-medium leading-tight tracking-tight text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
              {appVisuals[id].label}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOpenApp("projects")}
          className="glass relative overflow-hidden rounded-[20px] p-3 text-left transition active:scale-[0.975]"
        >
          <span className="absolute -right-5 -top-6 h-20 w-20 rounded-full bg-[#3b82f6]/35 blur-2xl" />
          <div className="relative">
            <CodeGlyph className="h-5 w-5 text-white/80" />
            <p className="mt-1.5 text-[11.5px] font-semibold">Selected work</p>
            <p className="text-[10px] leading-snug text-white/55">
              {projects.length} projects · AI + backend
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenApp("skills")}
          className="glass relative overflow-hidden rounded-[20px] p-3 text-left transition active:scale-[0.975]"
        >
          <span className="absolute -right-5 -top-6 h-20 w-20 rounded-full bg-[#14b8a6]/35 blur-2xl" />
          <div className="relative">
            <LayersGlyph className="h-5 w-5 text-white/80" />
            <p className="mt-1.5 text-[11.5px] font-semibold">Core stack</p>
            <p className="text-[10px] leading-snug text-white/55">
              {profile.focus}
            </p>
          </div>
        </button>
      </div>

      <div className="mt-auto flex flex-col items-center">
        <div className="glass flex w-full items-center justify-around rounded-[30px] px-3 py-2.5">
          {dockApps.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenApp(id)}
              aria-label={appVisuals[id].label}
              className="transition active:scale-90"
            >
              <AppTile id={id} size={54} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
