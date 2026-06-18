import { Alert } from "../components";

export default {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
    onDismiss: { action: "dismissed" },
  },
};

export const Info = {
  args: { variant: "info", children: "Heads up — this is an informational message." },
};

export const Error = {
  args: { variant: "error", children: "Something went wrong. Please try again." },
};
