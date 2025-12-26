import type { Meta, StoryObj } from "@storybook/react";
import { Box, SegmentedControl, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/SegmentedControl",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        视图切换
      </Text>
      <SegmentedControl.Root defaultValue="list">
        <SegmentedControl.Item value="list">列表</SegmentedControl.Item>
        <SegmentedControl.Item value="board">看板</SegmentedControl.Item>
        <SegmentedControl.Item value="calendar">日历</SegmentedControl.Item>
      </SegmentedControl.Root>
    </Box>
  )
};
