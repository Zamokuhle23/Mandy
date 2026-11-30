"use client";

import { useContent } from "@/lib/content-context";
import type { AppId } from "@/lib/types";
import { ArrowRight } from "./icons";
import {
  primaryButton,
  secondaryButton,
  subtleButton,
} from "./apps/ui";

type ProfilePanelProps = {
  onOpenApp: (id: AppId) => void;
};

export default function ProfilePanel({ onOpenApp }: ProfilePanelProps) {
  const { profile } = useContent();
  const initials = profile.name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");

  return (
    <section className="glass relative flex h-full flex-1 flex-col overflow-hidden rounded-[28px] p-5 sm:p-6 lg:p-7">
      <span className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#38bdf8]/30 blur-3xl" />
      <span className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-[#7c3aed]/30 blur-3xl" />
      <div className="relative flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          <span>{profile.availability.replace(/\.$/, "")}</span>
          <span className="text-white/25">·</span>
          <span className="text-white/35">{profile.location}</span>
        </div>

        <div className="mt-5 flex items-start gap-4">
          <span className="relative grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-[24px] bg-gradient-to-br from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-[24px] font-semibold tracking-wide shadow-[0_20px_40px_-16px_rgba(99,102,241,0.9)] ring-1 ring-white/20 sm:h-[88px] sm:w-[88px] sm:text-[28px]">
            <span className="absolute inset-0 bg-[radial-gradient(90%_60%_at_20%_0%,rgba(255,255,255,0.45),transparent_60%)]" />
            <span className="relative">{initials}</span>
          </span>

          <div className="min-w-0">
            <p className="text-[9.5px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-white/40">
              {profile.title}
            </p>
            <h1 className="mt-1.5 text-[27px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[34px] lg:text-[38px]">
              {profile.name}
            </h1>
            <p className="mt-2 text-[11.5px] leading-snug text-white/50">
              {profile.currently}
            </p>
          </div>
        </div>

        <div className="mt-5 max-w-[590px] space-y-2.5">
          {profile.summary.slice(0, 2).map((paragraph) => (
            <p
              key={paragraph}
              className="text-[12.5px] leading-relaxed text-white/65"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("resume")}
            className={primaryButton}
          >
            View resume
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("projects")}
            className={secondaryButton}
          >
            Explore projects
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={subtleButton}
          >
            Contact
          </button>
        </div>

        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
          <Fact value="4+" label="Years experience" />
          <Fact value="91.6%" label="BSc GPA" />
          <Fact value="Remote" label="Worldwide" />
        </div>
      </div>
    </section>
  );
}

function Fact({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-[16px] font-semibold tracking-[-0.02em] text-white/85">
        {value}
      </p>
      <p className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/35">
        {label}
      </p>
    </div>
  );
}
