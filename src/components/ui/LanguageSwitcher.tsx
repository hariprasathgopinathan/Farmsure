import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Language } from '../../i18n/translations';

const LANGUAGES: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
];

export const LanguageSwitcher: React.FC<{ variant?: 'compact' | 'full' | 'pill'; className?: string }> = ({
  variant = 'compact',
  className = '',
}) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  if (variant === 'pill') {
    return (
      <div className={`flex items-center gap-1 bg-white/80 backdrop-blur-sm p-1 rounded-full border border-gray-200 shadow-xs ${className}`}>
        {LANGUAGES.map(lang => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              language === lang.code
                ? 'bg-[#245C36] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            {lang.native}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-[#E5E7EB] text-[#1F2937] hover:bg-gray-50 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 transition-all shadow-subtle cursor-pointer"
        aria-expanded={isOpen}
      >
        <Globe className="w-3.5 h-3.5 text-[#245C36]" />
        <span>{currentLang.native}</span>
        <ChevronDown className="w-3 h-3 text-gray-400" />
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-40 rounded-xl shadow-elevation bg-white border border-[#E5E7EB] ring-1 ring-black/5 divide-y divide-gray-100 focus:outline-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="py-1">
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors cursor-pointer ${
                  language === lang.code
                    ? 'bg-[#F4F8F4] text-[#245C36] font-semibold'
                    : 'text-[#1F2937] hover:bg-gray-50'
                }`}
              >
                <div>
                  <span className="block font-medium">{lang.native}</span>
                  <span className="text-[10px] text-gray-400">{lang.label}</span>
                </div>
                {language === lang.code && <Check className="w-4 h-4 text-[#245C36]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

