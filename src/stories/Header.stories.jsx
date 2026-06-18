import { Header } from "../components";

export default {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export const Default = {
  args: {
    brand: "Acme",
    links: ["Home", "Docs", "Pricing"],
  },
};
