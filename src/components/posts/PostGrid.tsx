import type { Post } from '@/types';
import PostCard from './PostCard';

interface PostGridProps {
    posts: Post[];
    showFeatured?: boolean;
}

export default function PostGrid({ posts, showFeatured = false }: PostGridProps) {
    if (posts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No posts found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                    Check back later for new content!
                </p>
            </div>
        );
    }

    if (showFeatured && posts.length > 0) {
        const [featured, ...rest] = posts;
        return (
            <div className="space-y-8">
                {/* Featured Post */}
                <PostCard post={featured} featured />

                {/* Rest of the posts */}
                {rest.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rest.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}
