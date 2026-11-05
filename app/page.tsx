import { BentoContainer } from "@/components/layout/BentoContainer";
import { PortfolioGrid } from "@/components/layout/PortfolioGrid";
import { getFeaturedRepositories } from "@/lib/api/github";
import { getDiscordProfile } from "@/lib/api/lanyard";

export const revalidate = 60;

export default async function HomePage() {
  const [discordProfile, repositories] = await Promise.all([
    getDiscordProfile(),
    getFeaturedRepositories(),
  ]);

  return (
    <main className="page-shell">
      <BentoContainer>
        <PortfolioGrid
          discordProfile={discordProfile}
          repositories={repositories}
        />
      </BentoContainer>
    </main>
  );
}
