import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// UsersModal component - shows a list of users in a modal
// Props:
//   visible - boolean to show/hide the modal
//   onClose - callback to close the modal

// Sample user data (in a real app this would come from an API)
const USERS = [
  { id: '1', name: 'Juan Dela Cruz', role: 'Admin' },
  { id: '2', name: 'Maria Santos', role: 'User' },
  { id: '3', name: 'Pedro Reyes', role: 'User' },
  { id: '4', name: 'Ana Garcia', role: 'Moderator' },
  { id: '5', name: 'Carlos Lopez', role: 'User' },
];

const UsersModal = ({ visible, onClose }) => {
  // Render each user row
  const renderUser = ({ item }) => (
    <View style={styles.userRow}>
      <Ionicons name="person-circle-outline" size={36} color="#6200ee" />
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userRole}>{item.role}</Text>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* Modal header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Users Management</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Users list */}
          <FlatList
            data={USERS}
            keyExtractor={(item) => item.id}
            renderItem={renderUser}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: '85%',
    maxHeight: '70%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  userInfo: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  userRole: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
});

export default UsersModal;
