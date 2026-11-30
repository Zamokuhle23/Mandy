"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-context";
import type { Project } from "@/lib/types";
import { ArrowRight, ArrowUpRight, CodeGlyph } from "../icons";
import {
  Card,
  ExternalLink,
  Intro,
  SectionLabel,
  StatusBadge,
  Tag,
  subtleButton,
} from "./ui";

export default function ProjectsApp() {
  const { projects } = useContent();
  const [selected, setSelected] = useState<Project | null>(null);

  if (selected) {
    return (
      <ProjectDetail
        project={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <>
      <Intro
        eyebrow="Selected work"
        title="Practical systems, built end to end."
        description="AI platforms, backend systems, robotics and payment infrastructure — with public repositories where available."
        accent="from-[#0ea5e9]/45 to-[#7c3aed]/35"
      />

      <div className="mt-4 grid items-start gap-3 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="glass overflow-hidden rounded-[24px]"
          >
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="block w-full text-left transition active:scale-[0.99]"
            >
              <div
                className={`relative h-[92px] overflow-hidden bg-gradient-to-br ${project.accent}`}
              >
                <span className="absolute -right-5 -top-10 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
                <span className="absolute -bottom-10 left-4 h-24 w-24 rounded-full bg-black/20 blur-2xl" />
                <CodeGlyph className="absolute right-4 top-4 h-8 w-8 text-white/35" />
                <div className="absolute bottom-3 left-4">
                  <StatusBadge tone={project.statusTone}>
                    {project.status}
                  </StatusBadge>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
                  {project.name}
                </h3>
                <p className="mt-1 text-[12px] leading-snug text-white/55">
                  {project.tagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                  {project.technologies.length > 4 ? (
                    <Tag>+{project.technologies.length - 4}</Tag>
                  ) : null}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11.5px] font-semibold text-white/55">
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </button>

            {project.links.length > 0 ? (
              <div className="flex flex-wrap gap-2 border-t border-white/10 px-3 py-3">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={subtleButton}
                  >
                    GitHub · {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}

function ProjectDetail({
  project,
  onBack,
}: {
  project: Project;
  onBack: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/60"
      >
        <span aria-hidden>←</span> All projects
      </button>

      <div
        className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${project.accent} p-5`}
      >
        <span className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
        <span className="absolute -bottom-16 left-0 h-40 w-40 rounded-full bg-black/20 blur-2xl" />
        <CodeGlyph className="absolute right-5 top-5 h-10 w-10 text-white/30" />
        <div className="relative">
          <StatusBadge tone={project.statusTone}>{project.status}</StatusBadge>
          <h3 className="mt-4 max-w-[250px] text-[24px] font-semibold leading-tight tracking-[-0.025em]">
            {project.name}
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-snug text-white/70">
            {project.tagline}
          </p>
        </div>
      </div>

      <Card className="mt-4">
        <SectionLabel>Overview</SectionLabel>
        <div className="mt-3 space-y-3">
          {project.description.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[12.5px] leading-relaxed text-white/70"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      <Card className="mt-3">
        <SectionLabel>Technologies</SectionLabel>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </Card>

      <div className="mt-3">
        {project.links.length > 0 ? (
          <div className="grid gap-2.5">
            {project.links.map((link) => (
              <ExternalLink key={link.url} href={link.url}>
                Open {link.label} on GitHub
              </ExternalLink>
            ))}
          </div>
        ) : (
          <Card className="text-center">
            <p className="text-[12px] leading-relaxed text-white/50">
              {project.statusTone === "private"
                ? "Private project — contact me to discuss the architecture and implementation."
                : "No public repository linked for this project."}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
