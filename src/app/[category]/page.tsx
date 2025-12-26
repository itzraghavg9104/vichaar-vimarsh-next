import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES } from '@/types';
import type { Post } from '@/types';
import PostGrid from '@/components/posts/PostGrid';
import { Filter } from 'lucide-react';

interface CategoryPageProps {
    params: Promise<{ category: string }>;
}

// Generate static paths for all categories
export function generateStaticParams() {
    return CATEGORIES.map((category) => ({
        category: category.slug,
    }));
}

// Generate metadata for each category
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category } = await params;
    const categoryInfo = CATEGORIES.find((c) => c.slug === category);

    if (!categoryInfo) {
        return { title: 'Not Found' };
    }

    return {
        title: `${categoryInfo.name} (${categoryInfo.nameHindi})`,
        description: categoryInfo.description,
        openGraph: {
            title: `${categoryInfo.name} - विचार विमर्श`,
            description: categoryInfo.description,
        },
    };
}

// Sample posts - will be replaced with Firebase data
const samplePosts: Post[] = [
    {
        id: '1',
        title: 'पहली बारिश की खुशबू',
        content: 'बारिश की पहली बूंदें जब धरती पर गिरती हैं...',
        excerpt: 'बारिश की पहली बूंदें जब धरती पर गिरती हैं, तो एक अनोखी खुशबू उठती है जो दिल को छू जाती है।',
        category: 'poems',
        language: 'hindi',
        reactions: { heart: 24, clap: 12, sad: 2, smile: 8 },
        likes: 46,
        views: 234,
        authorId: '1',
        authorName: 'Raghav Gupta',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'मन की उड़ान',
        content: 'जब मन करता है उड़ने को...',
        excerpt: 'जब मन करता है उड़ने को, तो पंखों की जरूरत नहीं होती। बस सपनों की उड़ान काफी है।',
        category: 'poems',
        language: 'hindi',
        reactions: { heart: 18, clap: 22, sad: 0, smile: 15 },
        likes: 55,
        views: 189,
        authorId: '1',
        authorName: 'Raghav Gupta',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
];

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;
    const categoryInfo = CATEGORIES.find((c) => c.slug === category);

    if (!categoryInfo) {
        notFound();
    }

    // Filter posts by category - will use Firebase later
    const posts = samplePosts.filter((p) => p.category === category);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            {/* Header */}
            <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="text-5xl sm:text-6xl mb-4">{categoryInfo.icon}</div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                        {categoryInfo.name}
                    </h1>
                    <p className="text-xl font-devanagari opacity-90 mb-4">
                        {categoryInfo.nameHindi}
                    </p>
                    <p className="max-w-2xl mx-auto opacity-80">
                        {categoryInfo.description}
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-14 md:top-16 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between py-4">
                        <div className="flex items-center space-x-4">
                            <button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <Filter className="w-4 h-4 mr-2" />
                                Filter
                            </button>
                            <div className="hidden sm:flex items-center space-x-2">
                                <button className="px-3 py-1 text-sm font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full">
                                    All
                                </button>
                                <button className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    हिंदी
                                </button>
                                <button className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    English
                                </button>
                            </div>
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
                        </div>
                    </div>
                </div>
            </section>

            {/* Posts Grid */}
            <section className="py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PostGrid posts={posts} />
                </div>
            </section>
        </div>
    );
}
