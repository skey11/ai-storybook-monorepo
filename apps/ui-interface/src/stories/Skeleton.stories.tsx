import type { Meta, StoryObj } from "@storybook/react";
import { Box, Skeleton, Text } from "@sws/ui";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        内容加载中
      </Text>
      <Box className="space-y-3">
        <Skeleton height="20px" width="40%" />
        <Skeleton height="14px" />
        <Skeleton height="14px" />
        <Skeleton height="14px" width="70%" />
      </Box>
    </Box>
  )
};
