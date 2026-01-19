import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { AnalysisSession } from "@/mocks/types";
import { MOCK_HISTORY } from "@/mocks/verdicts";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TimelineScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>
            Pattern Timeline
          </Text>
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <Ionicons name="settings-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.subtitle, { color: theme.text }]}>
          Tracking patterns over time helps identify persistent behavioral
          trends.
        </Text>

        <View style={styles.timeline}>
          {MOCK_HISTORY.map((session: AnalysisSession, index: number) => (
            <View key={session.id} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View
                  style={[styles.timelineDot, { backgroundColor: theme.tint }]}
                />
                {index !== MOCK_HISTORY.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      { backgroundColor: theme.border },
                    ]}
                  />
                )}
              </View>

              <TouchableOpacity
                style={[
                  styles.timelineCard,
                  { backgroundColor: theme.card, borderColor: theme.border },
                ]}
                onPress={() => {
                  if (session.is_locked) {
                    router.push("/paywall");
                  } else {
                    router.push("/verdict-detail");
                  }
                }}
              >
                <View style={styles.cardHeader}>
                  <Text style={[styles.date, { color: theme.text }]}>
                    {new Date(session.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </Text>
                  {session.is_locked && (
                    <Ionicons name="lock-closed" size={16} color={theme.icon} />
                  )}
                </View>

                <Text style={[styles.verdictType, { color: theme.text }]}>
                  {session.verdict.verdict_type}
                </Text>

                <View style={styles.cardFooter}>
                  <View
                    style={[
                      styles.inputBadge,
                      { backgroundColor: theme.evidence },
                    ]}
                  >
                    <Text
                      style={[styles.inputBadgeText, { color: theme.tint }]}
                    >
                      {session.input_type.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={[styles.confidence, { color: theme.icon }]}>
                    Confidence: {session.verdict.confidence_band}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={[styles.insightBox, { backgroundColor: theme.evidence }]}>
          <Text style={[styles.insightTitle, { color: theme.tint }]}>
            Insight Detection
          </Text>
          <Text style={[styles.insightText, { color: theme.text }]}>
            We've detected a recurrence of {MOCK_HISTORY.length} patterns over
            the last 30 days. This indicates these behaviors may not be isolated
            incidents.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: theme.tint }]}
          onPress={() => router.push("/input")}
        >
          <Ionicons name="add" size={30} color="#FFF" />
        </TouchableOpacity>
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
    paddingBottom: 100,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    opacity: 0.6,
    marginBottom: 32,
  },
  timeline: {
    marginBottom: 32,
  },
  timelineItem: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 20,
  },
  timelineLeft: {
    alignItems: "center",
    width: 20,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 20,
    zIndex: 1,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: -10,
  },
  timelineCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  date: {
    fontSize: 13,
    fontWeight: "600",
    opacity: 0.5,
  },
  verdictType: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  inputBadgeText: {
    fontSize: 10,
    fontWeight: "800",
  },
  confidence: {
    fontSize: 12,
  },
  insightBox: {
    padding: 20,
    borderRadius: 16,
    gap: 8,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
  },
  insightText: {
    fontSize: 15,
    lineHeight: 22,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
});
