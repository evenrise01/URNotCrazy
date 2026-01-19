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

export default function PaywallScreen() {
  const router = useRouter();
  const { pattern } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const handlePurchase = () => {
    // Mock purchase
    router.replace({
      pathname: "/verdict-detail",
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
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>
          Unlock deeper clarity
        </Text>
        <Text style={styles.subtitle}>Get the full picture</Text>

        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <View style={styles.iconCircle}>
              <Ionicons name="filter-outline" size={24} color="#636366" />
            </View>
            <Text style={[styles.benefitText, { color: theme.text }]}>
              Detailed pattern breakdown
            </Text>
          </View>

          <View style={styles.benefitItem}>
            <View style={styles.iconCircle}>
              <Ionicons name="book-outline" size={24} color="#636366" />
            </View>
            <Text style={[styles.benefitText, { color: theme.text }]}>
              Evidence-based explanation
            </Text>
          </View>

          <View style={styles.benefitItem}>
            <View style={styles.iconCircle}>
              <Ionicons name="time-outline" size={24} color="#636366" />
            </View>
            <Text style={[styles.benefitText, { color: theme.text }]}>
              Pattern history over time
            </Text>
          </View>
        </View>

        <View style={styles.pricingSection}>
          <TouchableOpacity
            style={[styles.pricingCard, { borderColor: theme.border }]}
          >
            <View>
              <Text style={[styles.planName, { color: theme.text }]}>
                Monthly
              </Text>
              <Text style={styles.planDesc}>Unlimited analyses</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: theme.text }]}>$4.99</Text>
              <Text style={styles.period}>/month</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.pricingCard, { borderColor: theme.border }]}
          >
            <View>
              <Text style={[styles.planName, { color: theme.text }]}>
                One-time unlock
              </Text>
              <Text style={styles.planDesc}>This analysis only</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: theme.text }]}>$0.99</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.purchaseButton, { backgroundColor: "#4A443F" }]}
          onPress={handlePurchase}
        >
          <Text style={styles.purchaseButtonText}>Unlock insights</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.maybeLater}>Maybe later</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  content: {
    padding: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    marginBottom: 40,
  },
  benefitsList: {
    width: "100%",
    marginBottom: 48,
    gap: 24,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  benefitText: {
    fontSize: 17,
    fontWeight: "500",
  },
  pricingSection: {
    width: "100%",
    gap: 16,
  },
  pricingCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: "#FFFFFF",
  },
  planName: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },

  planDesc: {
    fontSize: 14,
    color: "#8E8E93",
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
  },
  period: {
    fontSize: 12,
    color: "#8E8E93",
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    alignItems: "center",
    gap: 24,
  },
  purchaseButton: {
    width: "100%",
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  purchaseButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
  maybeLater: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500",
  },
});
