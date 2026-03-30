import React, { useEffect, useState } from 'react'
import { getPhotos, searchPhotos } from '../api/unsplash';
import PhotoModal from './PhotoModal';
import { useFavorites } from '../hooks/useFavorites';

function PhotosGrid({ query, staticPhotos }) {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [modalPhoto, setModalPhoto] = useState(null);
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();

    // Reset pagination when query changes, only if not using static photos
    useEffect(() => {
        if (!staticPhotos) {
            setPhotos([]);
            setPage(1);
        }
    }, [query, staticPhotos]);

    useEffect(() => {
        if (staticPhotos) {
            setPhotos(staticPhotos);
            return;
        }

        const fetchPhotos = async () => {
            setLoading(true);
            setError(null);
            try {
                let data;
                if (query) {
                    data = await searchPhotos(query, page);
                } else {
                    data = await getPhotos(page);
                }
                
                // Unsplash API might return fewer results or empty array
                if (data && Array.isArray(data)) {
                     setPhotos(prev => page === 1 ? data : [...prev, ...data]);
                }
            } catch (err) {
                console.error("Error fetching photos:", err);
                // Only show error on first load, otherwise just log it
                if (page === 1) {
                    setError("Failed to load photos. Please check your API key.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPhotos();
    }, [query, page, staticPhotos]);

    const handleLoadMore = () => {
        setPage(prev => prev + 1);
    };

    const handleFavoriteClick = (e, photo) => {
        e.stopPropagation();
        if (isFavorite(photo.id)) {
            removeFavorite(photo.id);
        } else {
            addFavorite(photo);
        }
    };
    
    // Download handler for the grid item button (direct download or just open modal?)
    // Let's just open modal on click of the image, but the download button on the card can work directly if requested.
    // For now, let's keep the card simple and let the modal handle complex actions, 
    // but wire up the card buttons to be functional shortcuts.
    
    const handleDownloadClick = async (e, photo) => {
        e.stopPropagation();
        // Trigger download logic similar to modal
        try {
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
        }
    };

    if (loading && page === 1 && photos.length === 0) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (error && photos.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-red-500 font-medium">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Retry
                </button>
            </div>
        );
    }

    if (photos.length === 0 && !loading) {
        return (
            <div className="text-center py-20 text-gray-500">
                {staticPhotos ? "No favorites yet." : `No photos found for "${query}".`}
            </div>
        );
    }

    return (
        <div className="max-w-screen-2xl mx-auto px-4 py-8">
            {query && <h2 className="text-3xl font-bold mb-8 capitalize">{query}</h2>}
            
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {photos.map(photo => (
                    <div 
                        key={photo.id} 
                        className="break-inside-avoid group relative overflow-hidden rounded-lg cursor-zoom-in"
                        onClick={() => setModalPhoto(photo)}
                    >
                        <img 
                            src={photo.urls.regular} 
                            alt={photo.alt_description || 'Unsplash photo'} 
                            className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                        />

                        {/* Overlay on Hover */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 pointer-events-none">
                            <div className="flex justify-end">
                                <button 
                                    onClick={(e) => handleFavoriteClick(e, photo)}
                                    className={`p-2 rounded-md shadow-sm transition-colors pointer-events-auto ${
                                        isFavorite(photo.id) 
                                        ? 'bg-red-500 text-white hover:bg-red-600' 
                                        : 'bg-white/90 text-gray-700 hover:bg-white'
                                    }`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex items-center justify-between pointer-events-auto">
                                <div className="flex items-center gap-2">
                                    <img 
                                        src={photo.user.profile_image.small} 
                                        alt={photo.user.name} 
                                        className="w-8 h-8 rounded-full border border-white/20"
                                    />
                                    <span className="text-white text-sm font-medium drop-shadow-md">
                                        {photo.user.name}
                                    </span>
                                </div>
                                <button 
                                    onClick={(e) => handleDownloadClick(e, photo)}
                                    className="p-2 bg-white/90 rounded-md shadow-sm hover:bg-white transition-colors"
                                >
                                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            {!staticPhotos && photos.length > 0 && (
                <div className="flex justify-center mt-12 mb-8">
                    <button 
                        onClick={handleLoadMore}
                        disabled={loading}
                        className="px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                    >
                        {loading ? 'Loading...' : 'Load More Photos'}
                    </button>
                </div>
            )}

            {/* Modal */}
            {modalPhoto && (
                <PhotoModal photo={modalPhoto} onClose={() => setModalPhoto(null)} />
            )}
        </div>
    );
}

export default PhotosGrid