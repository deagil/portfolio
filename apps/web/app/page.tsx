import Link from "next/link";
import { Hero } from "@/components/hero";
import { Scrapbook } from "@/components/scrapbook";
import { SiteFooter } from "@/components/site-footer";
import { Timeline } from "@/components/work/timeline";
import { scrapbook } from "@/lib/photos";

// Once a day, so the current role always ends this month.
export const revalidate = 86_400;

export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="work" className="mx-auto grid max-w-280 gap-12 px-6 pt-18 pb-20 md:grid-cols-[2fr_3fr] md:gap-18">
        <div className="max-w-[34em]">
          <p className="mb-5 text-xl leading-normal tracking-[-0.01em]">
            I’ve spent six-plus years building platform systems for startups, accelerators, and financial services.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            That runs from core banking and integrations to Techscaler’s national programmes and the Next.js platforms
            we ship at{" "}
            <Link href="/work/codebase" scroll={false} className="text-foreground underline underline-offset-3">
              CodeBase
            </Link>
            , where I’m Product Engineer & Data Manager. I care about technology that fits real life, and about working
            with ambitious teams to ship products that make a tangible difference.
          </p>
        </div>
        <Timeline />
      </main>
      <Scrapbook photos={scrapbook} />
      <SiteFooter />
    </>
  );
}
