'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
    Home,
    Feather,
    BookOpen,
    Brain,
    Image as ImageIcon,
    Info,
    Mail,
    Upload,
    Search,
    Sun,
    Moon,
    Menu,
    X,
    Languages,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';

export default function Navbar() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const { user, signInWithGoogle, logout, isAdmin } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [language, setLanguage] = useState<'hindi' | 'english'>('hindi'); // Default to hindi as per prototype preference

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'hindi' ? 'english' : 'hindi');
    };

    const handleNavClick = () => {
        setIsMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const navItems = [
        {
            href: '/',
            label: language === 'hindi' ? 'मुखपृष्ठ' : 'Home',
            icon: Home
        },
        {
            href: '/poems',
            label: language === 'hindi' ? 'कविताएँ' : 'Poems',
            icon: Feather
        },
        {
            href: '/stories',
            label: language === 'hindi' ? 'कहानियाँ' : 'Stories',
            icon: BookOpen
        },
        {
            href: '/thoughts',
            label: language === 'hindi' ? 'विचार' : 'Thoughts',
            icon: Brain
        },
        {
            href: '/gallery',
            label: language === 'hindi' ? 'छवियाँ' : 'Gallery',
            icon: ImageIcon
        },
        {
            href: '/about',
            label: language === 'hindi' ? 'परिचय' : 'About',
            icon: Info
        },
        {
            href: '/contact',
            label: language === 'hindi' ? 'संपर्क' : 'Contact',
            icon: Mail
        },
    ];

    if (isAdmin) {
        navItems.push({
            href: '/admin/upload',
            label: language === 'hindi' ? 'अपलोड' : 'Upload',
            icon: Upload
        });
    }

    return (
        <nav className="sticky top-0 z-50 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 transition-all duration-300 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo with spacing */}
                    <div className="flex items-center">
                        <Link href="/" onClick={handleNavClick} className="flex items-center group mr-5 lg:mr-8">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden group-hover:scale-110 transition-all duration-300 transform group-hover:rotate-3 shadow-lg hover:shadow-xl">
                                <Image
                                    src="/1000105507.jpg"
                                    alt="Vichaar Vimarsh Logo"
                                    fill
                                    className={`object-cover transition-all duration-300 ${theme === 'light' ? 'invert' : ''
                                        }`}
                                />
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-2">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={handleNavClick}
                                    className={`relative flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg ${isActive
                                            ? 'text-black dark:text-white bg-gray-100 dark:bg-gray-900 shadow-md'
                                            : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                                        } ${language === 'hindi' ? 'font-devanagari' : 'font-inter'}`}
                                    style={{
                                        transformStyle: 'preserve-3d',
                                    }}
                                >
                                    <IconComponent className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                                    <span className="transition-all duration-300">{item.label}</span>
                                    {isActive && (
                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black dark:bg-white rounded-full animate-pulse"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Tablet Navigation */}
                    <div className="hidden md:flex lg:hidden items-center space-x-1">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={handleNavClick}
                                    className={`relative p-3 text-sm font-medium transition-all duration-300 rounded-lg transform hover:scale-110 hover:-translate-y-1 hover:shadow-lg ${isActive
                                            ? 'text-black dark:text-white bg-gray-100 dark:bg-gray-900 shadow-md'
                                            : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                                        }`}
                                    title={item.label}
                                    style={{
                                        transformStyle: 'preserve-3d',
                                    }}
                                >
                                    <IconComponent className="w-4 h-4 transition-transform duration-300 hover:rotate-12" />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Controls */}
                    <div className="flex items-center space-x-2">
                        <Link
                            href="/search"
                            onClick={handleNavClick}
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-110 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transform hover:-translate-y-1 hover:shadow-lg"
                            title={language === 'hindi' ? 'खोजें' : 'Search'}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <Search className="w-4 h-4 transition-transform duration-300 hover:rotate-12" />
                        </Link>

                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 hover:scale-110 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transform hover:-translate-y-1 hover:shadow-lg"
                            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {theme === 'light' ?
                                <Moon className="w-4 h-4 transition-transform duration-300 hover:rotate-12" /> :
                                <Sun className="w-4 h-4 transition-transform duration-300 hover:rotate-12" />
                            }
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className="flex items-center space-x-1.5 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:border-black dark:hover:border-white transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-900 transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg"
                            title={language === 'hindi' ? 'Switch to English' : 'हिंदी में बदलें'}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <Languages className="w-4 h-4 transition-transform duration-300 hover:rotate-12" />
                            <span className="hidden sm:inline transition-all duration-300">
                                {language === 'hindi' ? 'EN' : 'हि'}
                            </span>
                        </button>

                        {/* Auth Button */}
                        {user ? (
                            <div className="flex items-center space-x-2">
                                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700">
                                    <Image
                                        src={user.photoURL || '/placeholder-avatar.png'}
                                        alt={user.displayName || 'User'}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <button
                                    onClick={logout}
                                    className="p-2 text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                    title="Sign Out"
                                >
                                    <LogOut className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={signInWithGoogle}
                                className="px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-lg"
                            >
                                Sign In
                            </button>
                        )}

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 transform hover:scale-110"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800 animate-slide-up bg-white dark:bg-black">
                        <div className="flex flex-col space-y-1">
                            {navItems.map((item) => {
                                const IconComponent = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={handleNavClick}
                                        className={`flex items-center space-x-3 px-3 py-3 text-sm font-medium transition-all duration-300 rounded-lg transform hover:scale-105 hover:translate-x-2 ${isActive
                                                ? 'text-black dark:text-white bg-gray-100 dark:bg-gray-900 shadow-md'
                                                : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                                            } ${language === 'hindi' ? 'font-devanagari' : 'font-inter'}`}
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        <IconComponent className="w-4 h-4 transition-transform duration-300" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
