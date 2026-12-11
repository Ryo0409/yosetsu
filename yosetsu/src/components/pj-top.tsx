import { PjButton } from "@/components/pj-button";
import { PjScore } from "@/components/pj-score";
import { getFailedQuizCount, getPassedQuizCount, getTotalQuizCount } from "@/utils/getQuiz";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export function PjTop() {
  const router = useRouter();
  const [scores, setScores] = useState({ total: 0, passed: 0, failed: 0 });

  useFocusEffect(
    useCallback(() => {
      setScores({
        total: getTotalQuizCount(),
        passed: getPassedQuizCount(),
        failed: getFailedQuizCount(),
      });
    }, []),
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>QUIZ APP</Text>
        <Text style={styles.title}>Ready for a challenge?</Text>
        <Text style={styles.subtitle}>
          Put your knowledge to the test, one question at a time.
        </Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.sectionTitle}>Your progress</Text>
        <Text style={styles.sectionSubtitle}>A look at your quiz results</Text>
        <View style={styles.scores}>
          <PjScore label="Total Questions" score={scores.total} />
          <PjScore label="Correct Answers" score={scores.passed} />
          <PjScore label="Incorrect Answers" score={scores.failed} />
        </View>
      </View>

      <PjButton title="Start Quiz" onPress={() => router.push("/quiz")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { width: "100%", maxWidth: 600, alignSelf: "center", padding: 20, paddingBottom: 32 },
  hero: { backgroundColor: "#2563EB", borderRadius: 16, padding: 24, marginBottom: 24 },
  eyebrow: { color: "#DBEAFE", fontSize: 12, fontWeight: "700", letterSpacing: 1.5, marginBottom: 12 },
  title: { color: "#FFFFFF", fontSize: 28, fontWeight: "700", lineHeight: 36, marginBottom: 8 },
  subtitle: { color: "#DBEAFE", fontSize: 16, lineHeight: 24 },
  summary: { marginBottom: 16 },
  sectionTitle: { color: "#0F172A", fontSize: 20, fontWeight: "700", marginBottom: 4 },
  sectionSubtitle: { color: "#64748B", fontSize: 14, lineHeight: 20, marginBottom: 16 },
  scores: { gap: 10 },
});
