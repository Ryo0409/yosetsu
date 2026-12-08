import * as Device from "expo-device";
import { Platform, StyleSheet } from "react-native";
import { PjText } from "@/components/pj-text";
import { PjView } from "@/components/pj-view";
import { router, useRouter } from "expo-router";
import { use, useState } from "react";
import { getPassedQuizCount, resetQuizResults } from "@/utils/getQuiz";

export default function HomeScreen() {
  const router = useRouter();
  const [passedCount, setPassedCount] = useState(getPassedQuizCount());

  const handleReset = () => {
    resetQuizResults();
    setPassedCount(0);
  };

  return (
    <PjView>
      <PjText type="title">yosetsu</PjText>
      <PjView style={{ height: "20%" }}>
        <PjText
          onPress={() => {
            router.push("/quiz/");
          }}
        >
          go to quiz
        </PjText>
      </PjView>
      <PjView style={{ height: "20%" }}>
        <PjText>PASS: {passedCount}</PjText>
      </PjView>
      <PjView style={{ height: "20%" }}>
        <PjText onPress={handleReset}>Reset Quiz</PjText>
      </PjView>
    </PjView>
  );
}
