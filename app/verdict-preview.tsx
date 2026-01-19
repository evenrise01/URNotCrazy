import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerdictPreviewScreen() {
  const router = useRouter();
  const { pattern } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const handleUnlock = () => {
    router.push({
      pathname: "/paywall",
      params: { pattern },
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Analysis Complete
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.badge}>
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color="#5F9EA0"
            />
            <Text style={styles.badgeText}>Pattern Detected</Text>
          </View>

          <View style={styles.blurredContent}>
            <Text style={styles.blurredText}>Gaslighting Pattern</Text>
            <Text style={styles.blurredTextSmall}>
              The input shows a consistent pattern of denying shared reality...
            </Text>
            <Text style={styles.blurredTextSmall}>
              Evidence suggests potential for emotional manipulation...
            </Text>

            <View style={styles.lockOverlay}>
              <View style={styles.lockCircle}>
                <Ionicons
                  name="lock-closed-outline"
                  size={24}
                  color="#636366"
                />
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.lockedLabel}>Detailed analysis is locked</Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.unlockButton, { backgroundColor: "#4A443F" }]}
          onPress={handleUnlock}
        >
          <Text style={styles.unlockButtonText}>Unlock insights</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  content: {
    padding: 24,
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#F2F2F7",
    minHeight: 280,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EBF5FB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-start",
    marginBottom: 24,
    gap: 8,
  },
  badgeText: {
    color: "#5F9EA0",
    fontWeight: "600",
    fontSize: 15,
  },
  blurredContent: {
    position: "relative",
    gap: 12,
  },
  blurredText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#E5E5EA", // Very light grey to simulate blur/fade
    // filter: 'blur(4px)', // Optional if supported, otherwise color handles it
  },
  blurredTextSmall: {
    fontSize: 16,
    color: "#E5E5EA",
    lineHeight: 24,
  },
  lockOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    height: 120, // Approximate height of the text block area
  },
  lockCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  lockedLabel: {
    marginTop: 24,
    fontSize: 15,
    color: "#8E8E93",
    fontWeight: "500",
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  unlockButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  unlockButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});
