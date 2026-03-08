import Link from 'next/link';
import { Home, Newspaper } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/70 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/70">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    <div className="h-8 w-8 rounded-lg bg-blue-600" />
                    DevBlog
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">
                        <Home className="h-4 w-4" />
                        Home
                    </Link>
                    <Link href="/blogs" className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">
                        <Newspaper className="h-4 w-4" />
                        Blogs
                    </Link>
                </div>
            </div>
        </nav>
    );
}
