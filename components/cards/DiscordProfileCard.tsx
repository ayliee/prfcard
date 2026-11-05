import { RemoteImage } from "@/components/ui/RemoteImage";
import type { DiscordProfile } from "@/lib/types/portfolio";

interface DiscordProfileCardProps {
  profile: DiscordProfile;
}

export function DiscordProfileCard({ profile }: DiscordProfileCardProps) {
  return (
    <article className="surface discord-card" aria-label="Discord profile">
      <div className="discord-avatar-frame">
        <div className="discord-avatar-circle">
          <RemoteImage
            key={profile.avatarUrl}
            src={profile.avatarUrl}
            fallbackSrc="/media/discord-avatar-fallback.png"
            alt={`${profile.displayName}'s Discord profile picture`}
            className="discord-avatar"
          />
        </div>
        <RemoteImage
          key={profile.decorationUrl}
          src={profile.decorationUrl}
          fallbackSrc="/media/discord-decoration-fallback.png"
          alt="Discord avatar decoration"
          className="discord-decoration"
          decorative
        />
      </div>
    </article>
  );
}
