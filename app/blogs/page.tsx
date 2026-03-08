import { getSortedPostsData } from '@/lib/blog';
import BlogCard from '@/components/BlogCard';

export default function BlogsPage() {
    const posts = getSortedPostsData();

    return (
        <div className="min-h-screen bg-zinc-50 pt-24 pb-16 dark:bg-zinc-950/20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
                        Our Latest Stories
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
                        Insights, tutorials, and updates from the world of modern web development and AI.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}
