'use client';

import React from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { Post, Reaction } from '@/types';

interface ReactionButtonsProps {
    post: Post;
}

const reactions: Reaction[] = [
    { type: 'heart', emoji: '❤️', label: 'Heart' },
    { type: 'clap', emoji: '👏', label: 'Clap' },
    { type: 'sad', emoji: '😢', label: 'Sad' },
    { type: 'smile', emoji: '😊', label: 'Smile' },
];

export default function ReactionButtons({ post }: ReactionButtonsProps) {
    const { user } = useAuth();
    // Mock reactions functionality for now until Firestore is fully hooked up to this component
    // In a real app, we'd use a custom hook to check user status and toggle reactions

    const handleReaction = async (reactionType: keyof typeof post.reactions) => {
        if (!user) return;
        // Logic to toggle reaction would go here
        console.log('Toggle reaction:', reactionType);
    };

    // Mock hasUserReacted
    const hasUserReacted = (type: string) => false;

    return (
        <div className="flex items-center space-x-2">
            {reactions.map((reaction) => {
                const userHasReacted = hasUserReacted(reaction.type);

                return (
                    <button
                        key={reaction.type}
                        onClick={() => handleReaction(reaction.type)}
                        disabled={!user}
                        className={`flex items-center space-x-1 text-xs transition-all duration-200 group/reaction ${user ? (
                                userHasReacted
                                    ? 'text-orange-500 cursor-pointer'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer'
                            ) : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                            }`}
                        title={reaction.label}
                    >
                        <span className={`text-sm group-hover/reaction:scale-110 transition-transform duration-200 ${userHasReacted ? 'animate-pulse' : ''
                            }`}>
                            {reaction.emoji}
                        </span>
                        <span className="font-medium">{post.reactions[reaction.type as keyof typeof post.reactions]}</span>
                    </button>
                );
            })}
        </div>
    );
}
