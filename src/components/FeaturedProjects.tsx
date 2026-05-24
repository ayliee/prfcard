import { Github, Star } from "lucide-react";

interface Project {
  title: string;
  description: string;
  language?: string;
  stars?: number;
  url: string;
  initials?: string;
  bgColor?: string;
}

const featured: Project[] = [
  {
    title: "AutoAdvertisingPO",
    description: "Minecraft plugin that automatically sends advertising messages to server chat with customizable content and timing intervals.",
    language: "Java",
    stars: 0,
    url: "https://github.com/ayliee/AccessPass",
    initials: "AP",
  },
  {
    title: "QuantumKit",
    description: "QuantumKit v6.2 - Modular Testing Framework 10+ specialized tools: Discord utilities, network testing, features modules.",
    language: "Python",
    stars: 1,
    url: "https://github.com/ayliee",
    initials: "QK",
  },
  {
    title: "Sqrilizz Headcam",
    description: "[1.21.1-1.21.8] Revolutionary mod that allows you to see webcam directly in the game.",
    language: "social",
    stars: 0,
    url: "https://github.com/ayliee",
    initials: "HC",
    bgColor: "#3b82f6",
  },
  {
    title: "media-cli",
    description: "Universal CLI media player written in Rust. Plays audio and video from any source.",
    language: "Rust",
    stars: 0,
    url: "https://github.com/ayliee/media-cli",
    initials: "MC",
  },
];

export default function FeaturedProjects() {
  return (
    <div className="liquid-glass rounded-2xl p-4 sm:p-5">
      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3">Featured Projects</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
        {featured.map((p) => (
          <a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 w-56 sm:w-60 rounded-xl p-3 bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-200 flex flex-col"
          >
            <div className="flex items-start justify-between mb-2">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: p.bgColor || "#1f1f1f" }}
              >
                {p.initials}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-xs">
                <span className="inline-flex items-center gap-0.5">
                  <Star className="w-3 h-3" />
                  {p.stars}
                </span>
                <Github className="w-3.5 h-3.5" />
              </div>
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1 truncate">{p.title}</h4>
            <p className="text-xs text-muted-foreground line-clamp-3 mb-3 flex-1">{p.description}</p>
            {p.language && (
              <span className="self-start px-2 py-0.5 text-[10px] font-medium rounded-md bg-white/[0.05] border border-white/10 text-muted-foreground">
                {p.language}
              </span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
