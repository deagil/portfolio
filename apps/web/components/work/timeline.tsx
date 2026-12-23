import Link from "next/link";
import type { ReactNode } from "react";
import { PhotoThumbs } from "@/components/photo-thumbs";
import { rangeLabel } from "@/lib/dates";
import { jobs } from "@/lib/jobs";
import { cn } from "@/lib/utils";

function Row({
  icon,
  name,
  detail,
  dates,
  current = false,
}: {
  icon: string;
  name: string;
  detail: string;
  dates: ReactNode;
  current?: boolean;
}) {
  return (
    <>
      <img src={icon} alt="" className="size-9 flex-none rounded-sm object-contain" />
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block font-medium">{name}</span>
        <span className="block text-[0.9375rem] text-muted-foreground">{detail}</span>
      </span>
      <span className={cn("flex-none text-[0.8125rem] tabular-nums sm:text-sm", !current && "text-muted-foreground")}>
        {dates}
      </span>
    </>
  );
}

const row = "flex min-h-14 items-center gap-3.5 rounded-lg px-2.5 py-1.5";

export function Timeline() {
  return (
    <ul className="-mt-3">
      {jobs.map((job) => (
        <li key={job.slug} className="border-b py-2.5">
          <Link href={`/work/${job.slug}`} scroll={false} className={cn(row, "hover:bg-muted")}>
            <Row
              icon={job.icon}
              name={job.company}
              detail={job.title}
              dates={rangeLabel(job.start, job.end)}
              current={!job.end}
            />
          </Link>
          {job.photos && <PhotoThumbs photos={job.photos} />}
        </li>
      ))}
      <li className={cn(row, "mt-2.5")}>
        <Row
          icon="/logos/stir-uni.png"
          name="University of Stirling"
          detail="BSc (Hons) Business Computing"
          dates={rangeLabel("2015-09", "2019-06")}
        />
      </li>
    </ul>
  );
}
