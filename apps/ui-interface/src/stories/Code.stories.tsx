import type { Meta, StoryObj } from "@storybook/react";
import { Box, Code, Text } from "@sws/ui";

const meta: Meta<typeof Code> = {
  title: "Components/Code",
  component: Code,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Code>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text size="2" color="gray">
        CLI 示例
      </Text>
      <Box className="mt-2">
        <Code>pnpm -C apps/ui-interface storybook</Code>
      </Box>
    </Box>
  )
};
