import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@sws/ui";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["1", "2", "3"]
    },
    variant: {
      control: "select",
      options: ["classic", "surface", "soft"]
    },
    radius: {
      control: "select",
      options: ["none", "small", "medium", "large", "full"]
    },
    color: {
      control: "select",
      options: [
        "gray",
        "gold",
        "bronze",
        "brown",
        "yellow",
        "amber",
        "orange",
        "tomato",
        "red",
        "ruby",
        "crimson",
        "pink",
        "plum",
        "purple",
        "violet",
        "iris",
        "indigo",
        "blue",
        "cyan",
        "teal",
        "jade",
        "green",
        "grass",
        "lime",
        "mint",
        "sky"
      ]
    },
    placeholder: { control: "text" },
    disabled: { control: "boolean" }
  },
  args: {
    placeholder: "you@radix-ui.com",
    size: "2",
    variant: "surface"
  }
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {
    defaultValue: "hello@radix-ui.com",
    variant: "classic"
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "disabled"
  }
};
