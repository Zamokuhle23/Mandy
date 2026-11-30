"use client";

import { useContent } from "@/lib/content-context";
import { Card, Intro, SectionLabel, Tag } from "./ui";

const coreStack = [
  "Python",
  "TypeScript",
  "Django",
  "FastAPI",
  "LLMs",
  "RAG",
  "PostgreSQL",
  "Docker",
  "AWS",
];

export default function SkillsApp() {
  const { skills } = useContent();

  return (
    <>
      <Intro
        eyebrow="Technical skills"
        title="Backend, AI and infrastructure."
        description="The tools I use to design, build and ship production software."
        accent="from-[#34d399]/35 to-[#0f766e]/30"
      />

      <Card className="mt-3">
        <SectionLabel>Core stack</SectionLabel>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {coreStack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      </Card>

      <div className="mt-3 space-y-2.5">
        {skills.map((group) => (
          <Card key={group.name} className="p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12.5px] font-semibold">{group.name}</p>
              <span className="text-[10px] font-medium text-white/30">
                {group.items.length}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
