import { Card } from "../components";

export default {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
};

export const Default = {
  args: {
    title: "Project overview",
    children:
      "A barebones content container. Drop any children inside the body to compose richer layouts.",
  },
};

export const TitleOnly = {
  args: {
    title: "Just a title",
    children: "",
  },
};
