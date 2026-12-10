import { StyleSheet, Text, View } from "react-native";

type PjQuizContentProps = {
  sentence: string;
};

export function PjQuizContent({ sentence }: PjQuizContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>QUESTION</Text>
      <Text style={styles.sentence}>{sentence}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
  },
  label: {
    color: "#1D4ED8",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 8,
  },
  sentence: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 30,
  },
});
