import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function RecentScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent</Text>
      <Text style={styles.text}>Recently visited places.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
  },
  text: {
    color: colors.muted,
  },
});
