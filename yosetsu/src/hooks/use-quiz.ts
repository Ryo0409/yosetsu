import { getQuizData } from "@/utils/getQuiz";
import { useState } from "react";

export function useQuiz() {
  const [allQuizData, setAllQuizData] = useState(getQuizData());
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const currentQuiz = allQuizData[currentQuizIndex];

  const goToNextQuiz = () => {
    if (currentQuizIndex < allQuizData.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
      setAnswered(false);
    } else if (currentQuizIndex === allQuizData.length - 1) {
      setCurrentQuizIndex(-1);
      setAnswered(false);
    }
  };

  const goToPreviousQuiz = () => {
    if (currentQuizIndex > 0) {
      setCurrentQuizIndex(currentQuizIndex - 1);
      setAnswered(false);
    }
  };

  const answerCurrentQuiz = (isCorrect: boolean) => {
    if (isCorrect) {
      const updatedQuizData = [...allQuizData];
      updatedQuizData[currentQuizIndex] = {
        ...updatedQuizData[currentQuizIndex],
        result: "correct",
      };
      setAllQuizData(updatedQuizData);
      setAnswered(true);
    } else {
      const updatedQuizData = [...allQuizData];
      updatedQuizData[currentQuizIndex] = {
        ...updatedQuizData[currentQuizIndex],
        result: "incorrect",
      };
      setAllQuizData(updatedQuizData);
      setAnswered(true);
    }
  };

  return {
    currentQuiz,
    currentQuizIndex,
    answered,
    setCurrentQuizIndex,
    goToNextQuiz,
    goToPreviousQuiz,
    answerCurrentQuiz,
  };
}
