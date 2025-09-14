import {
  View,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  ImageBackground,
  Text,
} from 'react-native';
import React, { useEffect } from 'react';
import Animated, { FadeInRight } from 'react-native-reanimated';
import LoadingComponent from '../components/loadingComponent';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={style.main}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <ImageBackground
        source={require('../assets/NewsHome.jpg')}
        style={style.bgImage}
        resizeMode="cover"
      >
        <View style={style.loaderView}>
          <LoadingComponent size={'large'} color={'black'} />
        </View>
        <View
          style={{
            alignItems: 'center',
            gap: 10,
            position: 'absolute',
            bottom: 100,
            marginHorizontal: 20,
          }}
        >
          <Text style={style.headerText}>Stay Updated</Text>
          <Text style={style.text}>
            Get Breaking News and personalized updates directly on your feed
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SplashScreen;
const style = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  bgImage: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
  text: {
    textAlign: 'center',
    fontSize: 20,
    color: 'black',
  },
  loaderView: {
    width: 80,
    height: 80,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
