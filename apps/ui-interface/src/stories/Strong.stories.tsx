import type { Meta, StoryObj } from "@storybook/react";
import { Box, Strong, Text } from "@sws/ui";

const meta: Meta<typeof Strong> = {
  title: "Components/Strong",
  component: Strong,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Strong>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text>
        这是一个 <Strong>高强调</Strong> 的重点提示。
      </Text>
    </Box>
  )
};
