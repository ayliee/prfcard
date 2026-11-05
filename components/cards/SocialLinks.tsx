import { SocialLinkCard } from "@/components/cards/SocialLinkCard";
import { socialLinks } from "@/lib/data/social-links";

export function SocialLinks() {
  return (
    <>
      {socialLinks.map((link) => (
        <SocialLinkCard key={link.label} link={link} />
      ))}
    </>
  );
}
