import React from 'react';
import { PageRoute } from '../types/routes';

interface HeaderProps {
    onNavigate: (page: any) => void; // Kept for compatibility but unused
    currentPage: any; // Kept for compatibility but unused
    showHeader?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, showHeader = true }) => {
    const navItems: { id: string, label: string }[] = [
        { id: 'about', label: 'about' },
        { id: 'projects', label: 'projects' },
        { id: 'contact', label: 'contact' }
    ];

    const handleScrollTo = (id: string) => {
        if (id === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 bg-[#fafaf8] z-50 border-b border-gray-200/50 transition-all duration-500 ${showHeader
                ? 'translate-y-0 opacity-100'
                : '-translate-y-full opacity-0'
                }`}
        >
            <div className="max-w-7xl mx-auto px-8 md:px-12 py-6 flex items-center justify-between">
                {/* Logo/Brand */}
                <button
                    onClick={() => handleScrollTo('home')}
                    className="text-lg font-light tracking-wide hover:opacity-60 transition-opacity"
                >
                    alex chen
                </button>

                {/* Navigation */}
                <nav>
                    <ul className="flex items-center gap-8">
                        {navItems.map(({ id, label }) => (
                            <li key={id}>
                                <button
                                    onClick={() => handleScrollTo(id)}
                                    className="text-sm font-light tracking-wide hover:opacity-60 transition-opacity"
                                >
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};
