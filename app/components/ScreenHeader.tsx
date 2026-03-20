import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  title: string;
};

export default function ScreenHeader({ title }: Props) {

  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/(tabs)");
            }
          }}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </Pressable>

        <Text style={styles.title}>{title}</Text>

        <View style={{ width: 32 }} />

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    backgroundColor: "#121212"
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#121212"
  },

  backButton: {
    width: 32
  },

  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "700"
  }

});