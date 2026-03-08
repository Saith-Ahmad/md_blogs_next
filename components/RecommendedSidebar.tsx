import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/blog';
import { ArrowRight } from 'lucide-react';

export default function RecommendedSidebar({ posts }: { posts: BlogPost[] }) {
    if (posts.length === 0) return null;

    return (
        <aside className="sticky top-24 h-fit">
            <h2 className="mb-6 text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Recommended Reading
            </h2>
            <div className="space-y-6">
                {posts.map((post) => (
                    <Link key={post.slug} href={`/blogs/${post.slug}`} className="group block">
                        <div className="flex gap-4">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex flex-col justify-center">
                                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                                    {post.title}
                                </h3>
                                <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                                    Read Now
                                    <ArrowRight className="h-3 w-3" />
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-10 rounded-2xl bg-blue-600 p-6 text-white">
                <h3 className="mb-2 text-lg font-bold">Stay Updated</h3>
                <p className="mb-4 text-sm text-blue-100">
                    Get the latest articles and tutorials delivered straight to your inbox.
                </p>
                <button className="w-full rounded-xl bg-white px-4 py-2 text-sm font-bold text-blue-600 transition-colors hover:bg-blue-50">
                    Subscribe
                </button>
            </div>
        </aside>
    );
}
