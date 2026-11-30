"use client";

import { useContent } from "@/lib/content-context";
import { Bullets, Card, Intro, SectionLabel, Tag } from "./ui";

export default function ExperienceApp() {
  const { experience, education } = useContent();

  return (
    <>
      <Intro
        eyebrow="Experience"
        title="4+ years of engineering experience."
        description="Backend systems, AI applications and full-stack software across remote and founder-led teams."
        accent="from-[#818cf8]/35 to-[#312e81]/35"
      />

      <div className="mt-4 space-y-3">
        {experience.map((item) => (
          <Card key={`${item.company}-${item.role}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[14px] font-semibold">{item.role}</p>
                  {item.period.includes("Present") ? (
                    <Tag>Current</Tag>
                  ) : null}
                </div>
                <p className="mt-0.5 text-[12px] font-medium text-white/55">
                  {item.company}
                </p>
              </div>
              <div className="shrink-0 text-right text-[10px] leading-snug text-white/35">
                {item.period}
                <br />
                {item.location}
              </div>
            </div>

            <div className="mt-3">
              <Bullets items={item.bullets} />
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <SectionLabel>Education</SectionLabel>
        <p className="mt-2 text-[13.5px] font-semibold">{education.degree}</p>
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
    </>
  );
}
