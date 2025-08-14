import { Button } from "@/components/ui/button";
type ActionButtonsProps = {
  text: String;
};
export const ActionButtons = ({ text }: ActionButtonsProps) => {
  return (
    <div>
      <Button variant={"outline"} type="submit">
        {text}
      </Button>
    </div>
  );
};
