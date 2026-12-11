import { Pressable, StyleSheet, Text } from "react-native";

type PjButtonProps = {
  title: string;
  theme?: "positive" | "negative";
  onPress: () => void;
};

export function PjButton({
  title,
  onPress,
  theme = "positive",
}: PjButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        theme === "positive" ? styles.themePositive : styles.themeNegative,
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginVertical: 10,
    marginHorizontal: 20,
    borderRadius: 8,
  },
  themePositive: {
    backgroundColor: "#2563EB",
  },
  themeNegative: {
    backgroundColor: "#DC2626",
  },
  pressed: {
    backgroundColor: "#1D4ED8",
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 24,
    textAlign: "center",
  },
});
