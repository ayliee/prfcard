import { Github, Instagram, Mail } from "lucide-react";

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/arcticayl/", label: "Instagram" },
  { icon: Github, href: "https://github.com/ayliee", label: "GitHub" },
  { icon: Mail, href: "mailto:arcticayl@gmail.com", label: "Mail" },
];

export default function SocialIcons() {
  return (
    <div className="liquid-glass-strong rounded-2xl p-3 flex items-center justify-around gap-2">
      {socials.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex-1 flex items-center justify-center py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.09] hover:border-white/20 transition-all duration-200 hover:scale-105"
        >
          <Icon className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
        </a>
      ))}
    </div>
  );
}
