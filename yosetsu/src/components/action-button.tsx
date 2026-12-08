import { Button } from "react-native";

type ActionButtonProps = {
  title: string;
  onPress: () => void;
};

export function ActionButton({ title, onPress }: ActionButtonProps) {
  return <Button title={title} onPress={onPress} />;
}
