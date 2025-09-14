import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from '../screens/splashScreen';
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigator from '../tabNavigator';
import NewsScreen from '../screens/newsScreen';
import { FavoritesProvider } from '../components/favouritesContext';

const stack = createStackNavigator();
const MainNavigator = () => {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <stack.Navigator>
          <stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <stack.Screen
            name="MainTabs"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <stack.Screen
            name="NewsScreen"
            component={NewsScreen}
            options={{ headerShown: true }}
          />
        </stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
};

export default MainNavigator;
