import type { Meta, StoryObj } from "@storybook/react";
import { Box, Progress, Text } from "@sws/ui";

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        上传进度
      </Text>
      <Progress value={68} />
    </Box>
  )
};
