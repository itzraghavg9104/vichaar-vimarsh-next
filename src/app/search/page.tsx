'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Search as SearchIcon, X } from 'lucide-react';
import type { Post } from '@/types';
import PostGrid from '@/components/posts/PostGrid';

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
];

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

    // Filter posts based on search criteria
    const filteredPosts = samplePosts.filter((post) => {
        const matchesQuery =
            query === '' ||
            post.title.toLowerCase().includes(query.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(query.toLowerCase());

        const matchesCategory =
            selectedCategory === 'all' || post.category === selectedCategory;

        const matchesLanguage =
            selectedLanguage === 'all' || post.language === selectedLanguage;

        return matchesQuery && matchesCategory && matchesLanguage;
    });

    const clearFilters = () => {
        setQuery('');
        setSelectedCategory('all');
        setSelectedLanguage('all');
    };

    const hasActiveFilters =
        query !== '' || selectedCategory !== 'all' || selectedLanguage !== 'all';

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            {/* Search Header */}
            <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-6 sm:py-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                        Search Posts
                    </h1>

                    {/* Search Input */}
                    <div className="relative">
                        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for poems, stories, thoughts... / खोजें..."
                            className="w-full pl-12 pr-12 py-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-lg"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery('')}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        )}
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap items-center gap-3 mt-4">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Filter by:</span>

                        {/* Category Filter */}
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                        >
                            <option value="all">All Categories</option>
                            <option value="poems">Poems (कविताएं)</option>
                            <option value="stories">Stories (कहानियां)</option>
                            <option value="thoughts">Thoughts (विचार)</option>
                            <option value="gallery">Gallery</option>
                        </select>

                        {/* Language Filter */}
                        <select
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                            className="px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                        >
                            <option value="all">All Languages</option>
                            <option value="hindi">हिंदी (Hindi)</option>
                            <option value="english">English</option>
                        </select>

                        {/* Clear Filters */}
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="px-4 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                            >
                                Clear all
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className="py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <p className="text-gray-600 dark:text-gray-400">
                            {filteredPosts.length} {filteredPosts.length === 1 ? 'result' : 'results'} found
                            {query && ` for "${query}"`}
                        </p>
                    </div>

                    <PostGrid posts={filteredPosts} />
                </div>
            </section>
        </div>
    );
}
