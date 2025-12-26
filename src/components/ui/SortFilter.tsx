'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ArrowDownAZ, ArrowUpAZ, Languages } from 'lucide-react';

interface SortFilterProps {
    onSortChange: (sortType: string) => void;
    onLanguageFilterChange: (language: string) => void;
    currentSort: string;
    currentLanguageFilter: string;
}

export default function SortFilter({
    onSortChange,
    onLanguageFilterChange,
    currentSort,
    currentLanguageFilter
}: SortFilterProps) {
    const [showSortMenu, setShowSortMenu] = useState(false);
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);
    const sortMenuRef = useRef<HTMLDivElement>(null);
    const languageMenuRef = useRef<HTMLDivElement>(null);

    const sortOptions = [
        { value: 'date-desc', label: 'Newest First' },
        { value: 'date-asc', label: 'Oldest First' },
        { value: 'title-asc', label: 'Title A-Z' },
        { value: 'title-desc', label: 'Title Z-A' },
    ];

    const languageOptions = [
        { value: 'all', label: 'All Languages' },
        { value: 'hindi', label: 'Hindi Only' },
        { value: 'english', label: 'English Only' },
    ];

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
                setShowSortMenu(false);
            }
            if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
                setShowLanguageMenu(false);
            }
        };

        const handleMouseLeave = (event: MouseEvent) => {
            // Close dropdowns when mouse leaves the dropdown area
            if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
                setShowSortMenu(false);
            }
            if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
                setShowLanguageMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        // document.addEventListener('mouseleave', handleMouseLeave); // This might be too aggressive on desktop

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            // document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    const handleSortChange = (sortType: string) => {
        onSortChange(sortType);
        setShowSortMenu(false);
    };

    const handleLanguageFilterChange = (language: string) => {
        onLanguageFilterChange(language);
        setShowLanguageMenu(false);
    };

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white font-inter">
                Sort & Filter
            </h2>

            <div className="flex items-center space-x-3">
                {/* Sort Menu */}
                <div className="relative" ref={sortMenuRef}>
                    <button
                        onClick={() => {
                            setShowSortMenu(!showSortMenu);
                            setShowLanguageMenu(false);
                        }}
                        onMouseEnter={() => setShowSortMenu(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-sm hover:shadow-md text-gray-700 dark:text-white"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {currentSort.includes('desc') ?
                            <ArrowDownAZ className="w-4 h-4" /> :
                            <ArrowUpAZ className="w-4 h-4" />
                        }
                        <span className="text-sm">Sort</span>
                    </button>

                    {showSortMenu && (
                        <div
                            className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-black rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 py-2 z-50 animate-fade-in"
                            onMouseLeave={() => setShowSortMenu(false)}
                        >
                            {sortOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleSortChange(option.value)}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200 text-gray-700 dark:text-white ${currentSort === option.value ? 'bg-gray-100 dark:bg-gray-900' : ''
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Language Filter */}
                <div className="relative" ref={languageMenuRef}>
                    <button
                        onClick={() => {
                            setShowLanguageMenu(!showLanguageMenu);
                            setShowSortMenu(false);
                        }}
                        onMouseEnter={() => setShowLanguageMenu(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-sm hover:shadow-md text-gray-700 dark:text-white"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <Languages className="w-4 h-4" />
                        <span className="text-sm">Language</span>
                    </button>

                    {showLanguageMenu && (
                        <div
                            className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-black rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 py-2 z-50 animate-fade-in"
                            onMouseLeave={() => setShowLanguageMenu(false)}
                        >
                            {languageOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleLanguageFilterChange(option.value)}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors duration-200 text-gray-700 dark:text-white ${currentLanguageFilter === option.value ? 'bg-gray-100 dark:bg-gray-900' : ''
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
