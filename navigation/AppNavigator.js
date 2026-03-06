import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Create a Stack Navigator
// This handles screen transitions and passes the 'navigation' prop
// to each screen automatically.
//
// Screen flow:  Login  →  Home  →  Profile
//                 ↑         ↓         ↓
//              (logout)   (sidebar)  (sidebar)

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        // We hide the default header because MainLayout provides our custom one
        // LoginScreen doesn't use MainLayout, so it has no header (clean login UI)
        headerShown: false,
      }}
    >
      {/* Login is the first screen - no header, no sidebar */}
      <Stack.Screen name="Login" component={LoginScreen} />

      {/* Home and Profile use MainLayout which provides the shared header */}
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
