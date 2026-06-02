import { useState, useEffect, useRef } from "react";

const DISCORD_USER_ID = "544047377540186114";
const LANYARD_WS = "wss://api.lanyard.rest/socket";

interface SpotifyData {
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
  timestamps?: {
    start: number;
    end: number;
  };
}

interface Activity {
  name: string;
  details?: string;
  state?: string;
  application_id?: string;
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
  type: number;
  timestamps?: {
    start?: number;
    end?: number;
  };
}

function getActivityImageUrl(activity: Activity): string | null {
  if (!activity.assets?.large_image) return null;
  const img = activity.assets.large_image;
  if (img.startsWith("mp:external/")) {
    return `https://media.discordapp.net/${img.replace("mp:", "")}`;
  }
  if (img.startsWith("spotify:")) {
    return `https://i.scdn.co/image/${img.replace("spotify:", "")}`;
  }
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${img}.png?size=128`;
  }
  return null;
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  );
}

function formatElapsed(startMs: number) {
  const elapsed = Math.floor((Date.now() - startMs) / 1000);
  const m = Math.floor(elapsed / 60);
  const s = elapsed % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")} elapsed`;
}

export default function DiscordActivity() {
  const [spotify, setSpotify] = useState<SpotifyData | null>(null);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [activityImage, setActivityImage] = useState<string | null>(null);
  const [, setTick] = useState(0);
  const wsRef = useRef<WebSocket | null>(null);
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const connect = () => {
      const ws = new WebSocket(LANYARD_WS);
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_USER_ID } }));
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.op === 1) {
          heartbeatRef.current = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
          }, data.d.heartbeat_interval);
        }
        if (data.op === 0 && (data.t === "INIT_STATE" || data.t === "PRESENCE_UPDATE")) {
          // Check for Spotify
          if (data.d.spotify) {
            setSpotify(data.d.spotify);
          } else {
            setSpotify(null);
          }

          // Check for other activities (games, VS Code, etc.)
          const activities: Activity[] = data.d.activities || [];
          const mainActivity = activities.find((a) => a.type !== 4 && a.type !== 2) || null;
          setActivity(mainActivity);
          setActivityImage(mainActivity ? getActivityImageUrl(mainActivity) : null);
        }
      };

      ws.onclose = () => {
        if (heartbeatRef.current) clearInterval(heartbeatRef.current);
        setTimeout(connect, 5000);
      };
    };

    connect();
    return () => {
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      wsRef.current?.close();
    };
  }, []);

  // Tick every second for elapsed time
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const hasActivity = spotify || activity;

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col overflow-hidden relative gpu-layer">
      <div className="flex items-center gap-1.5 mb-2">
        <DiscordIcon className="w-4 h-4 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
          {spotify ? "Listening to Spotify" : activity ? "Activity" : "Discord"}
        </span>
      </div>

      {spotify ? (
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 rounded-lg shrink-0 overflow-hidden border border-border/30">
            <img src={spotify.album_art_url} alt={spotify.album} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-medium text-foreground truncate">{spotify.song}</h4>
            <p className="text-xs text-muted-foreground truncate mt-0.5">by {spotify.artist}</p>
            <p className="text-xs text-muted-foreground/70 truncate mt-0.5">{spotify.album}</p>
          </div>
        </div>
      ) : activity ? (
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 rounded-lg bg-muted/30 flex items-center justify-center shrink-0 overflow-hidden border border-border/30">
            {activityImage ? (
              <img src={activityImage} alt={activity.name} className="w-full h-full object-cover" />
            ) : (
              <svg className="w-6 h-6 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-medium text-foreground truncate">{activity.name}</h4>
            {activity.details && (
              <p className="text-xs text-muted-foreground truncate mt-0.5">{activity.details}</p>
            )}
            {activity.state && (
              <p className="text-xs text-muted-foreground/70 truncate mt-0.5">{activity.state}</p>
            )}
            {activity.timestamps?.start && (
              <p className="text-[10px] text-muted-foreground/50 mt-0.5">
                {formatElapsed(activity.timestamps.start)}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <span className="text-xs text-muted-foreground">No Activity</span>
        </div>
      )}
    </div>
  );
}
