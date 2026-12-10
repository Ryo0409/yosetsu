import { Pressable, StyleSheet, Text } from "react-native";

type PjButtonProps = {
  title: string;
  onPress: () => void;
};

export function PjButton({ title, onPress }: PjButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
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
    backgroundColor: "#2563EB",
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
