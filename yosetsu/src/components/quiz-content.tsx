import { PjText } from "@/components/pj-text";

type QuizContentProps = {
  sentence: string;
};

export function QuizContent({ sentence }: QuizContentProps) {
  return (
    <>
      <PjText>{sentence}</PjText>
    </>
  );
}
