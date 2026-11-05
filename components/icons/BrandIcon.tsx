import { SiDiscord, SiGithub, SiInstagram, SiYoutube } from "react-icons/si";
import type { SocialIconName } from "@/lib/types/portfolio";

interface BrandIconProps {
  name: SocialIconName;
}

export function BrandIcon({ name }: BrandIconProps) {
  const className = "h-[25px] w-[25px]";

  switch (name) {
    case "youtube":
      return <SiYoutube className={className} aria-hidden="true" />;
    case "github":
      return <SiGithub className={className} aria-hidden="true" />;
    case "instagram":
      return <SiInstagram className={className} aria-hidden="true" />;
    case "discord":
      return <SiDiscord className={className} aria-hidden="true" />;
    case "website":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
          <path d="M4.4 7c2 1.2 4.6 1.9 7.6 1.9s5.6-.7 7.6-1.9" />
          <path d="M4.4 17c2-1.2 4.6-1.9 7.6-1.9s5.6.7 7.6 1.9" />
        </svg>
      );
  }
}
