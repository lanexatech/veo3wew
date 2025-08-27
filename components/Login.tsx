import React, { useState } from 'react';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface LoginProps {
  onLogin: (name: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, language, onLanguageChange }) => {
  const [name, setName] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="flex justify-center space-x-2 mb-4">
            <button 
              onClick={() => onLanguageChange('id')} 
              className={`px-3 py-1 text-xs rounded-full transition-all ${language === 'id' ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
              aria-label="Ganti ke Bahasa Indonesia"
            >
              🇮🇩
            </button>
            <button 
              onClick={() => onLanguageChange('en')} 
              className={`px-3 py-1 text-xs rounded-full transition-all ${language === 'en' ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
              aria-label="Switch to English"
            >
              🇬🇧
            </button>
        </div>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl shadow-pink-200/50 border border-pink-200 p-8 pt-16 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                 <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">{t.welcome}</h1>
          <p className="text-slate-500 mb-8">{t.enterYourName}</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">
                {t.enterYourName}
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.yourNamePlaceholder}
                className="w-full text-center p-3 bg-slate-50 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors text-lg"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full flex items-center justify-center text-lg font-bold text-white bg-red-600 rounded-lg h-14 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
            >
              {t.enterStudio}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
