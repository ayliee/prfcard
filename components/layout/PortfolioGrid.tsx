import { ContactCard } from "@/components/cards/ContactCard";
import { DiscordProfileCard } from "@/components/cards/DiscordProfileCard";
import { IntroCard } from "@/components/cards/IntroCard";
import { RecentWorksCard } from "@/components/cards/RecentWorksCard";
import { ServicesCard } from "@/components/cards/ServicesCard";
import { SocialLinks } from "@/components/cards/SocialLinks";
import { ToolsCard } from "@/components/cards/ToolsCard";
import type {
  DiscordProfile,
  GitHubRepository,
} from "@/lib/types/portfolio";

interface PortfolioGridProps {
  discordProfile: DiscordProfile;
  repositories: GitHubRepository[];
}

export function PortfolioGrid({
  discordProfile,
  repositories,
}: PortfolioGridProps) {
  return (
    <section className="portfolio-shell" aria-label="Ayle's portfolio">
      <div className="portfolio-row portfolio-row--hero">
        <IntroCard />
        <DiscordProfileCard profile={discordProfile} />
      </div>

      <div className="portfolio-row portfolio-row--social">
        <SocialLinks />
      </div>

      <div className="portfolio-row portfolio-row--middle">
        <RecentWorksCard repositories={repositories} />
        <ServicesCard />
      </div>

      <div className="portfolio-row portfolio-row--bottom">
        <ToolsCard />
        <ContactCard />
      </div>
    </section>
  );
}
