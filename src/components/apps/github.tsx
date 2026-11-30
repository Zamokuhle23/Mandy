"use client";

import { useEffect, useState } from "react";
import { useContent } from "@/lib/content-context";
import type { AppId } from "@/lib/types";
import { ArrowUpRight, GitHubGlyph } from "../icons";
import {
  Card,
  ExternalLink,
  Intro,
  SectionLabel,
  Tag,
  primaryButton,
  subtleButton,
} from "./ui";

type GitHubUser = {
  login: string;
  public_repos: number;
  html_url: string;
};

type GitHubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
};

type GitHubData = {
  user: GitHubUser;
  repos: GitHubRepo[];
};

type RepoView = {
  name: string;
  url: string;
  description: string;
  language: string | null;
  stars: number;
  forks: number;
};

const FEATURED = [
  {
    name: "smartadapter",
    language: "TypeScript",
    note: "Next.js and TypeScript frontend for the SmartAdapter learning platform.",
  },
  {
    name: "smartadapterBackend",
    language: "Python",
    note: "Django REST, Channels, Celery, Redis and pgvector backend.",
  },
  {
    name: "self_navigating",
    language: "Python",
    note: "Raspberry Pi self-driving car prototype with a Keras steering model.",
  },
  {
    name: "Ayulla",
    language: "Python",
    note: "Django REST API for doctor, patient and appointment management.",
  },
  {
    name: "Qinance-Backend",
    language: "Python",
    note: "Backend for the Qinance payment infrastructure initiative.",
  },
  {
    name: "Qinance-frontend-hackathon",
    language: "JavaScript",
    note: "Hackathon frontend for the Qinance initiative.",
  },
];

const HIDDEN_REPOS = new Set(["Mandy", "Zamokuhle23", "ivy"]);

type GitHubAppProps = {
  onOpenApp: (id: AppId) => void;
};

export default function GitHubApp({ onOpenApp }: GitHubAppProps) {
  const { profile } = useContent();
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [userResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUsername}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=updated`,
            { headers, signal: controller.signal },
          ),
        ]);

        if (!userResponse.ok || !reposResponse.ok) {
          throw new Error("GitHub API request failed.");
        }

        const user = (await userResponse.json()) as GitHubUser;
        const repos = (await reposResponse.json()) as GitHubRepo[];
        setData({ user, repos });
        setError("");
      } catch (fetchError) {
        if (
          fetchError instanceof DOMException &&
          fetchError.name === "AbortError"
        ) {
          return;
        }
        setError("Could not load live repositories.");
      } finally {
        setLoading(false);
      }
    }

    void load();

    return () => controller.abort();
  }, [profile.githubUsername, reloadKey]);

  const repoMap = new Map(data?.repos.map((repo) => [repo.name, repo]) ?? []);

  const featured: RepoView[] = FEATURED.map((item) => {
    const repo = repoMap.get(item.name);
    return {
      name: item.name,
      url:
        repo?.html_url ??
        `https://github.com/${profile.githubUsername}/${item.name}`,
      description: repo?.description || item.note,
      language: repo?.language ?? item.language,
      stars: repo?.stargazers_count ?? 0,
      forks: repo?.forks_count ?? 0,
    };
  });

  const featuredNames = new Set(FEATURED.map((item) => item.name));
  const recent: RepoView[] = (data?.repos ?? [])
    .filter(
      (repo) =>
        !repo.fork &&
        !featuredNames.has(repo.name) &&
        !HIDDEN_REPOS.has(repo.name),
    )
    .slice(0, 6)
    .map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      description: repo.description || "Public repository",
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
    }));

  function retry() {
    setLoading(true);
    setError("");
    setReloadKey((value) => value + 1);
  }

  return (
    <>
      <Intro
        eyebrow="GitHub"
        title={`@${profile.githubUsername}`}
        description={
          data
            ? `${data.user.public_repos} public repositories · live from the GitHub API.`
            : "Public repositories and open-source work, loaded from GitHub."
        }
        accent="from-[#64748b]/40 to-[#0f172a]/40"
      />

      <Card className="mt-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[16px] bg-gradient-to-br from-[#2d2d33] to-[#0b0b0f] text-white">
            <GitHubGlyph className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">{profile.name}</p>
            <p className="text-[11.5px] text-white/45">
              Software Engineer · AI Engineer
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3">
            <SectionLabel>Repositories</SectionLabel>
            <p className="mt-1.5 text-[18px] font-semibold">
              {data?.user.public_repos ?? "—"}
            </p>
          </div>
          <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3">
            <SectionLabel>Open source</SectionLabel>
            <p className="mt-1.5 text-[13px] font-semibold text-emerald-200/90">
              Unify AI / Ivy
            </p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryButton}
          >
            Open GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onOpenApp("opensource")}
            className={subtleButton}
          >
            Open source
          </button>
        </div>
      </Card>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <SectionLabel>Featured repositories</SectionLabel>
          {loading ? (
            <span className="text-[10.5px] text-white/35">Loading…</span>
          ) : null}
        </div>
        <div className="mt-2 space-y-2.5">
          {featured.map((repo) => (
            <RepoCard key={repo.name} repo={repo} />
          ))}
        </div>
      </div>

      {error ? (
        <Card className="mt-3">
          <p className="text-[12px] leading-relaxed text-white/55">{error}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={retry} className={subtleButton}>
              Retry
            </button>
            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className={subtleButton}
            >
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Card>
      ) : null}

      {recent.length > 0 ? (
        <div className="mt-5">
          <SectionLabel>Recently updated</SectionLabel>
          <div className="mt-2 space-y-2.5">
            {recent.map((repo) => (
              <RepoCard key={repo.name} repo={repo} compact />
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-4">
        <ExternalLink href={`${profile.github}?tab=repositories`} variant="subtle">
          View all repositories
        </ExternalLink>
      </div>
    </>
  );
}

function RepoCard({ repo, compact = false }: { repo: RepoView; compact?: boolean }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass block rounded-[20px] p-3.5 transition active:scale-[0.99]"
    >
      <div className="flex items-start gap-2.5">
        <GitHubGlyph className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-[12.5px] font-semibold">{repo.name}</p>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-white/30" />
          </div>
          <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-white/50">
            {repo.description}
          </p>
          {!compact ? (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {repo.language ? <Tag>{repo.language}</Tag> : null}
              {repo.stars > 0 ? <Tag>★ {repo.stars}</Tag> : null}
              {repo.forks > 0 ? <Tag>⑂ {repo.forks}</Tag> : null}
            </div>
          ) : null}
        </div>
      </div>
    </a>
  );
}
