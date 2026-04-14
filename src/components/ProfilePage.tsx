import { useState, useEffect } from "react";
import { Youtube } from "lucide-react";

const DISCORD_USER_ID = "544047377540186114";
const DISCORD_LINK = "https://discord.gg/aerox";
const YOUTUBE_LINK = "https://youtube.com/@aeroxdevs";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  );
}

export default function ProfilePage() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("Home");

  useEffect(() => {
    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data?.discord_user) {
          const user = data.data.discord_user;
          const avatar = user.avatar;
          if (avatar) {
            const ext = avatar.startsWith("a_") ? "gif" : "png";
            setAvatarUrl(`https://cdn.discordapp.com/avatars/${DISCORD_USER_ID}/${avatar}.${ext}?size=256`);
          }
        }
      })
      .catch(() => {});
  }, []);

  const tabs = ["Home", "Projects", "About"];

  return (
    <div className="min-h-screen bg-background">
      {/* Banner */}
      <div className="relative h-48 sm:h-56 bg-gradient-to-br from-muted via-secondary to-muted overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      {/* Profile Section */}
      <div className="relative max-w-2xl mx-auto px-4 -mt-16">
        {/* Avatar */}
        <div className="flex justify-center">
          <div className="w-28 h-28 rounded-full border-4 border-background overflow-hidden bg-secondary">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Ayliee" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-primary/30 animate-pulse" />
            )}
          </div>
        </div>

        {/* Name & Bio */}
        <div className="text-center mt-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Ayliee</h1>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
            Hii! I'm a graphic designer, web & minecraft developer with 4 yrs of exp.
          </p>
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
            className="flex items-center justify-center w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity"
          >
            Join Discord
          </a>
          <a
            href={YOUTUBE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full py-3.5 rounded-xl bg-secondary text-secondary-foreground font-semibold text-base hover:bg-accent transition-colors"
          >
            Subscribe To Youtube
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-5 mt-5">
          <a href={YOUTUBE_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <Youtube className="w-7 h-7" />
          </a>
          <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <DiscordIcon className="w-7 h-7" />
          </a>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-8 mt-8 border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                activeTab === tab
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="py-10 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Recent posts by Ayliee
          </h2>
          <p className="mt-4 text-muted-foreground text-sm">
            No posts yet. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
}
