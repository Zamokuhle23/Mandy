"use client";

import { mailtoHref } from "@/lib/config";
import { useContent } from "@/lib/content-context";
import { ArrowUpRight, DownloadIcon, GitHubGlyph } from "../icons";
import {
  Bullets,
  Card,
  SectionLabel,
  Tag,
  primaryButton,
  subtleButton,
} from "./ui";

export default function ResumeApp() {
  const { profile, experience, projects, skills, education, certifications } =
    useContent();
  const resumeProjects = projects.filter((project) =>
    [
      "autonomous-job-search",
      "fundzaai",
      "smartadapter",
      "qinance",
    ].includes(project.id),
  );

  return (
    <>
      <Card className="relative overflow-hidden">
        <span className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#f59e0b]/20 blur-2xl" />
        <div className="relative">
          <SectionLabel>Curriculum vitae</SectionLabel>
          <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.03em]">
            {profile.name}
          </h3>
          <p className="mt-1 text-[12px] leading-snug text-white/55">
            {profile.title}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={profile.resumeFile}
              download="Zamokuhle-Masondo-CV.pdf"
              className={primaryButton}
            >
              Download CV
              <DownloadIcon className="h-4 w-4" />
            </a>
            <a
              href={mailtoHref(profile.email, "Hello Zamokuhle")}
              className={subtleButton}
            >
              Email me
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={subtleButton}
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
          <p className="mt-2.5 text-[10.5px] text-white/35">
            PDF CV · 3 pages · updated resume
          </p>
        </div>
      </Card>

      <Card className="mt-3">
        <SectionLabel>Professional summary</SectionLabel>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/70">
          {profile.resumeSummary}
        </p>
      </Card>

      <div className="mt-5">
        <SectionLabel>Experience</SectionLabel>
        <div className="mt-2.5 space-y-3">
          {experience.map((item) => (
            <Card key={`${item.company}-${item.role}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13.5px] font-semibold">{item.role}</p>
                  <p className="mt-0.5 text-[11.5px] text-white/55">
                    {item.company}
                  </p>
                </div>
                <span className="shrink-0 text-right text-[10px] leading-snug text-white/35">
                  {item.period}
                  <br />
                  {item.location}
                </span>
              </div>
              <div className="mt-3">
                <Bullets items={item.bullets.slice(0, 4)} />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <SectionLabel>Selected projects</SectionLabel>
        <div className="mt-2.5 space-y-2.5">
          {resumeProjects.map((project) => (
            <Card key={project.id} className="p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-semibold">{project.name}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/50">
                    {project.tagline}
                  </p>
                </div>
                <Tag>{project.status}</Tag>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 5).map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <SectionLabel>Technical skills</SectionLabel>
        <Card className="mt-2.5">
          <div className="space-y-3">
            {skills.map((group) => (
              <div key={group.name}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/35">
                  {group.name}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-white/65">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-3">
        <Card>
          <SectionLabel>Education</SectionLabel>
          <p className="mt-2 text-[13px] font-semibold">{education.degree}</p>
          <p className="mt-0.5 text-[11.5px] text-white/55">
            {education.school} · {education.location}
          </p>
          <p className="mt-1.5 text-[11.5px] text-white/45">
            {education.period} · GPA {education.gpa}
          </p>
          <p className="mt-2 text-[11.5px] leading-snug text-white/50">
            {education.note}
          </p>
        </Card>

        {certifications.map((certification) => (
          <Card key={certification.issuer}>
            <SectionLabel>Certifications</SectionLabel>
            <p className="mt-2 text-[12.5px] font-semibold">
              {certification.issuer}
            </p>
            <ul className="mt-2 space-y-1.5">
              {certification.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-[11.5px] leading-snug text-white/55"
                >
                  <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-amber-300/60" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <a
          href={profile.resumeFile}
          download="Zamokuhle-Masondo-CV.pdf"
          className={primaryButton}
        >
          Download CV
          <DownloadIcon className="h-4 w-4" />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={subtleButton}
        >
          <GitHubGlyph className="h-3.5 w-3.5" />
          GitHub
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </>
  );
}
