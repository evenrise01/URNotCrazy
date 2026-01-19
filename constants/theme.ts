/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#1E1E1E", // Primary Text
    background: "#F7F6F5", // Warm off-white
    tint: "#8B2F3C", // Muted Crimson (Primary CTA)
    icon: "#6B6B6B", // Secondary Text
    tabIconDefault: "#6B6B6B",
    tabIconSelected: "#8B2F3C",
    card: "#FFFFFF", // White cards on off-white bg
    border: "#E3E1DF", // Borders
    notification: "#8B2F3C", // Use primary CTA for notifs/highlights
    locked: "#E3E1DF",
    evidence: "#E5D2D6", // Soft rose tint (Secondary CTA/Highlight)
    buttonText: "#FFFFFF",
    buttonBackground: "#8B2F3C",
  },
  dark: {
    text: "#EDEDED",
    background: "#121212",
    tint: "#C4525F",
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#C4525F",
    card: "#1C1C1E",
    border: "#38383A",
    notification: "#C4525F",
    locked: "#2C2C2E",
    evidence: "#2A1A1C",
    buttonText: "#FFFFFF",
    buttonBackground: "#C4525F",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
