import { useState, useEffect } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Droplets, Wind } from "lucide-react";
import { getLahoreWeather, type WeatherPayload } from "@/lib/weather.functions";

const weatherIcons: Record<string, typeof Sun> = {
  Clear: Sun,
  Sunny: Sun,
  Clouds: Cloud,
  "Partly cloudy": Cloud,
  Cloudy: Cloud,
  Overcast: Cloud,
  Haze: Cloud,
  Mist: Cloud,
  Fog: Cloud,
  Smoke: Cloud,
  Dust: Cloud,
  Sand: Cloud,
  Ash: Cloud,
  Squall: Wind,
  Tornado: Wind,
  Rain: CloudRain,
  Drizzle: CloudRain,
  "Light rain": CloudRain,
  "Heavy rain": CloudRain,
  Snow: CloudSnow,
  Thunderstorm: CloudLightning,
};

// Kick off the fetch at module load so it's already in flight before mount.
const weatherPromise: Promise<WeatherPayload | null> =
  typeof window === "undefined"
    ? Promise.resolve(null)
    : getLahoreWeather().catch(() => null);

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherPayload | null>(null);

  useEffect(() => {
    let cancelled = false;
    weatherPromise.then((w) => {
      if (!cancelled && w) setWeather(w);
    });
    // Refresh every 10 minutes
    const interval = setInterval(() => {
      getLahoreWeather()
        .then((w) => {
          if (!cancelled && w) setWeather(w);
        })
        .catch(() => {});
    }, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const IconComponent = weather ? weatherIcons[weather.condition] || Cloud : Cloud;

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col justify-between overflow-hidden relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -translate-y-8 translate-x-8" />
      {weather ? (
        <>
          <div className="flex items-start justify-between relative z-10">
            <div>
              <p className="text-xs text-muted-foreground">Lahore</p>
              <p className="text-3xl font-bold text-foreground mt-1">{weather.temp}°C</p>
            </div>
            <IconComponent className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="relative z-10">
            <p className="text-sm text-muted-foreground">{weather.condition}</p>
            <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Droplets className="w-3 h-3" /> {weather.humidity}%</span>
              <span className="inline-flex items-center gap-1"><Wind className="w-3 h-3" /> {weather.wind} km/h</span>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
