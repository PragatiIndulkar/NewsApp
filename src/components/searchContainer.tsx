import { StyleSheet, TextInput, View } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SearchContainer = ({ onChangeText, searchQuery }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color="gray" />
      <TextInput
        onChangeText={onChangeText}
        value={searchQuery}
        style={{ flex: 1 }}
        placeholder="Search News Here"
        placeholderTextColor={'gray'}
      />
    </View>
  );
};

export default SearchContainer;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginBottom: 10,
    marginHorizontal: 15,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E4E4E4',
    backgroundColor: '#E4E4E4',
    borderRadius: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 10,
  },
});
