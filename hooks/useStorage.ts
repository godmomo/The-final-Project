import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const FAVORITES_KEY = 'recipe_favorites';

export interface Recipe {
  id: number;
  name: string;
  description?: string;
  price: number;
  // Add other fields as per API
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      const json = await AsyncStorage.getItem(FAVORITES_KEY);
      if (json) {
        setFavorites(JSON.parse(json));
      }
    } catch (e) {
      console.error('Load favorites error:', e);
    } finally {
      setLoading(false);
    }
  };

  const saveFavorites = async (newFavorites: Recipe[]) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (e) {
      console.error('Save favorites error:', e);
    }
  };

  const addFavorite = (recipe: Recipe) => {
    const updated = [...favorites, recipe];
    saveFavorites(updated);
  };

  const removeFavorite = (id: number) => {
    const updated = favorites.filter(f => f.id !== id);
    saveFavorites(updated);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return { favorites, loading, addFavorite, removeFavorite, reload: loadFavorites };
}
