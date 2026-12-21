"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { type Handoff, useStudio } from "@/components/studio/app-context";
import { type Brand, BrandLogo } from "./brand-logo";
import { Carousel } from "./carousel";

interface ModelCard {
  name: string;
  brand: Brand;
  badge?: string;
  text: string;
  handoff: Pick<Handoff, "mode" | "family">;
}

const MODELS: ModelCard[] = [
  { name: "Seedance 2.5", brand: "bytedance", badge: "4K", text: "Cinematic video from text or photos, up to 4K, with smooth camera motion.", handoff: { mode: "video", family: "seedance-2-5" } },
  { name: "HappyWan", brand: "wan", badge: "New", text: "Playful, expressive video clips with lively characters and motion.", handoff: { mode: "video", family: "happywan" } },
  { name: "Nano Banana 3", brand: "google", badge: "New", text: "Fast image generation and editing that follows detailed instructions.", handoff: { mode: "image", family: "nano-banana-3" } },
  { name: "Wan 3.0", brand: "wan", text: "Natural, fluid video with realistic physics, from a prompt or an image.", handoff: { mode: "video", family: "wan-3-0" } },
  { name: "Seedream 5.5", brand: "bytedance", badge: "New", text: "Sharp, detailed images with strong text rendering and style range.", handoff: { mode: "image", family: "seedream-5-5" } },
  { name: "Kling 4.5", brand: "kuaishou", badge: "New", text: "Cinematic video up to 45 seconds long, with sound, from a prompt or an image.", handoff: { mode: "video", family: "kling-4-5-preview" } },
];

export function HomePage() {
  const router = useRouter();
  const { keySource, keyLoaded, setHandoff, setGetStartedOpen } = useStudio();
  return (
    <main className="mx-auto grid w-full max-w-7xl min-w-0 content-start gap-10 p-4 sm:p-6">
      <header className="grid gap-2 pt-2">
        <h1 className="font-display text-[34px] leading-tight font-semibold sm:text-[48px] sm:leading-[56px]">Create with the best models</h1>
        <p className="max-w-[60ch] text-sm text-np-text-secondary">Images, video and audio from one studio. Pay only for what you generate.</p>
      </header>

      <Carousel />

      <section aria-labelledby="models-h" className="grid gap-4">
        <h2 id="models-h" className="font-display text-[22px] font-semibold">Start with a model</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODELS.map((m) => (
            <li key={m.name}>
              <Link
                href={`/${m.handoff.mode}`}
                onClick={(e) => {
                  e.preventDefault();
                  setHandoff({ ...m.handoff, items: [] });
                  router.push(`/${m.handoff.mode}`);
                }}
                className="group grid h-full content-start gap-3 rounded-np-xl bg-np-bg-1 p-4 transition-transform duration-200 ease-np-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-np-focus-ring motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-np-md bg-np-bg-2 text-np-text-primary">
                    <BrandLogo brand={m.brand} className="size-5" />
                  </span>
                  <span className="font-display text-[17px] font-semibold">{m.name}</span>
                  {m.badge && (
                    <span className="ml-auto rounded-np-full bg-np-accent-soft px-2 py-0.5 text-xs font-medium text-np-accent-text">{m.badge}</span>
                  )}
                </div>
                <p className="text-sm text-np-text-secondary">{m.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center gap-3 rounded-np-xl bg-np-bg-1 p-4">
        <p className="min-w-0 flex-1 text-sm text-np-text-secondary">Bring your own Kie.ai key. Each generation is paid from your credits, with no subscription.</p>
        {keyLoaded && !keySource && <Button onClick={() => setGetStartedOpen(true)}>Get started</Button>}
      </section>
    </main>
  );
}
