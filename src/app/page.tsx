'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Loader } from 'lucide-react';
import { Post } from '@/types';
import PostCard from '@/components/posts/PostCard';
import VisitorCounter from '@/components/layout/VisitorCounter';
import SortFilter from '@/components/ui/SortFilter';
import { CATEGORIES } from '@/types';

// Sample posts for initial development - will be replaced with Firebase data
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
    title: 'The Journey Within',
    content: 'Life is a beautiful journey of self-discovery...',
    excerpt: 'Life is a beautiful journey of self-discovery, where every step teaches us something new about ourselves.',
    category: 'thoughts',
    language: 'english',
    reactions: { heart: 18, clap: 22, sad: 0, smile: 15 },
    likes: 55,
    views: 189,
    authorId: '1',
    authorName: 'Raghav Gupta',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'एक अधूरी कहानी',
    content: 'वो शाम जब हम मिले थे...',
    excerpt: 'वो शाम जब हम मिले थे, कुछ बातें अधूरी रह गईं। शायद कभी पूरी हों, शायद कभी नहीं।',
    category: 'stories',
    language: 'hindi',
    reactions: { heart: 31, clap: 8, sad: 12, smile: 4 },
    likes: 55,
    views: 312,
    authorId: '1',
    authorName: 'Raghav Gupta',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function HomePage() {
  const language = 'hindi'; // Mock state for now
  const [displayedPosts, setDisplayedPosts] = useState<Post[]>(samplePosts);
  const [sortOrder, setSortOrder] = useState('date-desc');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  // Sorting logic placeholder
  const handleSortChange = (newSort: string) => {
    setSortOrder(newSort);
    // Logic to sort displayedPosts would go here
  };

  const handleLanguageFilterChange = (newFilter: string) => {
    setLanguageFilter(newFilter);
    // Logic to filter displayedPosts would go here
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
          }`}>
          {language === 'hindi' ? 'विचार विमर्श' : 'Vichaar Vimarsh'}
        </h1>
        <p className={`text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-4 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
          }`}>
          {language === 'hindi'
            ? 'विचारों, कविताओं और कहानियों का संगम - जहाँ हर शब्द में एक भावना छुपी है'
            : 'A confluence of thoughts, poems, and stories - where every word carries emotion'
          }
        </p>
        <p className={`text-sm text-gray-500 dark:text-gray-400 mb-6 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
          }`}>
          {language === 'hindi' ? 'लेखक: राघव गुप्ता' : 'Author: Raghav Gupta'}
        </p>

        {/* Visitor Counter */}
        <div className="flex justify-center">
          <VisitorCounter variant="compact" />
        </div>
      </div>

      {/* Sort & Filter */}
      <SortFilter
        onSortChange={handleSortChange}
        onLanguageFilterChange={handleLanguageFilterChange}
        currentSort={sortOrder}
        currentLanguageFilter={languageFilter}
      />

      {/* Posts Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className={`text-2xl font-bold text-gray-900 dark:text-white ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
            }`}>
            {language === 'hindi' ? 'नवीनतम पोस्ट' : 'Latest Posts'}
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
              ({displayedPosts.length})
            </span>
          </h2>

          <Link
            href="/search"
            className={`inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
              }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="mr-2">
              {language === 'hindi' ? 'सभी देखें' : 'View All'}
            </span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Posts Grid */}
        {displayedPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {displayedPosts.map((post, index) => (
                <div key={post.id} className="transform transition-all duration-300 hover:scale-105 hover:-translate-y-2" style={{ transformStyle: 'preserve-3d' }}>
                  <PostCard
                    post={post}
                    featured={index === 0}
                  />
                </div>
              ))}
            </div>

            {/* Loading indicator */}
            {loading && (
              <div className="flex justify-center items-center py-8">
                <Loader className="w-8 h-8 animate-spin text-gray-600 dark:text-gray-300" />
                <span className={`ml-3 text-gray-600 dark:text-gray-300 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                  }`}>
                  {language === 'hindi' ? 'लोड हो रहा है...' : 'Loading...'}
                </span>
              </div>
            )}

            {/* End of posts indicator */}
            {!hasMore && displayedPosts.length > 0 && (
              <div className="text-center py-8">
                <p className={`text-gray-500 dark:text-gray-400 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                  }`}>
                  {language === 'hindi'
                    ? 'आपने सभी पोस्ट देख लिए हैं'
                    : 'You\'ve seen all posts'
                  }
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className={`text-lg text-gray-600 dark:text-gray-300 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
              }`}>
              {language === 'hindi'
                ? 'इस फ़िल्टर के लिए कोई पोस्ट नहीं मिली'
                : 'No posts found for this filter'
              }
            </p>
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className="mb-12">
        <h2 className={`text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
          }`}>
          {language === 'hindi' ? 'श्रेणियाँ' : 'Categories'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              category: 'poems',
              title: language === 'hindi' ? 'कविताएँ' : 'Poems',
              description: language === 'hindi' ? 'हृदय की गहराइयों से' : 'From the depths of heart',
              image: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=400',
              count: 24
            },
            {
              category: 'stories',
              title: language === 'hindi' ? 'कहानियाँ' : 'Stories',
              description: language === 'hindi' ? 'जीवन के अनुभव' : 'Life experiences',
              image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400',
              count: 12
            },
            {
              category: 'thoughts',
              title: language === 'hindi' ? 'विचार' : 'Thoughts',
              description: language === 'hindi' ? 'गहरे चिंतन' : 'Deep reflections',
              image: 'https://images.pexels.com/photos/355952/pexels-photo-355952.jpeg?auto=compress&cs=tinysrgb&w=400',
              count: 8
            },
            {
              category: 'gallery',
              title: language === 'hindi' ? 'छवि संग्रह' : 'Gallery',
              description: language === 'hindi' ? 'सुंदर यादें' : 'Beautiful memories',
              image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=400',
              count: 4
            }
          ].map((item) => (
            <Link
              key={item.category}
              href={`/${item.category}`}
              className="group bg-white dark:bg-black rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img // Using img for external urls not in next config, or just ease of use. Next/Image requires configured domains.
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                    }`}>
                    {item.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded-full transition-all duration-300 group-hover:bg-gray-200 dark:group-hover:bg-gray-800">
                    {item.count}
                  </span>
                </div>
                <p className={`text-gray-600 dark:text-gray-300 text-sm transition-colors duration-300 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                  }`}>
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
