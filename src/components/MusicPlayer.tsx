import { useState, useRef, useEffect, useMemo } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import coverImg from "@/assets/moonlight-cover.jpeg";

const SONG = {
  title: "Feel the way",
  artist: "S3RL, No Hero & Ella",
  audioUrl: "/moonlight.mp3",
};

// Time-synced lyrics for "Moonlight" by XXXTENTACION (~2:15 total)
const LYRICS: { time: number; text: string }[] = [
  { time: 0.0, text: "" },
  { time: 8.5, text: "Spotlight, uh, moonlight, uh" },
  { time: 12.0, text: "Why you trippin'? Get your mood right" },
  { time: 15.5, text: "Spotlight, moonlight" },
  { time: 19.0, text: "Why you trippin'? Get your mood right, ayy" },
  { time: 23.0, text: "Catch me ridin' 'round with my woes" },
  { time: 26.5, text: "She gon' give me brain up in the 4-4" },
  { time: 30.0, text: "Knew the bitch was a hoe, ayy" },
  { time: 33.5, text: "Knew the bitch was a hoe, oh-oh, ayy" },
  { time: 37.0, text: "Spotlight, uh, moonlight, uh" },
  { time: 40.5, text: "Why you trippin'? Get your mood right" },
  { time: 44.0, text: "Spotlight, moonlight" },
  { time: 47.5, text: "Why you trippin'? Get your mood right, ayy" },
  { time: 51.5, text: "Catch me ridin' 'round with my woes" },
  { time: 55.0, text: "She gon' give me brain up in the 4-4" },
  { time: 58.5, text: "Knew the bitch was a hoe, ayy" },
  { time: 62.0, text: "Knew the bitch was a hoe, oh-oh, ayy" },
  { time: 65.5, text: "Spotlight, uh, moonlight, uh" },
  { time: 69.0, text: "Why you trippin'? Get your mood right" },
  { time: 72.5, text: "Spotlight, moonlight" },
  { time: 76.0, text: "Why you trippin'? Get your mood right, ayy" },
  { time: 80.0, text: "Catch me ridin' 'round with my woes" },
  { time: 83.5, text: "She gon' give me brain up in the 4-4" },
  { time: 87.0, text: "Knew the bitch was a hoe, ayy" },
  { time: 90.5, text: "Knew the bitch was a hoe, oh-oh, ayy" },
  { time: 94.0, text: "Spotlight, uh, moonlight, uh" },
  { time: 97.5, text: "Why you trippin'? Get your mood right" },
  { time: 101.0, text: "Spotlight, moonlight" },
  { time: 104.5, text: "Why you trippin'? Get your mood right, ayy" },
  { time: 110.0, text: "" },
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(SONG.audioUrl);
    audioRef.current = audio;

    const onMeta = () => setDuration(audio.duration);
    const onTime = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };
    const onEnd = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      // ignore play() interruption errors
    }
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

  const currentLyric = useMemo(() => {
    if (!isPlaying) return "";
    let line = "";
    for (const l of LYRICS) {
      if (currentTime >= l.time) line = l.text;
      else break;
    }
    return line;
  }, [currentTime, isPlaying]);

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3">
        <img src={coverImg} alt={SONG.title} className="w-full h-full object-cover" />
      </div>
      <div className="mb-2">
        <h4 className="text-sm font-semibold text-foreground truncate">{SONG.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{SONG.artist}</p>
        <div className="h-4 mt-1 overflow-hidden">
          {currentLyric && (
            <p key={currentLyric} className="lyric-line text-[10px] text-foreground/70 truncate italic">
              {currentLyric}
            </p>
          )}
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
