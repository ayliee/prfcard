import { createServerFn } from "@tanstack/react-start";

export interface WeatherPayload {
  temp: string;
  condition: string;
  location: string;
  humidity: string;
  wind: string;
}

export const getLahoreWeather = createServerFn({ method: "GET" }).handler(
  async (): Promise<WeatherPayload | null> => {
    const key = process.env.OPENWEATHER_API_KEY;
    if (!key) return null;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=Lahore,PK&units=metric&appid=${key}`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) return null;
      const data: any = await res.json();
      return {
        temp: Math.round(data?.main?.temp ?? 0).toString(),
        condition: data?.weather?.[0]?.main ?? "Unknown",
        location: "Lahore",
        humidity: Math.round(data?.main?.humidity ?? 0).toString(),
        wind: Math.round((data?.wind?.speed ?? 0) * 3.6).toString(),
      };
    } catch {
      return null;
    }
  }
);
