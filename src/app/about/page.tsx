import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Us (परिचय)',
    description: 'Learn about विचार विमर्श - a bilingual platform for sharing poems, stories, and thoughts in Hindi and English.',
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            {/* Header */}
            <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-16 sm:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                        About Us
                    </h1>
                    <p className="text-xl font-devanagari opacity-90">
                        हमारे बारे में
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 sm:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-10">
                        {/* Mission */}
                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Our Mission
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                                <span className="font-devanagari">विचार विमर्श</span> (Vichaar Vimarsh) is a beautiful bilingual platform dedicated to celebrating the art of expression. We believe that every thought, every poem, and every story deserves a home where it can be shared, appreciated, and cherished.
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                Our platform bridges the gap between Hindi and English literature, creating a space where writers from diverse backgrounds can share their creativity with a global audience.
                            </p>
                        </div>

                        {/* What We Offer */}
                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                What We Offer
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl">
                                    <div className="text-3xl mb-2">📝</div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                        कविताएं (Poems)
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Beautiful verses that touch the heart and soul
                                    </p>
                                </div>
                                <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-xl">
                                    <div className="text-3xl mb-2">📖</div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                        कहानियां (Stories)
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Engaging narratives that transport you to different worlds
                                    </p>
                                </div>
                                <div className="p-4 bg-amber-50 dark:bg-amber-900/30 rounded-xl">
                                    <div className="text-3xl mb-2">💭</div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                        विचार (Thoughts)
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Deep reflections and inspirational musings
                                    </p>
                                </div>
                                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl">
                                    <div className="text-3xl mb-2">🖼️</div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                        Gallery
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Visual art and photography that speaks volumes
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Creator */}
                        <div className="text-center pt-8 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-gray-600 dark:text-gray-400 mb-2">
                                Created with ❤️ by
                            </p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                                Raghav Gupta
                            </p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                Developer & Creative Writer
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
