import React, { useState } from 'react';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface ApiKeyManagerProps {
  onSave: (apiKey: string) => void;
  apiKeyError: boolean;
  language: Language;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onSave, apiKeyError, language }) => {
  const [apiKey, setApiKey] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onSave(apiKey.trim());
    }
  };

  return (
    <div className="p-6 bg-amber-50 border-2 border-amber-300 rounded-lg mb-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            {apiKeyError ? t.apiKeyActionRequired : t.setYourApiKey}
          </h3>
          <p className="text-slate-600 mt-1 mb-4 text-sm">
            {apiKeyError 
              ? t.apiKeyError
              : t.apiKeyInfo
            }
          </p>
          <form onSubmit={handleSubmit} className="flex items-center space-x-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={t.apiKeyPlaceholder}
              className="flex-grow p-2 bg-white border-2 border-slate-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              autoFocus
            />
            <button
              type="submit"
              disabled={!apiKey.trim()}
              className="px-4 py-2 bg-amber-500 text-white font-bold rounded-md hover:bg-amber-600 disabled:bg-amber-300 transition-colors shadow-sm"
            >
              {t.saveKey}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyManager;
