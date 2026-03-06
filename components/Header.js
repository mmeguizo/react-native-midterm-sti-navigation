import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Header component - shared across all screens via MainLayout
// Props:
//   title       - the text shown in the center of the header
//   onMenuPress - callback when the hamburger menu (left) is pressed
//   onUserPress - callback when the user icon (right) is pressed

const Header = ({ title, onMenuPress, onUserPress }) => {
  return (
    <View style={styles.header}>
      {/* Left side - hamburger menu icon */}
      <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
        <Ionicons name="menu" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Center - screen title */}
      <Text style={styles.title}>{title}</Text>

      {/* Right side - user icon */}
      <TouchableOpacity onPress={onUserPress} style={styles.iconButton}>
        <Ionicons name="person-circle" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 60,
    backgroundColor: '#6200ee',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    elevation: 4,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 5,
  },
});

export default Header;
