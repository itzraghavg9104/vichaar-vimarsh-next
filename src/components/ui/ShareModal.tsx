'use client';

import React from 'react';
import { X, Copy, Facebook, Twitter, Linkedin, MessageCircle } from 'lucide-react';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    shareData: {
        title: string;
        text: string;
        url: string;
    };
}

export default function ShareModal({ isOpen, onClose, shareData }: ShareModalProps) {
    if (!isOpen) return null;

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(shareData.url);
            alert('Link copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl transform transition-all animate-scale-in border border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Share Post</h3>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="p-6 grid grid-cols-4 gap-4">
                    <button className="flex flex-col items-center gap-2 group">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full group-hover:scale-110 transition-transform">
                            <Facebook className="w-5 h-5" />
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Facebook</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 group">
                        <div className="p-3 bg-sky-100 dark:bg-sky-900/30 text-sky-500 dark:text-sky-400 rounded-full group-hover:scale-110 transition-transform">
                            <Twitter className="w-5 h-5" />
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">Twitter</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 group">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">WhatsApp</span>
                    </button>

                    <button className="flex flex-col items-center gap-2 group">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full group-hover:scale-110 transition-transform">
                            <Linkedin className="w-5 h-5" />
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">LinkedIn</span>
                    </button>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <input
                            readOnly
                            value={shareData.url}
                            className="flex-1 text-sm bg-transparent border-none focus:ring-0 text-gray-600 dark:text-gray-300 truncate"
                        />
                        <button
                            onClick={copyToClipboard}
                            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
                            title="Copy link"
                        >
                            <Copy className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
