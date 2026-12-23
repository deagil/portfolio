"use client";

import { useState } from "react";
import { PhotoViewer } from "@/components/photo-viewer";
import { monthLabel } from "@/lib/dates";
import { sanFrancisco } from "@/lib/photos";

const photos = [sanFrancisco];

export function HeroCaption() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <button type="button" onClick={() => setIndex(0)} className="min-h-11 text-[0.9375rem]">
        San Francisco with Techscaler
        {sanFrancisco.date && `, ${monthLabel(sanFrancisco.date)}`}
      </button>
      <PhotoViewer photos={photos} index={index} onIndexChange={setIndex} />
    </>
  );
}
