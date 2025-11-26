import React, { useState } from 'react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/about';

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setSubmitStatus('success');
            setIsSubmitting(false);
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => {
                setSubmitStatus('idle');
            }, 5000);
        }, 1500);
    };

    return (
        <div className="animate-in fade-in duration-700">
            {/* Header */}
            <header className="mb-20 text-center">
                <h1 className="text-3xl font-light tracking-[0.2em] mb-4 text-gray-800">contact</h1>
                <p className="text-sm font-light text-gray-600">let's create something together</p>
            </header>

            <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div>
                        <h2 className="text-lg font-light tracking-wide mb-8 text-gray-800">send a message</h2>

                        {submitStatus === 'success' && (
                            <div className="mb-6 p-4 bg-gray-100 border border-gray-200 rounded-sm">
                                <p className="text-sm font-light text-gray-700">
                                    Thank you! I'll get back to you soon.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-light text-gray-700 mb-2">
                                    name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-sm font-light text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                    placeholder="your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-light text-gray-700 mb-2">
                                    email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-sm font-light text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-light text-gray-700 mb-2">
                                    message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm text-sm font-light text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-400 transition-colors resize-none"
                                    placeholder="tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full px-6 py-3 bg-gray-900 text-white text-sm font-light tracking-wide hover:bg-gray-800 disabled:bg-gray-400 transition-colors rounded-sm"
                            >
                                {isSubmitting ? 'sending...' : 'send message'}
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-lg font-light tracking-wide mb-8 text-gray-800">get in touch</h2>

                        <div className="space-y-8">
                            {/* Email */}
                            <div>
                                <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">email</div>
                                <a
                                    href={`mailto:${CONTACT_INFO.email}`}
                                    className="text-sm font-light text-gray-900 hover:opacity-60 transition-opacity"
                                >
                                    {CONTACT_INFO.email}
                                </a>
                            </div>

                            {/* Phone */}
                            {CONTACT_INFO.phone && (
                                <div>
                                    <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">phone</div>
                                    <a
                                        href={`tel:${CONTACT_INFO.phone}`}
                                        className="text-sm font-light text-gray-900 hover:opacity-60 transition-opacity"
                                    >
                                        {CONTACT_INFO.phone}
                                    </a>
                                </div>
                            )}

                            {/* Social */}
                            <div>
                                <div className="text-xs text-gray-500 mb-4 uppercase tracking-wider">social</div>
                                <div className="space-y-3">
                                    {SOCIAL_LINKS.map((social, idx) => (
                                        <div key={idx}>
                                            <a
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm font-light text-gray-900 hover:opacity-60 transition-opacity"
                                            >
                                                {social.platform}
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Availability */}
                            {ABOUT_INFO.availability && (
                                <div className="pt-8 border-t border-gray-200">
                                    <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">currently</div>
                                    <p className="text-sm font-light text-gray-700">{ABOUT_INFO.availability}</p>
                                </div>
                            )}

                            {/* Resume */}
                            {CONTACT_INFO.resume && (
                                <div className="pt-8">
                                    <a
                                        href={CONTACT_INFO.resume}
                                        className="inline-flex items-center gap-2 text-sm font-light text-gray-900 hover:opacity-60 transition-opacity"
                                    >
                                        → download resume
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
