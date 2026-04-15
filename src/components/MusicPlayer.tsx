import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

const SONG = {
  title: "Moonlight",
  artist: "XXXTENTACION",
  coverUrl: "https://i.scdn.co/image/ab67616d0000b273c1c1a4b0484390289ae4e30b",
};

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 500);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  return (
    <div className="h-full bg-card rounded-2xl p-4 border border-border flex flex-col justify-between overflow-hidden">
      {/* Album art */}
      <div className="w-full aspect-video rounded-xl overflow-hidden mb-3">
        <img
          src={SONG.coverUrl}
          alt={SONG.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Song info */}
      <div className="mb-2">
        <h4 className="text-sm font-semibold text-foreground truncate">{SONG.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{SONG.artist}</p>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-muted rounded-full mb-3 overflow-hidden">
        <div
          className="h-full bg-foreground rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <SkipForward className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
