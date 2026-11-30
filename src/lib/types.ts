export type AppId =
  | "about"
  | "projects"
  | "github"
  | "resume"
  | "skills"
  | "experience"
  | "contact"
  | "opensource";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectStatusTone = "active" | "public" | "prototype" | "private";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string[];
  technologies: string[];
  status: string;
  statusTone: ProjectStatusTone;
  links: ProjectLink[];
  accent: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  gpa: string;
  note: string;
};

export type Certification = {
  issuer: string;
  items: string[];
};

export type PullRequest = {
  number: number;
  url: string;
  merged: string;
};

export type OpenSourceContribution = {
  project: string;
  summary: string;
  details: string[];
  pullRequests: PullRequest[];
};

export type Profile = {
  name: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string | null;
  summary: string[];
  resumeSummary: string;
  currently: string;
  focus: string;
  wallpaper: string;
  resumeFile: string;
};

export type Notification = {
  id: string;
  app: AppId;
  appName: string;
  time: string;
  title: string;
  body: string;
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: Education;
  certifications: Certification[];
  openSource: OpenSourceContribution;
  notifications: Notification[];
};
