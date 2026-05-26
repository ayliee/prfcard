import { useEffect, useState } from "react";

function getUtc5Time() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 5 * 3600000);
}

export default function DigitalClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(getUtc5Time());
    const id = setInterval(() => setTime(getUtc5Time()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = time ? String(time.getHours()).padStart(2, "0") : "--";
  const mm = time ? String(time.getMinutes()).padStart(2, "0") : "--";
  const ss = time ? String(time.getSeconds()).padStart(2, "0") : "--";
  const dateStr = time
    ? time.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : "";

  return (
    <div className="liquid-glass rounded-2xl p-4 relative overflow-hidden">
      <style>{`
        @keyframes clock-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">UTC +05:00</span>
        <span
          className="w-1.5 h-1.5 rounded-full bg-foreground"
          style={{ animation: "clock-pulse 1.6s ease-in-out infinite" }}
        />
      </div>
      <div
        className="text-center font-retro-pixel text-3xl tabular-nums tracking-wider shimmer-text"
        suppressHydrationWarning
      >
        {hh}:{mm}:{ss}
      </div>
      <p
        className="text-center text-[11px] text-muted-foreground mt-1"
        suppressHydrationWarning
      >
        {dateStr || "\u00A0"}
      </p>
      <p className="text-center text-[10px] text-muted-foreground/70 mt-3 pt-2 border-t border-white/5">
        © {new Date().getFullYear()} Ayle. All rights reserved.
      </p>
    </div>
  );
}
