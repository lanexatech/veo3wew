
import React, { useState } from 'react';
import { UserRole } from '../types';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (key: string) => void;
  userRole: UserRole | null;
  language: Language;
}

const LicenseModal: React.FC<LicenseModalProps> = ({ isOpen, onClose, onSubmit, userRole, language }) => {
  const [licenseKey, setLicenseKey] = useState('');
  const t = translations[language];

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (licenseKey.trim()) {
      onSubmit(licenseKey.trim());
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-4 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800">{t.licenseKey}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        
        <div className="p-6">
           {userRole === 'admin' ? (
              <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full border-4 border-white flex items-center justify-center shadow-lg mx-auto mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">{t.adminLicenseActive}</h3>
                  <p className="text-slate-500 mt-2">{t.adminLicenseInfo}</p>
              </div>
            ) : (
              <>
                <p className="text-slate-500 mb-6 text-center">{t.enterLicenseToActivate}</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="license" className="sr-only">
                      {t.licenseKey}
                    </label>
                    <input
                      id="license"
                      type="text"
                      value={licenseKey}
                      onChange={(e) => setLicenseKey(e.target.value)}
                      placeholder="XXXX-XXXX-XXXX-XXXX"
                      className="w-full text-center tracking-widest p-3 bg-slate-50 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors text-lg"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!licenseKey.trim()}
                    className="w-full flex items-center justify-center text-lg font-bold text-white bg-pink-600 rounded-lg h-12 hover:bg-pink-700 disabled:bg-pink-300 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    {t.activate}
                  </button>
                </form>
              </>
           )}
        </div>
      </div>
    </div>
  );
};

export default LicenseModal;
