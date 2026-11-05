import type { GitHubRepository } from "@/lib/types/portfolio";

interface RepoPreviewCardProps {
  repository: GitHubRepository;
  index: number;
}

const positions = [
  "repo-card--left",
  "repo-card--middle",
  "repo-card--right",
];

export function RepoPreviewCard({ repository, index }: RepoPreviewCardProps) {
  return (
    <a
      className={`repo-card ${positions[index] ?? positions[0]}`}
      href={repository.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${repository.name} on GitHub`}
    >
      <div className="repo-card__chrome" aria-hidden="true">
        <span className="repo-dot" />
        <span className="repo-dot" />
        <span className="repo-dot" />
        <span className="repo-card__url">github.com/ayliee/{repository.name}</span>
      </div>

      <div className="repo-card__body">
        <h3 className="repo-card__name">{repository.name}</h3>
        <p className="repo-card__description" title={repository.description}>
          {repository.description}
        </p>
        <div className="repo-card__lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="repo-card__footer">
        <span>{repository.language}</span>
        <span>★ {repository.stargazersCount}</span>
      </div>
    </a>
  );
}
