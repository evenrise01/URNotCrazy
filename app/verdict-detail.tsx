import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { MOCK_VERDICTS } from "@/mocks/verdicts";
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

export default function VerdictDetailScreen() {
  const router = useRouter();
  const { pattern } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const verdict = MOCK_VERDICTS[pattern as string] || MOCK_VERDICTS.gaslighting;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/input")}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
          <Text style={[styles.backText, { color: theme.text }]}>
            New Analysis
          </Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={[styles.verdictTitle, { color: theme.text }]}>
            {verdict.verdict_type}
          </Text>
          <View style={[styles.badge, { backgroundColor: theme.evidence }]}>
            <Text style={[styles.badgeText, { color: theme.tint }]}>
              {verdict.criteria_matched} OF {verdict.criteria_total} CRITERIA
              MATCHED
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.section,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Explanation
          </Text>
          <Text style={[styles.explanationText, { color: theme.text }]}>
            {verdict.explanation}
          </Text>
        </View>

        <Text style={[styles.sectionHeader, { color: theme.text }]}>
          Behavioral Evidence
        </Text>
        {verdict.evidence.map((item: string, index: number) => (
          <View
            key={index}
            style={[
              styles.evidenceCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View
              style={[
                styles.evidenceIndicator,
                { backgroundColor: theme.tint },
              ]}
            />
            <Text style={[styles.evidenceText, { color: theme.text }]}>
              {item}
            </Text>
          </View>
        ))}

        <View
          style={[styles.confidenceBox, { backgroundColor: theme.evidence }]}
        >
          <Ionicons name="shield-checkmark" size={24} color={theme.tint} />
          <Text style={[styles.confidenceText, { color: theme.text }]}>
            Confidence Band:{" "}
            <Text style={{ fontWeight: "700" }}>
              {verdict.confidence_band.toUpperCase()}
            </Text>
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.text }]}>
            Note: This analysis is based on established interaction patterns and
            the evidence provided. It is not a clinical diagnosis.
          </Text>
          <TouchableOpacity
            style={[styles.timelineButton, { borderColor: theme.tint }]}
            onPress={() => router.push("/timeline")}
          >
            <Text style={[styles.timelineButtonText, { color: theme.tint }]}>
              View Pattern Timeline
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
  },
  header: {
    marginBottom: 32,
  },
  verdictTitle: {
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  section: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  explanationText: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.9,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  evidenceCard: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    alignItems: "center",
  },
  evidenceIndicator: {
    width: 4,
    height: "100%",
    borderRadius: 2,
    marginRight: 16,
  },
  evidenceText: {
    flex: 1,
    fontSize: 15,
    fontStyle: "italic",
    lineHeight: 22,
  },
  confidenceBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    gap: 12,
  },
  confidenceText: {
    fontSize: 15,
  },
  footer: {
    marginTop: 40,
    paddingBottom: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    textAlign: "center",
    opacity: 0.5,
    marginBottom: 24,
    lineHeight: 18,
  },
  timelineButton: {
    height: 50,
    paddingHorizontal: 24,
    borderRadius: 25,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  timelineButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
