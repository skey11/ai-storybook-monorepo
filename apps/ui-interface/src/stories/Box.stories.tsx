import type { Meta, StoryObj } from "@storybook/react";
import { Box, Text } from "@sws/ui";

const meta: Meta<typeof Box> = {
  title: "Components/Box",
  component: Box,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Box>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Box className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
        <Text weight="bold">Box 容器</Text>
        <Text size="2" color="gray" className="mt-2">
          用于基础布局与间距管理。
        </Text>
      </Box>
    </Box>
  )
};
