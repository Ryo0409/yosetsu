import type { Meta, StoryObj } from "@storybook/react-native";
import { PjQuizScreen } from "./pj-quiz";

const meta: Meta<typeof PjQuizScreen> = {
  title: "Components/PjQuiz",
  component: PjQuizScreen,
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onBack: () => console.log("トップページに戻る"),
  },
};
