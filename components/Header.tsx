
import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface HeaderProps {
  onGalleryToggle: () => void;
  onLicenseToggle: () => void;
  onLogout: () => void;
  userName: string;
  userRole: UserRole | null;
  isLicensed: boolean;
  language: Language;
}

const Header: React.FC<HeaderProps> = ({ onGalleryToggle, onLicenseToggle, onLogout, userName, userRole, isLicensed, language }) => {
  const t = translations[language];
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatDateTime = (date: Date, lang: Language): string => {
    const dayName = t.days[date.getDay()];
    const dayOfMonth = date.getDate().toString().padStart(2, '0');
    const monthName = t.months[date.getMonth()];
    const year = date.getFullYear();
    const timeString = date.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    
    const timeZone = Intl.DateTimeFormat(lang, { timeZoneName: 'short' })
        .formatToParts(date)
        .find(part => part.type === 'timeZoneName')?.value || '';

    if (lang === 'id') {
      return `${dayName}, ${dayOfMonth} ${monthName} ${year} - ${timeString} ${timeZone}`;
    }
    return `${dayName}, ${monthName} ${dayOfMonth}, ${year} - ${timeString} ${timeZone}`;
  };

  const formattedTime = formatDateTime(currentTime, language);

  const isAdmin = userRole === 'admin';
  const isUserAndUnlicensed = userRole === 'user' && !isLicensed;

  const headerClasses = isAdmin
    ? "bg-gradient-to-r from-indigo-600 to-purple-700"
    : "bg-gradient-to-r from-red-500 to-pink-500";
  
  const iconContainerClasses = isAdmin
    ? "bg-white rounded-full border-2 border-indigo-300 flex items-center justify-center"
    : "bg-white rounded-full border-2 border-red-300 flex items-center justify-center";
    
  const iconInnerClasses = isAdmin
    ? "w-4 h-4 bg-indigo-600 rounded-full"
    : "w-4 h-4 bg-red-500 rounded-full";

  const studioTitle = language === 'id' ? `${userName}${t.veoStudio}` : `${userName}${t.veoStudio}`;

  return (
    <header className={`flex justify-between items-center p-4 ${headerClasses} shadow-lg text-white rounded-xl`}>
      <div className="flex items-center space-x-3">
         <div className={`w-8 h-8 ${iconContainerClasses}`}>
            <div className={iconInnerClasses}></div>
         </div>
         <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate" title={studioTitle}>
              {studioTitle}
            </h1>
            {isAdmin && (
              <span className="text-xs font-bold bg-yellow-300 text-purple-800 px-2 py-0.5 rounded-full">{t.adminBadge}</span>
            )}
         </div>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-3">
        {!isAdmin && (
          <button 
            onClick={onLicenseToggle}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
            aria-label={t.enterLicenseKey}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7h2a2 2 0 012 2v10a2 2 0 01-2 2h-2m-6 0H7a2 2 0 01-2-2V9a2 2 0 012-2h2m4 0l-2-4-2 4m5 4h.01M12 16h.01" />
            </svg>
          </button>
        )}
        {!isUserAndUnlicensed && (
          <button 
            onClick={onGalleryToggle} 
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
            aria-label={t.openGallery}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </button>
        )}
        <div className="hidden md:block text-sm font-semibold bg-white/20 px-4 py-2 rounded-lg tabular-nums whitespace-nowrap">
            {formattedTime}
        </div>
        <button 
          onClick={onLogout} 
          className="p-2 rounded-full bg-white/20 hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
          aria-label={t.logout}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
