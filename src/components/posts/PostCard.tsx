'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Heart,
    MessageCircle,
    Share2,
    Bookmark,
    Eye,
    Play,
    Users,
    Calendar,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    Edit,
    Trash2
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Post } from '@/types';
import ReactionButtons from './ReactionButtons';
import ShareModal from '@/components/ui/ShareModal';

interface PostCardProps {
    post: Post;
    featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
    const { user, isAdmin } = useAuth();
    const [showShareModal, setShowShareModal] = useState(false);
    const [showMoreMenu, setShowMoreMenu] = useState(false);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
    const [imageLoading, setImageLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const moreMenuRef = useRef<HTMLDivElement>(null);

    const language = 'hindi'; // Mock state

    const isFavorite = false; // logic would go here
    const userHasLiked = false; // logic would go here
    const postComments = []; // logic would go here

    // Close more menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
                setShowMoreMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Prepare media items
    const mediaItems = [];
    if (post.featuredImage) {
        mediaItems.push({ type: 'image', url: post.featuredImage });
    }
    if (post.images && post.images.length > 0) {
        post.images.forEach(image => {
            mediaItems.push({ type: 'image', url: image });
        });
    }
    if (post.video) {
        mediaItems.push({ type: 'video', url: post.video });
    }

    const hasMultipleMedia = mediaItems.length > 1;
    const currentMedia = mediaItems[currentMediaIndex];

    // Handle interactions
    const handleLike = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) return;
        // Toggle like
    };

    const handleFavorite = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) return;
        // Toggle favorite
    };

    const handleShare = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setShowShareModal(true);
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        // Redirect to edit
    };

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm('Are you sure you want to delete this post?')) {
            // Delete post
        }
        setShowMoreMenu(false);
    };

    // Media navigation
    const nextMedia = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentMediaIndex((prev) => (prev + 1) % mediaItems.length);
    };

    const prevMedia = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentMediaIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    };

    // Format relative time
    const getRelativeTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return `${diffInSeconds}s`;
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
        if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;
        return date.toLocaleDateString();
    };

    // Format view count
    const formatViewCount = (count: number) => {
        if (count < 1000) return count.toString();
        if (count < 1000000) return `${(count / 1000).toFixed(1)}k`;
        return `${(count / 1000000).toFixed(1)}M`;
    };

    const getCategoryColor = () => {
        const colors = {
            poems: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
            stories: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
            thoughts: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
            gallery: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
        };
        return colors[post.category] || 'bg-gray-100 text-gray-800';
    };

    const getCategoryLabel = () => {
        const labels = {
            poems: language === 'hindi' ? 'कविता' : 'Poetry',
            stories: language === 'hindi' ? 'कहानी' : 'Story',
            thoughts: language === 'hindi' ? 'विचार' : 'Thought',
            gallery: language === 'hindi' ? 'गैलरी' : 'Gallery'
        };
        return labels[post.category] || post.category;
    };

    const cardClasses = `
    group bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 
    overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gray-300 dark:hover:border-gray-700
    transform hover:scale-[1.02] hover:-translate-y-1 cursor-pointer
    ${featured ? 'lg:col-span-2 lg:row-span-2' : ''}
    max-w-full
  `;

    return (
        <>
            <Link href={`/posts/${post.id}`}>
                <article className={cardClasses} style={{ transformStyle: 'preserve-3d' }}>
                    {/* Media Section */}
                    {currentMedia && (
                        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                            {currentMedia.type === 'image' ? (
                                <>
                                    {imageLoading && (
                                        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
                                            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                                        </div>
                                    )}
                                    {!imageError ? (
                                        <img // Using img for ease of external URL handlijng
                                            src={currentMedia.url}
                                            alt={post.title}
                                            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imageLoading ? 'opacity-0' : 'opacity-100'
                                                }`}
                                            onLoad={() => setImageLoading(false)}
                                            onError={() => {
                                                setImageError(true);
                                                setImageLoading(false);
                                            }}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                                            <div className="text-center">
                                                <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 bg-black dark:bg-white p-1">
                                                    <Image
                                                        src="/1000105507.jpg"
                                                        alt="Vichaar Vimarsh"
                                                        fill
                                                        className="object-cover rounded-full"
                                                    />
                                                </div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                                    Image unavailable
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="relative w-full h-full bg-black">
                                    <video
                                        src={currentMedia.url}
                                        className="w-full h-full object-cover"
                                        poster={post.featuredImage}
                                        preload="metadata"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="bg-white bg-opacity-20 rounded-full p-4">
                                            <Play className="w-8 h-8 text-white fill-current" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Media Navigation */}
                            {hasMultipleMedia && (
                                <>
                                    <button
                                        onClick={prevMedia}
                                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-opacity-70"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={nextMedia}
                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-opacity-70"
                                    >
                                        <ChevronRight className="w-4 h-4" />
                                    </button>

                                    {/* Media Indicators */}
                                    <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
                                        {mediaItems.map((_, index) => (
                                            <div
                                                key={index}
                                                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentMediaIndex
                                                        ? 'bg-white'
                                                        : 'bg-white bg-opacity-50'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Category Tag */}
                            <div className="absolute top-3 left-3">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getCategoryColor()}`}>
                                    {getCategoryLabel()}
                                </span>
                            </div>

                            {/* Multiple Media Indicator */}
                            {hasMultipleMedia && (
                                <div className="absolute top-3 right-3 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs font-medium">
                                    {currentMediaIndex + 1}/{mediaItems.length}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Content Section */}
                    <div className="p-4 space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3 flex-1 min-w-0">
                                {/* Author Avatar */}
                                <div className="relative w-8 h-8 flex-shrink-0">
                                    <Image
                                        src={post.authorAvatar || '/1000105507.jpg'} // Fallback to logo if no avatar
                                        alt={post.authorName}
                                        fill
                                        className="rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
                                    />
                                </div>

                                {/* Author Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                            {post.collaborator ? (
                                                <span className="flex items-center space-x-1">
                                                    <span>{post.collaborator.name}</span>
                                                    <Users className="w-3 h-3 text-blue-500" />
                                                </span>
                                            ) : (
                                                post.authorName
                                            )}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            {getRelativeTime(post.createdAt)}
                                        </span>
                                    </div>

                                    {post.collaborator && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                            Collaboration
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* More Options */}
                            {user && isAdmin && (
                                <div className="relative" ref={moreMenuRef}>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setShowMoreMenu(!showMoreMenu);
                                        }}
                                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                                    >
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>

                                    {showMoreMenu && (
                                        <div className="absolute top-full right-0 mt-1 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                                            <button
                                                onClick={handleEdit}
                                                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                                            >
                                                <Edit className="w-4 h-4" />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                onClick={handleDelete}
                                                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Title */}
                        <h3 className={`text-base font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-200 ${post.language === 'hindi' ? 'font-devanagari' : 'font-inter'
                            }`}>
                            {post.title}
                        </h3>

                        {/* Engagement Bar */}
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                            {/* Left: Engagement Stats */}
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={handleLike}
                                    disabled={!user}
                                    className={`flex items-center space-x-1 transition-all duration-200 group/like ${user
                                            ? userHasLiked
                                                ? 'text-red-500 cursor-pointer'
                                                : 'text-gray-500 dark:text-gray-400 hover:text-red-500 cursor-pointer'
                                            : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                                        }`}
                                >
                                    <Heart
                                        className={`w-4 h-4 group-hover/like:scale-110 transition-transform duration-200 ${userHasLiked ? 'fill-current' : ''
                                            }`}
                                    />
                                    <span className="text-xs font-medium">{post.likes}</span>
                                </button>

                                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                                    <MessageCircle className="w-4 h-4" />
                                    <span className="text-xs font-medium">{postComments.length}</span>
                                </div>

                                <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                                    <Eye className="w-4 h-4" />
                                    <span className="text-xs font-medium">{formatViewCount(post.views)}</span>
                                </div>

                                <ReactionButtons post={post} />
                            </div>

                            {/* Right: Actions */}
                            <div className="flex items-center space-x-1">
                                <button
                                    onClick={handleFavorite}
                                    disabled={!user}
                                    className={`p-1.5 rounded-full transition-all duration-200 hover:scale-110 ${user ? (
                                            isFavorite
                                                ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                                                : 'text-gray-500 dark:text-gray-400 hover:text-yellow-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                                        ) : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                                        }`}
                                >
                                    <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                                </button>

                                <button
                                    onClick={handleShare}
                                    className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors duration-200 hover:scale-110 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    <Share2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            </Link>

            <ShareModal
                isOpen={showShareModal}
                onClose={() => setShowShareModal(false)}
                shareData={{
                    title: post.title,
                    text: post.excerpt,
                    url: `${typeof window !== 'undefined' ? window.location.origin : ''}/posts/${post.id}`
                }}
            />
        </>
    );
}
