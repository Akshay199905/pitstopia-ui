import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Pitstopia</Text>
      <Text style={styles.title}>Welcome back, Traveler! 👋</Text>
      <Text style={styles.subtitle}>Ready for your next adventure?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  logo: { color: colors.primary, fontSize: 28, fontWeight: '800' },
  title: { color: colors.text, fontSize: 22, marginTop: 12 },
  subtitle: { color: colors.muted, marginTop: 4 },
});
