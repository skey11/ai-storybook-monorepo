import type { Meta, StoryObj } from "@storybook/react";
import { Box, Button, VisuallyHidden } from "@sws/ui";

const meta: Meta<typeof VisuallyHidden> = {
  title: "Components/VisuallyHidden",
  component: VisuallyHidden,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof VisuallyHidden>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Button variant="soft">
        🔔
        <VisuallyHidden>通知</VisuallyHidden>
      </Button>
    </Box>
  )
};
