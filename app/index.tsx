import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DisclaimerScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const handleAgree = () => {
    router.push("/input");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.content}>
        <View style={styles.headerSpacer} />

        <View style={[styles.iconContainer, { backgroundColor: theme.card }]}>
          <Ionicons name="sparkles-outline" size={32} color={theme.text} />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>URNotCrazy</Text>

        <Text style={[styles.mainText, { color: theme.text }]}>
          Understand patterns. Nothing more.
        </Text>

        <View style={styles.spacer} />

        <Text style={[styles.secondaryText, { color: theme.icon }]}>
          This tool analyzes communication patterns.
        </Text>

        <Text style={[styles.secondaryText, { color: theme.icon }]}>
          It does not diagnose people.
        </Text>

        <Text style={[styles.secondaryText, { color: theme.icon }]}>
          It does not tell you what to do.
        </Text>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.tint }]}
            onPress={handleAgree}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>
              Continue
            </Text>
          </TouchableOpacity>
        </View>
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
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  headerSpacer: {
    height: 40,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    alignSelf: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 32,
    color: "#000",
  },
  mainText: {
    fontSize: 22,
    fontWeight: "500",
    lineHeight: 30,
    marginBottom: 40,
  },
  spacer: {
    height: 20,
  },
  secondaryText: {
    fontSize: 17,
    lineHeight: 24,
    marginBottom: 16,
    opacity: 0.8,
  },
  footer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 40,
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});
