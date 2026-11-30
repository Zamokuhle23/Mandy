"use client";

import { mailtoHref } from "@/lib/config";
import { useContent } from "@/lib/content-context";
import { ArrowUpRight, CopyIcon, GitHubGlyph } from "../icons";
import {
  Card,
  SectionLabel,
  primaryButton,
  secondaryButton,
  subtleButton,
} from "./ui";

type ContactAppProps = {
  notify: (message: string) => void;
};

export default function ContactApp({ notify }: ContactAppProps) {
  const { profile } = useContent();

  async function copyEmail() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      notify("Email copied");
    } catch {
      notify("Could not copy email");
    }
  }

  return (
    <>
      <div className="glass relative overflow-hidden rounded-[28px] p-5">
        <span className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#22c55e]/25 blur-2xl" />
        <div className="relative">
          <SectionLabel>Contact</SectionLabel>
          <h3 className="mt-1.5 text-[23px] font-semibold tracking-[-0.03em]">
            {profile.name}
          </h3>
          <p className="mt-1 text-[12px] text-white/55">
            Software Engineer · AI Engineer
          </p>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {profile.availability}
          </div>
        </div>
      </div>

      <Card className="mt-3">
        <SectionLabel>Email</SectionLabel>
        <p className="mt-2 break-all text-[13px] font-medium text-white/75">
          {profile.email}
        </p>
        <div className="mt-1 text-[11.5px] leading-snug text-white/40">
          Based in {profile.location} · open to remote roles worldwide
        </div>
      </Card>

      <div className="mt-3 grid gap-2.5">
        <a
          href={mailtoHref(profile.email, "Hello Zamokuhle")}
          className={primaryButton}
        >
          Email me
        </a>
        <button type="button" onClick={copyEmail} className={subtleButton}>
          <CopyIcon className="h-3.5 w-3.5" />
          Copy email address
        </button>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryButton}
        >
          <GitHubGlyph className="h-4 w-4" />
          GitHub profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        {profile.linkedin ? (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>

      <Card className="mt-3">
        <SectionLabel>Best fit</SectionLabel>
        <p className="mt-2 text-[12px] leading-relaxed text-white/60">
          Software engineering, AI engineering and Python backend roles where I
          can build practical systems and work across the stack.
        </p>
      </Card>
    </>
  );
}
