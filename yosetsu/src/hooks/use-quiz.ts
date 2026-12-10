import { useState } from "react";
import { getQuizData } from "@/utils/getQuiz";

export function useQuiz() {
    const [allQuizData, setAllQuizData] = useState(getQuizData());
    const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
    const currentQuiz = allQuizData[currentQuizIndex];

    const goToNextQuiz = () => {
        if (currentQuizIndex < allQuizData.length - 1) {
            setCurrentQuizIndex(currentQuizIndex + 1);
        } else if (currentQuizIndex === allQuizData.length - 1) {
            setCurrentQuizIndex(-1);
        }
    };

    const goToPreviousQuiz = () => {
        if (currentQuizIndex > 0) {
            setCurrentQuizIndex(currentQuizIndex - 1);
        }
    }

    return {
        currentQuiz,
        currentQuizIndex,
        setCurrentQuizIndex,
        goToNextQuiz,
        goToPreviousQuiz,
    };
}
