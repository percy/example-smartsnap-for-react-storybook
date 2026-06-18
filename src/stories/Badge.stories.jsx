import { Badge } from "../components";

export default {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: "select",
      options: ["neutral", "success", "warning", "danger"],
    },
  },
};

export const Neutral = { args: { children: "Neutral", tone: "neutral" } };
export const Success = { args: { children: "Active", tone: "success" } };
export const Warning = { args: { children: "Pending", tone: "warning" } };
export const Danger = { args: { children: "Failed", tone: "danger" } };
