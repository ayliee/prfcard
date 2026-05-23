import { useState, useEffect } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Droplets, Wind } from "lucide-react";

interface WeatherData {
  temp: string;
  condition: string;
  location: string;
  humidity: string;
  wind: string;
}

const weatherIcons: Record<string, typeof Sun> = {
  Clear: Sun,
  Sunny: Sun,
  "Partly cloudy": Cloud,
  Cloudy: Cloud,
  Overcast: Cloud,
  Haze: Cloud,
  Mist: Cloud,
  Fog: Cloud,
  Rain: CloudRain,
  "Light rain": CloudRain,
  "Heavy rain": CloudRain,
  Snow: CloudSnow,
  Thunderstorm: CloudLightning,
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    fetch("https://wttr.in/Tallinn?format=j1")
      .then((res) => res.json())
      .then((data) => {
        const current = data.current_condition?.[0];
        if (current) {
          setWeather({
            temp: current.temp_C,
            condition: current.weatherDesc?.[0]?.value || "Unknown",
            location: "Tallinn",
            humidity: current.humidity,
            wind: current.windspeedKmph,
          });
        }
      })
      .catch(() => {});
  }, []);

  const IconComponent = weather ? weatherIcons[weather.condition] || Cloud : Cloud;

  return (
    <div className="h-full liquid-glass rounded-2xl p-4 flex flex-col justify-between overflow-hidden relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -translate-y-8 translate-x-8" />
      {weather ? (
        <>
          <div className="flex items-start justify-between relative z-10">
            <div>
              <p className="text-xs text-muted-foreground">Tallinn</p>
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
