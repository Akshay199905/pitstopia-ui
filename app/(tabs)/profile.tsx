import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../../theme/colors';

export default function ProfileScreen() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatar}>
        <Ionicons name="person" size={48} color={colors.bg} />
      </View>

      {/* Profile Info */}
      <Text style={styles.name}>
        {loggedIn ? 'Akshay' : 'Guest User'}
      </Text>

      <Text style={styles.phone}>
        {loggedIn ? '+91 9XXXXXXXXX' : 'Please log in'}
      </Text>

      {/* Info Cards (only when logged in) */}
      {loggedIn && (
        <>
          <View style={styles.card}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>akshay@email.com</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>Kerala, India</Text>
          </View>
        </>
      )}

      {/* Login / Logout Button */}
      {!loggedIn ? (
        <Pressable
          style={[styles.button, styles.login]}
          onPress={() => setLoggedIn(true)}
        >
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>
      ) : (
        <Pressable
          style={[styles.button, styles.logout]}
          onPress={() => setLoggedIn(false)}
        >
          <Text style={styles.buttonText}>Log Out</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    padding: 20,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  phone: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 24,
  },
  card: {
    width: '100%',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  label: {
    color: colors.muted,
    fontSize: 12,
  },
  value: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  button: {
    width: '100%',
    padding: 14,
    borderRadius: 16,
    marginTop: 20,
    alignItems: 'center',
  },
  login: {
    backgroundColor: colors.primary,
  },
  logout: {
    backgroundColor: '#E53935',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
