import Image from "next/image";
import { HeroCaption } from "@/components/hero-caption";
import { SocialLinks } from "@/components/social-links";
import { sanFrancisco } from "@/lib/photos";

// The words sit on the photo, so they are white in both themes.
export function Hero() {
  return (
    <header className="relative h-140 overflow-hidden bg-[#4f7fb5] text-white sm:h-160">
      <Image
        src={sanFrancisco.src}
        alt="Dylan with arms outstretched on a hill above San Francisco"
        fill
        preload
        sizes="(max-width: 640px) 750px, 100vw"
        className="object-cover object-[73%_100%] sm:object-[50%_62%]"
      />
      <div className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-[#183a68]/55 to-transparent" />
      <div className="relative mx-auto max-w-280 px-6 pt-4">
        <nav aria-label="Main" className="flex justify-between gap-6 text-[0.9375rem] font-medium">
          <a href="#work" className="inline-flex min-h-11 items-center">
            Work
          </a>
          <SocialLinks />
        </nav>
        <h1 className="mt-5 max-w-[13em] text-[clamp(2.25rem,5.2vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
          Hi, I’m Dylan, a software & product engineer.
        </h1>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-black/70 pt-12 pb-3">
        <div className="mx-auto max-w-280 px-6">
          <HeroCaption />
        </div>
      </div>
    </header>
  );
}
