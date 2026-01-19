import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function InputScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [text, setText] = useState("");

  const handleAnalyze = () => {
    if (!text.trim()) {
      Alert.alert(
        "Empty Input",
        "Please paste some text or upload a screenshot to begin analysis.",
      );
      return;
    }
    router.push({
      pathname: "/analyzing",
      params: { type: "text" },
    });
  };

  const handleUploadScreenshot = () => {
    // Mock screenshot upload
    Alert.alert(
      "Screenshot Analysis",
      "In this MVP, screenshot analysis is simulated. Would you like to proceed with a mock screenshot analysis?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Proceed",
          onPress: () =>
            router.push({
              pathname: "/analyzing",
              params: { type: "screenshot" },
            }),
        },
      ],
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          URNotCrazy
        </Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => router.push("/timeline")}>
            <Ionicons name="time-outline" size={24} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/settings")}>
            <Ionicons name="settings-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, { color: theme.text }]}>
          What happened?
        </Text>

        <View style={[styles.inputContainer, { backgroundColor: theme.card }]}>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Paste messages or describe what happened"
            placeholderTextColor={theme.icon}
            multiline
            textAlignVertical="top"
            value={text}
            onChangeText={setText}
          />
        </View>

        <Text style={[styles.helperText, { color: theme.icon }]}>
          Short excerpts work best
        </Text>

        <TouchableOpacity
          style={[styles.uploadContainer, { borderColor: theme.border }]}
          onPress={handleUploadScreenshot}
        >
          <View
            style={[styles.uploadIconCircle, { backgroundColor: theme.card }]}
          >
            <Ionicons name="image-outline" size={24} color={theme.icon} />
          </View>
          <Text style={[styles.uploadText, { color: theme.text }]}>
            Upload screenshot
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.analyzeButton,
            {
              backgroundColor: text.trim()
                ? theme.buttonBackground
                : theme.icon,
            },
          ]}
          onPress={handleAnalyze}
          disabled={!text.trim()}
        >
          <Text style={[styles.analyzeButtonText, { color: theme.buttonText }]}>
            Analyze
          </Text>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 20,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  inputContainer: {
    height: 240,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
  },
  helperText: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 32,
  },
  uploadContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E5EA",
    borderStyle: "dashed",
    borderRadius: 16,
    gap: 16,
  },
  uploadIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  uploadText: {
    fontSize: 16,
    color: "#1C1C1E",
    fontWeight: "500",
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
  },
  analyzeButton: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  analyzeButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});
