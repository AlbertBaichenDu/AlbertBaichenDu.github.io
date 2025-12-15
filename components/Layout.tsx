import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, BookOpen, AudioLines, Home, Mail, MapPin, Sun, Moon, Library } from 'lucide-react';
import { loadProfile } from '../utils/contentLoader';
import { INITIAL_PROFILE } from '../constants';
import { ProfileConfig } from '../types';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [profile, setProfile] = useState<ProfileConfig>(INITIAL_PROFILE);

  // Initialize theme
  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  // Load Profile Name
  useEffect(() => {
    loadProfile().then(setProfile).catch(console.error);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Publications', path: '/publications', icon: <BookOpen size={18} /> },
    { name: 'Research', path: '/research', icon: <AudioLines size={18} /> },
    { name: 'Resources', path: '/resources', icon: <Library size={18} /> },
  ];

  const activeClass = "text-primary-600 dark:text-primary-400 font-semibold bg-primary-50 dark:bg-academic-800";
  const inactiveClass = "text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-academic-800";

  return (
    <div className="min-h-screen flex flex-col bg-academic-50 dark:bg-academic-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-academic-900/90 backdrop-blur-md border-b border-gray-200 dark:border-academic-800 shadow-sm transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <NavLink to="/" className="text-xl font-serif font-bold text-gray-900 dark:text-white tracking-tight">
                {profile.name}
              </NavLink>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                      isActive ? activeClass : inactiveClass
                    }`
                  }
                >
                  {link.icon}
                  {link.name}
                </NavLink>
              ))}
              
              <div className="h-6 w-px bg-gray-200 dark:bg-academic-700 mx-2"></div>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-academic-800 focus:outline-none transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <a 
                href={profile.social.email}
                className="ml-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-md text-sm font-medium hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <Mail size={16} />
                Contact
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-academic-800 focus:outline-none"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={toggleMenu}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-academic-900 border-t border-gray-100 dark:border-academic-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 shadow-lg">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-md text-base font-medium flex items-center gap-3 ${
                      isActive ? activeClass : inactiveClass
                    }`
                  }
                >
                  {link.icon}
                  {link.name}
                </NavLink>
              ))}
              <a 
                 href={profile.social.email}
                 className="block px-3 py-3 rounded-md text-base font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-academic-800 flex items-center gap-3"
              >
                <Mail size={18} />
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-academic-900 border-t border-gray-200 dark:border-academic-800 mt-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="mb-4 md:mb-0">
              <span className="text-lg font-serif font-bold text-gray-800 dark:text-gray-100">{profile.name}</span>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Academic Portfolio & Research Lab</p>
            </div>
            
            <div className="flex flex-col md:items-end text-sm text-gray-500 dark:text-gray-400 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-primary-600 dark:text-primary-400" />
                <span className="font-medium text-gray-700 dark:text-gray-300">{profile.affiliation}</span>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-100 dark:border-academic-800 pt-8 text-center text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved. Built with React.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;