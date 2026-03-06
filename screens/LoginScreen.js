import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// LoginScreen - the first screen the user sees
// No MainLayout here because login doesn't need the sidebar/header.
//
// KEY CONCEPT: Route Parameters
//   When the user logs in, we pass their data to the Home screen using
//   navigation.navigate('Home', { username, email })
//   This is how data flows between screens in React Navigation.

const LoginScreen = ({ navigation }) => {
  // Form state - simple useState for each input
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Handle login button press
  const handleLogin = () => {
    // Basic validation
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter both username and password.');
      return;
    }

    // Simple hardcoded check (for demo purposes only)
    if (username === 'admin' && password === '1234') {
      // ✅ PASSING DATA VIA ROUTE PARAMETERS
      // The second argument to navigate() is the "params" object.
      // The next screen can access these via route.params
      navigation.navigate('Home', {
        username: username,
        email: 'admin@example.com',
        role: 'Administrator',
      });
    } else {
      Alert.alert('Login Failed', 'Invalid username or password.\n\nHint: admin / 1234');
    }
  };

  return (
    <View style={styles.container}>
      {/* App logo / icon */}
      <Ionicons name="lock-closed" size={70} color="#6200ee" />
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      {/* Username input */}
      <View style={styles.inputContainer}>
        <Ionicons name="person" size={20} color="#888" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
      </View>

      {/* Password input */}
      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed" size={20} color="#888" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />
      </View>

      {/* Login button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>LOGIN</Text>
      </TouchableOpacity>

      {/* Hint for demo */}
      <View style={styles.hintCard}>
        <Ionicons name="information-circle" size={18} color="#6200ee" />
        <Text style={styles.hintText}>Demo: admin / 1234</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginTop: 5,
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#6200ee',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  hintCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    backgroundColor: '#ede7f6',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  hintText: {
    fontSize: 14,
    color: '#6200ee',
    marginLeft: 8,
  },
});

export default LoginScreen;
