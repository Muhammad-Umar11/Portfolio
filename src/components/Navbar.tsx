import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950 shadow-2xl border-b border-teal-600/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent hover:opacity-80 transition"
          >
            Portfolio
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`transition-colors duration-200 font-medium ${
                  isActive(path)
                    ? 'text-teal-400 border-b-2 border-teal-400'
                    : 'text-slate-300 hover:text-teal-400'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-teal-500/30 transition"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg className="w-5 h-5 text-teal-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 3a1 1 0 011 1v1a1 1 0 11-2 0V4a1 1 0 011-1zm4.22 1.78a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41-1.41l-.71-.71zm2.58 2.58a1 1 0 00-1.41 0l-.71.71a1 1 0 101.41 1.41l.71-.71zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-2.22 3.78a1 1 0 001.41-1.41l-.71-.71a1 1 0 00-1.41 1.41l.71.71zm-8.58 8.58a1 1 0 001.41 0l.71-.71a1 1 0 00-1.41-1.41l-.71.71zm-2.58-2.58a1 1 0 00 1.41 0l.71-.71a1 1 0 10-1.41-1.41l-.71.71zM7 9a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-teal-500/30 transition"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-lg transition-colors ${
                  isActive(path)
                    ? 'bg-teal-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-teal-400'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

