import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@sws/ui";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["classic", "solid", "soft", "surface", "outline", "ghost"]
    },
    size: {
      control: "select",
      options: ["1", "2", "3", "4"]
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
    radius: {
      control: "select",
      options: ["none", "small", "medium", "large", "full"]
    },
    highContrast: { control: "boolean" },
    loading: { control: "boolean" }
  },
  args: {
    children: "Get Started"
  }
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Solid: Story = {
  args: {
    variant: "solid",
    size: "2"
  }
};

export const Outline: Story = {
  args: {
    variant: "outline",
    size: "2"
  }
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    size: "2"
  }
};

export const Soft: Story = {
  args: {
    variant: "soft",
    size: "2"
  }
};

export const Large: Story = {
  args: {
    variant: "solid",
    size: "3",
    children: "Create Account"
  }
};
