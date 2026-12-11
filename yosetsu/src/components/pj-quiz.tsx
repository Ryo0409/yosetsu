import { useQuiz } from "@/hooks/use-quiz";
import { useRouter } from "expo-router";
import { PjButton } from "./pj-button";
import { PjQuizContent } from "./pj-quiz-content";
import { PjQuizExplanation } from "./pj-quiz-explanation";
import { PjQuizOption } from "./pj-quiz-option";

export function PjQuiz() {
  const {
    currentQuiz,
    currentQuizIndex,
    answered,
    setCurrentQuizIndex,
    goToNextQuiz,
    goToPreviousQuiz,
    answerCurrentQuiz,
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
      <PjButton title="Previous Question" onPress={goToPreviousQuiz} />
    </>
  );
}
