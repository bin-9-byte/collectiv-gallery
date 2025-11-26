import React from 'react';
import { PageRoute } from '../types/routes';

interface SidebarProps {
  onNavigate: (page: PageRoute) => void;
  currentPage: PageRoute;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentPage }) => {
  const navItems: { route: PageRoute, label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'portfolio', label: 'Portfolio' },
    { route: 'about', label: 'About' },
    { route: 'contact', label: 'Contact' }
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-gray-200 p-8 flex flex-col">
      {/* Logo/Brand */}
      <div
        className="mb-16 cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <h1 className="text-2xl font-medium tracking-tight group-hover:text-blue-600 transition-colors">
          Alex Chen
        </h1>
        <p className="text-sm text-gray-500 mt-1">UI/UX Designer</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map(({ route, label }) => (
            <li key={route}>
              <button
                onClick={() => onNavigate(route)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${currentPage === route
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                  }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};