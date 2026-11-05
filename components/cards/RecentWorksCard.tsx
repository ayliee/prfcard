import { ArrowUpRightIcon } from "@/components/icons/ArrowUpRightIcon";
import { RepoPreviewCard } from "@/components/cards/RepoPreviewCard";
import { CardLabel } from "@/components/ui/CardLabel";
import { siteConfig } from "@/lib/config/site";
import type { GitHubRepository } from "@/lib/types/portfolio";

interface RecentWorksCardProps {
  repositories: GitHubRepository[];
}

export function RecentWorksCard({ repositories }: RecentWorksCardProps) {
  return (
    <section className="surface section-card works-card">
      <div className="card-heading-row">
        <CardLabel>Recent Works</CardLabel>
        <a
          className="round-arrow"
          href={siteConfig.githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View all repositories on GitHub"
        >
          <ArrowUpRightIcon />
        </a>
      </div>

      <div className="repo-stack">
        {repositories.map((repository, index) => (
          <RepoPreviewCard
            key={repository.id}
            repository={repository}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
