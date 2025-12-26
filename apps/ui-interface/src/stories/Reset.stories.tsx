import type { Meta, StoryObj } from "@storybook/react";
import { Box, Reset, Text } from "@sws/ui";

const meta: Meta<typeof Reset> = {
  title: "Components/Reset",
  component: Reset,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Reset>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        Reset 样式清理
      </Text>
      <Reset>
        <button className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm">
          自定义按钮
        </button>
      </Reset>
    </Box>
  )
};
