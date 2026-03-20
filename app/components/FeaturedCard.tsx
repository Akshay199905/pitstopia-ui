import { FlatList, View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const DATA = [
  { id: '1', name: 'Elite Kitchen', place: 'Thrissur', open: true },
  { id: '2', name: 'Highway Diner', place: 'Thiruvanathapuram', close: true },
  { id: '3', name: 'Green Bowl', place: 'Kozhikode', open: false },
  { id: '4', name: 'Food Plaza', place: 'Kannur', open: true },
];

export default function FeaturedCard() {
  return (
    <FlatList
      data={DATA}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.place}>📍 {item.place}</Text>
          <Text style={{ color: item.open ? colors.primary : colors.muted }}>
            {item.open ? 'Open' : 'Closed'}
          </Text>
        </View>
      )}
      scrollEnabled
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
  },
  name: { color: colors.text, fontWeight: '700', fontSize: 16 },
  place: { color: colors.muted, marginVertical: 4 },
});
