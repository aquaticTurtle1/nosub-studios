"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "../explore/explore-page";
import { SHOWCASE, type ShowcaseItem } from "./showcase";

function Slide({ item, reduced }: { item: ShowcaseItem; reduced: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!reduced) void ref.current?.play().catch(() => {});
  }, [reduced]);
  const video = (
    <video
      ref={ref}
      src={reduced && !item.poster ? `${item.src}#t=0.1` : item.src}
      poster={item.poster}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      preload="metadata"
      className="size-full object-cover"
      aria-label={`${item.title}, made with ${item.model}`}
    />
  );
  return (
    <li className="w-[85%] shrink-0 snap-center sm:w-[70%] lg:w-[58%]" aria-roledescription="slide">
      {item.href ? (
        <Link href={item.href} className="block overflow-hidden rounded-np-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-np-focus-ring">
          <div className="aspect-video bg-np-bg-2">{video}</div>
        </Link>
      ) : (
        <div className="aspect-video overflow-hidden rounded-np-xl bg-np-bg-2">{video}</div>
      )}
      <p className="mt-2 px-1 text-sm text-np-text-secondary">
        <span className="text-np-text-primary">{item.title}</span> · Made with {item.model}
      </p>
    </li>
  );
}

export function Carousel() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  /** Centers the neighbour of the most centered slide; wraps at both ends. */
  const scroll = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const lefts = Array.from(el.children as HTMLCollectionOf<HTMLElement>, (s) => s.offsetLeft + s.offsetWidth / 2 - el.clientWidth / 2);
    const distances = lefts.map((left) => Math.abs(left - el.scrollLeft));
    const current = distances.indexOf(Math.min(...distances));
    el.scrollTo({ left: lefts[(current + dir + lefts.length) % lefts.length], behavior: reduced ? "auto" : "smooth" });
  };
  return (
    <section aria-label="Showcase" aria-roledescription="carousel" className="relative">
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {SHOWCASE.map((item) => (
          <Slide key={item.src} item={item} reduced={reduced} />
        ))}
      </ul>
      {/* Centered on the videos, not the captions below them (caption ≈ 2rem). No translate: Button's pressed state overrides it and the arrow jumps away. */}
      {([-1, 1] as const).map((dir) => (
        <Button
          key={dir}
          variant="secondary"
          size="icon-lg"
          onClick={() => scroll(dir)}
          aria-label={dir < 0 ? "Previous video" : "Next video"}
          className={`absolute top-[calc(50%-2.125rem)] z-10 rounded-full! shadow-lg ${dir < 0 ? "left-2" : "right-2"}`}
        >
          {dir < 0 ? <ChevronLeft /> : <ChevronRight />}
        </Button>
      ))}
    </section>
  );
}
