import React, { useState } from 'react';
import { Mail, ChevronDown } from 'lucide-react';
import { navigationItems } from '../data/mock';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#A8BFE8]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-[#1E3A5F] rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#1E3A5F]">Mailcoach</span>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 bg-white/90 rounded-full px-4 py-2 shadow-sm">
            {navigationItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="px-4 py-2 text-[#1E3A5F] hover:text-[#4A6FA5] transition-colors flex items-center space-x-1 font-medium">
                  <span>{item.name}</span>
                  {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </button>
                {item.hasDropdown && activeDropdown === index && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-lg py-2 min-w-[200px] animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.items.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.link}
                        className="block px-4 py-2 text-[#1E3A5F] hover:bg-[#F5F7FB] transition-colors"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-4">
            <button className="text-[#1E3A5F] font-medium hover:text-[#4A6FA5] transition-colors">
              Login
            </button>
            <button className="bg-[#1E3A5F] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#2A4A6F] transition-all hover:shadow-lg hover:scale-105">
              Get started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
