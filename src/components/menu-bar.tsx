"use client";

import { mailtoHref } from "@/lib/config";
import { useContent } from "@/lib/content-context";
import { formatClock } from "@/lib/time";
import type { AppId } from "@/lib/types";
import {
  BatteryIcon,
  CodeGlyph,
  GitHubGlyph,
  LinkedInGlyph,
  MailGlyph,
  WifiIcon,
} from "./icons";

type MenuBarProps = {
  now: Date | null;
  onOpenApp: (id: AppId) => void;
};

const menuApps: { id: AppId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function MenuBar({ now, onOpenApp }: MenuBarProps) {
  const { profile } = useContent();
  const date = now
    ? now.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "";

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-8 border-b border-white/10 bg-[#070a10]/55 text-[11.5px] text-white/85 backdrop-blur-2xl">
      <div className="mx-auto flex h-full max-w-[1480px] items-center gap-1 px-3 sm:px-4">
        <button
          type="button"
          onClick={() => onOpenApp("about")}
          className="flex items-center gap-1.5 rounded-md px-1.5 py-1 font-semibold transition hover:bg-white/10"
          aria-label="Open About"
        >
          <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-gradient-to-br from-[#38bdf8] via-[#6366f1] to-[#a855f7] text-white">
            <CodeGlyph className="h-2.5 w-2.5" />
          </span>
          <span className="hidden sm:inline">Zamokuhle</span>
        </button>

        <nav className="ml-1 hidden items-center gap-0.5 md:flex">
          {menuApps.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenApp(item.id)}
              className="rounded-md px-2 py-1 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 text-white/55">
          <span className="hidden items-center gap-1.5 whitespace-nowrap text-[10.5px] font-medium text-emerald-200/80 lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {profile.availability.replace(/\.$/, "")}
          </span>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="transition hover:text-white"
          >
            <GitHubGlyph className="h-3.5 w-3.5" />
          </a>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="transition hover:text-white"
            >
              <LinkedInGlyph className="h-3.5 w-3.5" />
            </a>
          ) : null}
          <a
            href={mailtoHref(profile.email, "Hello Zamokuhle")}
            aria-label="Email Zamokuhle"
            className="transition hover:text-white"
          >
            <MailGlyph className="h-3.5 w-3.5" />
          </a>

          <WifiIcon className="hidden h-3 w-4 sm:block" />
          <BatteryIcon className="hidden h-3 w-5 sm:block" />

          <span className="hidden text-[10.5px] text-white/45 md:inline">
            {date}
          </span>
          <span className="min-w-[34px] text-right font-medium tabular-nums text-white/85">
            {now ? formatClock(now) : "9:41"}
          </span>
        </div>
      </div>
    </header>
  );
}
