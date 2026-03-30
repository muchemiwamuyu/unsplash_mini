import React, { createContext, useState, useEffect } from 'react';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('unsplash_mini_favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  const addFavorite = (photo) => {
    const updated = [...favorites, photo];
    setFavorites(updated);
    localStorage.setItem('unsplash_mini_favorites', JSON.stringify(updated));
  };

  const removeFavorite = (photoId) => {
    const updated = favorites.filter(p => p.id !== photoId);
    setFavorites(updated);
    localStorage.setItem('unsplash_mini_favorites', JSON.stringify(updated));
  };

  const isFavorite = (photoId) => {
    return favorites.some(p => p.id === photoId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
