'use client'
import React, { useState, useEffect } from 'react';
import { Menu, X } from "lucide-react";

interface HeaderProps {
  activeTab: string;
}

const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  const tabs = ['Home', 'About', 'Services', 'Contact', 'Projects', 'Resume'];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when clicking outside or on a link
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-3/4 items-center mx-auto mt-5 justify-between">
      {/* Desktop/Tablet Navigation Bar */}
      <nav className="mt-5 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-between items-center bg-[rgba(38,38,38,0.5)] min-h-[66px] rounded-[50px] backdrop-blur-sm">
        {/* Desktop Menu Items - Hidden on Mobile */}
        <div className="hidden md:flex gap-2 flex-wrap justify-center flex-1">
          {tabs.map((tab) => (
            <a
              key={tab}
              href={`#${tab.toLowerCase()}`}
              onClick={handleNavClick}
              className={`overflow-hidden gap-2.5 px-6 lg:px-10 py-3 lg:py-5 text-base lg:text-lg hover:bg-teal-500 transition-colors ${
                activeTab === tab.toLowerCase()
                  ? 'font-bold bg-teal-500'
                  : 'text-white'
              } tracking-tight rounded-[60px] whitespace-nowrap`}
            >
              {tab}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button - Visible only on Mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-white hover:text-teal-500 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown - Visible only on Mobile */}
      {isMenuOpen && (
        <div className="md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="mx-4 mt-2 bg-[rgba(38,38,38,0.95)] backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700">
            <div className="flex flex-col">
              {tabs.map((tab, index) => (
                <a
                  key={tab}
                  href={`#${tab.toLowerCase()}`}
                  onClick={handleNavClick}
                  className={`block px-4 py-3 text-lg hover:bg-teal-500/20 transition-colors ${
                    activeTab === tab.toLowerCase()
                      ? 'font-bold bg-teal-500 text-white'
                      : 'text-white hover:text-teal-500'
                  } tracking-tight ${index !== tabs.length - 1 ? 'border-b border-gray-700' : ''}`}
                >
                  {tab}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;