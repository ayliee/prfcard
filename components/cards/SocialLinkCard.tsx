import { BrandIcon } from "@/components/icons/BrandIcon";
import type { SocialLink } from "@/lib/types/portfolio";

interface SocialLinkCardProps {
  link: SocialLink;
}

export function SocialLinkCard({ link }: SocialLinkCardProps) {
  return (
    <a
      className="surface social-tile"
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      title={link.label}
    >
      <BrandIcon name={link.icon} />
    </a>
  );
}
