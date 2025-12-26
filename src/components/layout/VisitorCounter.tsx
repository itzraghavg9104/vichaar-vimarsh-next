'use client';

import React from 'react';
import { Eye, TrendingUp, Users, Calendar } from 'lucide-react';
import { useTheme } from 'next-themes';

interface VisitorCounterProps {
    variant?: 'default' | 'compact' | 'detailed';
    showTrends?: boolean;
    className?: string;
}

// Mock data until backend is ready
const visitorData = {
    totalVisitors: 12543,
    dailyVisitors: 142,
    weeklyVisitors: 1250,
    monthlyVisitors: 5430,
    lastUpdated: new Date().toISOString()
};

const formatCount = (count: number) => {
    return new Intl.NumberFormat('en-IN').format(count);
};

export default function VisitorCounter({
    variant = 'default',
    showTrends = true,
    className = ''
}: VisitorCounterProps) {
    const { theme } = useTheme();

    if (variant === 'compact') {
        return (
            <div className={`inline-flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 ${className}`}>
                <Eye className="w-4 h-4" />
                <span className="font-inter">
                    {formatCount(visitorData.totalVisitors)}
                    <span className="ml-1">visitors</span>
                </span>
            </div>
        );
    }

    if (variant === 'detailed') {
        return (
            <div className={`bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 ${className}`}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Visitor Analytics
                </h3>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex justify-center mb-2">
                            <Users className="w-6 h-6 text-blue-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCount(visitorData.totalVisitors)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Total Visitors</div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex justify-center mb-2">
                            <Calendar className="w-6 h-6 text-green-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCount(visitorData.dailyVisitors)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Today</div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex justify-center mb-2">
                            <TrendingUp className="w-6 h-6 text-purple-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCount(visitorData.weeklyVisitors)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">This Week</div>
                    </div>

                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex justify-center mb-2">
                            <Eye className="w-6 h-6 text-orange-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCount(visitorData.monthlyVisitors)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">This Month</div>
                    </div>
                </div>

                {showTrends && (
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Last updated:</span>
                            <span className="text-gray-600 dark:text-gray-300">
                                {new Date(visitorData.lastUpdated).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // Default variant
    return (
        <div className={`flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 ${className}`}>
            <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span>
                    Total Visitors:
                    <span className="font-semibold text-gray-700 dark:text-gray-300 ml-1">
                        {formatCount(visitorData.totalVisitors)}
                    </span>
                </span>
            </div>

            {showTrends && (
                <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>
                        Today:
                        <span className="font-semibold text-gray-700 dark:text-gray-300 ml-1">
                            {formatCount(visitorData.dailyVisitors)}
                        </span>
                    </span>
                </div>
            )}
        </div>
    );
}
