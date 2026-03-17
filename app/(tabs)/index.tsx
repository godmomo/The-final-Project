import { Image } from 'expo-image';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Alert, FlatList, Pressable, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useFavorites, type Recipe } from '@/hooks/useStorage';

export default function HomeScreen() {
  const { favorites, loading, reload, addFavorite, removeFavorite } = useFavorites();

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <ThemedView style={styles.recipeItem}>
      <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
      <ThemedText>${item.price}</ThemedText>
      {item.description && <ThemedText numberOfLines={2}>{item.description}</ThemedText>}
      <Pressable 
        style={styles.deleteBtn}
        onPress={() => {
          Alert.alert('Remove Favorite?', `Remove ${item.name}?`, [
            { text: 'Cancel' },
            { text: 'Remove', onPress: () => removeFavorite(item.id) }
          ]);
        }}
      >
        <ThemedText style={styles.deleteText}>Remove</ThemedText>
      </Pressable>
    </ThemedView>
  );

  const addRandomDemo = () => {
    const demo: Recipe = {
      id: Date.now(),
      name: 'Demo Recipe ' + Math.floor(Math.random() * 100),
      price: Math.floor(Math.random() * 20) + 1
    };
    addFavorite(demo);
    Alert.alert('Added!', `Added ${demo.name} to favorites!`);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Favorites</ThemedText>
      </ThemedView>
      <ThemedView style={styles.buttonContainer}>
        <Pressable style={styles.btn} onPress={addRandomDemo}>
          <ThemedText type="defaultSemiBold">Add Demo Favorite</ThemedText>
        </Pressable>
      </ThemedView>
      {loading ? (
        <ThemedText>Loading favorites...</ThemedText>
      ) : favorites.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText>No favorites yet. Explore tab to add!</ThemedText>
        </ThemedView>
      ) : (
          <FlatList
          data={favorites}
          renderItem={renderRecipe}
          keyExtractor={item => item.id.toString()}
          style={styles.list}
          nestedScrollEnabled
        />
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: 'center',
    gap: 8,
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  btn: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  list: {
    flex: 1,
  },
  recipeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  deleteBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  deleteText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
});
