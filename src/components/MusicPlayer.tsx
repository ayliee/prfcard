import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import coverImg from "@/assets/moonlight-cover.jpeg";

const SONG = {
  title: "Moonlight",
  artist: "XXXTENTACION",
  audioUrl: "/moonlight.mp3",
};

const LYRICS = [
  "Spotlight, uh, moonlight, uh",
  "Nigga, why you trippin'? Get your mood right",
  "From the bottom, watch how I ascend",
  "Catch a vibe, ride the wave with me",
  "Moonlight on my skin, I shine",
  "Lonely nights, I do this all the time",
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [lyricIndex, setLyricIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLyricIndex((i) => (i + 1) % LYRICS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    const audio = new Audio(SONG.audioUrl);
    audioRef.current = audio;

    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
    audio.addEventListener("timeupdate", () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    });
    audio.addEventListener("ended", () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    });

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (t: number) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = ratio * duration;
  };

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3">
        <img src={coverImg} alt={SONG.title} className="w-full h-full object-cover" />
      </div>
      <div className="mb-2">
        <h4 className="text-sm font-semibold text-foreground truncate">{SONG.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{SONG.artist}</p>
        <div className="h-4 mt-1 overflow-hidden">
          <p key={lyricIndex} className="lyric-line text-[10px] text-muted-foreground/80 truncate italic">
            {LYRICS[lyricIndex]}
          </p>
        </div>
      </div>
      <div className="mb-1">
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden cursor-pointer" onClick={handleSeek}>
          <div className="h-full bg-foreground rounded-full transition-all duration-150" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-4">
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={togglePlay}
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
