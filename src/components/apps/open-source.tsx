"use client";

import { useContent } from "@/lib/content-context";
import { ArrowUpRight, BranchGlyph, GitHubGlyph } from "../icons";
import {
  Bullets,
  Card,
  Intro,
  SectionLabel,
  primaryButton,
} from "./ui";

export default function OpenSourceApp() {
  const { profile, openSource } = useContent();

  return (
    <>
      <Intro
        eyebrow="Open source"
        title={openSource.project}
        description={openSource.summary}
        accent="from-[#f472b6]/35 to-[#7c3aed]/30"
      />

      <Card className="mt-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-gradient-to-br from-[#f472b6] via-[#db2777] to-[#7c3aed]">
            <BranchGlyph className="h-7 w-7" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold">
              Ivy · Unify AI ecosystem
            </p>
            <p className="text-[11.5px] text-white/45">
              Merged upstream contributions
            </p>
          </div>
        </div>

        <div className="mt-4">
          <Bullets items={openSource.details} />
        </div>
      </Card>

      <div className="mt-5">
        <SectionLabel>Merged pull requests</SectionLabel>
        <div className="mt-2.5 space-y-2.5">
          {openSource.pullRequests.map((pullRequest) => (
            <a
              key={pullRequest.number}
              href={pullRequest.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass block rounded-[20px] p-3.5 transition active:scale-[0.99]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-semibold">
                    Pull request #{pullRequest.number}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/45">
                    Merged {pullRequest.merged}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-200">
                  Merged
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-white/40">
                View contribution
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-2.5">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryButton}
        >
          <GitHubGlyph className="h-4 w-4" />
          Open GitHub profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </>
  );
}
