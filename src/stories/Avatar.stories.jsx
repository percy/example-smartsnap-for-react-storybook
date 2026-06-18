import { Avatar } from "../components";

export default {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export const Initials = {
  args: { name: "Jane Doe", size: "md" },
};

export const Image = {
  args: {
    name: "Octocat",
    src: "https://avatars.githubusercontent.com/u/583231?v=4",
    size: "lg",
  },
};
