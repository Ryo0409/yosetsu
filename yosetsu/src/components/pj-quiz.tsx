import { router, useRouter } from "expo-router";
import { PjButton } from "./pj-button";
import { PjQuizContent } from "./pj-quiz-content";
import { PjQuizOption } from "./pj-quiz-option";
import { useQuiz } from "@/hooks/use-quiz";

export function PjQuiz() {
  const {
    currentQuiz,
    currentQuizIndex,
    setCurrentQuizIndex,
    goToNextQuiz,
    goToPreviousQuiz,
  } = useQuiz();

  const router = useRouter();

  const resetQuiz = () => {
    setCurrentQuizIndex(0);
    router.back();
  };

  return (
    <>
      {currentQuizIndex == -1 ? (
        <PjButton title="トップページに戻る" onPress={resetQuiz} />
      ) : (
        <>
          <PjQuizContent sentence={currentQuiz.question} />
          {currentQuiz.options.map((option, index) => (
            <PjQuizOption
              key={index}
              option={option.value}
              isCorrect={option.isCorrect}
              onSelect={(isCorrect) => console.log(isCorrect)}
            />
          ))}
          <PjButton title="Next Question" onPress={goToNextQuiz} />
        </>
      )}
      <PjButton title="Previous Question" onPress={goToPreviousQuiz} />
    </>
  );
}
