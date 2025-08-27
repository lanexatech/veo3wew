import React, { useState } from 'react';
import { License } from '../types';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface LicenseGeneratorProps {
  licenses: License[];
  onGenerate: (expiresAt: string | null, userLimit: number | null) => void;
  lastGeneratedLicense: string | null;
  onDelete: (key: string) => void;
  language: Language;
}

const LicenseStatusIndicator: React.FC<{ license: License }> = ({ license }) => {
  const baseClasses = "w-3 h-3 rounded-full mr-3 flex-shrink-0";
  const userCount = license.assignedUsers.length;
  const userLimit = license.userLimit ?? 0;
  const isUnlimited = userLimit === 0;

  if (userCount === 0) {
    return <div className={`${baseClasses} bg-blue-500`} title="Available"></div>;
  }
  if (!isUnlimited && userCount >= userLimit) {
    return <div className={`${baseClasses} bg-red-500`} title="Full"></div>;
  }
  return <div className={`${baseClasses} bg-green-500 animate-pulse`} title="In Use"></div>;
};


const LicenseGenerator: React.FC<LicenseGeneratorProps> = ({ licenses, onGenerate, lastGeneratedLicense, onDelete, language }) => {
  const t = translations[language];
  const [copySuccess, setCopySuccess] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [userLimit, setUserLimit] = useState<string>('');

  const handleGenerateClick = () => {
    const expiresAt = expiryDate ? `${expiryDate.split('-')[2]}/${expiryDate.split('-')[1]}/${expiryDate.split('-')[0]}` : null;
    const limit = userLimit ? parseInt(userLimit, 10) : null;
    onGenerate(expiresAt, limit);
    setExpiryDate('');
    setUserLimit('');
  };

  const isLicenseExpired = (license: License): boolean => {
    if (!license.expiresAt) return false;
    const [day, month, year] = license.expiresAt.split('/').map(Number);
    const expiry = new Date(year, month - 1, day);
    expiry.setHours(23, 59, 59, 999);
    return expiry < new Date();
  };


  const handleCopyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key).then(() => {
      setCopySuccess(key);
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      // Handle copy error if needed
    });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-slate-800">{t.generateNewLicense}</h3>
        <p className="text-slate-500 mt-2">{t.generateLicenseInfo}</p>
      </div>

      <div className="max-w-sm mx-auto flex flex-col items-center space-y-4">
        <div className="w-full grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="expiry-date" className="block text-sm font-medium text-slate-700 mb-1 text-center whitespace-nowrap">{t.setExpirationDate}</label>
              <input
                type="date"
                id="expiry-date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div>
              <label htmlFor="user-limit" className="block text-sm font-medium text-slate-700 mb-1 text-center whitespace-nowrap">{t.setUserLimit}</label>
              <input
                type="number"
                id="user-limit"
                value={userLimit}
                onChange={(e) => setUserLimit(e.target.value)}
                placeholder={t.unlimited}
                min="0"
                className="block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
        </div>

        <button
          onClick={handleGenerateClick}
          className="w-full flex items-center justify-center text-lg font-bold text-white bg-indigo-600 rounded-lg h-14 hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
        >
          {t.generateKey}
        </button>
      </div>

      {lastGeneratedLicense && (
        <div className="p-6 bg-indigo-50 border border-indigo-200 rounded-lg text-center">
           <p className="text-sm font-semibold text-indigo-700 mb-2">{t.newLicenseGenerated}</p>
           <div className="flex items-center justify-center bg-white p-3 rounded-md shadow-inner">
               <code className="text-xl font-mono tracking-widest text-slate-800 mr-4">{lastGeneratedLicense}</code>
               <button 
                  onClick={() => handleCopyToClipboard(lastGeneratedLicense)}
                  className="px-3 py-1 text-sm font-bold text-white bg-indigo-500 rounded-md hover:bg-indigo-600 transition-colors"
                >
                  {copySuccess === lastGeneratedLicense ? t.copied : t.copy}
                </button>
           </div>
        </div>
      )}

      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4">{t.licenseHistory} ({licenses.length})</h3>
        
        <div className="mb-4 p-3 bg-slate-100 rounded-lg border border-slate-200 space-y-2 text-sm text-slate-600">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-blue-500 mr-3 flex-shrink-0"></div>
              <p>{t.legendAvailable}</p>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse mr-3 flex-shrink-0"></div>
              <p>{t.legendInUse}</p>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-red-500 mr-3 flex-shrink-0"></div>
              <p>{t.legendFull}</p>
            </div>
        </div>

        <div className="max-h-96 overflow-y-auto bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
          {licenses.length > 0 ? licenses.map((license) => {
            const isExpired = isLicenseExpired(license);
            const displayLicense = isExpired ? { ...license, assignedUsers: [] } : license;

            return (
              <div key={license.key} className={`bg-white p-3 rounded-md shadow-sm ${isExpired ? 'opacity-60 bg-slate-100' : ''}`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-start flex-grow min-w-0">
                    <div className="pt-1"><LicenseStatusIndicator license={displayLicense} /></div>
                    <div className="flex flex-col min-w-0">
                      <code className="text-md font-mono tracking-wider text-slate-700 truncate">{license.key}</code>
                      <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
                          <span>{t.usersLabel}: {displayLicense.assignedUsers.length} / {license.userLimit || t.unlimitedSymbol}</span>
                          {license.expiresAt && (
                            <span className="truncate" title={`${t.expirationDate} ${license.expiresAt}`}>
                              {t.expirationDate}: {license.expiresAt}
                            </span>
                          )}
                          {isExpired && (
                            <span className="font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded-full text-xs">{t.expired}</span>
                          )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                    <button 
                      onClick={() => handleCopyToClipboard(license.key)}
                      className="px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 transition-colors"
                      aria-label={`Copy license key ${license.key}`}
                    >
                      {copySuccess === license.key ? t.copied : t.copy}
                    </button>
                    <button
                      onClick={() => onDelete(license.key)}
                      className="p-1.5 text-red-500 bg-red-100 rounded-full hover:bg-red-200 hover:text-red-700 transition-colors"
                      aria-label={`Delete license key ${license.key}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
                {displayLicense.assignedUsers.length > 0 && (
                  <div className="mt-2 pl-6">
                    <p className="text-xs font-semibold text-slate-600 mb-1">{t.activeUsers}:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {displayLicense.assignedUsers.map(user => (
                        <span key={user} className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">{user}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          }) : (
            <div className="text-center py-8 text-slate-500">
              {t.noLicensesYet}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LicenseGenerator;