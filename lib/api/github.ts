import { siteConfig } from "@/lib/config/site";
import type { GitHubRepository } from "@/lib/types/portfolio";

interface GitHubApiRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

const fallbackRepositories: GitHubRepository[] = [
  {
    id: 1440908883,
    name: "Jinx",
    description:
      "Pure Node.js anime scraping API with a signed HLS proxy and Vercel-ready docs page.",
    htmlUrl: "https://github.com/ayliee/Jinx",
    language: "JavaScript",
    stargazersCount: 2,
    updatedAt: "2026-11-04T16:47:35Z",
  },
  {
    id: 1440907351,
    name: "home",
    description: "A home-like personal portfolio built with Next.js.",
    htmlUrl: "https://github.com/ayliee/home",
    language: "TypeScript",
    stargazersCount: 2,
    updatedAt: "2026-11-04T16:43:45Z",
  },
  {
    id: 1091838385,
    name: "Verifier-Bot",
    description: "A YouTube subscription verifier bot for Discord servers.",
    htmlUrl: "https://github.com/ayliee/Verifier-Bot",
    language: "JavaScript",
    stargazersCount: 8,
    updatedAt: "2026-10-13T16:05:29Z",
  },
];

export async function getFeaturedRepositories(): Promise<GitHubRepository[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated&direction=desc&type=owner`,
      {
        headers,
        next: { revalidate: 300 },
      },
    );

    if (!response.ok) {
      return fallbackRepositories;
    }

    const payload = (await response.json()) as GitHubApiRepository[];

    if (!Array.isArray(payload)) {
      return fallbackRepositories;
    }

    return payload
      .filter((repository) => !repository.fork)
      .slice(0, 3)
      .map((repository) => ({
        id: repository.id,
        name: repository.name,
        description:
          repository.description || "A project by Ayle on GitHub.",
        htmlUrl: repository.html_url,
        language: repository.language || "Code",
        stargazersCount: repository.stargazers_count,
        updatedAt: repository.updated_at,
      }));
  } catch {
    return fallbackRepositories;
  }
}
