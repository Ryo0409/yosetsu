import { PjText } from "@/components/pj-text";

type QuizOptionProps = {
  option: string;
  isCorrect: boolean;
  onSelect: (isCorrect: boolean) => void;
};

export function QuizOption({ option, isCorrect, onSelect }: QuizOptionProps) {
  return (
    <>
      <PjText onClick={() => onSelect(isCorrect)}>{option}</PjText>
    </>
  );
}
