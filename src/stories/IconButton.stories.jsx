import { IconButton } from "../components";

export default {
  title: "Buttons/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export const Star = {
  args: {
    icon: "★",
    ariaLabel: "favorite",
  },
};

export const Settings = {
  args: {
    icon: "⚙",
    ariaLabel: "settings",
  },
};
