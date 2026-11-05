import { siteConfig } from "@/lib/config/site";
import type { DiscordProfile } from "@/lib/types/portfolio";

interface LanyardUser {
  id: string;
  username: string;
  global_name: string | null;
  display_name: string | null;
  avatar: string | null;
  discriminator: string;
  avatar_decoration_data: {
    asset: string;
    sku_id?: string;
  } | null;
}

interface LanyardResponse {
  success: boolean;
  data: {
    discord_user: LanyardUser;
  };
}

const fallbackProfile: DiscordProfile = {
  id: siteConfig.discordUserId,
  username: "alufx",
  displayName: "Ayle",
  avatarUrl: "/media/discord-avatar-fallback.png",
  decorationUrl: "/media/discord-decoration-fallback.png",
};

function getAvatarUrl(user: LanyardUser): string {
  if (!user.avatar) {
    return "/media/discord-avatar-fallback.png";
  }

  const extension = user.avatar.startsWith("a_") ? "gif" : "png";
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${extension}?size=256`;
}

function getDecorationUrl(user: LanyardUser): string {
  const decoration = user.avatar_decoration_data;

  if (!decoration?.asset) {
    return "/media/discord-decoration-fallback.png";
  }

  return `https://cdn.discordapp.com/avatar-decoration-presets/${decoration.asset}.png?size=256&passthrough=true`;
}

export async function getDiscordProfile(): Promise<DiscordProfile> {
  try {
    const response = await fetch(
      `https://api.lanyard.rest/v1/users/${siteConfig.discordUserId}`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 },
      },
    );

    if (!response.ok) {
      return fallbackProfile;
    }

    const payload = (await response.json()) as LanyardResponse;

    if (!payload.success || !payload.data?.discord_user) {
      return fallbackProfile;
    }

    const user = payload.data.discord_user;

    return {
      id: user.id,
      username: user.username,
      displayName: user.display_name || user.global_name || user.username,
      avatarUrl: getAvatarUrl(user),
      decorationUrl: getDecorationUrl(user),
    };
  } catch {
    return fallbackProfile;
  }
}
