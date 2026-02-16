import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import YesResultScreen from './src/screens/YesResultScreen';
import NoResultScreen from './src/screens/NoResultScreen';
import ValentinesWishesScreen from './src/screens/ValentinesWishesScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#eee',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '' }} />
        <Stack.Screen name="YesResult" component={YesResultScreen} options={{ title: '' }} />
        <Stack.Screen name="ValentinesWishes" component={ValentinesWishesScreen} options={{ title: '' }} />
        <Stack.Screen name="NoResult" component={NoResultScreen} options={{ title: '' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
