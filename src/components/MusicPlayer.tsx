import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

import coverImg from "@/assets/heartburn-cover.png";

const SONG = {
  title: "Heartburn",
  artist: "Tenseoh",
  audioUrl: "/heartburn.mp3",
};

// Module-level singleton audio so playback survives component unmounts (e.g. tab switches on mobile)
let sharedAudio: HTMLAudioElement | null = null;
function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio(SONG.audioUrl);
    sharedAudio.preload = "metadata";
  }
  return sharedAudio;
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = getSharedAudio();
    if (!audio) return;
    audioRef.current = audio;

    // Sync initial state from shared audio
    if (!Number.isNaN(audio.duration)) setDuration(audio.duration || 0);
    setCurrentTime(audio.currentTime);
    setIsPlaying(!audio.paused);
    if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);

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
      // Only detach listeners — DO NOT pause/clear audio so it keeps playing across unmounts
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) await audio.play();
      else audio.pause();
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

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col justify-between overflow-hidden">
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3">
        <img src={coverImg} alt={SONG.title} className="w-full h-full object-cover" />
      </div>
      <div className="mb-2">
        <h4 className="text-sm font-semibold text-foreground truncate">{SONG.title}</h4>
        <p className="text-xs text-muted-foreground truncate">{SONG.artist}</p>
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
