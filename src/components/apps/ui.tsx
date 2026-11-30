import type { ReactNode } from "react";
import type { ProjectStatusTone } from "@/lib/types";
import { ArrowUpRight } from "../icons";

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-[13px] font-semibold text-black transition active:scale-[0.98]";

export const secondaryButton =
  "glass inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[13px] font-semibold text-white/85 transition active:scale-[0.98]";

export const subtleButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[12px] font-semibold text-white/75 transition active:scale-[0.98]";

export const chipClass =
  "rounded-full border border-white/10 bg-white/[0.055] px-2.5 py-1 text-[10.5px] font-medium text-white/65";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass rounded-[24px] p-4 ${className}`}>{children}</div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/45">
      {children}
    </p>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className={chipClass}>{children}</span>;
}

export function Intro({
  eyebrow,
  title,
  description,
  accent = "from-[#38bdf8]/40 to-[#7c3aed]/30",
}: {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
}) {
  return (
    <div className="glass relative overflow-hidden rounded-[26px] p-4">
      <span
        className={`absolute -right-10 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${accent} blur-2xl`}
      />
      <div className="relative">
        <SectionLabel>{eyebrow}</SectionLabel>
        <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em]">
          {title}
        </p>
        <p className="mt-1 text-[12px] leading-snug text-white/60">
          {description}
        </p>
      </div>
    </div>
  );
}

export function StatusBadge({
  tone,
  children,
}: {
  tone: ProjectStatusTone;
  children: ReactNode;
}) {
  const tones = {
    active: "border-emerald-300/25 bg-emerald-400/12 text-emerald-200",
    public: "border-sky-300/25 bg-sky-400/12 text-sky-200",
    prototype: "border-amber-300/25 bg-amber-400/12 text-amber-200",
    private: "border-violet-300/25 bg-violet-400/12 text-violet-200",
  };

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function ExternalLink({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "subtle";
}) {
  const className =
    variant === "primary"
      ? primaryButton
      : variant === "subtle"
        ? subtleButton
        : secondaryButton;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 text-[12.5px] leading-relaxed text-white/65"
        >
          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/35" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
