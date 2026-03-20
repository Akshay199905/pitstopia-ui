import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

type Props = {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
};

export default function BottomIcon({ name, focused }: Props) {
  return (
    <View style={[styles.container, focused && styles.active]}>
      <Ionicons
        name={name}
        size={28}
        color={focused ? '#000' : colors.muted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  active: {
    backgroundColor: colors.primary,
  },
});
