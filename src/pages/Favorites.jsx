import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import PhotosGrid from '../components/PhotosGrid';
import { useFavorites } from '../hooks/useFavorites';

function Favorites() {
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  const handleSearch = (query) => {
    // Navigate to home with query (we can use state or URL params, but Home uses local state)
    // To make this work, Home needs to read from URL params or we just pass state.
    // Simpler: Just navigate to home and let the user re-type or pass state.
    // Better: Pass state to navigate.
    navigate('/', { state: { initialQuery: query } });
  };

  return (
    <div className='bg-white min-h-screen'>
      <Header onSearch={handleSearch} initialQuery="" />
      
      <div className="max-w-screen-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Favorites</h1>
        <p className="text-gray-500 mb-8">Here are the photos you've saved.</p>
      </div>

      <div className='my-8'>
        <PhotosGrid staticPhotos={favorites} />
      </div>
    </div>
  );
}

export default Favorites;
