import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-xl space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight">About</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          This is the About page for my-app.
        </p>
        <div>
          <Link
            href="/"
            className="inline-block rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
