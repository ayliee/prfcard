import { useState, useEffect, useMemo } from "react";
import { Youtube, Search, ExternalLink, Mail, AtSign, Copy, Check } from "lucide-react";
import WeatherWidget from "./WeatherWidget";
import MusicPlayer from "./MusicPlayer";
import DiscordActivity from "./DiscordActivity";
import SocialIcons from "./SocialIcons";
import FeaturedProjects from "./FeaturedProjects";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import bannerImg from "@/assets/banner.png";
import design1 from "@/assets/projects/design-1.png";
import design2 from "@/assets/projects/design-2.png";
import design3 from "@/assets/projects/design-3.png";
import design4 from "@/assets/projects/design-4.png";
import design5 from "@/assets/projects/design-5.jpg";
import aegisAvatar from "@/assets/people/aegis.png";
import leoAvatar from "@/assets/people/leo.png";
import priyanshuAvatar from "@/assets/people/priyanshu.png";
import hiroAvatar from "@/assets/people/hiro.jpg";
import animeNaruto from "@/assets/anime/naruto.jpg";
import animeDemon from "@/assets/anime/demon-slayer.jpg";
import animeNoragami from "@/assets/anime/noragami.jpg";
import animeYourLie from "@/assets/anime/your-lie.jpg";
import animeYourName from "@/assets/anime/your-name.jpg";
import animeApothecary from "@/assets/anime/apothecary.jpg";
import gameGta from "@/assets/games/gta5.jpg";
import gameMc from "@/assets/games/minecraft.jpg";
import gameRoblox from "@/assets/games/roblox.jpg";
import gameRe3 from "@/assets/games/re3.jpg";

const animeList = [
  { name: "Naruto", img: animeNaruto },
  { name: "Demon Slayer", img: animeDemon },
  { name: "Noragami", img: animeNoragami },
  { name: "Your Lie in April", img: animeYourLie },
  { name: "Your Name", img: animeYourName },
  { name: "Apothecary Diaries", img: animeApothecary },
];
const gameList = [
  { name: "GTA 5", img: gameGta },
  { name: "Minecraft", img: gameMc },
  { name: "Roblox", img: gameRoblox },
  { name: "Resident Evil 3", img: gameRe3 },
];

const DISCORD_USER_ID = "544047377540186114";
const DISCORD_LINK = "https://discord.gg/aerox";
const YOUTUBE_LINK = "https://youtube.com/@aeroxdevs";
const GITHUB_LINK = "https://github.com/ayliee";

const BIO_TEXT = "Developer, Designing Enthusiast & AI Engineer.";

const webProjects = [
  { title: "Evadex", url: "https://evadexayliee.vercel.app", description: "evadexayliee.vercel.app" },
  { title: "Inamusic", url: "https://inamusic.in/", description: "inamusic.in" },
  { title: "Strelix v2", url: "https://strelixv2.vercel.app/", description: "strelixv2.vercel.app" },
  { title: "Ayliee.dev", url: "https://ayliee.dev/", description: "ayliee.dev" },
  { title: "Luckpumpkin", url: "https://github.com/ayliee/Luckpumpkin", description: "LuckPerms for PumpkinMC servers (Java / Bukkit)" },
  { title: "Silverpeek", url: "https://github.com/ayliee/Silverpeek", description: "Vanilla+ Minecraft server, 1.20–1.21.11" },
  { title: "media-cli", url: "https://github.com/ayliee/media-cli", description: "Universal CLI media player (Rust)" },
  { title: "Sqrilizz-Reports", url: "https://github.com/ayliee/Sqrilizz-Reports", description: "Player reporting via Telegram & Discord" },
  { title: "AccessPass", url: "https://github.com/ayliee/AccessPass", description: "Auto-advertising plugin for Paper 1.21.4 (Java)" },
];

const designProjects = [
  { title: "CV2 Music Nothing Bot", image: design1 },
  { title: "Halix Cloud", image: design2 },
  { title: "Ticket Tool", image: design3 },
  { title: "AIO Bot", image: design4 },
  { title: "Lavalink Music Bot", image: design5 },
];

