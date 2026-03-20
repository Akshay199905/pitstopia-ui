import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../../theme/colors';

/* Sample data to search */
const DATA = [
  { id: '1', name: 'Elite Kitchen', city: 'Thrissur' },
  { id: '2', name: 'Highway Diner', city: 'Thiruvananthapuram' },
  { id: '3', name: 'Green Bowl', city: 'Kozhikode' },
  { id: '4', name: 'Food Plaza', city: 'Kannur' },
];

export default function ExploreScreen() {
  const [query, setQuery] = useState('');

  const filteredData = DATA.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.city.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={colors.muted} />
        <TextInput
          placeholder="Search restaurants, places..."
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />
      </View>

      {/* Search Results */}
      {query.length > 0 && (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.resultCard}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.city}>📍 {item.city}</Text>
            </View>
          )}
        />
      )}

      {/* Empty state */}
      {query.length === 0 && (
        <Text style={styles.hint}>
          Start typing to search for nearby stops
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 20,
  },
  input: {
    marginLeft: 10,
    color: colors.text,
    fontSize: 16,
    flex: 1,
  },
  resultCard: {
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  name: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 16,
  },
  city: {
    color: colors.muted,
    marginTop: 4,
  },
  hint: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 40,
  },
});
