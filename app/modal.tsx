import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useFavorites, type Recipe } from '@/hooks/useStorage';

const API_BASE = 'https://restful-api.dev/objects';

export default function ModalScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Number(params.id);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addFavorite } = useFavorites();

  useEffect(() => {
    if (!id) {
      setError('No recipe ID');
      setLoading(false);
      return;
    }
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`${API_BASE}/${id}`); // Test ID 1-20 from list
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data: Recipe = await response.json();
        setRecipe(data);
      } catch (e) {
        setError('Failed to load recipe.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  const handleAdd = () => {
    if (recipe) {
      addFavorite(recipe);
      Alert.alert('Added!', `${recipe.name} added to favorites!`, [{ text: 'OK' }]);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Recipe Detail</ThemedText>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <ThemedText style={styles.errorText}>{error}</ThemedText>
      ) : recipe ? (
        <View style={styles.detailContainer}>
          <ThemedText type="defaultSemiBold" style={styles.name}>{recipe.name}</ThemedText>
          <ThemedText style={styles.price}>${recipe.price}</ThemedText>
          {recipe.description && <ThemedText style={styles.desc}>{recipe.description}</ThemedText>}
          <Pressable style={styles.addBtn} onPress={handleAdd}>
            <ThemedText style={styles.addText}>Add to Favorites</ThemedText>
          </Pressable>
        </View>
      ) : null}
      <Link href=".." style={styles.link}>
        <ThemedText type="link">Close</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  detailContainer: {
    flex: 1,
    marginTop: 20,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 24,
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    color: '#34C759',
    marginBottom: 12,
  },
  desc: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  addBtn: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#FF3B30',
  },
  link: {
    marginTop: 20,
    paddingVertical: 15,
    alignSelf: 'center',
  },
});
