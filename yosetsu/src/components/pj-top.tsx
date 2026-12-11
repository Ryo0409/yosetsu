import { PjButton } from "@/components/pj-button";
import { PjScore } from "@/components/pj-score";
import {
  getFailedQuizCount,
  getPassedQuizCount,
  getTotalQuizCount,
} from "@/utils/getQuiz";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

function WeldingIllustration() {
  return (
    <Svg width={104} height={88} viewBox="0 0 104 88" accessible={false}>
      <Circle cx={55} cy={44} r={40} fill="#3B82F6" />
      <Path
        d="M29 28 Q30 15 44 14 H67 Q79 16 79 29 L75 63 Q74 70 67 73 L45 78 Q37 78 34 70 Z"
        fill="#DBEAFE"
      />
      <Path d="M34 28 H77 L75 51 H36 Z" fill="#1E3A8A" />
      <Rect x={41} y={32} width={28} height={14} rx={3} fill="#60A5FA" />
      <Path
        d="M46 37 H64 M46 41 H58"
        stroke="#DBEAFE"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Path
        d="M41 61 L61 56 M44 67 L64 62"
        stroke="#93C5FD"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Path
        d="M17 24 L20 17 M14 20 L22 21 M86 57 L92 53 M88 61 L94 63"
        stroke="#FDE68A"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Svg>
  );
}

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
        <View style={styles.heroTop}>
          <Text style={styles.eyebrow}>溶接検定クイズ</Text>
          <WeldingIllustration />
        </View>
        <Text style={styles.title}>一問ずつ、合格に近づこう。</Text>
        <Text style={styles.subtitle}>
          クイズで知識を確認して、溶接検定に向けた学習を進めましょう。
        </Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.sectionTitle}>学習の記録</Text>
        <Text style={styles.sectionSubtitle}>これまでのクイズの結果</Text>
        <View style={styles.scores}>
          <PjScore label="問題数" score={scores.total} />
          <PjScore label="正解数" score={scores.passed} />
          <PjScore label="不正解数" score={scores.failed} />
        </View>
      </View>

      <PjButton title="クイズを始める" onPress={() => router.push("/quiz")} />
      <PjButton
        title="結果をリセット"
        theme="negative"
        onPress={() => console.log("Reset results")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: 20,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: "#2563EB",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  eyebrow: {
    color: "#DBEAFE",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 36,
    marginBottom: 8,
  },
  subtitle: { color: "#DBEAFE", fontSize: 16, lineHeight: 24 },
  summary: { marginBottom: 16 },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  scores: { gap: 10 },
});
