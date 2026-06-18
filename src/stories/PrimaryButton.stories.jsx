import { PrimaryButton } from "../components";

export default {
  title: "Buttons/PrimaryButton",
  component: PrimaryButton,
  tags: ["autodocs"],
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export const Default = {
  args: {
    label: "Save changes",
  },
};

export const Disabled = {
  args: {
    label: "Save changes",
    disabled: true,
  },
};
