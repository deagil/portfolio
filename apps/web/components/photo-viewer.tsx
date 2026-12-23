"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Photo } from "@/lib/photos";

/** Shows one of `photos` whole. `index` is null while it is closed. */
export function PhotoViewer({
  photos,
  index,
  onIndexChange,
}: {
  photos: Photo[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const photo = photos[index ?? 0];
  if (!photo) return null;
  const step = (by: number) => onIndexChange(((index ?? 0) + by + photos.length) % photos.length);
  const several = photos.length > 1;
  return (
    <Dialog open={index !== null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent
        className="gap-4 p-4 sm:w-fit sm:max-w-[min(64rem,calc(100%-3rem))]"
        onKeyDown={(event) => {
          if (several && event.key === "ArrowLeft") step(-1);
          if (several && event.key === "ArrowRight") step(1);
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="mx-auto h-auto max-h-[calc(100dvh-13rem)] w-auto max-w-full rounded-lg"
        />
        <div className="flex items-center gap-3">
          {several && (
            <Button variant="ghost" size="icon-lg" aria-label="Previous photo" onClick={() => step(-1)}>
              <ChevronLeft />
            </Button>
          )}
          <div className="min-h-16 flex-1 text-center">
            <DialogTitle>{photo.title}</DialogTitle>
            <DialogDescription className="mt-2 text-balance">{photo.description}</DialogDescription>
          </div>
          {several && (
            <Button variant="ghost" size="icon-lg" aria-label="Next photo" onClick={() => step(1)}>
              <ChevronRight />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
