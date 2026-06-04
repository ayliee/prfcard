// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// On Vercel, use the Nitro Vercel preset so the build emits a
// Build Output API directory (`.vercel/output`) that Vercel auto-detects.
// Inside the Lovable sandbox the config wrapper forces the Cloudflare preset
// regardless of this option, so local previews keep working unchanged.
const isVercel = !!process.env.VERCEL;

export default defineConfig(
  isVercel ? { nitro: { preset: "vercel" } } : {},
);
