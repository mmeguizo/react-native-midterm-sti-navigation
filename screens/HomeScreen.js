import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import MainLayout from '../components/MainLayout';

// HomeScreen - the default/landing screen
// It uses MainLayout so the header, sidebar, and user menu are all included automatically.
//
// KEY CONCEPT: Receiving Route Parameters
//   The 'route' prop is provided by React Navigation.
//   route.params contains the data passed from the previous screen (LoginScreen).
//   We use route.params.username, route.params.email, etc.

const HomeScreen = ({ navigation, route }) => {
  // ✅ RECEIVING DATA VIA ROUTE PARAMETERS
  // These values were passed from LoginScreen via navigation.navigate('Home', { ... })
  const { username, email, role } = route.params || {};

  return (
    <MainLayout title="Home" navigation={navigation}>
      <View style={styles.container}>
        <Ionicons name="home" size={60} color="#6200ee" />
        <Text style={styles.heading}>Welcome, {username}!</Text>

        {/* Display the data that was passed from LoginScreen */}
        <View style={styles.card}>
          <Ionicons name="person" size={20} color="#6200ee" />
          <Text style={styles.cardText}>Username: {username}</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="mail" size={20} color="#6200ee" />
          <Text style={styles.cardText}>Email: {email}</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="shield-checkmark" size={20} color="#6200ee" />
          <Text style={styles.cardText}>Role: {role}</Text>
        </View>

        <Text style={styles.subtext}>
          Use the menu on the left to navigate.{'\n'}
          Tap the user icon on the right for profile options.
        </Text>
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '100%',
    padding: 14,
    borderRadius: 8,
    marginTop: 12,
    elevation: 2,
  },
  cardText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 12,
  },
  subtext: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 22,
  },
});

export default HomeScreen;
