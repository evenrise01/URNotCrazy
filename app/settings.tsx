import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const handlePanicDelete = () => {
    Alert.alert(
      "Irreversible Deletion",
      "This will instantly delete all analysis history, evidence, and settings from this device. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "DELETE EVERYTHING",
          style: "destructive",
          onPress: () => {
            // Mock delete logic
            router.replace("/");
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Account
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <TouchableOpacity style={styles.item}>
              <Text style={[styles.itemText, { color: theme.text }]}>
                Subscription Status
              </Text>
              <Text style={[styles.itemValue, { color: theme.tint }]}>
                Free Tier
              </Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.item}>
              <Text style={[styles.itemText, { color: theme.text }]}>
                Anonymous User ID
              </Text>
              <Text style={[styles.itemValue, { color: theme.icon }]}>
                #UR-7829
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Privacy & Security
          </Text>
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <TouchableOpacity style={styles.item}>
              <Text style={[styles.itemText, { color: theme.text }]}>
                Face ID / Passcode
              </Text>
              <Ionicons name="chevron-forward" size={20} color={theme.icon} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.item}>
              <Text style={[styles.itemText, { color: theme.text }]}>
                Data Encryption
              </Text>
              <Text style={[styles.itemValue, { color: theme.icon }]}>
                AES-256
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.notification }]}>
            Danger Zone
          </Text>
          <TouchableOpacity
            style={[
              styles.panicButton,
              { backgroundColor: theme.notification },
            ]}
            onPress={handlePanicDelete}
          >
            <Ionicons name="trash-outline" size={22} color="#FFF" />
            <Text style={styles.panicButtonText}>PANIC DELETE ALL DATA</Text>
          </TouchableOpacity>
          <Text style={styles.panicDesc}>
            Instantly clears all local storage and history. Use this if you need
            to remove all traces of this app immediately.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.version, { color: theme.icon }]}>
            URNotCrazy MVP v1.0.0
          </Text>
          <Text style={[styles.footerLink, { color: theme.tint }]}>
            Terms of Service
          </Text>
          <Text style={[styles.footerLink, { color: theme.tint }]}>
            Privacy Policy
          </Text>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
    marginTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
    textTransform: "uppercase",
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    height: 56,
  },
  itemText: {
    fontSize: 16,
    fontWeight: "500",
  },
  itemValue: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#EAECEE",
    marginHorizontal: 16,
  },
  panicButton: {
    height: 56,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 4,
  },
  panicButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  panicDesc: {
    fontSize: 13,
    color: "#E74C3C",
    marginTop: 12,
    textAlign: "center",
    paddingHorizontal: 10,
    lineHeight: 18,
    opacity: 0.8,
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
    gap: 12,
    paddingBottom: 40,
  },
  version: {
    fontSize: 13,
    marginBottom: 8,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "500",
  },
});
