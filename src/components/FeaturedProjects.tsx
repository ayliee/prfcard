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
    description: "Minecraft plugin that automatically sends advertising messages to server chat.",
    language: "Java",
    stars: 0,
    url: "https://github.com/ayliee/AccessPass",
    initials: "AP",
  },
  {
    title: "QuantumKit",
    description: "Modular testing framework with 10+ specialized tools.",
    language: "Python",
    stars: 1,
    url: "https://github.com/ayliee",
    initials: "QK",
  },
  {
    title: "Sqrilizz Headcam",
    description: "Mod that lets you see your webcam directly in Minecraft.",
    language: "Java",
    stars: 0,
    url: "https://github.com/ayliee",
    initials: "HC",
    bgColor: "#3b82f6",
  },
  {
    title: "media-cli",
    description: "Universal CLI media player written in Rust.",
    language: "Rust",
    stars: 0,
    url: "https://github.com/ayliee/media-cli",
    initials: "MC",
  },
];

export default function FeaturedProjects() {
  // Duplicate list to create seamless marquee loop
  const loop = [...featured, ...featured];

  return (
    <div className="liquid-glass rounded-2xl p-3 sm:p-4">
      <h3 className="text-xs sm:text-sm font-semibold text-foreground mb-2">Featured Projects</h3>
      <div className="marquee group overflow-hidden">
        <div className="marquee-track flex gap-3 w-max">
          {loop.map((p, i) => (
            <a
              key={`${p.title}-${i}`}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="marquee-item shrink-0 w-44 rounded-xl p-2.5 bg-white/[0.02] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-start justify-between mb-1.5">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                  style={{ background: p.bgColor || "#1f1f1f" }}
                >
                  {p.initials}
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground text-[10px]">
                  <span className="inline-flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5" />
                    {p.stars}
                  </span>
                  <Github className="w-3 h-3" />
                </div>
              </div>
              <h4 className="text-xs font-semibold text-foreground mb-0.5 truncate">{p.title}</h4>
              <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2 flex-1">{p.description}</p>
              {p.language && (
                <span className="self-start px-1.5 py-0.5 text-[9px] font-medium rounded-md bg-white/[0.05] border border-white/10 text-muted-foreground">
                  {p.language}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
