import { StyleSheet, Text, View } from "react-native";

type PjScoreProps = {
  label: string;
  score: number;
};

export function PjScore({ label, score }: PjScoreProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.score}>{score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  label: { flex: 1, color: "#475569", fontSize: 15, fontWeight: "600", lineHeight: 22 },
  score: { color: "#1D4ED8", fontSize: 24, fontWeight: "700", lineHeight: 30 },
});
