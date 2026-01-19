/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#1C1C1E", // Near black
    background: "#FFFFFF",
    tint: "#4A443F", // Dark charcoal/brown from screenshots
    icon: "#8E8E93",
    tabIconDefault: "#8E8E93",
    tabIconSelected: "#4A443F",
    card: "#F2F2F7", // Light grey for inputs/cards
    border: "#E5E5EA",
    notification: "#FF3B30",
    locked: "#F2F2F7",
    evidence: "#E8F2F0", // Light minty green/blue often used in calm apps
    buttonText: "#FFFFFF",
    buttonBackground: "#4A443F",
  },
  dark: {
    text: "#E5E5E7",
    background: "#000000",
    tint: "#FFFFFF",
    icon: "#8E8E93",
    tabIconDefault: "#8E8E93",
    tabIconSelected: "#FFFFFF",
    card: "#1C1C1E",
    border: "#38383A",
    notification: "#FF453A",
    locked: "#1C1C1E",
    evidence: "#1B2E28",
    buttonText: "#000000",
    buttonBackground: "#FFFFFF",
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
