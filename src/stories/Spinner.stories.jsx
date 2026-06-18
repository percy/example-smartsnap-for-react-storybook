import { Spinner } from "../components";

export default {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export const Medium = { args: { size: "md" } };
export const Large = { args: { size: "lg" } };
