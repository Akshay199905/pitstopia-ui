import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

type Props = {
  value: string;
  label: string;
  onPress?: () => void;
};

export default function StatsCard({ value, label, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardSoft,
    padding: 16,
    borderRadius: 18,
    width: 110,
    alignItems: 'center',
  },

  value: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '700',
  },

  label: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
});