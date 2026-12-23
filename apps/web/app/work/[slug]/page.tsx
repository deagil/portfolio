import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SocialLinks } from "@/components/social-links";
import { WorkArticle } from "@/components/work/work-article";
import { findJob, jobs } from "@/lib/jobs";

type Props = { params: Promise<{ slug: string }> };

// Once a day, so the current role always ends this month.
export const revalidate = 86_400;
export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = findJob((await params).slug);
  return job ? { title: `${job.title}, ${job.company}`, description: job.description } : {};
}

export default async function WorkPage({ params }: Props) {
  const job = findJob((await params).slug);
  if (!job) notFound();
  return (
    <>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-180 justify-between gap-6 px-6 pt-4 text-[0.9375rem] font-medium"
      >
        <Link href="/" className="inline-flex min-h-11 items-center">
          Dylan Gilchrist
        </Link>
        <SocialLinks />
      </nav>
      <main className="mx-auto max-w-180 px-6 pt-8 pb-20">
        <WorkArticle job={job} />
      </main>
      <SiteFooter />
    </>
  );
}
