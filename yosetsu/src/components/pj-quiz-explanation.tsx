import { StyleSheet, Text, View } from "react-native";

type PjQuizExplanationProps = {
  result: string;
  explanation: string;
};

export function PjQuizExplanation({
  result,
  explanation,
}: PjQuizExplanationProps) {
  const isCorrect = result === "correct";

  return (
    <View style={[styles.card, isCorrect ? styles.correctCard : styles.incorrectCard]}>
      <View style={styles.header}>
        <View style={[styles.icon, isCorrect ? styles.correctIcon : styles.incorrectIcon]}>
          <Text style={styles.iconText}>{isCorrect ? "✓" : "×"}</Text>
        </View>
        <Text style={[styles.result, isCorrect ? styles.correctText : styles.incorrectText]}>
          {isCorrect ? "Correct!" : "Incorrect!"}
        </Text>
      </View>
      <Text style={styles.label}>EXPLANATION</Text>
      <Text style={styles.explanation}>{explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    marginTop: 16,
  },
  correctCard: { backgroundColor: "#F0FDF4", borderColor: "#BBF7D0" },
  incorrectCard: { backgroundColor: "#FEF2F2", borderColor: "#FECACA" },
  header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  icon: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  correctIcon: { backgroundColor: "#15803D" },
  incorrectIcon: { backgroundColor: "#B91C1C" },
  iconText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700", lineHeight: 22 },
  result: { fontSize: 18, fontWeight: "700" },
  correctText: { color: "#166534" },
  incorrectText: { color: "#991B1B" },
  label: { color: "#475569", fontSize: 12, fontWeight: "700", letterSpacing: 1, marginBottom: 6 },
  explanation: { color: "#0F172A", fontSize: 16, lineHeight: 24 },
});
