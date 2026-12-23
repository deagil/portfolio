"use client";

import Image from "next/image";
import { useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import type { Photo } from "@/lib/photos";

export function PhotoThumbs({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div className="grid grid-cols-3 gap-2.5 pt-2 pr-2.5 pb-2.5 pl-15">
      {photos.map((photo, position) => (
        <button
          key={photo.src}
          type="button"
          aria-label={`View photo: ${photo.title}`}
          onClick={() => setIndex(position)}
          className="group relative aspect-3/2 overflow-hidden rounded-lg"
        >
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(max-width: 640px) 30vw, 180px"
            className="object-cover transition-transform duration-200 group-hover:scale-[1.025] motion-reduce:transition-none"
          />
        </button>
      ))}
      <PhotoViewer photos={photos} index={index} onIndexChange={setIndex} />
    </div>
  );
}
