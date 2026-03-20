import { Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

type Props = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
};

export default function ActionCard({ title, subtitle, icon, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Ionicons name={icon} size={26} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardSoft,
    padding: 18,
    borderRadius: 18,
    width: '48%',
  },
  title: { color: colors.text, fontWeight: '700', marginTop: 10 },
  subtitle: { color: colors.muted, fontSize: 12 },
});
