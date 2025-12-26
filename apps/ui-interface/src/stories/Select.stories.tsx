import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Select, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/Select",
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["1", "2", "3"]
    },
    variant: {
      control: "select",
      options: ["classic", "surface", "soft", "ghost"]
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
    contentVariant: {
      control: "select",
      options: ["solid", "soft"]
    }
  },
  args: {
    size: "2",
    variant: "surface",
    placeholder: "选择一个水果",
    contentVariant: "solid"
  }
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: (args) => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        选择水果
      </Text>
      <Flex gap="3" align="center" wrap="wrap">
        <Select.Root defaultValue="apple" size={args.size}>
          <Select.Trigger
            placeholder={args.placeholder}
            variant={args.variant}
            radius={args.radius}
            color={args.color}
          />
          <Select.Content variant={args.contentVariant} color={args.color}>
            <Select.Group>
              <Select.Label>常见</Select.Label>
              <Select.Item value="apple">苹果</Select.Item>
              <Select.Item value="orange">橙子</Select.Item>
              <Select.Item value="banana">香蕉</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.Label>热带</Select.Label>
              <Select.Item value="mango">芒果</Select.Item>
              <Select.Item value="pineapple">菠萝</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select.Root>

        <Select.Root defaultValue="coffee">
          <Select.Trigger placeholder="选择饮品" variant="soft" />
          <Select.Content>
            <Select.Item value="coffee">咖啡</Select.Item>
            <Select.Item value="tea">茶</Select.Item>
            <Select.Item value="water">白开水</Select.Item>
          </Select.Content>
        </Select.Root>
      </Flex>
    </Box>
  )
};
