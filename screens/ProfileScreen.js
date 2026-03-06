import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import MainLayout from '../components/MainLayout';
import UsersModal from '../components/UsersModal';

// ProfileScreen - shows user profile info and a "Manage Users" button
// Layout is the same as HomeScreen because MainLayout wraps it.
// The UsersModal is the only extra component this screen needs.
//
// KEY CONCEPT: Route Parameters (continued)
//   This screen also receives data via route.params.
//   The data can be passed from HomeScreen or from the Sidebar navigation.

const ProfileScreen = ({ navigation, route }) => {
  // Only THIS screen needs the modal state, so it stays here
  const [usersModalOpen, setUsersModalOpen] = useState(false);

  // ✅ RECEIVING DATA via route.params (passed from Login → Home → Profile)
  const { username, email, role } = route.params || {};

  return (
    <MainLayout title="Profile" navigation={navigation}>
      <View style={styles.container}>
        {/* Profile avatar */}
        <Ionicons name="person-circle" size={80} color="#6200ee" />
        <Text style={styles.name}>{username || 'Guest User'}</Text>
        <Text style={styles.email}>{email || 'No email'}</Text>

        {/* Info cards - displaying data passed via route params */}
        <View style={styles.card}>
          <Ionicons name="shield-checkmark" size={20} color="#6200ee" />
          <Text style={styles.cardText}>Role: {role || 'N/A'}</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="call" size={20} color="#6200ee" />
          <Text style={styles.cardText}>+63 912 345 6789</Text>
        </View>

        <View style={styles.card}>
          <Ionicons name="location" size={20} color="#6200ee" />
          <Text style={styles.cardText}>Manila, Philippines</Text>
        </View>

        {/* Manage Users button - opens the UsersModal */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => setUsersModalOpen(true)}
        >
          <Ionicons name="people" size={22} color="#fff" />
          <Text style={styles.buttonText}>Manage Users</Text>
        </TouchableOpacity>

        {/* Users Modal - only used on this screen */}
        <UsersModal
          visible={usersModalOpen}
          onClose={() => setUsersModalOpen(false)}
        />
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
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
  },
  email: {
    fontSize: 15,
    color: '#888',
    marginTop: 4,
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
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6200ee',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginTop: 30,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default ProfileScreen;
