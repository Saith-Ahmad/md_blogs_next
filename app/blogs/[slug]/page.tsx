import { getPostData, getSortedPostsData } from '@/lib/blog';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import RecommendedSidebar from '@/components/RecommendedSidebar';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostData(slug);

    return {
        title: `${post.title} | DevBlog`,
        description: post.description,
        keywords: post.keywords,
        openGraph: {
            title: post.title,
            description: post.description,
            images: [post.image],
            type: 'article',
            publishedTime: post.date,
            authors: [post.author],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.description,
            images: [post.image],
        },
    };
}

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPostData(slug);
    const allPosts = getSortedPostsData();
    const recommendedPosts = allPosts.filter(p => p.slug !== slug).slice(0, 3);

    return (
        <article className="min-h-screen bg-white pt-24 pb-16 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Link
                    href="/blogs"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Blogs
                </Link>

                {/* Banner Section */}
                <div className="mb-12">
                    <div className="mb-4 flex items-center gap-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                        <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {format(parseISO(post.date), 'MMMM dd, yyyy')}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <User className="h-4 w-4" />
                            {post.author}
                        </span>
                    </div>

                    <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl lg:text-7xl">
                        {post.title}
                    </h1>

                    <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl dark:border-zinc-800">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div
                            className="blog-content-container"
                            dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }}
                        />
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <RecommendedSidebar posts={recommendedPosts} />
                    </div>
                </div>
            </div>
        </article>
    );
}
