'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, BookOpen, User } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';

export default function MobileBottomNav() {
    const pathname = usePathname();
    const { user, signInWithGoogle } = useAuth();

    const navItems = [
        { href: '/', icon: Home, label: 'Home' },
        { href: '/search', icon: Search, label: 'Search' },
        { href: '/poems', icon: BookOpen, label: 'Read' },
        { href: user ? '/profile' : '/auth', icon: User, label: user ? 'Profile' : 'Login' },
    ];

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 safe-area-pb">
            <div className="flex items-center justify-around h-16 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);

                    if (item.href === '/auth' && !user) {
                        return (
                            <button
                                key={item.href}
                                onClick={signInWithGoogle}
                                className="flex flex-col items-center justify-center flex-1 py-2 group"
                            >
                                <div
                                    className={`p-1.5 rounded-xl transition-all duration-200 ${active
                                            ? 'bg-indigo-100 dark:bg-indigo-900/50'
                                            : 'group-hover:bg-gray-100 dark:group-hover:bg-gray-800'
                                        }`}
                                >
                                    <Icon
                                        className={`w-5 h-5 transition-colors ${active
                                                ? 'text-indigo-600 dark:text-indigo-400'
                                                : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                            }`}
                                    />
                                </div>
                                <span
                                    className={`text-xs mt-1 font-medium transition-colors ${active
                                            ? 'text-indigo-600 dark:text-indigo-400'
                                            : 'text-gray-500 dark:text-gray-400'
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </button>
                        );
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex flex-col items-center justify-center flex-1 py-2 group"
                        >
                            <div
                                className={`p-1.5 rounded-xl transition-all duration-200 ${active
                                        ? 'bg-indigo-100 dark:bg-indigo-900/50'
                                        : 'group-hover:bg-gray-100 dark:group-hover:bg-gray-800'
                                    }`}
                            >
                                <Icon
                                    className={`w-5 h-5 transition-colors ${active
                                            ? 'text-indigo-600 dark:text-indigo-400'
                                            : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                        }`}
                                />
                            </div>
                            <span
                                className={`text-xs mt-1 font-medium transition-colors ${active
                                        ? 'text-indigo-600 dark:text-indigo-400'
                                        : 'text-gray-500 dark:text-gray-400'
                                    }`}
                            >
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
