import { siteConfig } from "@/lib/config/site";

export function IntroCard() {
  return (
    <article className="surface intro-card">
      <h1 className="intro-title">Hey, I’m {siteConfig.name}</h1>
      <p className="intro-subtitle">{siteConfig.role}</p>
    </article>
  );
}
