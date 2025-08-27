
import React from 'react';
import { GenerationState, UserRole } from '../types';
import Spinner from './Spinner';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface VideoPlayerProps {
  videoUrl: string | null;
  generationState: GenerationState;
  statusMessage: string;
  error: string | null;
  isLicensed: boolean;
  userRole: UserRole | null;
  language: Language;
}

const LoadingState: React.FC<{ statusMessage: string }> = ({ statusMessage }) => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-pink-50 border-2 border-dashed border-pink-200 rounded-lg p-6 text-center">
    <Spinner />
    <p className="mt-4 text-lg font-semibold text-pink-700 animate-pulse">{statusMessage}</p>
    <p className="mt-2 text-sm text-pink-500">This may take several minutes. Please don't close this window.</p>
  </div>
);

const IdleState: React.FC<{ isLicensed: boolean; userRole: UserRole | null; language: Language; }> = ({ isLicensed, userRole, language }) => {
  const t = translations[language];
  if (userRole === 'user' && !isLicensed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg p-6 text-center">
        <div className="w-16 h-16 bg-pink-100 rounded-full border-4 border-white flex items-center justify-center shadow-inner">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mt-4">{t.licenseRequired}</h3>
        <p className="text-slate-600 mt-1">{t.activateLicenseToBegin}</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg p-6 text-center">
      <h3 className="text-2xl font-bold text-slate-800">{t.generatedOutput}</h3>
      <p className="text-slate-500 mt-2">{t.videoWillAppearHere}</p>
      <p className="text-xs text-slate-400 mt-1">{t.fillPromptToStart}</p>
    </div>
  );
};

const ErrorState: React.FC<{ error: string | null, language: Language }> = ({ error, language }) => {
  const t = translations[language];
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-red-50 border-2 border-dashed border-red-200 rounded-lg p-6 text-center">
      <div className="w-16 h-16 bg-red-100 rounded-full border-4 border-white flex items-center justify-center shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      </div>
      <h3 className="mt-4 text-2xl font-bold text-red-800">{t.generationFailed}</h3>
      <p className="mt-2 text-sm text-red-600 bg-red-100 p-2 rounded-md">{error || 'An unknown error occurred.'}</p>
    </div>
  );
};

const SuccessState: React.FC<{ videoUrl: string; language: Language }> = ({ videoUrl, language }) => {
  const t = translations[language];
  return (
    <div className="w-full h-full flex flex-col bg-black rounded-lg overflow-hidden shadow-inner">
      <div className="w-full flex-grow relative">
         <video src={videoUrl} controls autoPlay className="w-full h-full object-contain absolute inset-0" />
      </div>
      <div className="p-4 bg-slate-100 border-t border-slate-200 flex-shrink-0 flex justify-center items-center">
        <a 
          href={videoUrl} 
          download={`veo-sakura-${Date.now()}.mp4`}
          className="px-6 py-2 bg-pink-600 text-white font-bold rounded-full hover:bg-pink-700 transition-colors shadow-md"
        >
          {t.downloadVideo}
        </a>
      </div>
    </div>
  );
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  generationState,
  statusMessage,
  error,
  isLicensed,
  userRole,
  language,
}) => {
  return (
    <div className="w-full aspect-[4/3]">
      {(() => {
        switch (generationState) {
          case GenerationState.GENERATING:
            return <LoadingState statusMessage={statusMessage} />;
          case GenerationState.ERROR:
            return <ErrorState error={error} language={language} />;
          case GenerationState.SUCCESS:
            if (videoUrl) {
              return <SuccessState videoUrl={videoUrl} language={language} />;
            }
            return <ErrorState error="Video URL is missing." language={language} />;
          default: // IDLE
            return <IdleState isLicensed={isLicensed} userRole={userRole} language={language} />;
        }
      })()}
    </div>
  );
};

export default VideoPlayer;
