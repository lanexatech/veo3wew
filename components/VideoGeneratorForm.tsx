import React from 'react';
import { useRef } from 'react';
import Spinner from './Spinner';
import { UserRole } from '../types';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface VideoGeneratorFormProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  imagePreviewUrl: string | null;
  onImageChange: (file: File | null) => void;
  onSubmit: () => void;
  isGenerating: boolean;
  isLicensed: boolean;
  userRole: UserRole | null;
  onLicenseToggle: () => void;
  hasApiKey: boolean;
  onManageApiKey: () => void;
  language: Language;
}

const VideoGeneratorForm: React.FC<VideoGeneratorFormProps> = ({
  prompt,
  onPromptChange,
  imagePreviewUrl,
  onImageChange,
  onSubmit,
  isGenerating,
  isLicensed,
  userRole,
  onLicenseToggle,
  hasApiKey,
  onManageApiKey,
  language,
}) => {
  const t = translations[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isUnlicensed = userRole === 'user' && !isLicensed;
  const isEffectivelyDisabled = isGenerating || isUnlicensed;

  return (
    <div className="relative">
      {isUnlicensed && (
        <div className="absolute inset-0 bg-slate-100/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-4 rounded-2xl border border-pink-200">
          <div className="w-16 h-16 bg-pink-100 rounded-full border-4 border-white flex items-center justify-center shadow-inner mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
              </svg>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{t.featureLocked}</h3>
          <p className="text-slate-600 mt-1 mb-4">{t.activateLicenseToGenerate}</p>
          <button 
            onClick={onLicenseToggle}
            className="px-6 py-2 bg-pink-600 text-white font-bold rounded-full hover:bg-pink-700 transition-colors shadow-md"
          >
            {t.activateLicense}
          </button>
        </div>
      )}
      <div className={`flex flex-col space-y-6 ${isUnlicensed ? 'blur-sm' : ''}`}>
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="prompt" className="block text-lg font-semibold text-slate-700">
              {t.yourCreativePrompt}
            </label>
            {userRole === 'user' && isLicensed && hasApiKey && !isEffectivelyDisabled && (
              <button 
                onClick={onManageApiKey} 
                className="text-sm font-semibold text-pink-600 hover:text-pink-800 transition-colors"
                aria-label={t.changeApiKey}
              >
                {t.changeApiKey}
              </button>
            )}
          </div>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="A neon hologram of a cat driving at top speed..."
            className="w-full h-48 p-3 bg-slate-50 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
            disabled={isEffectivelyDisabled}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-lg font-semibold text-slate-700">
            {t.referenceImage}
          </label>
          {imagePreviewUrl ? (
            <div className="relative group">
              <img src={imagePreviewUrl} alt="Preview" className="w-full rounded-lg object-cover h-48 border-2 border-pink-300" />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <button 
                  onClick={() => onImageChange(null)} 
                  className="py-2 px-4 bg-white/80 text-red-600 rounded-full font-bold text-sm hover:bg-white"
                  disabled={isEffectivelyDisabled}
                >
                  {t.removeImage}
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => fileInputRef.current?.click()} 
              disabled={isEffectivelyDisabled}
              className="w-full h-48 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg hover:border-pink-400 hover:bg-pink-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-slate-500">{t.uploadImage}</span>
            </button>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => onImageChange(e.target.files ? e.target.files[0] : null)}
            className="hidden"
            accept="image/*"
            disabled={isEffectivelyDisabled}
          />
        </div>
        
        <button
          onClick={onSubmit}
          disabled={isEffectivelyDisabled || !prompt.trim()}
          className="w-full flex items-center justify-center text-lg font-bold text-white bg-pink-600 rounded-lg h-14 hover:bg-pink-700 disabled:bg-pink-300 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isGenerating ? (
            <>
              <Spinner />
              <span className="ml-2">{t.generating}</span>
            </>
          ) : (
            t.generateVideo
          )}
        </button>
      </div>
    </div>
  );
};

export default VideoGeneratorForm;