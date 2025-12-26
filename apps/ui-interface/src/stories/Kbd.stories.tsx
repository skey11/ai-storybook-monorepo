import type { Meta, StoryObj } from "@storybook/react";
import { Box, Kbd, Text } from "@sws/ui";

const meta: Meta<typeof Kbd> = {
  title: "Components/Kbd",
  component: Kbd,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text>
        使用 <Kbd>⌘</Kbd> + <Kbd>K</Kbd> 打开命令面板。
      </Text>
    </Box>
  )
};
