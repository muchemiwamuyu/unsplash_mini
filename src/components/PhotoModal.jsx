import React, { useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';

function PhotoModal({ photo, onClose }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!photo) return null;

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const response = await fetch(photo.urls.full);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `unsplash-${photo.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download image.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(photo.links.html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFavorite = () => {
    if (isFavorite(photo.id)) {
      removeFavorite(photo.id);
    } else {
      addFavorite(photo);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors md:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Section */}
        <div className="flex-1 bg-gray-100 flex items-center justify-center relative overflow-hidden group">
            <img 
              src={photo.urls.regular} 
              alt={photo.alt_description} 
              className="max-h-[50vh] md:max-h-[90vh] w-auto object-contain"
            />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]"></div>
        </div>

        {/* Details Section */}
        <div className="w-full md:w-96 bg-white p-6 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Photo Details</h2>
                <button 
                  onClick={onClose}
                  className="hidden md:block p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-4 mb-8">
                <img 
                    src={photo.user.profile_image.medium} 
                    alt={photo.user.name} 
                    className="w-12 h-12 rounded-full border border-gray-200"
                />
                <div>
                    <h3 className="font-semibold text-gray-900">{photo.user.name}</h3>
                    <p className="text-sm text-gray-500">@{photo.user.username}</p>
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mb-8">
                <button 
                    onClick={handleDownload}
                    disabled={downloading}
                    className="col-span-2 flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {downloading ? (
                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                    )}
                    {downloading ? 'Downloading...' : 'Download Free'}
                </button>

                <button 
                    onClick={toggleFavorite}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 border rounded-lg transition-colors font-medium ${
                        isFavorite(photo.id) 
                        ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100' 
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                >
                    <svg className={`w-5 h-5 ${isFavorite(photo.id) ? 'fill-current' : 'fill-none'}`} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {isFavorite(photo.id) ? 'Saved' : 'Favorite'}
                </button>

                <button 
                    onClick={handleShare}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-colors font-medium relative"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    {copied ? 'Copied!' : 'Share'}
                </button>
            </div>

            {/* Metadata */}
            <div className="space-y-4 text-sm text-gray-600">
                {photo.description && (
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-1">Description</h4>
                        <p>{photo.description}</p>
                    </div>
                )}
                
                {photo.location?.name && (
                    <div className="flex items-start gap-2">
                         <svg className="w-4 h-4 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{photo.location.name}</span>
                    </div>
                )}
                
                <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Published on {new Date(photo.created_at).toLocaleDateString()}</span>
                </div>

                 {photo.exif && (photo.exif.make || photo.exif.model) && (
                    <div className="flex items-start gap-2">
                        <svg className="w-4 h-4 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{photo.exif.make} {photo.exif.model}</span>
                    </div>
                )}
            </div>

            {/* Tags */}
             {photo.tags && photo.tags.length > 0 && (
                <div className="mt-8">
                    <h4 className="font-semibold text-gray-900 mb-2 text-xs uppercase tracking-wider">Related Tags</h4>
                    <div className="flex flex-wrap gap-2">
                        {photo.tags.map(tag => (
                            <span key={tag.title} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md capitalize">
                                {tag.title}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

export default PhotoModal;
