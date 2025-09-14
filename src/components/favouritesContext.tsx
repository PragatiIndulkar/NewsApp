import React, { createContext, useState, useContext, ReactNode } from 'react';

type NewsItem = any; // Define a type as needed
type FavoritesContextType = {
  favorites: NewsItem[];
  addToFavorites: (item: NewsItem) => void;
  removeFromFavorites: (item: NewsItem) => void;
};

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  addToFavorites: () => {},
  removeFromFavorites: () => {},
});

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<NewsItem[]>([]);

  const addToFavorites = (item: NewsItem) => {
    setFavorites(prev => [...prev, item]);
  };

  const removeFromFavorites = (item: NewsItem) => {
    setFavorites(
      prev => prev.filter(fav => fav.url !== item.url), // Assuming url is unique
    );
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
