import { Input } from "../components";

export default {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
};

export const Default = {
  args: {
    label: "Email",
    id: "email",
    type: "email",
    placeholder: "you@example.com",
  },
};

export const Disabled = {
  args: {
    label: "Username",
    id: "username",
    placeholder: "Locked",
    disabled: true,
  },
};
