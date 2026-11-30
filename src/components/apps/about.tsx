"use client";

import { useContent } from "@/lib/content-context";
import type { AppId } from "@/lib/types";
import { ArrowRight, ArrowUpRight } from "../icons";
import {
  Card,
  SectionLabel,
  Tag,
  primaryButton,
  secondaryButton,
  subtleButton,
} from "./ui";

type AboutAppProps = {
  onOpenApp: (id: AppId) => void;
};

export default function AboutApp({ onOpenApp }: AboutAppProps) {
  const { profile } = useContent();
  const initials = profile.name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");

  return (
    <>
      <div className="flex flex-col items-center pt-1 text-center">
        <span className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-[30px] font-semibold tracking-wide shadow-[0_20px_45px_-18px_rgba(99,102,241,0.9)] ring-4 ring-white/10">
          <span className="absolute inset-0 bg-[radial-gradient(90%_60%_at_20%_0%,rgba(255,255,255,0.4),transparent_60%)]" />
          <span className="relative">{initials}</span>
        </span>
        <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.025em]">
          {profile.name}
        </h3>
        <p className="mt-1 max-w-[290px] text-[12.5px] leading-snug text-white/55">
          {profile.title}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11.5px] text-white/45">
          <span>{profile.location}</span>
          <span className="h-1 w-1 rounded-full bg-white/25" />
          <span className="text-emerald-300/80">{profile.availability}</span>
        </div>
      </div>

      <Card className="mt-5">
        <SectionLabel>Profile</SectionLabel>
        <div className="mt-3 space-y-3">
          {profile.summary.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[12.5px] leading-relaxed text-white/70"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <Card className="p-3.5">
          <SectionLabel>Currently</SectionLabel>
          <p className="mt-2 text-[12.5px] font-medium leading-snug text-white/80">
            AI Engineer at Talenteam
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-white/45">
            Remote · international team
          </p>
        </Card>
        <Card className="p-3.5">
          <SectionLabel>Education</SectionLabel>
          <p className="mt-2 text-[12.5px] font-medium leading-snug text-white/80">
            BSc Software Engineering
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-white/45">
            Kazan Federal University · 91.6% GPA
          </p>
        </Card>
      </div>

      <Card className="mt-3 p-3.5">
        <SectionLabel>Focus</SectionLabel>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <Tag>Python</Tag>
          <Tag>AI engineering</Tag>
          <Tag>LLM applications</Tag>
          <Tag>Agentic systems</Tag>
          <Tag>Backend architecture</Tag>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOpenApp("projects")}
          className={primaryButton}
        >
          View projects
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onOpenApp("resume")}
          className={secondaryButton}
        >
          View resume
        </button>
      </div>

      <button
        type="button"
        onClick={() => onOpenApp("contact")}
        className={`${subtleButton} mt-2.5 w-full`}
      >
        Contact me
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </>
  );
}
