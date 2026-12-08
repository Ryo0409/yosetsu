import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type QuizContextType = {
  correctCount: number;
  setCorrectCount: (count: number) => void;
};

const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [correctCount, setCorrectCount] = useState(0);

  return (
    <QuizContext.Provider value={{ correctCount, setCorrectCount }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);

  if (!context) {
    throw new Error("useQuiz must be used within QuizProvider");
  }

  return context;
}