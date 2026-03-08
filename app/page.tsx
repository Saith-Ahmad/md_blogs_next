import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex flex-col items-center px-4 pt-20 text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          <Newspaper className="h-4 w-4" />
          New Blog Launch
        </div>

        <h1 className="mb-6 max-w-4xl text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-7xl">
          Discover Insights on <span className="text-blue-600">Modern Dev</span>
        </h1>

        <p className="mb-10 max-w-2xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
          Explore our collection of articles about Next.js, AI, and the future of web development.
          Built with static markdown for ultimate performance.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/blogs"
            className="group flex h-14 items-center justify-center gap-2 rounded-full bg-zinc-900 px-8 text-lg font-bold text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Read Our Blogs
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="https://nextjs.org/docs"
            className="flex h-14 items-center justify-center rounded-full border border-zinc-200 bg-white px-8 text-lg font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            target="_blank"
          >
            Documentation
          </Link>
        </div>
      </main>
    </div>
  );
}
