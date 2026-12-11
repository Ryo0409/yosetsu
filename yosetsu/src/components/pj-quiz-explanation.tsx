import { Text, View } from "react-native";

type PjQuizExplanationProps = {
  result: string;
  explanation: string;
};

export function PjQuizExplanation({
  result,
  explanation,
}: PjQuizExplanationProps) {
  return (
    <View>
      <Text>{result === "correct" ? "Correct!" : "Incorrect!"}</Text>
      <Text>{explanation}</Text>
    </View>
  );
}
