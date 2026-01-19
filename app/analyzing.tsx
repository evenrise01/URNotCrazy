import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AnalyzingScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  useEffect(() => {
    // Simulate analysis delay
    const timer = setTimeout(() => {
      // For discovery, we'll go to verdict-preview
      router.replace({
        pathname: "/verdict-preview",
        params: {
          pattern: type === "screenshot" ? "love_bombing" : "gaslighting",
        },
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [type]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.content}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator
            size="large"
            color="#000000"
            style={{ transform: [{ scale: 1.5 }] }}
          />
        </View>
        <Text style={[styles.title, { color: theme.text }]}>
          Reviewing patterns...
        </Text>
        <Text style={styles.subtitle}>This usually takes a few seconds</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  loaderContainer: {
    marginBottom: 40,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderRadius: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#8E8E93",
  },
});
