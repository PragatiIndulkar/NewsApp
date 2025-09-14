import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '../../components/favouritesContext';
import NewsListComponent from '../../components/newsListComponent';

const SavedNewsScreen = () => {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.itemContainer}>
        {favorites.length === 0 ? (
          <Text style={styles.text}>No Saved News.</Text>
        ) : (
          <NewsListComponent newsList={favorites} />
        )}
      </View>
    </SafeAreaView>
  );
};

export default SavedNewsScreen;

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', flex: 1 },
  text: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    color: 'darkgray',
  },
  itemContainer: { flex: 1, marginTop: 20 },
});