const STATUS_COLORS: Record<string, string> = {
  online: "#43b581",
  idle: "#faa61a",
  dnd: "#f04747",
  offline: "#747f8d",
};

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  );
}

function TypingBio() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < BIO_TEXT.length) {
        setDisplayText(BIO_TEXT.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        // Keep cursor blinking for a bit then hide
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="mt-1 text-muted-foreground text-sm sm:text-base max-w-md mx-auto min-h-[1.25rem]">
      {displayText}
      {showCursor && <span className="inline-block w-0.5 h-4 bg-muted-foreground ml-0.5 animate-pulse align-middle" />}
    </p>
  );
}

function TextReveal({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`text-reveal ${className ?? ""}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} style={{ animationDelay: `${i * 30}ms` }}>{ch}</span>
      ))}
    </span>
  );
}

export default function ProfilePage() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [decorationUrl, setDecorationUrl] = useState<string | null>(null);
  const [discordStatus, setDiscordStatus] = useState<string>("offline");
  const [activeTab, setActiveTab] = useState("Home");
  const [sortCategory, setSortCategory] = useState<"web" | "designs">("web");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchClosing, setSearchClosing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const closeSearch = () => {
    if (searchQuery) return;
    setSearchClosing(true);
    setTimeout(() => {
      setShowSearch(false);
      setSearchClosing(false);
    }, 280);
  };

  useEffect(() => {
    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          const user = data.data.discord_user;
          const avatar = user.avatar;
          if (avatar) {
            const ext = avatar.startsWith("a_") ? "gif" : "png";
            setAvatarUrl(`https://cdn.discordapp.com/avatars/${DISCORD_USER_ID}/${avatar}.${ext}?size=256`);
          }
          if (user.avatar_decoration_data?.asset) {
            const asset = user.avatar_decoration_data.asset;
            setDecorationUrl(`https://cdn.discordapp.com/avatar-decoration-presets/${asset}.png?size=256&passthrough=true`);
          }
          setDiscordStatus(data.data.discord_status || "offline");
        }
      })
      .catch(() => {});
  }, []);

  const filteredWebProjects = useMemo(() => {
    if (!searchQuery) return webProjects;
    return webProjects.filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredDesignProjects = useMemo(() => {
    if (!searchQuery) return designProjects;
    return designProjects.filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const statusColor = STATUS_COLORS[discordStatus] || STATUS_COLORS.offline;

  const copyDiscordId = () => {
    navigator.clipboard.writeText("aliyie");
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const tabs = [
    { label: "Home", id: "Home" },
    { label: "Projects", id: "Projects" },
    { label: "Contact", id: "Contact" },
    { label: "About", id: "About" },
  ];

  // Bento grid section
  const BentoGrid = () => (
    <div className="space-y-3">
      <SocialIcons />
      <div className="grid grid-cols-2 gap-3" style={{ gridAutoRows: "minmax(0, 1fr)" }}>
        <div className="col-span-1 row-span-1 aspect-square">
          <WeatherWidget />
        </div>
        <div className="col-span-1 row-span-2">
          <MusicPlayer />
        </div>
        <div className="col-span-1 row-span-1">
          <DiscordActivity />
        </div>
      </div>
      <FeaturedProjects />
    </div>
  );

  return (
    <div className="min-h-screen bento-bg">
      {/* Layout */}
      <div className="relative max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:gap-0 liquid-glass-strong rounded-2xl p-4 md:p-6 lg:p-8">


          {/* Main Profile Content - Left on desktop */}
          <div className="flex-1 lg:pr-8 lg:border-r lg:border-border/30 max-w-2xl mx-auto lg:mx-0 w-full order-1">
            {/* Banner - 17:6 aspect ratio (e.g. 680x240), subtle white border */}
            <div className="w-full overflow-hidden rounded-xl border border-white/15 aspect-[17/6]">
              <img
                src={bannerImg}
                alt="Banner"
                className="block w-full h-full object-cover"
              />
            </div>

            {/* Avatar with decoration and status */}
            <div className="flex justify-center -mt-12">
              <div className="relative">
                {decorationUrl && (
                  <img
                    src={decorationUrl}
                    alt="Profile decoration"
                    className="absolute pointer-events-none z-20 object-contain"
                    style={{
                      width: '140%',
                      height: '140%',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                )}
                <div className="w-28 h-28 rounded-full border-4 border-background overflow-hidden bg-card">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Ayliee" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-muted animate-pulse" />
                  )}
                </div>
                <span
                  className="absolute bottom-1 right-1 w-5 h-5 rounded-full border-[3px] border-background z-30"
                  style={{ backgroundColor: statusColor }}
                  title={discordStatus}
                />
              </div>
            </div>

            {/* Name & Bio */}
            <div className="text-center mt-4">
              <h1 className="text-2xl sm:text-3xl font-retro-pixel shimmer-text">Ayliee</h1>
              <TypingBio />
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground">
              <span>3k Subscribers</span>
              <span>•</span>
              <span>6 projects</span>
              <span>•</span>
              <span>4.5k members</span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 space-y-3 max-w-md mx-auto">
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass flex items-center justify-center w-full py-3.5 rounded-xl text-foreground font-semibold text-base"
              >
                Join Discord
              </a>
              <a
                href={GITHUB_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass flex items-center justify-center w-full py-3.5 rounded-xl text-foreground font-semibold text-base"
              >
                GitHub
              </a>
            </div>

            {/* Social Icons - directly under Favorites button */}
            <div className="flex items-center justify-center gap-5 mt-3">
              <a
                href={YOUTUBE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              >
                <Youtube className="w-7 h-7" />
              </a>
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              >
                <DiscordIcon className="w-7 h-7" />
              </a>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-8 mt-8 border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="py-8" key={activeTab}>
              <div className="tab-content-enter">
              {activeTab === "Home" && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground text-center lg:text-left">
                    <TextReveal text="Welcome!" />
                  </h2>
                  <p className="text-muted-foreground text-sm text-center lg:text-left">
                    <TextReveal text="Check out my projects, or get in touch via the Contact tab." />
                  </p>

                </div>
              )}

              {activeTab === "Projects" && (
                <div>
                  <h2 className="text-xl font-bold text-foreground text-center lg:text-left mb-4">
                    <TextReveal text="Projects" />
                  </h2>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex rounded-lg border border-border overflow-hidden">
                      <button
                        onClick={() => setSortCategory("web")}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${
                          sortCategory === "web"
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        Web
                      </button>
                      <button
                        onClick={() => setSortCategory("designs")}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${
                          sortCategory === "designs"
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        Designs
                      </button>
                    </div>

                    <div className="flex-1 relative">
                      {showSearch ? (
                        <div className={`flex items-center liquid-glass rounded-lg overflow-hidden ${searchClosing ? "slide-left" : "slide-right"}`}>
                          <Search className="w-4 h-4 text-muted-foreground ml-3 shrink-0" />
                          <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onBlur={closeSearch}
                            autoFocus
                            className="w-full bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                          />
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowSearch(true)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground liquid-glass rounded-lg transition-colors"
                        >
                          <Search className="w-4 h-4" />
                          Search
                        </button>
                      )}
                    </div>
                  </div>

                  {sortCategory === "web" && (
                    <div className="space-y-3">
                      {filteredWebProjects.length === 0 ? (
                        <p className="text-center text-muted-foreground text-sm py-8">No projects found.</p>
                      ) : (
                        filteredWebProjects.map((project) => (
                          <a
                            key={project.url}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 rounded-xl liquid-glass group"
                          >
                            <div>
                              <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                                {project.title}
                              </h3>
                              <p className="text-xs text-muted-foreground mt-1">{project.url}</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                          </a>
                        ))
                      )}
                    </div>
                  )}

                  {sortCategory === "designs" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {filteredDesignProjects.length === 0 ? (
                        <p className="text-center text-muted-foreground text-sm py-8 col-span-full">No designs found.</p>
                      ) : (
                        filteredDesignProjects.map((project) => (
                          <button
                            key={project.title}
                            onClick={() => setSelectedImage(project.image)}
                            className="rounded-xl overflow-hidden liquid-glass group"
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-3 text-left">
                              <p className="text-sm font-medium text-foreground">{project.title}</p>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "Favorites" && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground text-center lg:text-left">Favorites</h2>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">Anime</h3>
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
                      {animeList.map((a) => (
                        <div key={a.name} className="snap-start shrink-0 w-32 sm:w-36 liquid-glass rounded-xl p-2 flex flex-col items-center text-center">
                          <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 border border-white/10">
                            <img src={a.img} alt={a.name} loading="lazy" className="w-full h-full object-cover" />
                          </div>
                          <p className="text-xs font-medium text-foreground leading-tight">{a.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">Games</h3>
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
                      {gameList.map((g) => (
                        <div key={g.name} className="snap-start shrink-0 w-32 sm:w-36 liquid-glass rounded-xl p-2 flex flex-col items-center text-center">
                          <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 border border-white/10">
                            <img src={g.img} alt={g.name} loading="lazy" className="w-full h-full object-cover" />
                          </div>
                          <p className="text-xs font-medium text-foreground leading-tight">{g.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">People</h3>
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory">
                      {[
                        { name: "Aegis", img: aegisAvatar },
                        { name: "Leo", img: leoAvatar },
                        { name: "Priyanshu", img: priyanshuAvatar },
                        { name: "Hiro", img: hiroAvatar },
                      ].map((p) => (
                        <div key={p.name} className="snap-start shrink-0 w-32 sm:w-36 liquid-glass rounded-xl p-2 flex flex-col items-center text-center">
                          <div className="w-full aspect-square rounded-lg overflow-hidden mb-2 border border-white/10">
                            <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <p className="text-xs font-medium text-foreground leading-tight">{p.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "Contact" && (
                <div className="text-center space-y-6">
                  <Mail className="w-10 h-10 text-muted-foreground mx-auto" />
                  <h2 className="text-xl font-bold text-foreground">Get in Touch</h2>
                  <div className="space-y-3 max-w-sm mx-auto">
                    <div className="flex items-center gap-3 p-4 rounded-xl liquid-glass">
                      <DiscordIcon className="w-5 h-5 text-muted-foreground shrink-0" />
                      <div className="text-left flex-1">
                        <p className="text-xs text-muted-foreground">Discord</p>
                        <p className="text-sm font-medium text-foreground">aliyie</p>
                      </div>
                      <button
                        onClick={copyDiscordId}
                        className="p-2 rounded-lg hover:bg-muted/30 transition-colors text-muted-foreground hover:text-foreground"
                        title="Copy Discord ID"
                      >
                        {copiedId ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl liquid-glass">
                      <AtSign className="w-5 h-5 text-muted-foreground shrink-0" />
                      <div className="text-left">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <a href="mailto:arcticayl@gmail.com" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
                          arcticayl@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                  <a
                    href={DISCORD_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold"
                  >
                    <DiscordIcon className="w-5 h-5 text-foreground" />
                    <span className="shimmer-text">Contact on Discord</span>
                  </a>
                </div>
              )}

              {activeTab === "About" && (
                <div className="text-center space-y-4">
                  <h2 className="text-xl font-bold text-foreground">About Me</h2>
                  <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                    I'm Ayliee — a full-stack developer, designing enthusiast & AI engineer. I build Minecraft plugins, CLI tools, and bots, and tinker with AI on the side.
                  </p>
                  <div className="max-w-md mx-auto">
                    <h3 className="text-sm font-semibold text-foreground mb-3">Skills & Tools</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["TypeScript", "Rust", "Java", "Python", "Node.js", "AI Engineering", "Telegram Bots", "Minecraft Plugins", "VS Code", "Linux"].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-xs font-medium rounded-full liquid-glass text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>

          {/* Bento Grid - shown on all devices: stacks below on mobile, side panel on desktop */}
          <div className="w-full lg:w-80 xl:w-96 lg:sticky lg:top-8 lg:self-start lg:pl-8 mt-6 lg:mt-0 order-2">
            <BentoGrid />
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Design preview"
            className="max-w-full max-h-[90vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
