interface Project {
  title: string;
  description: string;
  url: string;
  domain: string;
}

const featured: Project[] = [
  {
    title: "Evade AI",
    description: "AI-powered conversations with Evade.",
    url: "https://evadexayliee.vercel.app",
    domain: "evadexayliee.vercel.app",
  },
  {
    title: "ina — Discord Music Bot",
    description: "Lightweight Discord music bot built for a calm, clean, effortless listening experience.",
    url: "https://inamusic.in/",
    domain: "inamusic.in",
  },
  {
    title: "Ayliee.dev",
    description: "Full stack developer specializing in modern web technologies.",
    url: "https://ayliee.dev/",
    domain: "ayliee.dev",
  },
];

export default function FeaturedProjects() {
  // Duplicate list to create seamless marquee loop
  const loop = [...featured, ...featured, ...featured];

  return (
    <div className="liquid-glass rounded-2xl p-3 sm:p-4 gpu-layer">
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
                <div className="w-7 h-7 rounded-md bg-white/[0.08] border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src={`https://icons.duckduckgo.com/ip3/${p.domain}.ico`}
                    alt={p.title}
                    className="w-5 h-5 object-contain"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const el = e.currentTarget as HTMLImageElement;
                      if (!el.dataset.fallback) {
                        el.dataset.fallback = "1";
                        el.src = `https://www.google.com/s2/favicons?domain=${p.domain}&sz=128`;
                      } else if (el.dataset.fallback === "1") {
                        el.dataset.fallback = "2";
                        el.src = `https://${p.domain}/favicon.ico`;
                      }
                    }}
                  />
                </div>
              </div>
              <h4 className="text-xs font-semibold text-foreground mb-0.5 truncate">{p.title}</h4>
              <p className="text-[10px] text-muted-foreground line-clamp-2 mb-2 flex-1">{p.description}</p>
              <span className="self-start px-1.5 py-0.5 text-[9px] font-medium rounded-md bg-white/[0.05] border border-white/10 text-muted-foreground truncate max-w-full">
                {p.domain}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
