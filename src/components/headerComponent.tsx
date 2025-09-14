import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

const HeaderComponent = () => {
  return (
    <View style={styles.container}>
      <View>
        <Image
          style={styles.userImage}
          source={require('../assets/profile.png')}
        />
      </View>
      <View style={{ flex: 1, justifyContent: 'center', paddingLeft: 10 }}>
        <Text style={styles.text}>Welcome</Text>
        <Text style={[styles.text, { fontWeight: 'bold' }]}>
          Pragati Indulkar!
        </Text>
      </View>
      <Ionicons
        style={{ paddingRight: 10, alignSelf: 'center' }}
        name="notifications-outline"
        size={25}
        color="black"
      />
    </View>
  );
};

export default HeaderComponent;

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: 'row',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  userImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  text: {
    fontSize: 16,
  },
});
