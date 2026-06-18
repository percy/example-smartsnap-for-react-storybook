import { UglyHeader } from "../components";

export default {
  title: "Layout/UglyHeader",
  component: UglyHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export const Default = {
  args: {
    brand: "Acme",
    links: ["Home", "Docs", "Pricing"],
  },
};
