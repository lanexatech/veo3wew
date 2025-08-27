
import React from 'react';
import { VideoHistoryItem } from '../types';
import { Language } from '../App';
import { translations } from '../lib/translations';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  videos: VideoHistoryItem[];
  language: Language;
}

const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, videos, language }) => {
  const t = translations[language];
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-4 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800">{t.videoGallery}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>
        
        <div className="overflow-y-auto p-6">
          {videos.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-500">{t.galleryEmpty}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <div key={video.id} className="bg-slate-50 rounded-lg shadow-md overflow-hidden border border-slate-200">
                  <div className="aspect-video bg-black">
                     <video src={video.url} controls className="w-full h-full object-contain" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-slate-600 truncate" title={video.prompt}>{video.prompt}</p>
                    {video.imagePreviewUrl && (
                        <div className="mt-2 flex items-center text-xs text-slate-500">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                               <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                           </svg>
                           {t.usedReferenceImage}
                        </div>
                    )}
                    <a
                      href={video.url}
                      download={`veo-sakura-${new Date(video.id).getTime()}.mp4`}
                      className="mt-4 w-full flex items-center justify-center text-sm font-bold text-white bg-pink-500 rounded-md h-9 hover:bg-pink-600 transition-colors"
                    >
                      {t.download}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
