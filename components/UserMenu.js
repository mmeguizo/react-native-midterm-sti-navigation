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

// UserMenu component - dropdown that appears when the user icon is tapped
// Props:
//   visible    - boolean to show/hide the menu
//   onClose    - callback to close the menu
//   onProfile  - callback when "Profile" is tapped
//   onLogout   - callback when "Logout" is tapped

const UserMenu = ({ visible, onClose, onProfile, onLogout }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        {/* Dropdown positioned at top-right */}
        <View style={styles.menu}>
          {/* Profile option */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              onClose();
              onProfile();
            }}
          >
            <Ionicons name="person" size={20} color="#333" />
            <Text style={styles.menuText}>Profile</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Logout option */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              onClose();
              onLogout();
            }}
          >
            <Ionicons name="log-out" size={20} color="#e53935" />
            <Text style={[styles.menuText, { color: '#e53935' }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  menu: {
    position: 'absolute',
    top: 65,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 5,
    width: 170,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 10,
  },
});

export default UserMenu;
