import type { Meta, StoryObj } from "@storybook/react";
import { Badge, Box, Flex, Text } from "@sws/ui";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["1", "2", "3"]
    },
    variant: {
      control: "select",
      options: ["solid", "soft", "surface", "outline"]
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
    highContrast: { control: "boolean" }
  }
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "在线",
    color: "green",
    variant: "solid",
    size: "2"
  },
  render: (args) => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        状态标签
      </Text>
      <Box className="mb-4">
        <Badge {...args} />
      </Box>
      <Flex gap="2" wrap="wrap">
        <Badge>在线</Badge>
        <Badge color="blue" variant="soft">
          进行中
        </Badge>
        <Badge color="red" variant="surface">
          异常
        </Badge>
        <Badge color="amber" variant="outline">
          等待中
        </Badge>
      </Flex>
    </Box>
  )
};
