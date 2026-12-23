import { notFound } from "next/navigation";
import { WorkArticle } from "@/components/work/work-article";
import { WorkDialog } from "@/components/work/work-dialog";
import { findJob } from "@/lib/jobs";

/** A role picked on the home page opens over it. Its address, opened directly, shows `app/work/[slug]`. */
export default async function WorkOverlay({ params }: { params: Promise<{ slug: string }> }) {
  const job = findJob((await params).slug);
  if (!job) notFound();
  return (
    <WorkDialog title={`${job.title}, ${job.company}`}>
      <WorkArticle job={job} heading="h2" />
    </WorkDialog>
  );
}
