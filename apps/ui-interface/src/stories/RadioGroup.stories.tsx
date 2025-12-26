import type { Meta, StoryObj } from "@storybook/react";
import { Box, RadioGroup, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/RadioGroup",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        选择计划
      </Text>
      <RadioGroup.Root defaultValue="monthly">
        <RadioGroup.Item value="monthly">按月</RadioGroup.Item>
        <RadioGroup.Item value="yearly">按年</RadioGroup.Item>
        <RadioGroup.Item value="lifetime">永久</RadioGroup.Item>
      </RadioGroup.Root>
    </Box>
  )
};
