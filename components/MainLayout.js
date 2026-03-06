import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable, StyleSheet } from 'react-native';

import Header from './Header';
import Sidebar from './Sidebar';
import UserMenu from './UserMenu';

// MainLayout - the shared wrapper for every screen (except Login)
// This is the "one place" where Sidebar, Header, and UserMenu live.
// Each screen no longer needs its own copy of these components.
//
// Props:
//   title      - the header title (passed from each screen)
//   navigation - React Navigation's navigation prop (for navigating between screens)
//   children   - the screen content rendered inside the layout
//
// NOTE: LoginScreen does NOT use MainLayout because it has its own clean UI.

const MainLayout = ({ title, navigation, children }) => {
  // State is managed HERE, once, instead of in every screen
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  // Navigate to a screen (called by Sidebar menu items)
  // We also forward the user data (route params) so every screen has access
  const handleNavigate = (screenName) => {
    if (screenName === 'Logout') {
      handleLogout();
      return;
    }
    // Forward route params so user data follows across screens
    const params = navigation.getState().routes.find(r => r.name === 'Home')?.params;
    navigation.navigate(screenName, params);
  };

  // Navigate to Profile and pass along the user data (route params)
  const handleProfile = () => {
    // Get the current route params so we can forward user data
    const params = navigation.getState().routes.find(r => r.name === 'Home')?.params;
    navigation.navigate('Profile', params);
  };

  // Logout handler - opens a custom confirmation modal
  const handleLogout = () => {
    setLogoutModalOpen(true);
  };

  // Actually perform the logout (called when user confirms)
  const confirmLogout = () => {
    setLogoutModalOpen(false);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.container}>
      {/* Shared Header - same on every screen */}
      <Header
        title={title}
        onMenuPress={() => setSidebarOpen(true)}
        onUserPress={() => setUserMenuOpen(true)}
      />

      {/* Screen content goes here */}
      <View style={styles.content}>{children}</View>

      {/* Shared Sidebar - defined once, used everywhere */}
      <Sidebar
        visible={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Shared UserMenu - defined once, used everywhere */}
      <UserMenu
        visible={userMenuOpen}
        onClose={() => setUserMenuOpen(false)}
        onProfile={handleProfile}
        onLogout={handleLogout}
      />

      {/* Logout Confirmation Modal */}
      <Modal
        visible={logoutModalOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLogoutModalOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setLogoutModalOpen(false)}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalMessage}>Are you sure you want to logout?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setLogoutModalOpen(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.logoutBtn]}
                onPress={confirmLogout}
              >
                <Text style={styles.logoutBtnText}>Yes, Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 25,
    width: 300,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelBtn: {
    backgroundColor: '#eee',
  },
  cancelBtnText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 15,
  },
  logoutBtn: {
    backgroundColor: '#e53935',
  },
  logoutBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default MainLayout;
