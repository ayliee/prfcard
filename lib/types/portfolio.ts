export type SocialIconName =
  | "youtube"
  | "github"
  | "instagram"
  | "discord"
  | "website";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
}

export interface DiscordProfile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  decorationUrl: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string;
  htmlUrl: string;
  language: string;
  stargazersCount: number;
  updatedAt: string;
}

export interface Service {
  label: string;
  className: string;
}

export interface Tool {
  name: string;
  logoSrc: string;
  className: string;
  logoClassName: string;
}
