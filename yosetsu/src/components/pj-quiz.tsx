import { useQuiz } from "@/hooks/use-quiz";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { PjButton } from "./pj-button";
import { PjQuizContent } from "./pj-quiz-content";
import { PjQuizExplanation } from "./pj-quiz-explanation";
import { PjQuizOption } from "./pj-quiz-option";

function CompletionIllustration() {
  return (
    <Svg width={156} height={156} viewBox="0 0 156 156" accessible={false}>
      <Circle cx={78} cy={78} r={70} fill="#DBEAFE" />
      <Circle cx={78} cy={78} r={53} fill="#EFF6FF" />
      <Path d="M49 47 H107 V76 C107 96 95 108 78 108 C61 108 49 96 49 76 Z" fill="#FBBF24" />
      <Path d="M49 55 H38 V67 C38 79 44 85 53 85 M107 55 H118 V67 C118 79 112 85 103 85" fill="none" stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
      <Path d="M78 108 V120 M64 125 H92" stroke="#D97706" strokeWidth={8} strokeLinecap="round" />
      <Rect x={66} y={62} width={24} height={21} rx={4} fill="#FEF3C7" />
      <Path d="M71 72 L76 77 L86 67" fill="none" stroke="#D97706" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M24 34 V44 M19 39 H29 M127 35 V45 M122 40 H132 M117 108 V116 M113 112 H121" stroke="#60A5FA" strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
}

export function PjQuiz() {
  const router = useRouter();

  return <PjQuizScreen onBack={() => router.back()} />;
}

export function PjQuizScreen({ onBack }: { onBack: () => void }) {
  const {
    currentQuiz,
    currentQuizIndex,
    answered,
    setCurrentQuizIndex,
    goToNextQuiz,
    goToPreviousQuiz,
    answerCurrentQuiz,
  } = useQuiz();

  const resetQuiz = () => {
    setCurrentQuizIndex(0);
    onBack();
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {currentQuizIndex == -1 ? (
        <View style={styles.completion}>
          <CompletionIllustration />
          <Text style={styles.completionTitle}>全問回答お疲れ様です！</Text>
          <Text style={styles.completionMessage}>
            一問ずつの積み重ねが、合格への力になります。
          </Text>
          <View style={styles.completionButton}>
            <PjButton title="トップページに戻る" onPress={resetQuiz} />
          </View>
        </View>
      ) : (
        <>
          <PjQuizContent sentence={currentQuiz.question} />
          {currentQuiz.options.map((option, index) => (
            <PjQuizOption
              key={index}
              option={option.value}
              isCorrect={option.isCorrect}
              onSelect={(isCorrect) => {
                answerCurrentQuiz(isCorrect);
              }}
            />
          ))}
          {answered && (
            <>
              <PjQuizExplanation
                result={currentQuiz.result}
                explanation={currentQuiz.explanation}
              />
              <PjButton title="Next Question" onPress={goToNextQuiz} />
            </>
          )}
        </>
      )}
      {currentQuizIndex !== -1 && (
        <PjButton
          title="Previous Question"
          theme="negative"
          onPress={goToPreviousQuiz}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingBottom: 32 },
  completion: { alignItems: "center", paddingHorizontal: 24, paddingTop: 48 },
  completionTitle: { color: "#0F172A", fontSize: 24, fontWeight: "700", lineHeight: 34, textAlign: "center", marginTop: 24 },
  completionMessage: { color: "#475569", fontSize: 16, lineHeight: 26, textAlign: "center", marginTop: 12 },
  completionButton: { width: "100%", maxWidth: 400, marginTop: 24 },
});
