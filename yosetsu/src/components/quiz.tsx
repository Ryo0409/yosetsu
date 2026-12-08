import { ActionButton } from "./action-button";
import { QuizContent } from "./quiz-content";
import { QuizOption } from "./quiz-option";
import { useQuiz } from "@/hooks/use-quiz";

export function Quiz() {
  const { currentQuiz, goToNextQuiz, goToPreviousQuiz } = useQuiz();

  return (
    <>
      <QuizContent sentence={currentQuiz.question} />
      {currentQuiz.options.map((option, index) => (
        <QuizOption
          key={index}
          option={option.value}
          isCorrect={option.isCorrect}
          onSelect={(isCorrect) => console.log(isCorrect)}
        />
      ))}
      <ActionButton title="Next Question" onPress={goToNextQuiz} />
      <ActionButton title="Previous Question" onPress={goToPreviousQuiz} />
    </>
  );
}
