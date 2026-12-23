import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-180 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">This page doesn’t exist</h1>
      <p className="mt-3 text-muted-foreground">
        It may have moved.{" "}
        <Link href="/" className="text-foreground underline underline-offset-3">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
