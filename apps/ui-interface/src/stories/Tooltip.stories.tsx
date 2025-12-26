import type { Meta, StoryObj } from "@storybook/react";
import { Box, Button, Tooltip } from "@sws/ui";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Tooltip content="复制链接">
        <Button variant="soft">Hover me</Button>
      </Tooltip>
    </Box>
  )
};
