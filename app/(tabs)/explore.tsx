import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { type Recipe } from '@/hooks/useStorage';

const API_URL = 'https://restful-api.dev/objects?_limit=20&_sort=id';

export default function ExploreScreen() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: Recipe[] = await response.json();
      setRecipes(data);
    } catch (e) {
      setError('Failed to fetch recipes. Check connection.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [fetchRecipes])
  );

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <Pressable 
      style={styles.recipeItem}
      onPress={() => router.push({ pathname: '/modal', params: { id: item.id.toString() } })}
    >
      <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
      <ThemedText>${item.price}</ThemedText>
      {item.description && <ThemedText numberOfLines={2}>{item.description}</ThemedText>}
    </Pressable>
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Explore Recipes</ThemedText>
      </ThemedView>
      <ThemedView style={styles.buttonContainer}>
        <Pressable style={styles.btn} onPress={fetchRecipes}>
          <ThemedText type="defaultSemiBold">
            {loading ? <ActivityIndicator /> : 'Refresh Recipes'}
          </ThemedText>
        </Pressable>
      </ThemedView>
      {error ? (
        <ThemedView style={styles.errorContainer}>
          <ThemedText style={styles.errorText}>{error}</ThemedText>
        </ThemedView>
      ) : recipes.length === 0 ? (
        <ThemedText>No recipes loaded.</ThemedText>
      ) : (
        <FlatList
          data={recipes}
          renderItem={renderRecipe}
          keyExtractor={item => item.id.toString()}
          nestedScrollEnabled
        />
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    alignItems: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  btn: {
    backgroundColor: '#34C759',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  recipeItem: {
    padding: 16,
    marginVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  errorContainer: {
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#FF3B30',
  },
});
