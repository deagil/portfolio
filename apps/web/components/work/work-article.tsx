import type { ComponentType } from "react";
import { CodebaseIntro, CodebasePoints } from "@/content/work/codebase";
import { NaqodaIntro, NaqodaPoints } from "@/content/work/naqoda";
import { OxburyIntro, OxburyPoints } from "@/content/work/oxbury-bank";
import { rangeLabel } from "@/lib/dates";
import type { Job, Logo } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const text: Record<string, { Intro: ComponentType; Points: ComponentType }> = {
  codebase: { Intro: CodebaseIntro, Points: CodebasePoints },
  "oxbury-bank": { Intro: OxburyIntro, Points: OxburyPoints },
  naqoda: { Intro: NaqodaIntro, Points: NaqodaPoints },
};

const tones: Record<NonNullable<Logo["tone"]>, string> = {
  light: "brightness-[.45] grayscale dark:filter-none",
  dark: "dark:invert",
  navy: "dark:hue-rotate-180 dark:invert",
};

const links =
  "[&_a]:text-foreground [&_a]:underline [&_a]:decoration-muted-foreground/60 [&_a]:underline-offset-3 [&_a:hover]:decoration-foreground";

/** One role: the same on its own page and in the overlay over the home page. */
export function WorkArticle({ job, heading: Heading = "h1" }: { job: Job; heading?: "h1" | "h2" }) {
  const parts = text[job.slug];
  return (
    <article className={cn("text-base leading-relaxed", links)}>
      <header className="flex min-h-11 flex-wrap items-center gap-x-3 pr-10">
        <img src={job.icon} alt="" className="size-8 rounded-sm object-contain" />
        <a href={job.url} className="font-medium no-underline!">
          {job.company}
        </a>
        <p className={cn("text-sm tabular-nums", job.end && "text-muted-foreground")}>
          {rangeLabel(job.start, job.end)}
        </p>
      </header>
      <Heading className="mt-4 mb-3 text-3xl leading-tight font-semibold tracking-tight text-balance">
        {job.title}
      </Heading>
      <div className="text-muted-foreground">{parts && <parts.Intro />}</div>
      <ul className="my-6 flex flex-wrap items-center gap-4" aria-label="Tools">
        {job.logos.map((logo) => (
          <li key={logo.label}>
            <img
              src={logo.src}
              alt={logo.label}
              title={logo.label}
              className={cn("size-7 rounded-sm object-contain", logo.tone && tones[logo.tone])}
            />
          </li>
        ))}
      </ul>
      <div className="[&_li+li]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-4.5">{parts && <parts.Points />}</div>
      <h3 className="mt-8 mb-1 text-lg font-semibold">Coverage</h3>
      <ul>
        {job.press.map((story) => (
          <li key={story.url} className="border-b">
            <a href={story.url} className="group block py-3.5 no-underline!">
              <span className="block leading-snug font-medium group-hover:underline">{story.title}</span>
              <span className="block text-sm text-muted-foreground">
                {new URL(story.url).hostname.replace("www.", "")}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
