import { Pressable, StyleSheet, Text, View } from "react-native";

type PjQuizOptionProps = {
  option: string;
  isCorrect: boolean;
  onSelect: (isCorrect: boolean) => void;
};

export function PjQuizOption({
  option,
  isCorrect,
  onSelect,
}: PjQuizOptionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onSelect(isCorrect)}
      style={({ pressed }) => [styles.option, pressed && styles.pressed]}
    >
      <View style={styles.indicator} />
      <Text style={styles.label}>{option}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
  },
  pressed: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
  },
  indicator: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: "#94A3B8",
    borderRadius: 9,
  },
  label: {
    flex: 1,
    color: "#0F172A",
    fontSize: 16,
    lineHeight: 24,
  },
});
