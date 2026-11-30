"use client";

import type { Project, ProjectStatusTone } from "@/lib/types";
import { ArrowRight } from "./icons";

type InfoWidgetProps = {
  label: string;
  title: string;
  detail: string;
  onClick: () => void;
};

export function InfoWidget({ label, title, detail, onClick }: InfoWidgetProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass group relative overflow-hidden rounded-[22px] p-4 text-left transition active:scale-[0.985]"
    >
      <span className="absolute -right-6 -top-8 h-20 w-20 rounded-full bg-white/10 blur-2xl" />
      <div className="relative">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.15em] text-white/40">
          {label}
        </p>
        <p className="mt-2 text-[12.5px] font-semibold leading-snug text-white/85">
          {title}
        </p>
        <p className="mt-1 text-[10.5px] leading-snug text-white/45">
          {detail}
        </p>
        <ArrowRight className="mt-3 h-3.5 w-3.5 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-white/60" />
      </div>
    </button>
  );
}

const toneColors: Record<ProjectStatusTone, string> = {
  active: "bg-emerald-300",
  public: "bg-sky-300",
  prototype: "bg-amber-300",
  private: "bg-violet-300",
};

type SelectedWorkPanelProps = {
  projects: Project[];
  onOpenProjects: () => void;
};

export function SelectedWorkPanel({
  projects,
  onOpenProjects,
}: SelectedWorkPanelProps) {
  return (
    <section className="glass flex flex-1 flex-col rounded-[26px] p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Selected work
        </p>
        <button
          type="button"
          onClick={onOpenProjects}
          className="text-[10px] font-semibold text-white/40 transition hover:text-white/80"
        >
          View all
        </button>
      </div>

      <div className="mt-2.5 flex flex-1 flex-col justify-center">
        {projects.slice(0, 4).map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={onOpenProjects}
            className="group flex items-center gap-3 border-b border-white/5 py-2.5 text-left last:border-0"
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${toneColors[project.statusTone]}`}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-semibold text-white/80">
                {project.name}
              </span>
              <span className="mt-0.5 block truncate text-[10px] text-white/35">
                {project.tagline}
              </span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/20 transition group-hover:translate-x-0.5 group-hover:text-white/55" />
          </button>
        ))}
      </div>
    </section>
  );
}
