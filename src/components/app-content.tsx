"use client";

import type { AppId } from "@/lib/types";
import AboutApp from "./apps/about";
import ContactApp from "./apps/contact";
import ExperienceApp from "./apps/experience";
import GitHubApp from "./apps/github";
import OpenSourceApp from "./apps/open-source";
import ProjectsApp from "./apps/projects";
import ResumeApp from "./apps/resume";
import SkillsApp from "./apps/skills";

type AppContentProps = {
  app: AppId;
  onOpenApp: (id: AppId) => void;
  notify: (message: string) => void;
};

export default function AppContent({
  app,
  onOpenApp,
  notify,
}: AppContentProps) {
  return (
    <>
      {app === "about" ? <AboutApp onOpenApp={onOpenApp} /> : null}
      {app === "projects" ? <ProjectsApp /> : null}
      {app === "github" ? <GitHubApp onOpenApp={onOpenApp} /> : null}
      {app === "resume" ? <ResumeApp /> : null}
      {app === "skills" ? <SkillsApp /> : null}
      {app === "experience" ? <ExperienceApp /> : null}
      {app === "contact" ? <ContactApp notify={notify} /> : null}
      {app === "opensource" ? <OpenSourceApp /> : null}
    </>
  );
}
