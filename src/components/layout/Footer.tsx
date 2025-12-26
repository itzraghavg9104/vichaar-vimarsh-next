'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Instagram, Youtube, ArrowUp, Send, Eye, Users, FileText } from 'lucide-react';
import VisitorCounter from './VisitorCounter';

export default function Footer() {
    const language = 'hindi'; // Default mocking state
    const postCount = 48; // Mock count
    const likeCount = 1250; // Mock count

    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            // TODO: Connect to EmailJS or backend
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const quickLinks = [
        {
            href: '/',
            label: language === 'hindi' ? 'मुखपृष्ठ' : 'Home',
            icon: Heart
        },
        {
            href: '/poems',
            label: language === 'hindi' ? 'कविताएँ' : 'Poems',
            icon: FileText
        },
        {
            href: '/stories',
            label: language === 'hindi' ? 'कहानियाँ' : 'Stories',
            icon: FileText
        },
        {
            href: '/thoughts',
            label: language === 'hindi' ? 'विचार' : 'Thoughts',
            icon: FileText
        },
        {
            href: '/gallery',
            label: language === 'hindi' ? 'छवियाँ' : 'Gallery',
            icon: Eye
        },
        {
            href: '/about',
            label: language === 'hindi' ? 'परिचय' : 'About',
            icon: Users
        },
        {
            href: '/contact',
            label: language === 'hindi' ? 'संपर्क' : 'Contact',
            icon: Send
        },
    ];

    const socialLinks = [
        {
            href: 'https://www.instagram.com/vi4_vimarsh',
            icon: Instagram,
            label: 'Vichaar Vimarsh Instagram',
            color: 'hover:text-pink-500',
            bgColor: 'hover:bg-pink-50 dark:hover:bg-pink-900/20'
        },
        {
            href: 'https://youtube.com/@vi4_vimarsh',
            icon: Youtube,
            label: 'Vichaar Vimarsh YouTube',
            color: 'hover:text-red-500',
            bgColor: 'hover:bg-red-50 dark:hover:bg-red-900/20'
        }
    ];

    const stats = [
        {
            icon: FileText,
            label: language === 'hindi' ? 'कुल पोस्ट' : 'Total Posts',
            value: postCount
        },
        {
            icon: Heart,
            label: language === 'hindi' ? 'कुल लाइक्स' : 'Total Likes',
            value: likeCount
        },
        {
            icon: Users,
            label: language === 'hindi' ? 'स्थापना वर्ष' : 'Est.',
            value: '2024'
        }
    ];

    return (
        <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 mt-16 transition-colors duration-300 relative">
            {/* Back to Top Button */}
            <button
                onClick={scrollToTop}
                className="absolute -top-6 right-8 p-3 bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-200 dark:to-gray-300 text-white dark:text-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group"
                style={{ transformStyle: 'preserve-3d' }}
                title={language === 'hindi' ? 'ऊपर जाएं' : 'Back to Top'}
            >
                <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
            </button>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="text-center p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex justify-center mb-3">
                                    <div className="p-3 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 rounded-full">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                    {stat.value}
                                </div>
                                <div className={`text-sm text-gray-600 dark:text-gray-300 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                                    }`}>
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-6">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3 transform transition-all duration-300 hover:scale-110 hover:rotate-3 shadow-lg">
                                <Image
                                    src="/1000105507.jpg"
                                    alt="Vichaar Vimarsh Logo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <h2 className="font-bold text-xl font-devanagari text-black dark:text-white">
                                विचार विमर्श
                            </h2>
                        </div>

                        <p className={`text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                            }`}>
                            {language === 'hindi'
                                ? 'शब्दैः भावानुभूतिः, हृदयस्य स्पर्शः। विचाराणां विमर्शः, जीवने सुखदुःखानाम्।'
                                : 'Words of emotion, touch of the heart. Contemplation of thoughts, joys and sorrows of life.'
                            }
                        </p>

                        {/* Newsletter Form */}
                        <div className="mb-6">
                            <h3 className={`font-semibold text-gray-900 dark:text-white text-sm mb-3 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'}`}>
                                {language === 'hindi' ? 'न्यूज़लेटर की सदस्यता लें' : 'Subscribe to Newsletter'}
                            </h3>
                            {!subscribed ? (
                                <form onSubmit={handleSubscribe} className="flex gap-2">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder={language === 'hindi' ? 'आपका ईमेल' : 'Your Email'}
                                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        className="p-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-80 transition-opacity"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </form>
                            ) : (
                                <div className="text-green-600 dark:text-green-400 text-sm flex items-center bg-green-50 dark:bg-green-900/20 p-2 rounded-lg">
                                    <span className="mr-2">✓</span>
                                    {language === 'hindi' ? 'सफलतापूर्वक सदस्यता ली गई!' : 'Subscribed successfully!'}
                                </div>
                            )}
                        </div>

                        {/* Enhanced Social Media Links */}
                        <div className="space-y-3">
                            <h3 className={`font-semibold text-gray-900 dark:text-white text-sm ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                                }`}>
                                {language === 'hindi' ? 'हमसे जुड़ें' : 'Connect With Us'}
                            </h3>
                            <div className="space-y-2">
                                {socialLinks.map((link, index) => {
                                    const Icon = link.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-x-1 ${link.bgColor} ${link.color} text-gray-600 dark:text-gray-300 hover:shadow-md group`}
                                            style={{ transformStyle: 'preserve-3d' }}
                                            title={link.label}
                                        >
                                            <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className={`text-sm font-medium ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                                                }`}>
                                                {link.label.replace('Vichaar Vimarsh ', '')}
                                            </span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Quick Links */}
                    <div>
                        <h3 className={`font-semibold text-gray-900 dark:text-white mb-6 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                            }`}>
                            {language === 'hindi' ? 'त्वरित लिंक' : 'Quick Links'}
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            onClick={scrollToTop}
                                            className={`flex items-center space-x-3 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 text-sm transform hover:translate-x-2 hover:scale-105 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 group ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                                                }`}
                                            style={{ transformStyle: 'preserve-3d' }}
                                        >
                                            <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <span>{link.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Enhanced Categories */}
                    <div>
                        <h3 className={`font-semibold text-gray-900 dark:text-white mb-6 ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                            }`}>
                            {language === 'hindi' ? 'श्रेणियाँ' : 'Categories'}
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { category: 'poems', label: language === 'hindi' ? 'कविताएँ' : 'Poetry', emoji: '🪶', count: 24 },
                                { category: 'stories', label: language === 'hindi' ? 'कहानियाँ' : 'Stories', emoji: '📖', count: 12 },
                                { category: 'thoughts', label: language === 'hindi' ? 'विचार' : 'Thoughts', emoji: '🧠', count: 8 },
                                { category: 'gallery', label: language === 'hindi' ? 'छवि संग्रह' : 'Gallery', emoji: '🖼️', count: 4 }
                            ].map((item) => (
                                <li key={item.category}>
                                    <Link
                                        href={`/${item.category}`}
                                        onClick={scrollToTop}
                                        className={`flex items-center justify-between text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 text-sm transform hover:translate-x-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 group ${language === 'hindi' ? 'font-devanagari' : 'font-inter'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                                                {item.emoji}
                                            </span>
                                            <span>{item.label}</span>
                                        </div>
                                        <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full transition-all duration-300 group-hover:bg-gray-200 dark:group-hover:bg-gray-700">
                                            {item.count}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Enhanced Bottom Section */}
                <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                            <span className={language === 'hindi' ? 'font-devanagari' : 'font-inter'}>
                                {language === 'hindi' ? 'प्रेम से बनाया गया' : 'Made with'}
                            </span>
                            <Heart className="w-4 h-4 text-red-500 animate-pulse" />
                            <span className={language === 'hindi' ? 'font-devanagari' : 'font-inter'}>
                                {language === 'hindi' ? 'राघव गुप्ता द्वारा' : 'by Raghav Gupta'}
                            </span>
                        </div>

                        {/* Visitor Counter */}
                        <VisitorCounter variant="compact" />

                        <div className="text-xs text-gray-400 dark:text-gray-500 text-center md:text-right">
                            <p>© 2025 Vichaar Vimarsh. All rights reserved.</p>
                            <p className="mt-1">
                                {language === 'hindi'
                                    ? 'सभी सामग्री का कॉपीराइट लेखक के पास सुरक्षित है।'
                                    : 'All content copyright reserved to the author.'
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
