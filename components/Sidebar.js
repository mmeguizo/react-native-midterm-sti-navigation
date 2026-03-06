import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Sidebar component - slides in from the left
// Props:
//   visible    - boolean to show/hide the sidebar
//   onClose    - callback to close the sidebar
//   onNavigate - callback with screen name when a menu item is tapped

const Sidebar = ({ visible, onClose, onNavigate }) => {
  // Menu items - each has a label, icon, and screen name
  // These map to the screens registered in AppNavigator
  const menuItems = [
    { label: 'Home', icon: 'home', screen: 'Home' },
    { label: 'Profile', icon: 'person', screen: 'Profile' },
    { label: 'Logout', icon: 'log-out', screen: 'Logout' },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Dark overlay behind sidebar - tap to close */}
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.sidebar}>
          {/* Sidebar header */}
          <View style={styles.sidebarHeader}>
            <Ionicons name="apps" size={30} color="#6200ee" />
            <Text style={styles.sidebarTitle}>Menu</Text>
          </View>

          {/* Menu items */}
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.screen}
              style={styles.menuItem}
              onPress={() => {
                onClose();         // close sidebar first
                onNavigate(item.screen); // then navigate
              }}
            >
              <Ionicons name={item.icon} size={22} color="#333" />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    flexDirection: 'row',
  },
  sidebar: {
    width: 260,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
    elevation: 5,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  sidebarTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6200ee',
    marginLeft: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuLabel: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
});

export default Sidebar;
