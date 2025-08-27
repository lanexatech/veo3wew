
import React from 'react';
import { useState, useEffect } from 'react';
import { VideoHistoryItem, GenerationState, UserRole, License } from './types';
import Header from './components/Header';
import VideoGeneratorForm from './components/VideoGeneratorForm';
import VideoPlayer from './components/VideoPlayer';
import GalleryModal from './components/GalleryModal';
import Login from './components/Login';
import LicenseModal from './components/LicenseModal';
import LicenseGenerator from './components/LicenseGenerator';
import ApiKeyManager from './components/ApiKeyManager';
import { generateVideo } from './services/geminiService';
import { translations } from './lib/translations';

type AdminTab = 'generator' | 'license';
export type Language = 'en' | 'id';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('id');
  const [userName, setUserName] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  const [generationState, setGenerationState] = useState<GenerationState>(GenerationState.IDLE);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | null>(null);
  const [videoHistory, setVideoHistory] = useState<VideoHistoryItem[]>([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState<boolean>(false);
  const [isLicensed, setIsLicensed] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('generator');
  const [licenses, setLicenses] = useState<License[]>([]);
  const [lastGeneratedLicense, setLastGeneratedLicense] = useState<string | null>(null);
  
  const [userApiKey, setUserApiKey] = useState<string | null>(null);
  const [apiKeyError, setApiKeyError] = useState<boolean>(false);
  const [isApiKeyManagerVisible, setIsApiKeyManagerVisible] = useState<boolean>(false);

  const t = translations[language];

  const isLicenseKeyExpired = (license: License): boolean => {
    if (!license.expiresAt) return false;
    const [day, month, year] = license.expiresAt.split('/').map(Number);
    const expiryDate = new Date(year, month - 1, day);
    expiryDate.setHours(23, 59, 59, 999); // License is valid for the whole day.
    return new Date() > expiryDate;
  };

  useEffect(() => {
    try {
      const storedLicenses = localStorage.getItem('sakura-licenses');
      if (storedLicenses) {
        setLicenses(JSON.parse(storedLicenses));
      } else {
        setLicenses([]);
      }
    } catch (error) {
      console.error("Failed to load licenses from storage:", error);
      setLicenses([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('sakura-licenses', JSON.stringify(licenses));
    } catch (error) {
      console.error("Failed to save licenses to storage:", error);
    }
  }, [licenses]);

  const handleLogin = (name: string) => {
    setUserName(name);
    if (name.toLowerCase() === 'larenva') {
      setUserRole('admin');
      setIsLicensed(true);
    } else {
      setUserRole('user');
      const userLicense = licenses.find(lic => lic.assignedUsers.includes(name));
      if (userLicense) {
        if (isLicenseKeyExpired(userLicense)) {
          // License expired, log them out from the license
          const licenseIndex = licenses.findIndex(l => l.key === userLicense.key);
          if (licenseIndex !== -1) {
            setLicenses(prev => {
              const newLicenses = [...prev];
              newLicenses[licenseIndex].assignedUsers = newLicenses[licenseIndex].assignedUsers.filter(user => user !== name);
              return newLicenses;
            });
          }
          setIsLicensed(false);
        } else {
          setIsLicensed(true);
        }
      } else {
        setIsLicensed(false);
      }
    }
    setIsApiKeyManagerVisible(false);
  };

  const handleLogout = () => {
    if (userRole === 'user' && userName) {
      const userLicenseIndex = licenses.findIndex(
        (lic) => lic.assignedUsers.includes(userName)
      );

      if (userLicenseIndex !== -1) {
        setLicenses(prevLicenses => {
          const newLicenses = [...prevLicenses];
          newLicenses[userLicenseIndex].assignedUsers = newLicenses[userLicenseIndex].assignedUsers.filter(
            user => user !== userName
          );
          return newLicenses;
        });
      }
    }

    setUserName(null);
    setUserRole(null);
    setIsLicensed(false);
    setPrompt('');
    handleImageChange(null);
    setGenerationState(GenerationState.IDLE);
    setStatusMessage('');
    setError(null);
    setCurrentVideoUrl(null);
    setVideoHistory([]);
    setIsGalleryOpen(false);
    setIsLicenseModalOpen(false);
    setActiveTab('generator');
    setUserApiKey(null);
    setApiKeyError(false);
    setIsApiKeyManagerVisible(false);
  };
  
  const handleStatusUpdate = (key: string) => {
    if (key.startsWith('error:')) {
      setStatusMessage(`${t.errorPrefix}: ${key.substring(6)}`);
      return;
    }
    const statusMap: { [key: string]: string } = {
        preparing: t.statusPreparing,
        converting: t.statusConverting,
        started: t.statusStarted,
        checking: t.statusChecking,
        stillFocusing: t.statusStillFocusing,
        almostThere: t.statusAlmostThere,
        finalTouches: t.statusFinalTouches,
        complete: t.statusComplete,
        ready: t.statusReady,
    };
    setStatusMessage(statusMap[key] || key);
  }

  const handleImageChange = (file: File | null) => {
    if (file) {
      setImageFile(file);
      setImagePreviewUrl(URL.createObjectURL(file));
    } else {
      setImageFile(null);
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      setImagePreviewUrl(null);
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim() || generationState === GenerationState.GENERATING) {
      return;
    }
    
    if (userRole === 'user' && !userApiKey) {
        setIsApiKeyManagerVisible(true);
        return;
    }

    setGenerationState(GenerationState.GENERATING);
    setCurrentVideoUrl(null);
    setError(null);
    if (apiKeyError) setApiKeyError(false);

    try {
      const videoUrl = await generateVideo(prompt, imageFile, handleStatusUpdate, userApiKey);
      
      setCurrentVideoUrl(videoUrl);
      setGenerationState(GenerationState.SUCCESS);

      const newHistoryItem: VideoHistoryItem = {
        id: new Date().toISOString(),
        url: videoUrl,
        prompt: prompt,
        imagePreviewUrl: imagePreviewUrl ? imagePreviewUrl : undefined,
      };
      setVideoHistory(prev => [newHistoryItem, ...prev]);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      
      if (
        userRole === 'user' && 
        (errorMessage.toLowerCase().includes('api key not valid') || 
         errorMessage.toLowerCase().includes('quota') ||
         errorMessage.toLowerCase().includes('permission denied'))
        ) {
        setApiKeyError(true);
        setUserApiKey(null);
        setIsApiKeyManagerVisible(true);
      }
      
      setError(errorMessage);
      setGenerationState(GenerationState.ERROR);
      setStatusMessage(t.statusFailed);
    }
  };

  const handleLicenseSubmit = (key: string) => {
    const licenseKey = key.trim();
    const licenseIndex = licenses.findIndex((lic) => lic.key === licenseKey);
  
    if (licenseIndex !== -1) {
      const license = licenses[licenseIndex];
      
      if (isLicenseKeyExpired(license)) {
          alert(t.licenseExpired);
          return;
      }
      
      const isUnlimited = !license.userLimit || license.userLimit === 0;
      const hasSpace = license.assignedUsers.length < (license.userLimit || 0);

      if (isUnlimited || hasSpace) {
        setLicenses(prevLicenses => {
          const newLicenses = [...prevLicenses];
          newLicenses[licenseIndex] = {
            ...newLicenses[licenseIndex],
            assignedUsers: [...newLicenses[licenseIndex].assignedUsers, userName!],
          };
          return newLicenses;
        });
        setIsLicensed(true);
        setIsLicenseModalOpen(false);
      } else {
        alert(t.licenseFull);
      }
    } else {
      alert(t.licenseInvalid);
    }
  };

  const handleGenerateLicense = (expiresAt: string | null, userLimit: number | null) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ012356789';
    const segments = [0, 0, 0, 0].map(() => 
      [...Array(4)].map(() => chars.charAt(Math.floor(Math.random() * chars.length))).join('')
    );
    const newKey = segments.join('-');
    const newLicense: License = {
      key: newKey,
      userLimit: userLimit,
      assignedUsers: [],
      expiresAt: expiresAt,
    };
    setLicenses(prev => [newLicense, ...prev]);
    setLastGeneratedLicense(newKey);
  };
  
  const handleDeleteLicense = (keyToDelete: string) => {
    setLicenses(prevLicenses => prevLicenses.filter(license => license.key !== keyToDelete));
    if (keyToDelete === lastGeneratedLicense) {
      setLastGeneratedLicense(null);
    }
  };

  const handleApiKeySave = (key: string) => {
    setUserApiKey(key);
    setApiKeyError(false);
    setIsApiKeyManagerVisible(false);
  };

  if (!userName) {
    return <Login onLogin={handleLogin} language={language} onLanguageChange={setLanguage} />;
  }
  
  const renderAdminTabs = () => (
    <div className="mb-6 border-b border-slate-300 flex-shrink-0">
      <nav className="-mb-px flex space-x-6" aria-label="Tabs">
        <button
          onClick={() => setActiveTab('generator')}
          className={`${
            activeTab === 'generator'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-400'
          } whitespace-nowrap py-4 px-1 border-b-2 font-bold text-lg transition-colors`}
        >
          {t.generateVideo}
        </button>
        <button
          onClick={() => setActiveTab('license')}
          className={`${
            activeTab === 'license'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-400'
          } whitespace-nowrap py-4 px-1 border-b-2 font-bold text-lg transition-colors`}
        >
          {t.generateNewLicense}
        </button>
      </nav>
    </div>
  );

  return (
    <div className="h-screen bg-slate-100 font-sans text-slate-800 flex flex-col items-center">
      <div className="w-full max-w-7xl mx-auto flex flex-col flex-grow px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0 pt-4 md:pt-8">
          <Header 
            userName={userName} 
            userRole={userRole}
            onGalleryToggle={() => setIsGalleryOpen(!isGalleryOpen)} 
            onLicenseToggle={() => setIsLicenseModalOpen(true)}
            isLicensed={isLicensed}
            onLogout={handleLogout}
            language={language}
          />
        </div>
        <div className="flex-grow overflow-hidden py-4 md:py-8">
          <main className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl shadow-pink-200/50 border border-pink-200 p-6 md:p-8 h-full flex flex-col">
            {userRole === 'admin' && renderAdminTabs()}
            
            {userRole === 'admin' && activeTab === 'license' && (
              <div className="flex-grow overflow-y-auto">
                <LicenseGenerator 
                  licenses={licenses} 
                  onGenerate={handleGenerateLicense}
                  lastGeneratedLicense={lastGeneratedLicense}
                  onDelete={handleDeleteLicense}
                  language={language}
                />
              </div>
            )}

            {((userRole === 'admin' && activeTab === 'generator') || userRole === 'user') && (
              (() => {
                if (userRole === 'user' && isLicensed && !userApiKey) {
                  return <ApiKeyManager onSave={handleApiKeySave} apiKeyError={apiKeyError} language={language} />;
                }

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow min-h-0">
                    <div className="lg:col-span-1 overflow-y-auto pr-2">
                      <VideoGeneratorForm
                        prompt={prompt}
                        onPromptChange={setPrompt}
                        imagePreviewUrl={imagePreviewUrl}
                        onImageChange={handleImageChange}
                        onSubmit={handleSubmit}
                        isGenerating={generationState === GenerationState.GENERATING}
                        isLicensed={isLicensed}
                        userRole={userRole}
                        onLicenseToggle={() => setIsLicenseModalOpen(true)}
                        hasApiKey={!!userApiKey}
                        onManageApiKey={() => setIsApiKeyManagerVisible(true)}
                        language={language}
                      />
                    </div>
                    <div className="lg:col-span-2">
                      <VideoPlayer
                        videoUrl={currentVideoUrl}
                        generationState={generationState}
                        statusMessage={statusMessage}
                        error={error}
                        isLicensed={isLicensed}
                        userRole={userRole}
                        language={language}
                      />
                    </div>
                  </div>
                );
              })()
            )}
          </main>
        </div>
        <footer className="flex-shrink-0 text-center pb-4 text-slate-500 text-sm">
          {t.footerText}
        </footer>
      </div>
      <GalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        videos={videoHistory}
        language={language}
      />
      <LicenseModal
        isOpen={isLicenseModalOpen}
        onClose={() => setIsLicenseModalOpen(false)}
        onSubmit={handleLicenseSubmit}
        userRole={userRole}
        language={language}
      />
    </div>
  );
};

export default App;
