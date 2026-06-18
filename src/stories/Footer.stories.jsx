import { Footer } from "../components";

export default {
  title: "Layout/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export const Default = {
  args: {
    company: "Acme Inc.",
    year: 2026,
    links: ["Privacy", "Terms", "Contact"],
  },
};
