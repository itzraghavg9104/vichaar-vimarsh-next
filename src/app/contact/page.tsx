'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Youtube, AlertCircle, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useAuth } from '@/components/providers/AuthProvider';

export default function ContactPage() {
    const language = 'hindi'; // Mock state - should use context
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.displayName || '',
        email: user?.email || '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey || templateId.includes('YOUR_ID')) {
            setStatus('error');
            setErrorMessage('Email service is not fully configured. Please check environment variables.');
            return;
        }

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    to_name: 'Vichaar Vimarsh Admin'
                },
                publicKey
            );

            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            console.error('EmailJS Error:', error);
            setStatus('error');
            setErrorMessage('Failed to send message. Please try again later.');
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="text-center mb-16 animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-devanagari">
                    {language === 'hindi' ? 'संपर्क करें' : 'Contact Us'}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-devanagari leading-relaxed">
                    {language === 'hindi'
                        ? 'अपने विचार साझा करें, किसी भी प्रश्न के लिए हमसे संपर्क करें, या यदि आप हमारे साथ सहयोग करना चाहते हैं तो अपनी रुचि व्यक्त करें। नीचे दिए गए फ़ॉर्म के माध्यम से हमसे जुड़ें — हम आपकी प्रतीक्षा कर रहे हैं।'
                        : 'Share your thoughts, reach out with any queries, or let us know if you wish to collaborate with us. Connect through the form below — we look forward to hearing from you!'
                    }
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Contact Info Card */}
                <div className="lg:col-span-1 space-y-8 animate-slide-up">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-8 transform transition-all hover:scale-[1.02]">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-devanagari">
                            {language === 'hindi' ? 'संपर्क जानकारी' : 'Contact Information'}
                        </h2>

                        <div className="space-y-8">
                            <div className="flex items-start space-x-4 group">
                                <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl group-hover:rotate-12 transition-transform">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 font-devanagari">
                                        {language === 'hindi' ? 'ईमेल' : 'Email'}
                                    </h3>
                                    <a href="mailto:vichaar.vimarsh9104@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        vichaar.vimarsh9104@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4 group">
                                <div className="p-3 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-xl group-hover:rotate-12 transition-transform">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 font-devanagari">
                                        {language === 'hindi' ? 'फोन' : 'Phone'}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {language === 'hindi' ? 'जल्द ही उपलब्ध' : 'Coming Soon'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4 group">
                                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:rotate-12 transition-transform">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 font-devanagari">
                                        {language === 'hindi' ? 'पता' : 'Address'}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                        D-24, Suvidha Nagar,<br />
                                        Ramganj Mandi, Distt. Kota,<br />
                                        Rajasthan, 326519
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-gray-100 dark:border-gray-800">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 font-devanagari">
                                {language === 'hindi' ? 'सोशल मीडिया' : 'Social Media'}
                            </h3>
                            <div className="flex space-x-4">
                                <a
                                    href="https://www.instagram.com/vi4_vimarsh"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/30 hover:text-pink-600 dark:hover:text-pink-400 transition-all transform hover:scale-110"
                                >
                                    <Instagram className="w-6 h-6" />
                                </a>
                                <a
                                    href="https://youtube.com/@vi4_vimarsh"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-all transform hover:scale-110"
                                >
                                    <Youtube className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-8 md:p-10">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-devanagari">
                            {language === 'hindi' ? 'संदेश भेजें' : 'Send Message'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-devanagari">
                                        {language === 'hindi' ? 'नाम' : 'Name'} *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                        placeholder={language === 'hindi' ? 'आपका नाम' : 'Your Name'}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-devanagari">
                                        {language === 'hindi' ? 'ईमेल' : 'Email'} *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                        placeholder={language === 'hindi' ? 'आपका ईमेल' : 'Your Email'}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-devanagari">
                                    {language === 'hindi' ? 'विषय' : 'Subject'} *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                                    placeholder={language === 'hindi' ? 'संदेश का विषय' : 'Message Subject'}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-devanagari">
                                    {language === 'hindi' ? 'संदेश' : 'Message'} *
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                                    placeholder={language === 'hindi' ? 'अपना संदेश यहाँ लिखें...' : 'Write your message here...'}
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                                {status === 'success' && (
                                    <div className="flex items-center text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-lg w-full sm:w-auto">
                                        <CheckCircle className="w-5 h-5 mr-2" />
                                        <span className="font-devanagari">
                                            {language === 'hindi' ? 'सफलतापूर्वक भेजा गया!' : 'Sent successfully!'}
                                        </span>
                                    </div>
                                )}

                                {status === 'error' && (
                                    <div className="flex items-center text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 px-4 py-2 rounded-lg w-full sm:w-auto">
                                        <AlertCircle className="w-5 h-5 mr-2" />
                                        <span className="font-devanagari">
                                            {errorMessage || (language === 'hindi' ? 'त्रुटि हुई। पुनः प्रयास करें।' : 'Error occurred. Try again.')}
                                        </span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full sm:w-auto ml-auto px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg flex items-center justify-center font-devanagari"
                                >
                                    <Send className={`w-5 h-5 mr-2 ${status === 'submitting' ? 'animate-pulse' : ''}`} />
                                    {status === 'submitting'
                                        ? (language === 'hindi' ? 'भेजा जा रहा है...' : 'Sending...')
                                        : (language === 'hindi' ? 'संदेश भेजें' : 'Send Message')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
