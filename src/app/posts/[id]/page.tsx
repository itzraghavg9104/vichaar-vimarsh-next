
import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Heart, MessageCircle, Share2, Calendar, User, ArrowLeft, Clock } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ReactionButtons from '@/components/posts/ReactionButtons';
import { Post } from '@/types';

// Mock data fetcher - Replace with Firebase getDoc
async function getPost(id: string): Promise<Post | null> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock post
    if (id === '1') {
        return {
            id: '1',
            title: 'जीवन का अर्थ (Meaning of Life)',
            excerpt: 'जीवन क्या है? यह एक यात्रा है...',
            content: `
        <p>जीवन एक अनमोल उपहार है। इसे व्यर्थ की चिंताओं में नहीं, बल्कि सृजन और प्रेम में बिताना चाहिए।</p>
        <p>हर सुबह एक नई शुरुआत है। अपनी गलतियों से सीखें और आगे बढ़ें।</p>
        <h2>सकारात्मकता की शक्ति</h2>
        <p>जब हम सकारात्मक सोचते हैं, तो हम अपनी परिस्थितियों को बदल सकते हैं।</p>
      `,
            category: 'thoughts',
            language: 'hindi',
            featuredImage: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            authorId: 'admin',
            authorName: 'Admin',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            likes: 42,
            views: 1205,
            reactions: { heart: 20, clap: 10, sad: 2, smile: 10 },
        } as Post;
    }

    return null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const post = await getPost(id);

    if (!post) {
        return {
            title: 'Post Not Found',
        };
    }

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: post.featuredImage ? [post.featuredImage] : [],
            type: 'article',
            authors: [post.authorName],
        },
    };
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPost(id);

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8 transition-colors group"
                >
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Home</span>
                </Link>

                <article className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 animate-slide-up">
                    {/* Header Image */}
                    {post.featuredImage && (
                        <div className="relative h-64 md:h-96 w-full">
                            <Image
                                src={post.featuredImage}
                                alt={post.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 md:left-10 text-white">
                                <span className="inline-block px-3 py-1 bg-indigo-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                                    {post.category}
                                </span>
                                <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${post.language === 'hindi' ? 'font-devanagari' : 'font-inter'}`}>
                                    {post.title}
                                </h1>
                            </div>
                        </div>
                    )}

                    <div className="p-6 md:p-10">
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                                        {post.authorAvatar ? (
                                            <Image src={post.authorAvatar} alt={post.authorName} width={40} height={40} />
                                        ) : (
                                            <User className="w-6 h-6 m-2 text-gray-400" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{post.authorName}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Author</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                                <div className="flex items-center">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </div>
                                <div className="flex items-center">
                                    <Clock className="w-4 h-4 mr-2" />
                                    5 min read
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div
                            className={`prose prose-lg dark:prose-invert max-w-none mb-12 ${post.language === 'hindi' ? 'font-devanagari' : 'font-inter'}`}
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Engagement Section */}
                        <div className="flex flex-wrap items-center justify-between gap-6 py-6 border-t border-b border-gray-100 dark:border-gray-800">
                            <div className="flex items-center space-x-6">
                                <ReactionButtons post={post} />
                                <div className="flex items-center space-x-2 text-gray-500">
                                    <MessageCircle className="w-5 h-5" />
                                    <span className="font-medium">0 Comments</span>
                                </div>
                            </div>

                            <button className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition-colors">
                                <Share2 className="w-5 h-5" />
                                <span className="font-medium">Share this post</span>
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}
