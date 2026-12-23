"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import { Button } from "@/components/ui/button";
import { monthLabel } from "@/lib/dates";
import type { Photo } from "@/lib/photos";

const cardHeight = 340;
// Lines the first card up with the page's column, while the strip runs to the edge of the window.
const edge = "max(1.5rem, calc((100% - 67rem) / 2))";

export function Scrapbook({ photos }: { photos: Photo[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const slide = (direction: 1 | -1) => {
    const element = strip.current;
    if (!element) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({
      left: direction * Math.min(element.clientWidth * 0.8, 700),
      behavior: calm ? "auto" : "smooth",
    });
  };
  return (
    <section aria-labelledby="scrapbook" className="bg-muted pt-14 pb-16">
      <div className="mx-auto flex max-w-280 items-center justify-between gap-4 px-6">
        <h2 id="scrapbook" className="text-3xl font-semibold tracking-tight">
          Scrapbook
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="size-11 rounded-full"
            aria-label="Newer photos"
            onClick={() => slide(-1)}
          >
            <ChevronLeft />
          </Button>
          <Button variant="outline" className="size-11 rounded-full" aria-label="Older photos" onClick={() => slide(1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div
        ref={strip}
        className="mt-6 flex snap-x snap-proximity [scrollbar-width:none] gap-5 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: edge, scrollPaddingInline: edge }}
      >
        {photos.map((photo, position) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(position)}
            className="group max-w-[82vw] flex-none snap-start text-left"
            style={{
              width: Math.max(260, Math.min(510, (cardHeight * photo.width) / photo.height)),
            }}
          >
            <span className="relative block overflow-hidden rounded-xl" style={{ height: cardHeight }}>
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="510px"
                style={{ objectPosition: photo.focus }}
                className="object-cover transition-transform duration-200 group-hover:scale-[1.025] motion-reduce:transition-none"
              />
            </span>
            <span className="mt-3 block leading-snug font-medium">{photo.title}</span>
            <span className="block text-[0.9375rem] text-muted-foreground">
              {photo.place}
              {photo.date && `, ${monthLabel(photo.date)}`}
            </span>
          </button>
        ))}
      </div>
      <PhotoViewer photos={photos} index={index} onIndexChange={setIndex} />
    </section>
  );
}
