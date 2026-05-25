import { useEffect, useState } from "react";

function getUtc5Time() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 5 * 3600000);
}

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block w-[1ch] overflow-hidden align-baseline">
      <span
        key={value}
        className="block tabular-nums"
        style={{ animation: "digit-flip 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
      >
        {value}
      </span>
    </span>
  );
}

export default function DigitalClock() {
  const [time, setTime] = useState(getUtc5Time);

  useEffect(() => {
    const id = setInterval(() => setTime(getUtc5Time()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");
  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="liquid-glass rounded-2xl p-4 relative overflow-hidden">
      <style>{`
        @keyframes digit-flip {
          0% { opacity: 0; transform: translateY(60%); filter: blur(2px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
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
      <div className="flex items-baseline justify-center gap-1 font-retro-pixel text-3xl text-foreground shimmer-text">
        <Digit value={hh[0]} />
        <Digit value={hh[1]} />
        <span className="opacity-60">:</span>
        <Digit value={mm[0]} />
        <Digit value={mm[1]} />
        <span className="opacity-60">:</span>
        <Digit value={ss[0]} />
        <Digit value={ss[1]} />
      </div>
      <p className="text-center text-[11px] text-muted-foreground mt-1">{dateStr}</p>
    </div>
  );
}
