import { Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

type Props = {
  title: string;
  subtitle: string;
  items?: string[];
  onPress: () => void;
};

export default function ServiceCard({
  title,
  subtitle,
  items = [],
  onPress,
}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Ionicons
        name={title === 'Restaurants' ? 'restaurant-outline' : 'water-outline'}
        size={28}
        color={colors.primary}
      />

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      {/* Mini list */}
      {items.map((item, index) => (
        <Text key={index} style={styles.item}>
          • {item}
        </Text>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 18,
  },
  title: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 16,
    marginTop: 8,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 12,
    marginBottom: 6,
  },
  item: {
    color: colors.text,
    fontSize: 12,
    marginTop: 2,
  },
});
